import test from 'node:test'
import assert from 'node:assert/strict'
import {internationalCase,internationalCases,internationalResults} from './internationalCases.js'
import {internationalExperiments,solveInternational,internationalStoryState} from './internationalModels.js'
import {internationalChapters} from './predictions/internationalChapters.js'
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
 const t=internationalCases[id][lab.step]
 assert.equal(lab.kind,id)
 assert.equal(lab.tab,t.tab)
 assert.ok(t.plans.some(p=>JSON.stringify(p.params)===JSON.stringify(lab.params)),id+' '+t.tab)
}

test('All 48 international predictions retain their speaker or object, dates and places and target the matching experiment',()=>{
 let count=0
 for(const [id,c] of Object.entries(internationalChapters)){
  const original=townStories[id],story=withReasoning(id,original)
  assert.equal(c.scenes.length,original.steps.length)
  assert.equal(new Set(c.scenes.map(s=>s.lab.step)).size,internationalCases[id].length,id)
  for(const [i,step] of story.steps.entries()){
   const old=original.steps[i],p=step.prompt
   assert.equal(step.at,old.at)
   assert.equal(step.place,old.place)
   assert.deepEqual(taskTarget(story,step),taskTarget(original,old))
   assert.deepEqual(step.documents,[{title:p.title,body:p.context}])
   assert.ok(internationalExperiments[id][p.lab.step].beats.includes(i),id+' '+i)
   linked(id,p.lab)
   assert.deepEqual(internationalStoryState(id,i),{index:p.lab.step,params:p.lab.params})
   assert.equal(captureResponse(p,{...blankResponse(),option:0,reason:'  '}),null)
   const r=captureResponse(p,{...blankResponse(),option:3,reason:' my hypothesis '})
   assert.deepEqual(r.initial,{option:3,reason:'my hypothesis'})
   assert.equal(captureResponse(p,r),null)
   count++
  }
 }
 assert.equal(count,48)
})

test('Choosing unsure settles only the two goods deliveries and the FX invoice',()=>{
 const postings={'intl-13':[1200,1200],'intl-14':[1200]}
 for(const id in internationalChapters){
  let state=createTownRun({international:true})
  for(const step of withReasoning(id,townStories[id]).steps){
   const payments=step.choices.find(c=>c.ok).payments
   state=recordTownTask(state,{id:step.id,title:step.title,choice:step.prompt.options.at(-1),result:step.prompt.logic,payments})
  }
  assert.deepEqual(state.journal.map(j=>j.value),postings[id]??[],id)
  assert.ok(auditTownAccounts(state.accounts))
 }
})

test('25 international experiments and 102 distinct presets produce comparable rows in both languages',()=>{
 let count=0
 for(const [id,tabs] of Object.entries(internationalCases))for(const {kind,step,plans,question,tab} of tabs){
  const {controls}=internationalExperiments[id][step]
  english(question);english(tab)
  assert.equal(new Set(plans.map(p=>JSON.stringify(p.params))).size,plans.length)
  assert.ok(plans.length>=3)
  const labels=internationalResults(kind,plans[0].params).metrics.map(m=>m.label)
  assert.ok(labels.length>=2,kind)
  for(const [i,{params,label}] of plans.entries()){
   english(label)
   const copy=internationalCase(id,step,i)
   assert.notEqual(copy.params,params)
   for(const c of controls){
    const n=(params[c.key]-c.min)/c.step
    assert.ok(params[c.key]>=c.min&&params[c.key]<=c.max,kind+' '+c.key)
    close(n,Math.round(n))
    english(c.label)
    if(c.options)english(c.options[params[c.key]])
   }
   const {metrics}=internationalResults(kind,params)
   assert.deepEqual(metrics.map(m=>m.label),labels)
   for(const m of metrics){
    english(m.label)
    if(typeof m.value==='string')english(m.value)
    else assert.ok(Number.isFinite(m.value))
   }
   const theory=workbenchTheory(id+':'+step,params,solveInternational(kind,params))
   english(theory.brief)
   count++
  }
 }
 assert.equal(Object.values(internationalCases).flat().length,25)
 assert.equal(count,102)
})

test('The 55 assembled exercises carry bilingual distractor diagnoses and review every experiment',()=>{
 const questions=new Set()
 for(const [id,tabs] of Object.entries(internationalCases)){
  const {quiz}=modules[id]
  assert.equal(quiz.length,5)
  assert.equal(new Set(quiz.map(q=>q.reviewLab.step)).size,tabs.length,id)
  for(const [i,q] of quiz.entries()){
   assert.equal(q.level,i+1)
   linked(id,q.reviewLab)
   assert.ok(tabs[q.reviewLab.step] && internationalExperiments[id][q.reviewLab.step].beats.includes(q.beat))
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
 assert.equal(questions.size,55)
})

const values=(id,step,i)=>{
 const {params}=internationalCase(id,step,i)
 const {kind}=internationalCases[id][step]
 return Object.fromEntries(internationalResults(kind,params).metrics.map(m=>[m.label,m.value]))
}

test('Net external entries distinguish a gross loan from a gift, and currency matching offsets only direct translation',()=>{
 const gross=i=>{
  const m=values('intl-13',0,i)
  return [m['对外资产变动'],m['对外负债变动'],m.CA]
 }
 assert.deepEqual(gross(0),[0,-1200,1200])
 assert.deepEqual(gross(1),[0,1200,-1200])
 assert.deepEqual(gross(2),[10000,10000,0])
 assert.deepEqual(gross(3),[1200,0,1200])
 for(const i of [1,3]){
  const now=values('intl-22',0,i),before=values('intl-22',0,i-1)
  close(now['相对 E=1.2 的净值变化'],now['净资产']-before['净资产'])
  close(now['净资产']-before['净资产'],i===1?-24000:0)
 }
 const rescue=values('intl-22',1,2),defer=values('intl-22',1,3)
 for(const [m,newDebt,oldDebt] of [[rescue,20,0],[defer,0,20]]){
  assert.equal(m['付款缺口'],0)
  assert.equal(m['新增借款实际提款'],newDebt)
  assert.equal(m['展期本金仍待偿还'],oldDebt)
 }
})

test('The same fiscal purchase can have full, partial or no offset through the exchange rate',()=>{
 const check=(m,nx,y)=>{
  close(m['自主支出变动'],10)
  close(m['汇率引起的净出口变动'],nx)
  close(m['产出 Y'],y)
  close(y,100+10+nx)
 }
 check(values('mf',0,1),-10,100)
 check(values('mf',0,3),0,110)
 check(values('intl-17',1,2),-10/6,100+50/6)
 check(values('intl-17',1,3),-10,100)
 close(values('mf',0,3)['最终余额减计划余额'],10)
 close(values('mf',0,4)['最终余额减计划余额'],-20)
 const orders=values('intl-17',0,1),expectations=values('intl-17',0,2)
 assert.ok(orders['当前 E']>1&&expectations['当前 E']>1)
 assert.ok(orders['产出 Y']<100&&expectations['产出 Y']>100)
})

test('A change in expectations can reverse a yield effect. Retail pass-through alone leaves border trade unchanged',()=>{
 const quote=i=>values('intl-14',1,i)['均衡 E']
 assert.ok(quote(1)>quote(0)&&quote(2)<quote(0))
 close(quote(3),quote(0))
 const full=values('intl-17',2,0),half=values('intl-17',2,3)
 close(half['进口零售价变化'],full['进口零售价变化']/2)
 for(const label of ['刚贬值时贸易收支变化','充分调整后的近似变化'])close(full[label],half[label])
 for(const i of [0,1,2])close(values('intl-17',2,i)['充分调整后的近似变化'],[10,-10,0][i])
})
