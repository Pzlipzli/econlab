import {longRunChapters} from './longRunChapters.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {storyJobs,taskState,validateTask,canAdvanceStory} from './storyTasks.js'
import {gameChapters,reachedEvents} from './bankGame.js'
import {reportLines,reportReachedEvents} from './reportGame.js'
import {replayLedger} from './settlementInfra.js'
const solution=t=>Object.fromEntries(t.fields.map(f=>[f.id,f.answer]))
test('each job has unique ordered checkpoints on real lines, valid evidence and answers',()=>{for(const [chapter,job] of Object.entries(storyJobs)){const lines=longRunChapters[chapter]?.lines||(chapter==='data'?reportLines:gameChapters[chapter]);assert.equal(new Set(job.tasks.map(t=>t.id)).size,job.tasks.length);let at=-1;for(const t of job.tasks){assert.ok(t.at>at&&t.at<lines.length-1);at=t.at;assert.ok(t.documents.length);assert.ok(validateTask(t,solution(t),t.documents.map(d=>d.id)).ok);for(const f of t.fields)if(f.type==='select')assert.ok(f.options.includes(f.answer))}}})
test('evidence and numeric accuracy are required; errors are actionable and zero/empty cannot sneak through',()=>{const t=storyJobs.data.tasks[0],values=solution(t);assert.equal(validateTask(t,values,[]).ok,false);for(const v of ['',undefined,null,'Infinity',NaN,500,400.01])assert.equal(validateTask(t,{...values,amount:v},['order','receipt']).ok,false);assert.ok(validateTask(t,{...values,amount:'400.00'},['order','receipt']).ok);assert.equal(validateTask(t,{...values,recipient:'Maya · 个人'},['order','receipt']).ok,false)})
test('unaccepted work, autoplay, later checkpoints and completed replay obey one progression rule',()=>{let done={};assert.equal(canAdvanceStory('data',0,done,false),false);assert.equal(canAdvanceStory('data',0,done,true),true);for(const t of storyJobs.data.tasks){assert.equal(taskState('data',t.at,done).due.id,t.id);assert.equal(canAdvanceStory('data',t.at,done,true),false);done={...done,[t.id]:{values:solution(t)}};}assert.equal(taskState('data',25,done).done,5);assert.equal(canAdvanceStory('data',25,done,true),true);assert.equal(canAdvanceStory('data',2,{},true),false)})
test('approved work uses the shared ledger and never books a future transfer before its checkpoint',()=>{for(const chapter of Object.keys(storyJobs)){const reached=longRunChapters[chapter]?()=>[]:chapter==='data'?reportReachedEvents:reachedEvents;const ledgerChapter=longRunChapters[chapter]?'intro':chapter;for(const t of storyJobs[chapter].tasks){const before=replayLedger(reached(chapter,t.at),ledgerChapter),after=replayLedger(reached(chapter,t.at+1),ledgerChapter);assert.deepEqual(replayLedger(reached(chapter,t.at+1),ledgerChapter),after);if(t.id==='school'){assert.ok(!before.ids.includes('report-delivery'));assert.ok(after.ids.includes('report-delivery'))}if(t.id==='credit'){assert.ok(!before.ids.includes('loan'));assert.ok(after.ids.includes('loan'))}}}})
test('branch tasks are isolated and all four task books remain independently replayable',()=>{const done=Object.fromEntries(storyJobs.intro.tasks.map(t=>[t.id,{values:solution(t)}]));assert.equal(taskState('intro',21,done).done,3);assert.equal(taskState('fiscal',0,{}).done,0);assert.equal(taskState('monetary',0,{}).due.id,'purchase')})

test('work-order answers agree with ledger transfers, model totals and executable bond quotes',async()=>{
 const {reportTransfers}=await import('./reportLedger.js');
 const {reportModel}=await import('./dataChapter.js');
 const {bondTrade}=await import('./bondMarket.js');
 const {equipmentLoanPrincipal}=await import('./marketQuotes.js');
 const answer=(chapter,id,field)=>storyJobs[chapter].tasks.find(t=>t.id===id).fields.find(f=>f.id===field).answer;
 const m=reportModel();
 assert.equal(answer('data','school','amount')*100,reportTransfers['report-delivery'][0][2]);
 assert.equal(answer('data','output','total'),m.nominal);
 assert.equal(answer('data','prices','real'),m.real);
 assert.equal(answer('data','jobs','lf'),m.lf);
 assert.equal(answer('data','jobs','u'),Number(m.unemployment.toFixed(2)));
 assert.equal(answer('fiscal','bonds','proceeds'),bondTrade('fiscal').proceeds);
 assert.equal(answer('monetary','purchase','proceeds'),bondTrade('monetary').proceeds);
 assert.equal(answer('monetary','credit','cash'),equipmentLoanPrincipal);
})
