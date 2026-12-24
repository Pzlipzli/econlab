import test from 'node:test'
import assert from 'node:assert/strict'
import {longRunCases,longRunCase} from './longRunComparisons.js'
import {incomeModel,laborModel,incomeBase,laborBase} from './longRunModels.js'
import {withReasoning} from './predictions/storyReasoning.js'
import {townStories} from './townStories.js'
import {createTownRun,recordTownTask} from './testTownLedger.js'
import {modules} from './moduleContent.js'
import {translateEnglish} from './english.js'

const ranges={
 K:[60,160,1],L:[60,160,1],A:[8,12,.1],T:[100,300,1],G:[100,300,1],I0:[320,420,10],
 s:[0,10,.5],f:[0,60,1],U0:[0,300,10],w:[0,9,.5]
}
const controls={income:[['K','L','A'],['G','T'],['G','T','I0']],labor:[['s','f','U0'],['s','f','U0'],['w']]}
const english=s=>assert.doesNotMatch(translateEnglish(s),/[一-鿿]/,s)
test('Six income and employment experiments have self-contained, reachable bilingual cases',()=>{
 for(const [id,items] of Object.entries(longRunCases)){
  const initial=id==='income'?incomeBase:laborBase
  assert.equal(items.length,3)
  for(const [step,{tab,question,plans}] of items.entries()){
   english(tab);english(question)
   assert.deepEqual(plans[0].params,initial)
   assert.equal(new Set(plans.map(p=>JSON.stringify(p.params))).size,4)
   for(const [i,{label,params}] of plans.entries()){
    english(label)
    const item=longRunCase(id,step,i)
    assert.notEqual(item.params,params)
    assert.deepEqual(item.params,params)
    assert.deepEqual(Object.keys(params),Object.keys(initial))
    for(const [k,v] of Object.entries(params)){
     if(v===initial[k])continue
     assert.ok(controls[id][step].includes(k))
     const [lo,hi,delta]=ranges[k],n=(v-lo)/delta
     assert.ok(v>=lo&&v<=hi&&Math.abs(n-Math.round(n))<1e-6)
    }
   }
  }
 }
})
test('Twelve story prompts keep the original settlements, clock and places and link to the right experiment',()=>{
 for(const [id,payments] of Object.entries({income:[110,800,200],labor:[]})){
  const original=townStories[id],story=withReasoning(id,original)
  assert.equal(story.steps.length,6)
  let run=createTownRun()
  for(const [i,s] of story.steps.entries()){
   const p=s.prompt,{kind,step,params}=p.lab
   assert.equal(kind,id)
   assert.ok(longRunCases[id][step].plans.some(plan=>JSON.stringify(plan.params)===JSON.stringify(params)))
   for(const k of ['id','place','at','choices'])assert.deepEqual(s[k],original.steps[i][k])
   assert.equal(s.documents[0].body,p.context)
   assert.equal(s.preparation,p.question)
   assert.equal(s.lines,p.opening)
   run=recordTownTask(run,{id:s.id,title:s.title,choice:p.options.at(-1),result:p.logic,payments:s.choices.find(c=>c.ok).payments})
  }
  assert.deepEqual(run.journal.map(e=>e.value),payments)
 }
})
test('Income and unemployment transfer feedback and review tabs match all ten exercises',()=>{
 for(const [id,steps] of Object.entries({income:[0,1,2,2,1],labor:[1,0,1,2,1]})){
  const {quiz}=modules[id]
  assert.equal(new Set(quiz.map(q=>q.id)).size,5)
  for(const [i,q] of quiz.entries()){
   assert.deepEqual(q.reviewLab,longRunCase(id,steps[i]))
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
 }
})
test('Resource uses add up and identical rates can mask different quantities of investment',()=>{
 const model=(step,i)=>incomeModel(longRunCase('income',step,i).params)
 const base=model(0,0),tax=model(1,2),spending=model(2,1),demand=model(2,2)
 const round=(...numbers)=>numbers.map(Math.round)
 assert.deepEqual(round(base.C,base.privateSaving,base.publicSaving,base.r),[580,220,0,5])
 assert.deepEqual(round(model(0,1).Y,model(0,2).Y,model(0,3).Y),[1029,1100,1200])
 assert.deepEqual(round(tax.privateSaving-base.privateSaving,tax.S-base.S),[40,-60])
 assert.deepEqual(round(spending.r,demand.r,spending.I,demand.I),[10,10,120,220])
 for(const {plans} of longRunCases.income)for(const {params} of plans){
  const {Y,C,G,I,S}=incomeModel(params)
  assert.ok(Math.abs(Y-C-G-I)<1e-6)
  assert.equal(S,I)
 }
})
test('Monthly flows use both starting stocks, and a new steady state takes time',()=>{
 const model=(step,i,month=0)=>laborModel(longRunCase('labor',step,i).params,month)
 const start=model(0,0),fast=model(0,1),search=model(1,1,1)
 assert.deepEqual([start.hires,start.separations,fast.hires,fast.separations],[18,18,36,36])
 assert.deepEqual([model(0,0,1).U,model(0,1,1).U,model(0,2,1).U,model(0,2,1).steady],[100,100,100,null])
 assert.deepEqual([search.U,search.steady,model(0,3,1).U,model(2,2).gap],[80,50,98,40])
 assert.ok(Math.abs(model(1,1,60).U-50)<1e-6)
})
