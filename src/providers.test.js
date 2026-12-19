import test from 'node:test'
import assert from 'node:assert/strict'
import {providerRequest} from '../server/providers.js'
import {handleSettings,readConfig} from '../server/settings.js'
import {validateMicroInput,runMicroTutor} from '../server/microTutor.js'
import {initialMicro} from './microModels.js'
test('Provider adapters use official destinations and preserve tool round trips',async()=>{
 const tool={type:'function',function:{name:'calc',description:'test',parameters:{type:'object'}}}
 const payload={max_tokens:800,thinking:{type:'disabled'},tools:[tool],messages:[{role:'system',content:'JSON only'},{role:'user',content:'compute'},{role:'assistant',content:null,tool_calls:[{id:'call1',type:'function',function:{name:'calc',arguments:'{"x":2}'}}]},{role:'tool',tool_call_id:'call1',content:'4'}]}
 for(const provider of ['deepseek','openai','anthropic']){
 let request;const response=await providerRequest({provider,model:'test-model',apiKey:'fake-key'},payload,async(url,init)=>{request={url,...init,body:JSON.parse(init.body)};return Response.json(provider==='anthropic'?{stop_reason:'end_turn',content:[{type:'text',text:'{"answer":"4"}'}]}:{choices:[{finish_reason:'stop',message:{content:'{"answer":"4"}'}}]})})
 assert.equal((await response.json()).choices[0].finish_reason,'stop');assert.equal(request.body.model,'test-model')
 if(provider==='openai'){assert.equal(request.url,'https://api.openai.com/v1/chat/completions');assert.equal(request.body.max_completion_tokens,800);assert.equal(request.body.thinking,undefined)}
 if(provider==='anthropic'){assert.equal(request.url,'https://api.anthropic.com/v1/messages');assert.equal(request.body.system,'JSON only');assert.equal(request.body.messages.at(-1).content[0].tool_use_id,'call1');assert.equal(request.body.tools[0].name,'calc')}
 }
 await assert.rejects(()=>providerRequest({provider:'custom'},payload))
})
test('Changing provider never reuses the encrypted key from another provider',async()=>{
 const rows=new Map(),env={SETTINGS_ENCRYPTION_KEY:btoa('12345678901234567890123456789012'),BUCKET:{get:async k=>rows.has(k)?{json:async()=>JSON.parse(rows.get(k))}:null,put:async(k,v)=>rows.set(k,v)}}
 const req=body=>new Request('https://test.site/api/model-settings',{method:'PUT',headers:{origin:'https://test.site','content-type':'application/json','oai-authenticated-user-id':'u'},body:JSON.stringify(body)})
 assert.equal((await handleSettings(req({provider:'deepseek',model:'deepseek-flash',apiKey:'fake-key-1234567890'}),env)).status,200)
 assert.equal((await handleSettings(req({provider:'openai',model:'gpt-4.1-mini',apiKey:''}),env)).status,400)
 assert.equal((await readConfig('u',env)).provider,'deepseek')
 assert.equal((await handleSettings(req({provider:'openai',model:'gpt-4.1-mini',apiKey:'other-fake-key-12345'}),env)).status,200)
 assert.equal((await readConfig('u',env)).provider,'openai')
})
test('Micro tutor validates parameters and recomputes context on server',async()=>{
 const input={message:'Why?',context:{mode:'micro',model:'micro-market',experiment:0,language:'zh',params:initialMicro('micro-market')}}
 const valid=validateMicroInput(input);assert.throws(()=>validateMicroInput({...input,context:{...input.context,params:{...input.context.params,a:Infinity}}}))
 const reply=await runMicroTutor(valid,{model:'test',apiKey:'fake'},async(url,init)=>{const body=JSON.parse(init.body);assert.match(body.messages[0].content,/baseline/);assert.match(body.messages[0].content,/均衡/);return Response.json({choices:[{finish_reason:'stop',message:{content:'{"answer":"供给不变时，需求增加提高均衡价格。"}'}}]})});assert.ok(reply.answer)
})
test('Claude final explanation keeps tool definitions but disables further calls',async()=>{
 await providerRequest({provider:'anthropic',model:'test',apiKey:'fake'},{messages:[{role:'user',content:'Explain'}],tools:[{function:{name:'calc',description:'calc',parameters:{type:'object'}}}],tool_choice:'none'},async(url,init)=>{const b=JSON.parse(init.body);assert.equal(b.tool_choice.type,'none');assert.equal(b.tools[0].name,'calc');return Response.json({stop_reason:'end_turn',content:[{type:'text',text:'OK'}]})})
})
