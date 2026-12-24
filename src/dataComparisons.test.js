import test from 'node:test'
import assert from 'node:assert/strict'
import {dataCases,dataCase} from './dataComparisons.js'
import {reportModel} from './dataChapter.js'
import {withReasoning} from './predictions/storyReasoning.js'
import {modules} from './moduleContent.js'
import {townStories} from './townStories.js'
import {createTownRun,recordTownTask} from './testTownLedger.js'
import {translateEnglish} from './english.js'

const read=(step,i)=>reportModel(dataCase(step,i).params)
test('The three report tabs compare independent samples and use translated labels',()=>{
 for(const [step,{plans,tab,question}] of dataCases.entries()){
  assert.equal(new Set(plans.map(p=>JSON.stringify(p.params))).size,4)
  for(const s of [tab,question,...plans.map(p=>p.label)])assert.doesNotMatch(translateEnglish(s),/[一-鿿]/)
  for(const [i,plan] of plans.entries()){
   const {params}=dataCase(step,i)
   assert.notEqual(plan.params,params)
   assert.deepEqual(plan.params,params)
   const m=read(step,i)
   assert.ok(m.delivered>=0&&m.delivered<=50&&m.exit+m.hire<=10)
   assert.ok(m.breadP>=5&&m.breadP<=12&&m.breadQ>=0&&m.breadQ<=80)
   assert.ok(m.teaP>=5&&m.teaP<=25&&m.repairQ>=0&&m.repairQ<=4)
   assert.equal(m.c+m.g+m.i,m.nominal)
   assert.equal(m.e+m.u+m.outside,100)
  }
 }
})
test('Equal nominal amounts and equal unemployment counts need different corroborating evidence',()=>{
 const price=read(1,1),quantity=read(1,2),tea=read(1,3)
 assert.deepEqual([price.nominal,quantity.nominal,price.real,quantity.real],[680,680,480,560])
 assert.equal(tea.deflator,read(1,0).deflator)
 assert.ok(tea.cpi>read(1,0).cpi)
 assert.equal(read(0,0).i+100,read(0,1).i)
 assert.equal(read(0,0).g-100,read(0,1).g)
 for(const i of [1,2,3]){
  const m=read(2,i)
  assert.equal(m.u,5)
  assert.ok(m.unemployment<8)
 }
 assert.deepEqual([1,2,3].map(i=>read(2,i).participation),[65,70,67])
 assert.deepEqual([1,2,3].map(i=>read(2,i).e),[60,65,62])
})
test('Only the original order enters the journal across the eight report prompts',()=>{
 const original=townStories.data,story=withReasoning('data',original)
 let run=createTownRun()
 assert.equal(story.steps.length,8)
 for(const [i,s] of story.steps.entries()){
  for(const k of ['id','place','at','choices'])assert.deepEqual(s[k],original.steps[i][k])
  const p=s.prompt,{step,params,kind}=p.lab
  assert.equal(kind,'data')
  assert.ok(dataCases[step].plans.some(plan=>JSON.stringify(plan.params)===JSON.stringify(params)))
  assert.equal(s.documents[0].body,p.context)
  assert.equal(s.preparation,p.question)
  run=recordTownTask(run,{id:s.id,title:s.title,choice:p.options.at(-1),result:p.logic,payments:s.choices.find(c=>c.ok).payments})
 }
 assert.deepEqual(run.journal.map(e=>e.value),[220])
})
test('The final five report exercises give four distinct diagnoses and a topic-specific review',()=>{
 const {quiz}=modules.data
 assert.equal(new Set(quiz.map(q=>q.id)).size,5)
 for(const [i,q] of quiz.entries()){
  assert.deepEqual(q.reviewLab,dataCase([0,0,1,1,2][i]))
  assert.deepEqual(q.pitfalls[q.answer],q.why)
  for(const k of ['en','zh']){
   assert.equal(new Set(q.options.map(o=>o[k])).size,4)
   assert.equal(new Set(q.pitfalls.map(o=>o[k])).size,4)
  }
  for(const field of [q.q,...q.options,...q.pitfalls,q.source]){
   assert.ok(field.zh&&field.en)
   assert.doesNotMatch(field.en,/[一-鿿]/)
  }
 }
})
