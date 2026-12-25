import test from 'node:test'
import assert from 'node:assert/strict'
import {corporateCase,corporateCases,corporateResults} from './corporateCases.js'
import {corporateExperiments,solveCorporate,corporateStoryState} from './corporateModels.js'
import {corporateChapters} from './predictions/corporateChapters.js'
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
 const t=corporateCases[id][lab.step]
 assert.equal(lab.kind,id)
 assert.equal(lab.tab,t.tab)
 assert.ok(t.plans.some(p=>JSON.stringify(p.params)===JSON.stringify(lab.params)),id+' '+t.tab)
}

test('All 28 corporate predictions retain their speaker or object, dates and places and target the matching experiment',()=>{
 let count=0
 for(const [id,c] of Object.entries(corporateChapters)){
  const original=townStories[id],story=withReasoning(id,original)
  assert.equal(c.scenes.length,original.steps.length)
  assert.equal(new Set(c.scenes.map(s=>s.lab.step)).size,corporateCases[id].length,id)
  for(const [i,step] of story.steps.entries()){
   const old=original.steps[i],p=step.prompt
   assert.equal(step.at,old.at)
   assert.equal(step.place,old.place)
   assert.deepEqual(taskTarget(story,step),taskTarget(original,old))
   assert.deepEqual(step.documents,[{title:p.title,body:p.context}])
   assert.ok(corporateExperiments[id][p.lab.step].beats.includes(i),id+' '+i)
   linked(id,p.lab)
   assert.deepEqual(corporateStoryState(id,i),{index:p.lab.step,params:p.lab.params})
   assert.equal(captureResponse(p,{...blankResponse(),option:0,reason:'  '}),null)
   const r=captureResponse(p,{...blankResponse(),option:3,reason:' my hypothesis '})
   assert.deepEqual(r.initial,{option:3,reason:'my hypothesis'})
   assert.equal(captureResponse(p,r),null)
   count++
  }
 }
 assert.equal(count,28)
})

test('Choosing unsure settles only the loan, mixer, bread and owner draw',()=>{
 const postings={'corp-statements':[5000,3000,2000],'corp-18':[1000]}
 for(const id in corporateChapters){
  let state=createTownRun()
  for(const step of withReasoning(id,townStories[id]).steps){
   const payments=step.choices.find(c=>c.ok).payments
   state=recordTownTask(state,{id:step.id,title:step.title,choice:step.prompt.options.at(-1),result:step.prompt.logic,payments})
  }
  assert.deepEqual(state.journal.map(j=>j.value),postings[id]??[],id)
  assert.ok(auditTownAccounts(state.accounts))
 }
})

test('19 corporate experiments and 77 distinct presets produce comparable rows in both languages',()=>{
 let count=0
 for(const [id,tabs] of Object.entries(corporateCases))for(const {kind,step,plans,question,tab} of tabs){
  const {controls}=corporateExperiments[id][step]
  english(question);english(tab)
  assert.equal(new Set(plans.map(p=>JSON.stringify(p.params))).size,plans.length)
  assert.ok(plans.length>=3)
  const labels=corporateResults(kind,plans[0].params).metrics.map(m=>m.label)
  assert.ok(labels.length>=2,kind)
  for(const [i,{params,label}] of plans.entries()){
   english(label)
   const copy=corporateCase(id,step,i)
   assert.notEqual(copy.params,params)
   for(const c of controls){
    const n=(params[c.key]-c.min)/c.step
    assert.ok(params[c.key]>=c.min&&params[c.key]<=c.max,kind+' '+c.key)
    close(n,Math.round(n))
    english(c.label)
    if(c.options)english(c.options[params[c.key]])
   }
   const {metrics}=corporateResults(kind,params)
   assert.deepEqual(metrics.map(m=>m.label),labels)
   for(const m of metrics){
    english(m.label)
    if(typeof m.value==='string')english(m.value)
    else assert.ok(Number.isFinite(m.value))
   }
   const theory=workbenchTheory(id+':'+step,params,solveCorporate(kind,params))
   english(theory.brief)
   count++
  }
 }
 assert.equal(Object.values(corporateCases).flat().length,19)
 assert.equal(count,77)
})

test('The 35 assembled exercises carry bilingual distractor diagnoses and review every experiment',()=>{
 const questions=new Set()
 for(const [id,tabs] of Object.entries(corporateCases)){
  const {quiz}=modules[id]
  assert.equal(quiz.length,5)
  assert.equal(new Set(quiz.map(q=>q.reviewLab.step)).size,tabs.length,id)
  for(const [i,q] of quiz.entries()){
   assert.equal(q.level,i+1)
   linked(id,q.reviewLab)
   assert.ok(tabs[q.reviewLab.step] && corporateExperiments[id][q.reviewLab.step].beats.includes(q.beat))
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
 assert.equal(questions.size,35)
})


function casesFor(id,step){
 const {plans,kind}=corporateCases['corp-'+id][step]
 return plans.map(({params})=>{
  const {audit}=solveCorporate(kind,params)
  const {metrics}=corporateResults(kind,params)
  return {params,audit,values:Object.fromEntries(metrics.map(({label,value})=>[label,value]))}
 })
}

test('Guarantees move personal exposure, and cash reconciles to the three receipts at each cut-off',()=>{
 const [company,guarantee,,,shortfall]=casesFor('forms',0)
 assert.equal(company.audit.personal,0)
 assert.equal(guarantee.audit.personal,10000)
 assert.equal(shortfall.audit.loss,10000)
 for(const {params:{stage},audit,values} of casesFor('statements',1)){
  const {profit,cfo,cfi,cff}=audit
  assert.equal(profit,stage===3?1000:0)
  assert.equal(cfo,stage===3?2000:0)
  assert.equal(cfi,stage>=2?-3000:0)
  assert.equal(cff,stage>=1?5000:0)
  assert.equal(values.期末现金,35000+cfo+cfi+cff)
  assert.equal(values.期末账面权益,80000+profit)
 }
})

test('Risk and inflation can reverse a decision. Identical WACCs have different causes',()=>{
 const [low,high,edge,improved]=casesFor(12,0).map(x=>x.values.项目净现值)
 assert.ok(low>0 && high<0 && improved>0)
 close(edge,0)
 for(const {values} of casesFor(12,1).slice(1))close(values.WACC,7.8)
 const {values,audit}=casesFor(12,2)[3]
 close(audit.pvReal,audit.pvNominal)
 assert.ok(values.正确NPV>0 && values.错配后的净现值<0)
})

test('Financing effects use the same tax base and value only usable tax shields',()=>{
 const [base,unlevered,more,taxed,taxedDebt]=casesFor(15,0).map(x=>x.audit)
 assert.ok(more.re>base.re && base.re>unlevered.re)
 close(more.wacc,unlevered.wacc)
 close(more.value,unlevered.value)
 close(taxedDebt.value-taxed.value,5000)
 close(taxedDebt.annualShield,250)
 assert.deepEqual(casesFor(15,1).map(x=>x.values.当前实际税盾),[125,250,250,0])
})

test('Incremental distress costs, debt overhang and risk shifting have distinct consequences',()=>{
 assert.deepEqual(casesFor(16,0).map(x=>x.values.模型企业价值),[103000,102000,104000,106000])
 const projects=casesFor(16,1)
 assert.deepEqual(projects[0].audit,{enterprise:500,shareholder:-1000,creditor:1500})
 assert.equal(projects[1].audit.shareholder,500)
 for(const {audit:a} of projects)close(a.enterprise,a.shareholder+a.creditor)
 for(const {audit:a} of casesFor(16,2)){
  close(a.safeE+a.safeD,10000)
  close(a.riskE+a.riskD,9000)
 }
})

test('APV, WACC and FTE agree net of matching outlays in every comparison column',()=>{
 const plans=casesFor(17,0)
 assert.deepEqual(plans.map(p=>p.audit.apv),[4000,-1000,-2000,6500,24000])
 for(const {params:p,audit:a,values} of plans){
  close(a.value-a.equity,p.debt)
  close(values.股东实际投入,p.investment-p.debt)
  close(a.fte-values.股东实际投入,a.apv)
  close(a.waccValue-p.investment,a.apv)
  for(const n of Object.values(values).slice(0,3))close(n,a.apv)
 }
})

test('A fair payout preserves total wealth for sellers and holders despite changes in cash and ownership',()=>{
 for(const amount of [0,5000,10000])for(const method of [0,1,2]){
  const a=solveCorporate('payout',{amount,method}).audit
  close(a.total,100000)
  close(a.shares*a.price+amount,100000)
  close(a.residentStock+a.residentCash,10000)
  close((a.shares-a.residentShares)*a.price+amount-a.residentCash,90000)
  close(a.residentCash,method===2?0:amount/10)
  close(a.residentShares/a.shares,method===2?100/(1000-amount/100):.1)
 }
})
