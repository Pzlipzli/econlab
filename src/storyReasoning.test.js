import {guidedChapters} from './predictions/storyReasoning.js'
import {solowCases,solowPath,townBase,hiringPlan,populationReference} from './solowComparison.js'
import {strategyQuiz,solowQuiz} from './transferQuestions.js'
import {modules} from './moduleContent.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {townStories} from './townStories.js'
import {taskTarget} from './townTaskMovement.js'
import {townPeople} from './testTownData.js'
import {createTownRun,recordTownTask} from './testTownLedger.js'
import {withReasoning,blankResponse,captureResponse,reviewPrompt} from './predictions/storyReasoning.js'
import {appendStoryEntry,rewindStoryEntry} from './storyHistory.js'
import {translateEnglish} from './english.js'
import {solveMicro} from './microModels.js'
import {growthModel} from './growthModels.js'
import {requestModel} from './ai/client.js'

const ids=['micro-strategy','solow']
const chapter=id=>withReasoning(id,townStories[id])
const micro=chapter(ids[0]).steps[0].prompt
const macro=chapter(ids[1]).steps[0].prompt

test('Only authored chapters change, with a playable bilingual prompt at each stop',()=>{
 for(const [id,original] of Object.entries(townStories)){
  const story=chapter(id)
  if(!ids.includes(id)&&!guidedChapters[id]){assert.equal(story,original);continue}
  assert.equal(story.steps.length,original.steps.length+(ids.includes(id)?1:0))
  assert.equal(new Set(story.steps.map(s=>s.id)).size,story.steps.length)
  assert.ok(!original.steps[0].prompt)
  for(const [i,s] of story.steps.entries()){
   const p=s.prompt
   if(['data-original-2','consumption-original-1','consumption-original-3','money-demand-0'].includes(s.id)){
    // Personal budgeting and purchases use the original desk or checkout.
    const target=taskTarget(story,s)
    assert.equal(target.kind,'object')
    assert.equal(target.label,s.id==='consumption-original-3'?'George · 收银柜台':'私人书桌')
    assert.deepEqual(target,taskTarget(original,original.steps[i]))
   }else assert.equal(taskTarget(story,s).kind,'person')
   if(i)assert.ok(s.at>story.steps[i-1].at)
   assert.ok(p.opening.length && p.reveal.length && p.options[p.answer] && p.logic)
   assert.equal(new Set(p.options).size,p.options.length)
   assert.notEqual(p.answer,p.options.length-1)
   assert.ok(!JSON.stringify(s.documents).includes(p.logic))
   const lines=[...p.opening,...p.reveal]
   for(const line of lines)assert.ok(townPeople.some(person=>person.id===line.speaker))
   for(const text of [story.goal,s.title,p.context,p.question,...p.options,p.logic,p.math,...lines.map(l=>l.text)].filter(Boolean))
    assert.doesNotMatch(translateEnglish(text),/[\u3400-\u9fff]/)
  }
 }
})
test('The story keeps both pump transactions and never books a projected profit',()=>{
 for(const id of ids){
  let run=createTownRun()
  for(const s of chapter(id).steps){
   run=recordTownTask(run,{id:s.id,title:s.title,choice:s.prompt.options.at(-1),
    result:s.prompt.logic,payments:s.choices.find(c=>c.ok).payments})
  }
  assert.deepEqual(run.journal.map(item=>item.value),id==='solow'?[6000,3000]:[])
 }
})
test('One prediction with reasoning is required, and rewinding restores the editable draft',()=>{
 const draft=blankResponse()
 assert.equal(captureResponse(micro,{...draft,reason:'uncertain'}),null)
 assert.equal(captureResponse(micro,{...draft,option:0,reason:'  '}),null)
 assert.equal(captureResponse(micro,{...draft,option:0,reason:'x'.repeat(241)}),null)
 const input={...draft,option:0,reason:' my guess '}
 const log=appendStoryEntry([],{kind:'choice',snapshot:{response:input}})
 const first=captureResponse(micro,input)
 assert.deepEqual(first.initial,{option:0,reason:'my guess'})
 assert.equal(captureResponse(micro,{...first,option:1,reason:'new reason'}),null)
 input.reason='another thought'
 const rewind=rewindStoryEntry(log,0)
 const saved=rewind.entry.snapshot.response
 assert.equal(saved.initial,null)
 assert.equal(saved.reason,' my guess ')
 assert.equal(captureResponse(micro,{...saved,option:1}).initial.option,1)
 assert.equal(rewind.entries.length,0)
})
test('One best response, joint profit and equilibrium are distinct plans',()=>{
 const [first,joint,eq]=chapter('micro-strategy').steps.slice(0,3).map(s=>solveMicro(s.prompt.lab.kind,s.prompt.lab.params).plan)
 assert.deepEqual(first.players.map(p=>p.gain),[0,112.5])
 assert.equal(first.stable,false)
 assert.equal(joint.combined,joint.peak)
 assert.equal(joint.combined,1800)
 assert.ok(joint.players.every(p=>p.reply===22.5&&p.gain===112.5))
 const changed=solveMicro('cournot',{a:140,cost:20,own:20,rival:15}).plan
 assert.deepEqual(changed.players.map(p=>p.profit),[1000,750])
 assert.equal(eq.stable,true)
 assert.equal(eq.combined,1600)
 assert.deepEqual(eq.players.map(p=>p.gain),[0,0])
})
test('A coupon is a separate simultaneous choice. Fees change best replies, including ties',()=>{
 const [free,fee]=chapter('micro-strategy').steps.slice(3).map(s=>s.prompt)
 assert.equal(free.lab.kind,'matrix')
 assert.equal(fee.lab.params.promo,70)
 assert.match(free.logic,/囚徒困境/)
 const result=promo=>solveMicro('matrix',{promo}).matrix
 const equilibria=promo=>result(promo).flat().filter(c=>c.bestA&&c.bestB).map(c=>[c.row,c.col])
 assert.deepEqual(result(0)[0][0].gains,[100,100])
 assert.deepEqual(result(70)[1][0].gains,[-30,-20])
 assert.deepEqual(equilibria(0),[[1,1]])
 assert.deepEqual(equilibria(50),[[0,1],[1,0],[1,1]])
 assert.deepEqual(equilibria(70),[[0,1],[1,0]])
 assert.deepEqual(equilibria(100),[[0,0],[0,1],[1,0]])
 assert.deepEqual(equilibria(120),[[0,0]])
})
test('A higher saving rate, a one-time shock and faster wear have different paths',()=>{
 const original=solowPath(townBase),{saving,loss,wear}=solowCases
 assert.equal(original.output,5)
 assert.equal(solowPath(loss).rows[0].y,4)
 assert.equal(solowPath(loss).output,original.output)
 assert.ok(solowPath(loss).rows[0].net>0)
 assert.ok(Math.abs(solowPath(wear).output-3)<1e-8)
 assert.ok(solowPath(wear).rows[0].net<0)
 const plan=solowPath(saving)
 assert.equal(plan.rows[0].y,original.rows[0].y)
 assert.ok(plan.rows[0].c<original.rows[0].c)
 assert.ok(plan.rows[0].growth>plan.rows[80].growth)
 assert.ok(plan.rows[80].y>plan.rows[0].y)
 assert.ok(plan.output>plan.rows[80].y)
})
test('Population comparison changes only labor growth, so capital can rise despite dilution',()=>{
 const original=populationReference(hiringPlan)
 assert.deepEqual(original,{...hiringPlan,n:0})
 const [a,b]=growthModel(hiringPlan,1).series
 assert.ok(Math.abs(b.K/a.K-1.01)<1e-9)
 assert.equal(b.L/a.L,1.03)
 assert.ok(b.k<a.k&&b.perWorker<a.perWorker)
 const start=solowPath(hiringPlan).rows[0]
 assert.equal(start.nextPerWorker,b.k)
 assert.ok(start.growth<0&&start.net<0)
 assert.ok(Math.abs(solowPath({s:50,k0:4,delta:10,n:0}).steadyC-2.5)<1e-8)
 assert.ok(growthModel(original,1).k>a.k)
})
test('Both modules serve the five bilingual transfer questions with a diagnosis for each choice',()=>{
 for(const [id,quiz] of [['micro-strategy',strategyQuiz],['solow',solowQuiz]]){
  assert.deepEqual(modules[id].quiz,quiz)
  assert.equal(new Set(quiz.map(q=>q.id)).size,5)
  for(const q of quiz){
   assert.equal(q.options.length,4)
   assert.equal(q.pitfalls.length,4)
   assert.deepEqual(q.pitfalls[q.answer],q.why)
   for(const field of [q.q,...q.options,...q.pitfalls,q.source]){
    assert.ok(field.zh&&field.en)
    assert.doesNotMatch(field.en,/[一-鿿]/)
   }
  }
 }
})
test('Story numbers reproduce the Cournot and Solow workbench results',()=>{
 const {kind,params}=micro.lab
 const {points}=solveMicro(kind,params)
 assert.deepEqual(points.map(pt=>pt.slice(0,2)),[[10,25],[20,20]])
 const profit=q=>(params.a-2*(q+25)-params.cost)*q
 assert.deepEqual([profit(10),profit(15)],[500,600])
 const plan=macro.lab.params
 const before=growthModel({...plan,s:macro.lab.reference})
 assert.equal(before.steady,plan.k0)
 assert.equal(growthModel(plan,1).k,26)
 assert.equal(Math.sqrt(growthModel(plan).steady).toFixed(2),'8.33')
})
test('Tutor gets only the current question, student reasoning, evidence and key',async()=>{
 const state={...blankResponse(),initial:{option:0,reason:'只算了第一家'},privateNote:'not part of the request'}
 const payload=reviewPrompt(micro,state,translateEnglish,true)
 const data=JSON.parse(payload.messages[0].content)
 assert.equal(data.studentReason,state.initial.reason)
 assert.equal(data.answer,translateEnglish(micro.options[micro.answer]))
 assert.equal(data.evidence.length,micro.reveal.length)
 const reply=await requestModel({apiKey:'dummy-for-local-tests',provider:'deepseek',model:'deepseek-flash'},payload,undefined,async(_,request)=>{
  assert.doesNotMatch(request.body,/dummy-for-local-tests|not part of the request/)
  return {ok:true,json:async()=>({choices:[{message:{content:'Review the second shop.'}}]})}
 })
 assert.equal(reply,'Review the second shop.')
})
