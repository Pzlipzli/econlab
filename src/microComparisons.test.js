import test from 'node:test'
import assert from 'node:assert/strict'
import {comparisons,storyCase} from './microComparisons.js'
import {microExperiments,solveMicro,initialMicro} from './microModels.js'
import {microChapters} from './predictions/microChapters.js'
import {withReasoning} from './predictions/storyReasoning.js'
import {townStories} from './townStories.js'
import {createTownRun,recordTownTask} from './testTownLedger.js'
import {modules} from './moduleContent.js'
import {translateEnglish} from './english.js'
import {fields} from './catalog.js'

const english=s=>assert.doesNotMatch(translateEnglish(s),/[一-鿿]/,s)
const solve=(kind,i=0)=>solveMicro(kind,storyCase(kind,i).params)
const values=(kind,i=0)=>solve(kind,i).metrics.map(m=>+m.value.toFixed(2))
test('All guided tabs use four independent, legal, bilingual comparisons',()=>{
 assert.equal(Object.keys(comparisons).length,19)
 for(const [kind,{id,question,plans,tab}] of Object.entries(comparisons)){
  const i=microExperiments[id].findIndex(t=>t.kind===kind)
  const initial=initialMicro(id,i)
  assert.deepEqual(plans[0].params,initial)
  assert.equal(new Set(plans.map(p=>JSON.stringify(p.params))).size,4)
  english(tab);english(question)
  for(const [j,plan] of plans.entries()){
   english(plan.label)
   const {params}=storyCase(kind,j)
   assert.notEqual(params,plan.params)
   assert.deepEqual(Object.keys(params),Object.keys(initial))
   for(const {key,min,max,step} of microExperiments[id][i].controls){
    const n=(params[key]-min)/step
    assert.ok(params[key]>=min&&params[key]<=max&&Math.abs(n-Math.round(n))<1e-6,kind+key)
   }
   assert.ok(solve(kind,j).metrics.every(m=>Number.isFinite(m.value)))
  }
 }
})
test('A choice never books a hypothetical transaction or changes an accepted order',()=>{
 const payments={market:[120],choice:[48,60],production:[],competition:[2000],pricing:[],work:[120],risk:[],public:[800],allocation:[]}
 for(const [id,chapter] of Object.entries(microChapters)){
  const original=townStories[id],story=withReasoning(id,original)
  const card=fields.flatMap(f=>f.models).find(m=>m.id===id)
  assert.equal(story.title,card.name.zh)
  assert.equal(story.goal,card.question.zh)
  assert.equal(story.steps.length,4)
  let run=createTownRun()
  for(const [i,s] of story.steps.entries()){
   const p=chapter.scenes[i]
   assert.equal(s.prompt,p)
   assert.equal(comparisons[p.lab.kind].id,id)
   for(const k of ['id','place','at','choices'])assert.deepEqual(s[k],original.steps[i][k])
   assert.equal(s.documents[0].body,p.context)
   assert.equal(s.preparation,p.question)
   assert.equal(s.lines,p.opening)
   run=recordTownTask(run,{id:s.id,title:s.title,choice:p.options.at(-1),result:p.logic,payments:s.choices.find(c=>c.ok).payments})
  }
  assert.deepEqual(run.journal.map(e=>e.value),payments[id.slice(6)])
 }
})
test('All 45 reviews lead back to the right subject and explain each alternative in both languages',()=>{
 for(const id of Object.keys(microChapters)){
  const {quiz,takeaway}=modules[id]
  assert.equal(new Set(quiz.map(q=>q.id)).size,5)
  for(const q of quiz){
   assert.equal(comparisons[q.reviewLab.kind].id,id)
   assert.equal(q.pitfalls.length,4)
   assert.deepEqual(q.pitfalls[q.answer],q.why)
   for(const k of ['en','zh']){
    assert.equal(new Set(q.options.map(o=>o[k])).size,4)
    assert.equal(new Set(q.pitfalls.map(o=>o[k])).size,4)
   }
   for(const field of [q.q,...q.options,...q.pitfalls,q.source,takeaway]){
    assert.ok(field.zh&&field.en)
    assert.doesNotMatch(field.en,/[一-鿿]/)
   }
  }
 }
})
test('Numerical claims in story reveals follow the lab models',()=>{
 assert.deepEqual(values('market',1),[12,40])
 assert.deepEqual(values('market',2),[12,20])
 assert.deepEqual(values('market',3),[13.33,26.67])
 assert.equal(values('elasticity',2)[1],160)
 assert.deepEqual(values('choice',1),[5,12,120])
 assert.deepEqual(values('compensation'),[12,-.5,-.5])
 assert.deepEqual(values('production',2),[100,10,25])
 assert.equal(values('production',3)[0],135)
 assert.deepEqual(values('inputs',1),[4,4,640])
 assert.deepEqual(values('inputs',3).slice(0,2),values('inputs').slice(0,2))
 assert.deepEqual(values('shutdown',1),[-1000,-1600,600])
 assert.deepEqual(values('policy',3).slice(0,4),[40,16,16,80])
 assert.deepEqual(values('policy',1).slice(0,3),[60,14,10])
 assert.deepEqual(values('monopoly',1),[120,640,12,100])
 assert.deepEqual(values('monopoly',3).slice(2),[8,120])
 assert.equal(values('tariff',2)[2],0)
 assert.deepEqual(values('work',2),[3,2,2,80])
 assert.deepEqual(values('laborMarket',1),[70,25])
 assert.deepEqual(values('laborMarket',2),[70,15])
 assert.equal(values('risk')[1],952.97)
 assert.equal(values('risk',3)[2],0)
 assert.deepEqual(values('care',1),[225,100,450])
 assert.deepEqual(values('externality',1),[15,15,300,300])
 assert.deepEqual(values('commons',3),[400,400,90,30])
 assert.equal(solve('allocation',2).pareto,false)
 assert.equal(solve('allocation',3).pareto,true)
 assert.ok(solve('feedback',2).p1>solve('feedback',2).partial)
 assert.equal(values('framing',2)[2],120)
})
