import test from 'node:test'
import assert from 'node:assert/strict'
import {investmentCase,investmentCases,investmentResults} from './investmentCases.js'
import {investmentExperiments,solveInvestment,investmentStoryState} from './investmentModels.js'
import {investmentChapters} from './predictions/investmentChapters.js'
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
 const t=investmentCases[id][lab.step]
 assert.equal(lab.kind,id)
 assert.equal(lab.tab,t.tab)
 assert.ok(t.plans.some(p=>JSON.stringify(p.params)===JSON.stringify(lab.params)),id+' '+t.tab)
}

test('All 32 investment predictions retain their speaker or object, dates and places and target the matching experiment',()=>{
 let count=0
 for(const [id,c] of Object.entries(investmentChapters)){
  const original=townStories[id],story=withReasoning(id,original)
  assert.equal(c.scenes.length,original.steps.length)
  assert.equal(new Set(c.scenes.map(s=>s.lab.step)).size,investmentCases[id].length,id)
  for(const [i,step] of story.steps.entries()){
   const old=original.steps[i],p=step.prompt
   assert.equal(step.at,old.at)
   assert.equal(step.place,old.place)
   assert.deepEqual(taskTarget(story,step),taskTarget(original,old))
   assert.deepEqual(step.documents,[{title:p.title,body:p.context}])
   assert.ok(investmentExperiments[id][p.lab.step].beats.includes(i),id+' '+i)
   linked(id,p.lab)
   assert.deepEqual(investmentStoryState(id,i),{index:p.lab.step,params:p.lab.params})
   assert.equal(captureResponse(p,{...blankResponse(),option:0,reason:'  '}),null)
   const r=captureResponse(p,{...blankResponse(),option:3,reason:' my hypothesis '})
   assert.deepEqual(r.initial,{option:3,reason:'my hypothesis'})
   assert.equal(captureResponse(p,r),null)
   count++
  }
 }
 assert.equal(count,32)
})

test('Choosing unsure settles only the existing bond resale',()=>{
 const postings={'invest-assets':[2000]}
 for(const id in investmentChapters){
  let state=createTownRun()
  for(const step of withReasoning(id,townStories[id]).steps){
   const payments=step.choices.find(c=>c.ok).payments
   state=recordTownTask(state,{id:step.id,title:step.title,choice:step.prompt.options.at(-1),result:step.prompt.logic,payments})
  }
  assert.deepEqual(state.journal.map(j=>j.value),postings[id]??[],id)
  assert.ok(auditTownAccounts(state.accounts))
 }
})

test('24 investment experiments and 96 distinct presets produce comparable rows in both languages',()=>{
 let count=0
 for(const [id,tabs] of Object.entries(investmentCases))for(const {kind,step,plans,question,tab} of tabs){
  const {controls}=investmentExperiments[id][step]
  english(question);english(tab)
  assert.equal(new Set(plans.map(p=>JSON.stringify(p.params))).size,plans.length)
  assert.ok(plans.length>=3)
  const labels=investmentResults(kind,plans[0].params).metrics.map(m=>m.label)
  assert.ok(labels.length>=2,kind)
  for(const [i,{params,label}] of plans.entries()){
   english(label)
   const copy=investmentCase(id,step,i)
   assert.notEqual(copy.params,params)
   for(const c of controls){
    const n=(params[c.key]-c.min)/c.step
    assert.ok(params[c.key]>=c.min&&params[c.key]<=c.max,kind+' '+c.key)
    close(n,Math.round(n))
    english(c.label)
    if(c.options)english(c.options[params[c.key]])
   }
   const {metrics}=investmentResults(kind,params)
   assert.deepEqual(metrics.map(m=>m.label),labels)
   for(const m of metrics){
    english(m.label)
    if(typeof m.value==='string')english(m.value)
    else assert.ok(Number.isFinite(m.value))
   }
   const theory=workbenchTheory(id+':'+step,params,solveInvestment(kind,params))
   english(theory.brief)
   count++
  }
 }
 assert.equal(Object.values(investmentCases).flat().length,24)
 assert.equal(count,96)
})

test('The 40 assembled exercises carry bilingual distractor diagnoses and review every experiment',()=>{
 const questions=new Set()
 for(const [id,tabs] of Object.entries(investmentCases)){
  const {quiz}=modules[id]
  assert.equal(quiz.length,5)
  assert.equal(new Set(quiz.map(q=>q.reviewLab.step)).size,tabs.length,id)
  for(const [i,q] of quiz.entries()){
   assert.equal(q.level,i+1)
   linked(id,q.reviewLab)
   assert.ok(tabs[q.reviewLab.step] && investmentExperiments[id][q.reviewLab.step].beats.includes(q.beat))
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
 assert.equal(questions.size,40)
})

function compare(chapter,step){
 const {kind,plans}=investmentCases['invest-'+chapter][step]
 return plans.map(({params})=>Object.fromEntries(
  investmentResults(kind,params).metrics.map(m=>[m.label,m.value])
 ))
}

test('Only a new issue funds the issuer and the limit order leaves part of the order open',()=>{
 const trades=compare('assets',1)
 assert.deepEqual(trades.map(t=>t['原持有人收到']),[2000,0,4000,0])
 assert.deepEqual(trades.map(t=>t['政府债务增加']),[0,2000,0,4000])
 for(const t of trades)assert.equal(t['政府债务增加'],t['发行人收到'])
 const [market,limit,thin]=compare('assets',2)
 assert.equal(market['已支付'],3020)
 assert.equal(limit['已支付'],2000)
 assert.equal(thin['未成交'],10)
 assert.equal(limit['未成交'],10)
})

test('Changing correlation preserves the mean and changing diversifiable risk preserves CAPM compensation',()=>{
 const [,path]=compare('risk',0)
 close(path['一年预期收益'],0)
 close(path['指定先好后坏的两年终值'],96)
 const [aligned,uncorrelated,opposite]=compare('risk',1)
 close(aligned['组合预期收益'],uncorrelated['组合预期收益'])
 close(uncorrelated['组合标准差'],Math.sqrt(125))
 close(opposite['组合标准差'],5)
 const [before,after]=compare('pricing',0)
 close(before['CAPM要求收益'],after['CAPM要求收益'])
 assert.ok(after['总标准差']>before['总标准差'])
 assert.deepEqual(compare('pricing',1).map(m=>m['模型要求收益']),[9,9,7,8])
})

test('Executable event dates share the clock with the chart, entry marker and sale marker',()=>{
 const {plans,kind}=investmentCases['invest-emh'][2]
 const {axes}=investmentExperiments['invest-emh'][2]
 for(const {params} of plans){
  const {points,series}=solveInvestment(kind,params)
  assert.equal(series[0].points[0][0],axes.minX)
  assert.deepEqual(points.map(p=>p[0]),[0,params.buy,6])
  for(const [x,y] of points)assert.ok(series[0].points.some(([t,p])=>x===t&&y===p))
 }
 const returns=compare('emh',2).map(m=>m['持有毛收益'])
 close(returns[0],0)
 close(returns[1],100*(110/102-1))
 close(returns[2],0)
 assert.ok(returns[3]<0)
})

test('Margin and benchmark changes alter conclusions without changing the underlying observation',()=>{
 const [,binding,relaxed]=compare('behavior',2)
 close(binding['权益比例'],16)
 close(binding['权益比例'],relaxed['权益比例'])
 assert.notEqual(binding['维持要求'],relaxed['维持要求'])
 const joint=compare('evidence',0)
 assert.deepEqual(joint.map(m=>m['观察到的样本平均']),[12,12,12,12])
 assert.deepEqual(joint.map(m=>m['模型残差']),[3,1,0,-1])
 const [,fresh,survivors]=compare('evidence',1)
 close(fresh['合成企业样本平均'],0)
 close(survivors['合成企业样本平均'],15)
})

test('A larger yield change increases duration error and convexity improves each estimate',()=>{
 const duration=compare('bonds',1)
 for(const m of duration){
  assert.ok(m['久期估价误差']<0)
  assert.ok(Math.abs(m['加入凸性后的误差'])<Math.abs(m['久期估价误差']))
 }
 assert.ok(Math.abs(duration[2]['久期估价误差'])>Math.abs(duration[0]['久期估价误差']))
 assert.deepEqual(compare('bonds',2).map(m=>m['支出覆盖']),['精确匹配','再投资风险','需提前卖出','金额不同'])
})

test('Invalid growth never produces a quote, and larger earnings need not fund distributions',()=>{
 assert.deepEqual(compare('equity',0).map(m=>m['模型估值']),[80,'不适用','不适用',800])
 const [reported,normalized]=compare('equity',1)
 assert.ok(reported['当前价格减参考价']<0&&normalized['当前价格减参考价']>0)
 const [base,,,expansion]=compare('equity',2)
 close(base['股权自由现金流'],50)
 close(expansion['股权自由现金流'],-30)
})
