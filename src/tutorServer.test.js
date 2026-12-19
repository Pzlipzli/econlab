import test from 'node:test'
import assert from 'node:assert/strict'
import {createTutorHandler,validateInput,tutorRequest} from '../server/tutor.js'
import {scenarioParams,islmSteps} from './islmScenarios.js'
const input={message:'增加政府采购',context:{model:'islm',language:'zh',step:0,params:scenarioParams('baseline')}}
const req=(body=input,headers={})=>new Request('https://econ.test/api/tutor',{method:'POST',headers:{origin:'https://econ.test','content-type':'application/json','oai-authenticated-user-id':'test',...headers},body:JSON.stringify(body)})
test('Provider boundary checks credentials, identity, input, origin and output before applying changes',async()=>{
 let calls=0;const handler=createTutorHandler({fetchImpl:async()=>{calls++;return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify({kind:'shock',step:0,scenario:'fiscal_expansion',speaker:'Maya',dialogue:'订单增加了。',explanation:'政府采购提高，IS右移。',channels:[]})}}]})}})
 assert.equal((await handler(req(),{})).status,503)
 assert.equal((await handler(req(input,{'oai-authenticated-user-id':''}),{DEEPSEEK_API_KEY:'test'})).status,401)
 assert.equal((await handler(req(input,{origin:'https://other.test'}),{DEEPSEEK_API_KEY:'test'})).status,403)
 assert.equal(calls,0)
 assert.equal((await (await handler(req(),{DEEPSEEK_API_KEY:'test'})).json()).scenario,'fiscal_expansion')
 assert.equal(calls,1)
 const invalid=createTutorHandler({fetchImpl:async()=>Response.json({choices:[{finish_reason:'stop',message:{content:'{"kind":"shock","scenario":"execute_code"}'}}]})})
 assert.equal((await invalid(req(),{DEEPSEEK_API_KEY:'test'})).status,502)
 assert.throws(()=>validateInput({...input,context:{...input.context,params:{...input.context.params,m:999}}}))
 assert.equal(tutorRequest(validateInput(input)).model,'deepseek-flash')
})
test('Every preset has three stages and remains within supported domain',()=>{for(const id of ['baseline','fiscal_expansion','fiscal_contraction','monetary_expansion','monetary_contraction','investment_decline','tax_cut']){const p=scenarioParams(id);validateInput({...input,context:{...input.context,params:p}});assert.equal(islmSteps(p).length,3)}})
test('Open event answers preserve the current step and provide separate scenario actions',async()=>{
 const response={kind:'analysis',step:0,scenario:null,speaker:'Alice',dialogue:'可以分开看几条渠道。',explanation:'以下分别与基准比较。',channels:[{title:'投资意愿下降',explanation:'其他条件不变，IS左移，产出和利率下降。',scenario:'investment_decline'},{title:'若央行投放货币',explanation:'LM右下移，产出增加，利率下降。',scenario:'monetary_expansion'}]}
 const handler=createTutorHandler({fetchImpl:async()=>Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(response)}}]})})
 const result=await (await handler(req({...input,message:'疫情如何影响经济？',context:{...input.context,step:2}}),{DEEPSEEK_API_KEY:'test'})).json()
 assert.equal(result.step,2);assert.equal(result.scenario,null);assert.equal(result.channels.length,2)
 assert.deepEqual(scenarioParams(result.channels[0].scenario),{g:60,tax:50,m:100,investment:80})
 assert.deepEqual(scenarioParams(result.channels[1].scenario),{g:60,tax:50,m:145,investment:100})
})
