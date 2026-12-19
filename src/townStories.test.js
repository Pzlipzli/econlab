import {corporateUnits} from './corporateUnits.js'
import {corporateExperiments} from './corporateModels.js'
import {investmentUnits} from './investmentUnits.js'
import {investmentExperiments} from './investmentModels.js'
import {internationalExperiments} from './internationalModels.js'
import {internationalUnits} from './internationalUnits.js'
import {moneyExperiments} from './moneyModels.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {townStories} from './townStories.js'
import {townPeople} from './testTownData.js'
import {townInteriors} from './townInteriors.js'
import {createTownRun,recordTownTask,auditTownAccounts,depositBalance,townAccounts} from './testTownLedger.js'
import {personFinance,firmFinance} from './townCalibration.js'
import {townStoryChecks} from './townStoryChecks.js'
test('every real-work story has valid existing people, places and aligned concept checks',()=>{
 assert.equal(Object.keys(townStories).length,31+internationalUnits.length+investmentUnits.length+corporateUnits.length)
 for(const [id,s]of Object.entries(townStories)){assert.ok(townPeople.some(p=>p.id===s.hero));assert.ok(s.steps.length>=4);assert.equal(townStoryChecks[id].length,2);for(const st of s.steps){assert.ok(townInteriors.some(r=>r.id===st.place));assert.ok(st.choices.some(c=>c.ok));for(const l of st.lines)assert.ok(townPeople.some(p=>p.id===l.speaker),l.speaker)}}
})
test('all valid branches settle once, preserve counterparty claims and reset independently',()=>{
 let paths=0
 for(const [id,s]of Object.entries(townStories)){
  function visit(run,i){if(i===s.steps.length){assert.equal(run.records.length,s.steps.length);paths++;return}for(const c of s.steps[i].choices.filter(c=>c.ok)){const before=JSON.stringify(run);const event={id:`${id}-${i}`,title:s.steps[i].title,result:c.result,choice:c.label,payments:c.payments};const next=recordTownTask(run,event);assert.equal(JSON.stringify(run),before);auditTownAccounts(next.accounts);assert.deepEqual(recordTownTask(next,event),next);assert.equal(Object.values(next.accounts).reduce((n,a)=>n+(a.assets.find(r=>r[0]==='银行存款')?.[1]||0),0),Object.values(createTownRun({international:!!s.international}).accounts).reduce((n,a)=>n+(a.assets.find(r=>r[0]==='银行存款')?.[1]||0),0)+next.journal.reduce((n,j)=>n+(j.kind==='loan'?j.value*100:['repayment','fx-import'].includes(j.kind)?-j.value*100:0),0));visit(next,i+1)}}visit(createTownRun({international:!!s.international}),0)
 }
 assert.equal(paths,31+internationalUnits.length+investmentUnits.length+corporateUnits.length)
 assert.equal(depositBalance(createTownRun().accounts,'Eric'),1000)
})
test('invalid or unaffordable transfers roll back without changing the original snapshot',()=>{
 const run=createTownRun(),snapshot=JSON.stringify(run)
 for(const payment of [{from:'Eric',to:'Maya',value:1001},{from:'Eric',to:'Eric',value:10},{from:'Eric',to:'Maya',value:-1},{from:'Eric',to:'Maple Bakery',value:100,kind:'equipment',cost:999999}])assert.throws(()=>recordTownTask(run,{id:'bad',payments:[payment]}))
 assert.equal(JSON.stringify(run),snapshot)
})
test('wages, rent, purchases and tuition produce the exact consumer budget and separate pensions',()=>{
 let run=createTownRun();for(const [i,s]of townStories.consumption.steps.entries()){const c=s.choices.find(c=>c.ok);run=recordTownTask(run,{id:String(i),payments:c.payments})}
 assert.equal(depositBalance(run.accounts,'Eric'),840)
 assert.equal(run.accounts.Eric.assets.find(r=>r[0]==='养老金权益')[1],100000)
 assert.equal(depositBalance(run.accounts,'Maple Bakery'),35000-1400)
 assert.equal(depositBalance(run.accounts,'Creek Homes'),200000+310)
})
test('calibration keeps all residents and firms covered; official missing margins stay missing',()=>{
 assert.equal(Object.keys(personFinance).length,32)
 for(const p of townPeople){assert.equal(personFinance[p.id].annual,52*personFinance[p.id].weekly);assert.ok(personFinance[p.id].incomeBasis)}
 for(const id of ['Noah’s Repairs','Greenfield Farm','Oak Clinic','Creek Homes'])assert.equal(firmFinance[id].grossMargin,null)
 assert.equal(firmFinance['Maple Bakery'].grossMargin,.58)
})

test('story visitors never stand inside furniture or walls',async()=>{
 const {storyRoom}=await import('./townStoryScene.js')
 for(const story of Object.values(townStories))for(const st of story.steps){const r=storyRoom(story,st);assert.ok(r.actors.some(a=>a.id===story.hero));for(const a of r.actors.filter(a=>a.activity==='处理当前工作'))for(const p of a.route)for(const [x,y,w,h]of [...r.objects.filter(o=>!o.asset.startsWith('rug-')).map(o=>[o.x,o.y,o.w,o.h]),...r.walls])assert.ok(!(p.x+5>x&&p.x-5<x+w&&p.y>y&&p.y-28<y+h),`${st.place}: ${a.id}`)}
})

test('each story judgment has one supported answer, three distinct misconceptions and diagnostic feedback',()=>{
 const slots=new Set()
 for(const [id,story] of Object.entries(townStories))for(const [i,step] of story.steps.entries()){
  assert.ok(step.question?.endsWith('？'),`${id}-${i}: explicit question`)
  assert.equal(step.choices.length,4,`${id}-${i}`)
  assert.equal(step.choices.filter(c=>c.ok).length,1,`${id}-${i}: no preference graded as a fact`)
  assert.equal(new Set(step.choices.map(c=>c.label)).size,4)
  slots.add(step.choices.findIndex(c=>c.ok))
  for(const c of step.choices){assert.ok(c.result.trim().length>0);if(!c.ok)assert.deepEqual(c.payments,[],`${id}-${i}: distractors never transfer money`)}
 }
 assert.equal(slots.size,4)
})
test('breakfast record preserves price and quantity, and comparison questions use the correct baselines',()=>{
 const correct=(id,i)=>townStories[id].steps[i].choices.find(c=>c.ok)
 assert.match(correct('data',0).label,/20份 × 11元＝220元/)
 assert.equal(correct('data',0).payments[0].value,20*11)
 assert.ok(Math.abs((460-450)/450*100-2.2)<.05)
 assert.match(townStories.data.steps.find(s=>s.id==='data-original-2').choices.find(c=>c.ok).label,/2.2%/)
 assert.match(correct('inflation',3).label,/5%/)
 assert.match(correct('consumption',3).label,new RegExp(String(1790-150-800)))
})


test('workbench topics map to playable encounters with evidence and a supported judgment',async()=>{
 const {storyWorkbenchAlignment}=await import('./townStoryAlignment.js')
 const counts={data:3,income:3,labor:3,solow:3,technology:4,fluctuations:3,inflation:3,dynamics:3,consumption:4,investment:4,stabilization:3}
 for(const [id,units]of Object.entries(storyWorkbenchAlignment)){assert.equal(units.length,counts[id]??moneyExperiments[id]?.length??internationalExperiments[id]?.length??investmentExperiments[id]?.length??corporateExperiments[id]?.length);const steps=townStories[id].steps;assert.equal(new Set(steps.map(s=>s.id)).size,steps.length);for(const [label,ids]of units){assert.ok(ids.length,label);for(const key of ids){const step=steps.find(s=>s.id===key);assert.ok(step,`${id}: ${key}`);assert.ok(step.preparation?.length>20);assert.ok(step.documents.length);assert.ok(step.lines.length);assert.ok(step.question)}}}
})
test('employment story preserves the adult cohort and distinguishes leaving the labor force from finding work',()=>{
 const get=id=>townStories.data.steps.find(s=>s.id===id).choices.find(c=>c.ok)
 assert.match(get('data-employment-count').label,/14.29%/);assert.match(get('data-employment-count').label,/70%/)
 assert.match(get('data-employment-exit').label,/7.69%/);assert.match(get('data-employment-exit').label,/65%/)
 assert.equal(60+5+35,100);assert.ok(Math.abs(5/65*100-7.69)<.005)
 const i=townStories.data.steps.findIndex(s=>s.id==='data-employment-count');assert.ok(i>=4,'new statistics remains reachable beyond the old four-task limit')
})
