import test from 'node:test'
import assert from 'node:assert/strict'
import {fields} from './catalog.js'
import {townStories} from './townStories.js'
import {storyJobs} from './storyTasks.js'
import {createTownRun,recordTownTask,auditTownAccounts} from './testTownLedger.js'
import {translateEnglish} from './english.js'
import {bank,experiments,decision,settlement} from './predictions/index.js'
import {pair,format,options,correct,question} from './predictions/experiment.js'
import {bridgeLines,cues} from './predictions/dialogue.js'
import {reasons} from './predictions/reasons.js'
import {appendStoryEntry,rewindStoryEntry} from './storyHistory.js'
const all=[...Object.values(experiments).flat(),...Object.values(bank).flatMap(Object.values)]
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,`${x} ≠ ${y}`)
test('Every catalog story and both IS–LM branches use authored experiments',()=>{
 assert.deepEqual(fields.flatMap(f=>f.models.map(m=>m.id)).sort(),[...Object.keys(experiments),'islm'].sort())
 for(const [id,story] of Object.entries(townStories))assert.equal(experiments[id].length,story.steps.length,id)
 for(const chapter of ['intro','fiscal','monetary'])assert.deepEqual(Object.keys(bank[chapter]),storyJobs[chapter].tasks.map(t=>t.id))
 const steps=Object.values(townStories).flatMap(t=>t.steps)
 for(const id of Object.keys(cues)){
  const original=steps.find(s=>s.id===id)
  assert.ok(original,id)
  const dialogue=bridgeLines(id,original.lines)
  assert.deepEqual(dialogue.map(l=>l.speaker),original.lines.map(l=>l.speaker))
  assert.equal(translateEnglish(dialogue.at(-1).text),cues[id][1])
 }
 for(const reason of Object.values(reasons))assert.ok(all.some(s=>s.reason===reason),reason)
 assert.equal(all.length,269)
})
test('All slider ticks, case switches and forecast keys have valid, bilingual outputs',()=>{
 for(const s of all){
  assert.ok(Number.isSafeInteger(s.count)&&s.count>0,s.control)
  const answers=s.metrics.map((m,k)=>correct(s,k))
  const prediction=decision(s,answers)
  assert.equal(prediction.correct,true)
  assert.throws(()=>decision(s,[]))
  const captions=[prediction.answerEn,question(s,true),prediction.feedbackEn||'']
  for(const [k,m] of s.metrics.entries()){
   const choices=options(s,k,true)
   assert.equal(new Set(choices.map(c=>c.label)).size,choices.length)
   assert.ok(choices.some(row=>row.key===answers[k]))
   const wrong=answers.slice()
   wrong[k]=choices.find(row=>row.key!==answers[k]).key
   assert.equal(decision(s,wrong).correct,false)
   captions.push(pair(m,true),...choices.map(o=>o.label))
  }
  for(let i=0;i<=s.count;i++){
   const output=s.read(i)
   assert.equal(output.length,s.metrics.length,s.control)
   assert.ok(output.every(v=>s.qualitative?typeof v==='string':Number.isFinite(v)),s.control)
   if(i===0||i===s.count)captions.push(format(s.value(i),s.control,true),...output.map((v,k)=>format(v,s.metrics[k],true)))
   if(s.graph){
    const [x,y]=s.graph.point(output)
    const [x1,x2,y1,y2]=s.graph.domain
    assert.ok(x>=x1&&x<=x2&&y>=y1&&y<=y2)
    for(const line of s.graph.curves(x,s.value(i)))near(line,y)
   }
  }
  assert.doesNotMatch(captions.join(' '),/[\u3400-\u9fff]|undefined|NaN/)
 }
})
test('Every receipt keeps the original business event even for a wrong prediction and after replay',()=>{
 for(const [id,story] of Object.entries(townStories)){
  let run=createTownRun({international:!!story.international})
  for(const [i,step] of story.steps.entries()){
   const s=experiments[id][i]
   const guess=s.metrics.map((m,k)=>options(s,k).find(o=>o.key!==correct(s,k)).key)
   const original=step.choices.find(c=>c.ok)
   const before=JSON.stringify(run)
   const {event,history}=settlement(step,id,i,guess)
   assert.equal(history.correct,false)
   assert.ok(history.answer&&history.text&&history.feedback)
   assert.deepEqual(event.payments,original.payments)
   assert.equal(JSON.stringify(run),before)
   const next=recordTownTask(run,event)
   assert.equal(recordTownTask(next,event),next)
   assert.equal(auditTownAccounts(next.accounts),true)
   const replay=rewindStoryEntry(appendStoryEntry([],{...history,kind:'choice',snapshot:{run}}),0)
   assert.deepEqual(recordTownTask(replay.entry.snapshot.run,event),next)
   run=next
  }
 }
})
test('Independent checks of story amounts in all six fields',()=>{
 const cases=[
  ['micro-competition',3,-2000,2000],['micro-market',2,180,120],['micro-choice',3,108,12],['micro-production',0,100,10],
  ['data',0,220,20],['data',6,500/65,65],['income',5,120,120],
  ['money-creation',2,-2000,68000],['money-management',2,4000,-3000],
  ['mf',2,120,1.5],['intl-17',0,90,1.05],['intl-22',0,72000,28000],
  ['corp-17',1,80000,4000],['corp-12',0,9,11000/1.09-10000],
  ['invest-assets',2,20,10],['invest-risk',2,Math.sqrt(125),10]
 ]
 for(const [id,i,...amounts] of cases){
  const s=experiments[id][i]
  amounts.forEach((amount,k)=>near(s.read(s.count)[k],amount))
 }
 for(const [s,expected] of [[bank.intro.maya,-50],[bank.monetary.oven,50],[bank.fiscal.reprice,-50]])near(s.read(s.count)[1],expected)
})
