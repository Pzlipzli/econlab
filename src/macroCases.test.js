import test from 'node:test'
import assert from 'node:assert/strict'
import {macroCases,macroCase,caseValues} from './macroCases.js'
import {advancedLabConfig} from './advancedLabContent.js'
import {configs} from './classicModels.js'
import {modules} from './moduleContent.js'
import {translateEnglish} from './english.js'
import {townStories} from './townStories.js'
import {withReasoning,reasoningGoal,reasoningTitle} from './predictions/storyReasoning.js'
import {createTownRun,recordTownTask} from './testTownLedger.js'
import {gameChapters} from './bankGame.js'
import {storyJobs} from './storyTasks.js'
import {islm} from './predictions/macro-islm.js'

const cleanEnglish=x=>{
 assert.ok(x?.trim())
 assert.doesNotMatch(translateEnglish(x),/[一-鿿]/,x)
}
const checkLab=(id,lab)=>{
 assert.equal(lab.kind,id)
 const d=macroCases[id][lab.step]
 assert.equal(lab.tab,d.tab)
 assert.ok(d.plans.some(plan=>JSON.stringify(plan.params)===JSON.stringify(lab.params)))
}
test('27 comparisons have 106 independent, labeled, usable presets',()=>{
 const tabs=Object.values(macroCases).flat()
 assert.equal(tabs.length,27)
 assert.equal(tabs.flatMap(t=>t.plans).length,106)
 for(const {kind,step,tab,plans,question} of tabs){
  cleanEnglish(tab)
  cleanEnglish(question)
  assert.equal(new Set(plans.map(p=>JSON.stringify(p.params))).size,plans.length)
  const controls=advancedLabConfig[kind]?.controls[step]??(kind==='islm'?configs.islm.params:[])
  for(const [i,{label,params}] of plans.entries()){
   cleanEnglish(label)
   const copy=macroCase(kind,step,i)
   assert.deepEqual(copy.params,params)
   assert.notEqual(copy.params,params)
   for(const {key,min,max,step:tick} of controls){
    const n=(params[key]-min)/(kind==='islm'?0.1:tick)
    assert.ok(params[key]>=min&&params[key]<=max&&Math.abs(n-Math.round(n))<1e-6,kind+' '+key)
   }
   for(const period of [0,1,kind==='technology'?80:12]){
    const {metrics}=caseValues(kind,step,params,period)
    assert.ok(metrics.length>=2)
    for(const {label,value} of metrics){
     cleanEnglish(label)
     if(typeof value==='string')cleanEnglish(value)
     else assert.ok(Number.isFinite(value),kind+' '+step+' '+label)
    }
   }
  }
 }
})
test('41 town predictions preserve actual payments even if the learner is unsure',()=>{
 const cash={technology:[200],fluctuations:[800,200],inflation:[],dynamics:[],consumption:[1100,300,310,150,800],investment:[3000],stabilization:[]}
 let n=0
 for(const [id,values] of Object.entries(cash)){
  let run=createTownRun()
  const original=townStories[id],story=withReasoning(id,original)
  assert.equal(story.steps.length,original.steps.length)
  for(const [i,s] of story.steps.entries()){
   const old=original.steps[i]
   assert.equal(s.place,old.place)
   assert.equal(s.at,old.at)
   checkLab(id,s.prompt.lab)
   const payments=s.choices.find(c=>c.ok).payments
   assert.deepEqual(payments,old.choices.find(c=>c.ok).payments)
   run=recordTownTask(run,{id:s.id,title:s.title,choice:s.prompt.options.at(-1),result:s.prompt.logic,payments})
   n++
  }
  assert.deepEqual(run.journal.map(item=>item.value),values,id)
 }
 assert.equal(n,41)
})
test('Bank judgments align with all three scripts and keep the customer and the quote together',()=>{
 const visited=[]
 cleanEnglish(reasoningTitle('islm'))
 cleanEnglish(reasoningGoal('islm'))
 for(const key of ['intro','fiscal','monetary'])for(const {id,at} of storyJobs[key].tasks){
  const p=islm.scenes[key+'.'+id]
  visited.push(key+'.'+id)
  checkLab('islm',p.lab)
  for(const lines of [p.opening,p.reveal]){
   assert.equal(lines.length,1)
   assert.equal(lines[0].speaker,gameChapters[key][at].speaker)
   cleanEnglish(lines[0].text)
  }
  for(const s of [p.title,p.context,p.question,p.logic,...p.options])cleanEnglish(s)
  assert.ok(p.options[p.answer]&&p.answer<3)
  assert.equal(new Set(p.options).size,4)
  assert.notEqual(p.opening[0].text,p.reveal[0].text)
 }
 assert.equal(visited.length,10)
 assert.deepEqual(visited.sort(),Object.keys(islm.scenes).sort())
})
test('Every macro exercise has bilingual feedback for each choice and review covers every experiment',()=>{
 for(const [id,tabs] of Object.entries(macroCases)){
  const quiz=modules[id].quiz
  assert.equal(quiz.length,5)
  assert.deepEqual(new Set(quiz.map(q=>q.reviewLab.step)),new Set(tabs.map(t=>t.step)))
  for(const q of quiz){
   checkLab(id,q.reviewLab)
   assert.ok(q.options[q.answer])
   assert.equal(new Set(q.options.map(x=>x.en)).size,4)
   assert.equal(new Set(q.pitfalls.map(x=>x.zh)).size,4)
   for(const x of [q.q,q.source,...q.options,...q.pitfalls,q.why]){
    assert.ok(x.zh.trim()&&x.en.trim())
    assert.doesNotMatch(x.en,/[一-鿿]/)
   }
  }
 }
})
const values=(id,step,i,t=0)=>caseValues(id,step,macroCase(id,step,i).params,t).metrics.map(x=>x.value)
test('The policy comparison separates crowding out from an offsetting monetary response',()=>{
 assert.deepEqual([0,1,2,3].map(i=>values('islm',2,i)),[
  [200,5,90,50],[220,6,102,40],[225,4,105,60],[245,5,117,50]
 ])
 assert.deepEqual([1,2].map(i=>values('islm',0,i)[0]),[20,12])
})
test('The model evidence distinguishes levels, changes, expectations and lags',()=>{
 const path=values('technology',0,0,20)
 assert.ok(Math.abs(path[2]-2.5)<1e-8&&path[3]>2.5)
 assert.equal(values('fluctuations',2,1)[3],6)
 assert.ok(Math.abs(values('fluctuations',1,2)[0]-100)<1e-8)
 assert.deepEqual([1,2,3].map(i=>values('inflation',1,i)[2]),[6,6,6])
 assert.ok(values('inflation',2,1)[3]<values('inflation',2,0)[3])
 assert.ok(values('dynamics',0,1,1)[0]>100&&values('dynamics',0,1,2)[0]<100)
 assert.deepEqual([1,2,3].map(i=>values('consumption',2,i).at(-1)),[15,20,10])
 assert.deepEqual(values('investment',3,3).slice(0,1),values('investment',3,0).slice(0,1))
 assert.deepEqual([0,1,2,3].map(i=>values('stabilization',0,i).at(-1)),['否','是','否','是'])
})
