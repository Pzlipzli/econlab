import test from 'node:test'
import assert from 'node:assert/strict'
import {moneyCase,moneyCases,moneyResults} from './moneyCases.js'
import {moneyExperiments,solveMoney} from './moneyModels.js'
import {moneyChapters} from './predictions/moneyChapters.js'
import {modules} from './moduleContent.js'
import {townStories} from './townStories.js'
import {withReasoning,blankResponse,captureResponse} from './predictions/storyReasoning.js'
import {translateEnglish} from './english.js'
import {workbenchTheory} from './workbenchTheory.js'
import {taskTarget} from './townTaskMovement.js'
import {createTownRun,recordTownTask,auditTownAccounts} from './testTownLedger.js'

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' vs '+b)
const english=s=>{
 assert.ok(s?.trim())
 assert.doesNotMatch(translateEnglish(s),/[一-鿿]/,s)
}
function linked(id,lab){
 const t=moneyCases[id][lab.step]
 assert.equal(lab.kind,id)
 assert.equal(lab.tab,t.tab)
 assert.ok(t.plans.some(p=>JSON.stringify(p.params)===JSON.stringify(lab.params)),id+' '+t.tab)
}

test('All 45 money predictions retain their speaker or object, dates and places and target the matching experiment',()=>{
 let count=0
 for(const [id,c] of Object.entries(moneyChapters)){
  const original=townStories[id],story=withReasoning(id,original)
  assert.equal(c.scenes.length,original.steps.length)
  assert.equal(new Set(c.scenes.map(s=>s.lab.step)).size,moneyCases[id].length,id)
  for(const [i,step] of story.steps.entries()){
   const old=original.steps[i],p=step.prompt
   assert.equal(step.at,old.at)
   assert.equal(step.place,old.place)
   assert.deepEqual(taskTarget(story,step),taskTarget(original,old))
   assert.deepEqual(step.documents,[{title:p.title,body:p.context}])
   assert.ok(moneyExperiments[id][p.lab.step].beats.includes(i),id+' '+i)
   linked(id,p.lab)
   assert.equal(captureResponse(p,{...blankResponse(),option:0,reason:'  '}),null)
   const r=captureResponse(p,{...blankResponse(),option:3,reason:' my hypothesis '})
   assert.deepEqual(r.initial,{option:3,reason:'my hypothesis'})
   assert.equal(captureResponse(p,r),null)
   count++
  }
 }
 assert.equal(count,45)
})

test('Choosing unsure settles only actual orders, loans, repayments and intraday funding',()=>{
 const postings={'money-system':[20],'money-intermediation':[6000],'money-creation':[10000,8000,2000,20000,20000]}
 for(const id in moneyChapters){
  let state=createTownRun()
  for(const step of withReasoning(id,townStories[id]).steps){
   const payments=step.choices.find(c=>c.ok).payments
   state=recordTownTask(state,{id:step.id,title:step.title,choice:step.prompt.options.at(-1),result:step.prompt.logic,payments})
  }
  assert.deepEqual(state.journal.map(j=>j.value),postings[id]??[],id)
  assert.ok(auditTownAccounts(state.accounts))
 }
})

test('29 money experiments and 116 distinct presets produce comparable rows in both languages',()=>{
 let count=0
 for(const [id,tabs] of Object.entries(moneyCases))for(const {kind,step,plans,question,tab} of tabs){
  const {controls}=moneyExperiments[id][step]
  english(question);english(tab)
  assert.equal(new Set(plans.map(p=>JSON.stringify(p.params))).size,4)
  const labels=moneyResults(kind,plans[0].params).metrics.map(m=>m.label)
  assert.ok(labels.length>=2,kind)
  for(const [i,{params,label}] of plans.entries()){
   english(label)
   const copy=moneyCase(id,step,i)
   assert.notEqual(copy.params,params)
   for(const c of controls){
    const n=(params[c.key]-c.min)/c.step
    assert.ok(params[c.key]>=c.min&&params[c.key]<=c.max,kind+' '+c.key)
    close(n,Math.round(n))
    english(c.label)
    if(c.options)english(c.options[params[c.key]])
   }
   const {metrics}=moneyResults(kind,params)
   assert.deepEqual(metrics.map(m=>m.label),labels)
   for(const m of metrics){
    english(m.label)
    if(typeof m.value==='string')english(m.value)
    else assert.ok(Number.isFinite(m.value))
   }
   const theory=workbenchTheory(id+':'+step,params,solveMoney(kind,params))
   english(theory.brief)
   count++
  }
 }
 assert.equal(Object.values(moneyCases).flat().length,29)
 assert.equal(count,116)
})

test('The 50 assembled exercises carry bilingual distractor diagnoses and review every experiment',()=>{
 const questions=new Set()
 for(const [id,tabs] of Object.entries(moneyCases)){
  const {quiz}=modules[id]
  assert.equal(quiz.length,5)
  assert.equal(new Set(quiz.map(q=>q.reviewLab.step)).size,tabs.length,id)
  for(const [i,q] of quiz.entries()){
   assert.equal(q.level,i+1)
   linked(id,q.reviewLab)
   assert.equal(new Set(q.options.map(o=>o.en)).size,4)
   assert.equal(new Set(q.pitfalls.map(o=>o.zh)).size,4)
   assert.deepEqual(q.pitfalls[q.answer],q.why)
   assert.ok(q.source.zh.includes(q.reviewLab.tab))
   for(const field of [q.topic,q.q,q.source,q.why,...q.options,...q.pitfalls]){
    assert.ok(field.zh.trim()&&field.en.trim())
    assert.doesNotMatch(field.en,/[一-鿿]/)
   }
   questions.add(q.id)
  }
 }
 assert.equal(questions.size,50)
})

test('Changing only the destination redistributes reserves for an interbank payment and never for a transfer within A',()=>{
 const at=(i,override={})=>solveMoney('settlement',{...moneyCase('money-creation',0,i).params,...override})
 const inside=at(1),between=at(2)
 for(const r of [inside,between]){
  close(r.audit.deposits,19);close(r.audit.reserves,4)
  close(r.audit.borrower,0.2);close(r.audit.paid,0.8)
 }
 close(inside.banks[0].assets[0][1],2)
 close(between.banks[0].assets[0][1],1.2)
 close(between.banks[1].assets[0][1],2.8)
 assert.equal(at(1,{loan:4,pay:100}).audit.blocked,false)
 assert.equal(at(2,{loan:4,pay:100}).audit.blocked,true)
 close(at(3).audit.deposits,18.8)
 close(at(3).audit.repaid,0.2)
 for(const i of [1,2])for(const stage of [0,1,2,3])for(const loan of [0,1,4]){
  const r=at(i,{stage,loan,pay:100,repay:1,funding:0.4})
  for(const b of r.banks){
   const total=items=>items.reduce((sum,[,v])=>sum+v,0)
   close(total(b.assets),total(b.liabilities)+b.equity)
  }
  close(r.audit.deposits,18+r.audit.newLoan-r.audit.repaid)
  close(r.audit.reserves,4+r.audit.funding)
 }
})
test('Contrasts isolate prices, quantities, information, solvency, expectations and policy channels',()=>{
 const results=(id,step,i)=>{const p=moneyCase('money-'+id,step,i);return moneyResults(moneyCases[p.kind][step].kind,p.params).metrics.map(m=>m.value)}
 assert.ok(results('bonds',1,1)[2]<0&&results('bonds',1,2)[2]>0)
 assert.deepEqual([1,2].map(i=>results('rates',0,i).slice(0,2)),[[25,85],[15,85]])
 assert.equal(results('rates',2,0)[2],results('rates',2,1)[2])
 assert.deepEqual([1,2].map(i=>results('intermediation',0,i)[0]),[-50,100])
 assert.deepEqual([1,2,3].map(i=>results('intermediation',1,i)[1]),['是','否','是'])
 assert.deepEqual(results('management',0,3).slice(0,3),[0,-2,40])
 close(results('management',2,2)[2],0)
 close(results('regulation',0,1)[2],2)
 assert.deepEqual([1,2,3].map(i=>results('demand',2,i)[1]),[4,2,2])
 assert.deepEqual(results('central-bank',1,2),['是','否','是'])
 assert.deepEqual([0,1,2].map(i=>results('creation',1,i)[0]),[0,1,0])
 assert.equal(results('creation',3,3)[2],'不能推算')
 assert.deepEqual([0,1,2].map(i=>results('policy',1,i)[0]),[6,7,7])
})
