import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {providers,providerFor,requestModel,lessonPrompt,labSnapshot,probe} from './ai/client.js'
import {connection,useConnection,disconnect} from './ai/session.js'

function config(id) {
  return {provider:id,model:providerFor(id).model,apiKey:'test-only-token-'+id}
}
const sample=lessonPrompt('en',{experiment:'Supply'},'Why did price increase?',[])

test('Browser tutor only allows the named providers in Pages CSP',()=>{
  const headers=readFileSync(new URL('../public/_headers',import.meta.url),'utf8')
  const list=headers.match(/connect-src 'self' ([^;]+)/)[1].split(' ')
  assert.deepEqual(list.sort(),providers.map(p=>p.endpoint).sort())
  assert(list.every(url=>url.startsWith('https://') && !url.includes('*')))
})
for(const p of providers) test('Direct request and text extraction for '+p.id,async()=>{
  const settings=config(p.id)
  let calls=0
  const result=await requestModel(settings,sample,undefined,async (url,req)=>{
    calls++
    assert.equal(url,p.endpoint)
    assert.equal(req.redirect,'error')
    assert.equal(req.credentials,'omit')
    assert.equal(req.referrerPolicy,'no-referrer')
    assert.equal(req.method,'POST')
    assert(!req.body.includes(settings.apiKey))
    const body=JSON.parse(req.body)
    assert.equal(body.model,p.model)
    assert.equal((body.input || body.messages).at(-1).content,sample.messages[0].content)
    if(p.id==='anthropic'){
      assert.equal(req.headers['x-api-key'],settings.apiKey)
      assert.equal(req.headers['anthropic-dangerous-direct-browser-access'],'true')
      assert.equal(body.system,sample.system)
      return Response.json({content:[{type:'thinking',thinking:'internal'},{type:'text',text:'result'}]})
    }
    assert.equal(req.headers.Authorization,'Bearer '+settings.apiKey)
    if(p.id==='openai'){
      assert.equal(body.store,false)
      assert.equal(body.instructions,sample.system)
      return Response.json({output:[{type:'reasoning'},{type:'message',content:[{type:'output_text',text:'result'}]}]})
    }
    assert.equal(body.messages[0].role,'system')
    return Response.json({choices:[{message:{content:'result',reasoning_content:'internal'}}]})
  })
  assert.equal(calls,1)
  assert.equal(result,'result')
})

test('Provider selection never moves the API key into a URL, prompt, or public connection state',async()=>{
  const cfg=config('openrouter')
  cfg.model='vendor/my-model:free'
  useConnection(cfg)
  assert.deepEqual(connection.value,{provider:cfg.provider,model:cfg.model})
  disconnect()
  assert.equal(connection.value,null)
  let calls=0
  const send=async()=>{calls++;return Response.json({})}
  for(const model of ['https://unknown.invalid','bad id','unknown','a/evil/path','a/b?key=secret','vendor/'+cfg.apiKey]){
    await assert.rejects(requestModel({...cfg,model},probe,undefined,send),/model/)
  }
  await assert.rejects(requestModel({...cfg,apiKey:'sk-ant-fake-example-token'},probe,undefined,send),/wrongKey/)
  await assert.rejects(requestModel({...cfg,provider:'other'},probe,undefined,send),/provider/)
  await assert.rejects(requestModel(cfg,lessonPrompt('en',{},cfg.apiKey,[]),undefined,send),/secret/)
  assert.equal(calls,0)
})

test('Blocked, failed, or aborted requests do not fall back or surface remote error text',async()=>{
  for(const [status,message] of [[401,'auth'],[402,'balance'],[403,'forbidden'],[429,'limit'],[500,'service']]){
    let calls=0
    await assert.rejects(requestModel(config('openai'),probe,undefined,async()=>{
      calls++
      return Response.json({error:{message:'private details'}},{status})
    }),{message})
    assert.equal(calls,1)
  }
  await assert.rejects(requestModel(config('gemini'),probe,undefined,async()=>{throw new TypeError('CORS')}),{message:'network'})
  await assert.rejects(requestModel(config('openrouter'),probe,AbortSignal.abort(),async(_,req)=>req.signal.throwIfAborted()),{message:'cancelled'})
  await assert.rejects(requestModel(config('deepseek'),probe,undefined,async()=>Response.json({choices:[{finish_reason:'length'}]})),{message:'truncated'})
})

test('Only current experiment values and two recent turns enter the tutor prompt',()=>{
  const ctx=labSnapshot({
    title:'Supply',profile:'omit',ledger:'omit',controls:[{key:'a',label:'Demand'}],
    reference:{name:'omit',params:{a:20}},state:{a:28,private:'omit'},
    result:{metrics:[{label:'Price',value:12,notes:'omit'}]},referenceResult:{metrics:[]}
  },{numeric:['P=12'],source:'omit'})
  assert.deepEqual(ctx.parameters.map(p=>[p.initial,p.current]),[[20,28]])
  assert.equal(ctx.current[0].value,12)
  const data=lessonPrompt('en',ctx,'Why?',['omit','earlier','recent'].map(question=>({question,answer:'A'})))
  assert.equal(data.messages.length,5)
  assert(!JSON.stringify(data).includes('omit'))
  assert(!JSON.stringify(probe).includes('Supply'))
})
