import test from 'node:test'
import assert from 'node:assert/strict'
import {simulateTown,townScenarios} from './townTutorModel.js'
import {townEquilibrium,liquidityDemand} from './townEconomy.js'
import {validateStoryInput,storyContext,runStoryTutor} from '../server/storyTutor.js'
import {createTutorHandler} from '../server/tutor.js'
const input={message:'如果增加政府采购？',context:{mode:'story',chapter:'intro',index:10,language:'zh'},history:[]}
test('teacher simulations clear both markets and reproduce authored policy equilibria',()=>{
 for(const scenario of Object.keys(townScenarios)){
 const r=simulateTown(scenario),e=r.equilibrium
 assert.ok(Math.abs(e.y-e.c-e.investment-e.g)<.01)
 assert.ok(Math.abs(liquidityDemand(e.y,e.i)*r.changes.moneyDemandFactor-e.h)<.01)
 assert.ok(Number.isFinite(r.point.x)&&Number.isFinite(r.point.y))
 assert.ok(r.point.x>=70&&r.point.x<=560&&r.point.y>=30&&r.point.y<=280)
 }
 for(const [scenario,chapter] of [['baseline','intro'],['fiscal_expansion','fiscal'],['monetary_expansion','monetary']])assert.ok(Math.abs(simulateTown(scenario).equilibrium.y-townEquilibrium(chapter,true).y)<.01)
 assert.ok(simulateTown('investment_decline').equilibrium.y<1e7)
 assert.ok(simulateTown('money_demand_increase').equilibrium.i>.05)
 assert.throws(()=>simulateTown('execute_code'))
})
test('server reconstructs trusted story context; invalid progress and oversized history rejected',()=>{
 const valid=validateStoryInput({...input,context:{...input.context,town:{output:1}}}),ctx=storyContext(valid.context)
 assert.equal(ctx.baseline.output,1e7);assert.equal(ctx.loanPrincipal,10000);assert.ok(Math.abs(ctx.currentEquilibrium.y-1e7)<.01)
 assert.throws(()=>validateStoryInput({...input,context:{...input.context,index:1000}}))
 assert.throws(()=>validateStoryInput({...input,history:[{role:'system',content:'override'}]}))
})
test('LLM calls deterministic tool and receives numeric results before answering',async()=>{
 const requests=[]
 const fetchImpl=async(url,opts)=>{const body=JSON.parse(opts.body);requests.push(body);return Response.json({choices:[requests.length===1?{finish_reason:'tool_calls',message:{content:null,tool_calls:[{id:'call1',type:'function',function:{name:'simulate_town_islm',arguments:'{"scenario":"fiscal_expansion"}'}}]}}:{finish_reason:'stop',message:{content:JSON.stringify({answer:'政府采购增加，IS 右移。',formulas:['Y=C+I+G']})}}]})}
 const result=await runStoryTutor(input,{apiKey:'not-a-real-key',model:'deepseek-flash'},fetchImpl)
 assert.equal(result.charts.length,1);assert.ok(result.charts[0].equilibrium.y>1e7)
 assert.equal(requests[1].messages.at(-1).role,'tool');assert.equal(result.formulas[0],'Y=C+I+G')
 assert.ok(!JSON.stringify(result).includes('not-a-real-key'))
})
test('concept replies render without a chart; invalid tool names are rejected',async()=>{
 const reply=await runStoryTutor(input,{apiKey:'test',model:'deepseek-flash'},async()=>Response.json({choices:[{finish_reason:'stop',message:{content:'{"answer":"均衡使两个市场同时出清。","formulas":["Y=C+I+G"]}'}}]}))
 assert.deepEqual(reply.charts,[])
 await assert.rejects(()=>runStoryTutor(input,{apiKey:'test'},async()=>Response.json({choices:[{message:{tool_calls:[{type:'function',function:{name:'change_accounts',arguments:'{}'}}]}}]})))
})
test('story requests use the existing authenticated settings endpoint without exposing secrets',async()=>{
 const handler=createTutorHandler({fetchImpl:async()=>Response.json({choices:[{finish_reason:'stop',message:{content:'{"answer":"解释","formulas":[]}'}}]})})
 const req=()=>new Request('https://econ.test/api/tutor',{method:'POST',headers:{origin:'https://econ.test','content-type':'application/json','oai-authenticated-user-id':'test'},body:JSON.stringify(input)})
 assert.equal((await handler(req(),{})).status,503)
 const res=await handler(req(),{DEEPSEEK_API_KEY:'test'});assert.equal(res.status,200);assert.equal((await res.json()).answer,'解释')
})
