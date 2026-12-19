import test from 'node:test'
import assert from 'node:assert/strict'
import {saveHistory,handleHistory} from '../server/history.js'
import {scenarioParams} from './islmScenarios.js'
const reply={kind:'analysis',step:2,scenario:null,speaker:'Alice',dialogue:'分开看。',explanation:'分别比较。',channels:[{title:'投资下降',explanation:'IS左移',scenario:'investment_decline'},{title:'货币扩张',explanation:'LM右移',scenario:'monetary_expansion'}]}
const input={message:'疫情影响',context:{language:'zh',params:scenarioParams('baseline'),step:2}}
test('History encrypts each Q&A, isolates accounts, paginates, and retains replay actions',async()=>{
 const rows=new Map(),env={SETTINGS_ENCRYPTION_KEY:btoa('12345678901234567890123456789012'),BUCKET:{put:async(k,v)=>rows.set(k,v),get:async k=>rows.has(k)?{json:async()=>JSON.parse(rows.get(k))}:null,list:async({prefix,limit,cursor})=>{const keys=[...rows.keys()].filter(k=>k.startsWith(prefix)).sort(),start=Number(cursor||0);return {objects:keys.slice(start,start+limit).map(key=>({key})),truncated:start+limit<keys.length,cursor:String(start+limit)}}}}
 const req=(uid,cursor='')=>new Request('https://example.test/api/tutor-history'+cursor,{headers:{'oai-authenticated-user-id':uid}})
 await Promise.all(Array.from({length:21},(_,i)=>saveHistory('alice',env,{...input,message:input.message+i},reply)))
 await saveHistory('bob',env,{...input,message:'private-bob'},reply)
 assert(![...rows.values()].join('').includes('private-bob'))
 const page=await (await handleHistory(req('alice'),env)).json();assert.equal(page.items.length,20);assert(page.cursor);assert(!page.items.some(i=>i.question==='private-bob'))
 assert.equal(page.items[0].reply.channels[0].scenario,'investment_decline')
 assert.deepEqual(scenarioParams(page.items[0].reply.channels[1].scenario),{g:60,tax:50,m:145,investment:100})
 const next=await (await handleHistory(req('alice','?cursor='+page.cursor),env)).json();assert.equal(next.items.length,1);assert.equal(next.cursor,null)
 assert.equal((await handleHistory(req(''),env)).status,401)
 assert.equal((await (await handleHistory(req('unknown'),env)).json()).items.length,0)
})
