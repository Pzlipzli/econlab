import test from 'node:test'
import assert from 'node:assert/strict'
import {REASONING_VERSION,solveBread,baselineBread,targetBread,exampleAttempt,previewFeedback,isExampleAttempt} from './reasoningDemo.js'
import {validateReasoningInput,reasoningRequest,validateReasoningReply,runReasoningTutor} from '../server/reasoningTutor.js'
import {createTutorHandler,validateInput} from '../server/tutor.js'
const sample=()=>({message:'Review',context:{mode:'reasoning-demo',version:REASONING_VERSION,language:'en',initial:exampleAttempt('reversed','en'),attempt:exampleAttempt('reversed','en'),observed:[22,25,28],observation:'Price and quantity both increased.'}})
const reply=()=>{const {source,resultCorrect,...r}=previewFeedback('reversed','en');return r}
test('bread model clears both markets across allowed experiments and exposes excess demand at old price',()=>{
 assert.equal(baselineBread.quantity,30);assert.equal(baselineBread.price,10)
 assert.equal(targetBread.quantity,40);assert.equal(targetBread.price,12)
 assert.equal(targetBread.atOldPrice.demanded-targetBread.atOldPrice.supplied,15)
 for(let a=22;a<=28;a+=.25){const r=solveBread(a);assert.ok(Math.abs(a-.4*r.quantity-r.price)<1e-10);assert.ok(Math.abs(4+.2*r.quantity-r.price)<1e-10);assert.ok(r.quantity>=30&&r.price>=10)}
 const cost=solveBread(22,7);assert.equal(cost.price,12);assert.equal(cost.quantity,25)
 for(const n of [NaN,Infinity,21,29,'28'])assert.throws(()=>solveBread(n))
})
test('reasoning requests reject skipped evidence, malformed work and model tampering',()=>{
 const good=sample();assert.equal(validateInput(good).context.mode,'reasoning-demo')
 const bad=[{version:'new'},{observed:[22]},{observed:[28,999]},{observed:[28,NaN]},{attempt:{selected:'both-up',chain:['ok']}},{attempt:{selected:'other',chain:['abcd','abcd','abcd']}},{observation:'x'.repeat(801)}]
 for(const patch of bad)assert.throws(()=>validateReasoningInput({...good,context:{...good.context,...patch}}))
 const normalized=validateReasoningInput({...good,context:{...good.context,target:{price:999},cost:999}})
 assert.equal(normalized.context.cost,undefined)
 const payload=reasoningRequest(normalized);assert.match(payload.messages[0].content,/'?New equilibrium: price 12/);assert.doesNotMatch(payload.messages[0].content,/999/)
})
test('AI result judgment comes from the calculator, and unsafe or contradictory structured replies are rejected/corrected',async()=>{
 const mock=async()=>Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify({...reply(),resultCorrect:false,source:'fake'})}}]})
 const result=await runReasoningTutor(validateReasoningInput(sample()),{provider:'deepseek',apiKey:'test',model:'test'},mock)
 assert.equal(result.resultCorrect,true);assert.equal(result.source,'llm');assert.equal(result.reasoning,'needs_revision')
 const wrong=sample();wrong.context.attempt.selected='price-up-quantity-same';assert.equal((await runReasoningTutor(validateReasoningInput(wrong),{},mock)).resultCorrect,false)
 assert.throws(()=>validateReasoningReply({...reply(),links:[reply().links[0],reply().links[0],reply().links[2]]},'en'))
 assert.throws(()=>validateReasoningReply({...reply(),summary:'中文'},'en'))
 assert.equal(validateReasoningReply({...reply(),reasoning:'sound'},'en').reasoning,'needs_revision')
})
test('author preview is bound to exact sample text, never represented as AI',()=>{
 for(const lang of ['zh','en'])for(const id of ['reversed','incomplete','sound']){const a=exampleAttempt(id,lang);assert.equal(isExampleAttempt(a,id,lang),true);assert.equal(previewFeedback(id,lang).source,'example');a.chain[1]+=' changed';assert.equal(isExampleAttempt(a,id,lang),false)}
})
test('new route uses existing authenticated provider boundary and handles provider failures',async()=>{
 const input=sample(),headers={origin:'https://econ.test','content-type':'application/json','oai-authenticated-user-id':'test'}
 const req=()=>new Request('https://econ.test/api/tutor',{method:'POST',headers,body:JSON.stringify(input)})
 let calls=0
 const handler=createTutorHandler({fetchImpl:async()=>{calls++;return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(reply())}}]})}})
 assert.equal((await handler(req(),{})).status,503);assert.equal(calls,0)
 const response=await handler(req(),{DEEPSEEK_API_KEY:'test'});assert.equal(response.status,200);assert.equal((await response.json()).source,'llm');assert.equal(calls,1)
 const failure=createTutorHandler({fetchImpl:async()=>Response.json({}, {status:429})});assert.equal((await failure(req(),{DEEPSEEK_API_KEY:'test'})).status,502)
})
