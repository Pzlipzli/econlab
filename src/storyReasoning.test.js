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

test('Only the two selected chapters change, with a playable bilingual prompt at each stop',()=>{
 for(const [id,original] of Object.entries(townStories)){
  const story=chapter(id)
  if(!ids.includes(id)){assert.equal(story,original);continue}
  assert.equal(story.steps.length,original.steps.length+1)
  assert.equal(new Set(story.steps.map(s=>s.id)).size,story.steps.length)
  assert.ok(!original.steps[0].prompt)
  for(const [i,s] of story.steps.entries()){
   const p=s.prompt
   assert.equal(taskTarget(story,s).kind,'person')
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
test('Coupon decisions reveal the payoff comparisons in order and match the matrix lab',()=>{
 const [one,both,equilibrium]=chapter('micro-strategy').steps.slice(1,4).map(s=>s.prompt)
 const visible=p=>[p.title,p.context,p.question,...p.opening.map(l=>l.text)].join(' ')
 for(const p of [one,both,equilibrium]){
  for(const text of [visible(p),translateEnglish(p.context)])assert.doesNotMatch(text,/500|250/)
  assert.match(p.reveal.map(l=>l.text).join(' '),/250/)
 }
 assert.doesNotMatch(visible(one),/100|125/)
 assert.match(one.logic,/100/)
 assert.match(one.reveal.at(-1).text,/125/)
 assert.match(both.logic,/300.*250/)
 assert.match(equilibrium.logic,/纳什均衡/)
 const {kind,params}=equilibrium.lab
 const {matrix}=solveMicro(kind,params)
 assert.deepEqual(matrix.map(row=>row.map(cell=>cell.pay)),[
  [[80*5,80*5],[50*5,125*4]],[[125*4,50*5],[300,300]]
 ])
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
