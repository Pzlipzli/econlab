import test from 'node:test'
import assert from 'node:assert/strict'
import {internationalUnits,internationalIds} from './internationalUnits.js'
import {internationalExperiments,initialInternational,solveInternational,internationalStoryState} from './internationalModels.js'
import {internationalModules} from './internationalQuiz.js'
import {createTownRun,recordTownTask,auditTownAccounts} from './testTownLedger.js'
import {roomById,roomRoute,roomFree,taskTarget,taskStreetRoute} from './townTaskMovement.js'
import {townPeople} from './testTownData.js'
import {parseRoute} from './catalog.js'
import {validateInternationalInput,runInternationalTutor} from '../server/internationalTutor.js'
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)
const val=(r,n)=>r.metrics[n].value
const finite=v=>{if(typeof v==='number')assert.ok(Number.isFinite(v));else if(v&&typeof v==='object')Object.values(v).forEach(finite)}
const amount=(run,id,label,side='assets')=>run.accounts[id][side].find(r=>r[0]===label)?.[1]||0

test('11 chapter modules have chronological scenes, complete experiment mappings and diagnostic exercises',()=>{
 assert.deepEqual(internationalUnits.map(u=>u.chapter),[13,14,15,16,'MF',17,18,19,20,21,22])
 for(const u of internationalUnits){assert.equal(parseRoute(`#/international/${u.id}/lab`).model,u.id);assert.equal(internationalModules[u.id].quiz.length,5);assert.ok(u.steps.length>=4)
  for(const [i,s]of u.steps.entries()){assert.equal(s.choices.filter(c=>c.ok).length,1);assert.equal(new Set(s.choices.map(c=>c.label)).size,4);if(i)assert.ok(s.at>=u.steps[i-1].at+30);const state=internationalStoryState(u.id,i),t=internationalExperiments[u.id][state.index];assert.ok(t.beats.includes(i));for(const c of t.controls){const v=state.params[c.key];assert.ok(v>=c.min&&v<=c.max,`${s.id}:${c.key}`);close((v-c.min)/c.step,Math.round((v-c.min)/c.step))}finite(solveInternational(t.kind,state.params))}
  for(const q of internationalModules[u.id].quiz){assert.equal(q.options.length,4);assert.equal(q.pitfalls.length,4);assert.ok(q.pitfalls.every(p=>p.zh.length));assert.ok(u.steps[q.beat])}
 }
})
test('Every new task has a reachable actor or object and uses the existing roads',()=>{
 for(const u of internationalUnits){let place=townPeople.find(p=>p.id===u.hero).work;for(const s of u.steps){const t=taskTarget(u,s),room=roomById(s.place),walking=t.kind==='person'?{...room,objects:[...room.objects,{x:t.point.x-7,y:t.point.y-4,w:14,h:8}]}:room;const route=roomRoute(walking,{x:240,y:316},t.stand);assert.ok(route.length);assert.ok(route.every(p=>roomFree(walking,p)));assert.ok(Math.hypot(route.at(-1).x-t.stand.x,route.at(-1).y-t.stand.y)<20,s.id);if(place!==s.place)assert.ok(taskStreetRoute(place,s.place).length>1);place=s.place}}
})
test('All experiment corners remain finite and accounting and equilibrium residuals vanish',()=>{
 for(const [id,tabs]of Object.entries(internationalExperiments))tabs.forEach((t,i)=>{const base=initialInternational(id,i),states=[base,{...base,...t.change},{...base,...t.edge}];for(let bits=0;bits<2**t.controls.length;bits++)states.push(Object.fromEntries(t.controls.map((c,n)=>[c.key,bits&(1<<n)?c.max:c.min])));for(const p of states){const r=solveInternational(t.kind,p);finite(r);if(r.series.length)assert.ok(t.axes);for(const b of r.banks){close(b.assets.reduce((n,v)=>n+v[1],0),b.liabilities.reduce((n,v)=>n+v[1],b.equity));assert.ok([...b.assets,...b.liabilities].every(v=>v[1]>=0))}if(['mf-policy','ddaa','duration','uip'].includes(t.kind))assert.ok(r.points[0][0]>0&&r.points[0][1]>=0&&r.points[0][0]<=t.axes.x&&r.points[0][1]<=t.axes.y,`${t.kind} equilibrium is in its valid plotted domain`);if(r.audit)for(const [k,v]of Object.entries(r.audit))if(k.endsWith('Residual'))close(v,0)}})
})
test('BOP signs, exact CIP and UIP and real exchange rates use one consistent convention',()=>{
 for(let transaction=0;transaction<4;transaction++){const r=solveInternational('bop',{transaction,amount:700});close(val(r,0),val(r,1));close(val(r,2),0)}
 close(val(solveInternational('bop',{transaction:0,amount:700}),1),700);close(val(solveInternational('bop',{transaction:1,amount:700}),1),-700)
 close(val(solveInternational('cip',{spot:2,domestic:10,foreignRate:0,future:1.8}),0),2.2)
 const uip=solveInternational('uip',{domestic:4,foreignRate:8,expected:1.5});close(val(uip,0),1.5*1.08/1.04);close(val(uip,1),val(uip,2))
 close(val(solveInternational('real-exchange',{exchange:1.5,domestic:150,foreign:100}),0),1)
})
test('MF preserves distinct fixed/floating effects and DD-AA does not reuse complete fiscal crowding out',()=>{
 const mf={regime:0,g:10,m:100,world:5};let r=solveInternational('mf-policy',mf);close(val(r,0),100);close(val(r,1),.75)
 r=solveInternational('mf-policy',{...mf,regime:1});close(val(r,0),110);close(val(r,1),1);close(val(r,2),110)
 r=solveInternational('mf-policy',{...mf,g:0,m:120});close(val(r,0),120);close(val(r,1),1.5)
 r=solveInternational('mf-policy',{...mf,g:0,m:120,regime:1});close(val(r,0),100);close(val(r,2),100)
 r=solveInternational('duration',{policy:1,permanent:0});assert.ok(val(r,0)>100);assert.ok(val(r,1)<1)
 r=solveInternational('duration',{policy:1,permanent:1});close(val(r,0),100);close(val(r,1),.75)
})
test('Overshooting depends on price adjustment and trade response depends on elasticities',()=>{
 let r=solveInternational('overshoot',{shock:20,time:0,flexible:0});close(val(r,0),1.2**1.5);close(val(r,1),1);assert.ok(val(r,0)>val(r,2))
 r=solveInternational('overshoot',{shock:20,time:0,flexible:1});close(val(r,0),1.2);close(val(r,1),1.2)
 const j=solveInternational('jcurve',{depreciation:20,elasticity:1.5,pass:50});close(val(j,0),-20);close(val(j,1),10);close(val(j,2),10)
 assert.ok(val(solveInternational('jcurve',{depreciation:20,elasticity:.5,pass:100}),1)<0)
})
test('Intervention, foreign liquidity and debt support cannot create free wealth or pay unavailable funds',()=>{
 close(val(solveInternational('intervention',{buy:20,sterilize:0}),0),20);close(val(solveInternational('intervention',{buy:20,sterilize:1}),0),0)
 const d=solveInternational('defend',{reserves:70,outflow:90,substitute:0});close(val(d,0),70);close(val(d,1),0);close(val(d,2),20)
 const b=solveInternational('bank-funding',{rollover:20,liquid:30,swap:60});close(val(b,1),50);close(val(b,2),0)
 const c=solveInternational('debt-crisis',{rollover:0,reserves:20,support:20,relief:0});close(val(c,1),0);close(val(c,2),20)
 close(val(solveInternational('mismatch',{exchange:1.8,hedge:0}),2),28000);close(val(solveInternational('mismatch',{exchange:1.8,hedge:40000}),2),100000)
})
test('Actual cross-border payments use atomic shared cents postings with mirrored foreign claims',()=>{
 const plain=JSON.stringify(createTownRun());for(const u of internationalUnits){let run=createTownRun({international:true});for(const s of u.steps){const c=s.choices.find(c=>c.ok),event={id:s.id,payments:c.payments};const before=JSON.stringify(run);const next=recordTownTask(run,event);assert.equal(JSON.stringify(run),before);assert.ok(auditTownAccounts(next.accounts));assert.equal(recordTownTask(next,event),next);run=next}if(u.id==='intl-13'){assert.equal(run.journal.length,2);close(amount(run,'Overseas Partner','银行存款'),10000000)}if(u.id==='intl-14'){assert.equal(run.journal.length,1);close(amount(run,'Maple Bank','境外往来存款'),9880000);close(amount(run,'Overseas Partner','境外银行存款'),12120000);close(amount(run,'Overseas Bank','对Maple Bank存款负债','liabilities'),9880000)}}assert.equal(JSON.stringify(createTownRun()),plain)
 const run=createTownRun({international:true}),before=JSON.stringify(run),payment=internationalUnits[1].steps[1].choices.find(c=>c.ok).payments[0];for(const change of [{value:1300},{rate:1.5},{foreign:NaN},{value:1200000,foreign:1000000},{cost:999999}])assert.throws(()=>recordTownTask(run,{id:'invalid',payments:[{...payment,...change}]}));assert.equal(JSON.stringify(run),before)
})
test('International tutor uses validated current computations and cannot execute payments',async()=>{
 const input={message:'为什么财政政策在两个模型不同？',context:{mode:'international',model:'mf',experiment:0,params:initialInternational('mf'),language:'zh'}};const data=validateInternationalInput(input);assert.throws(()=>validateInternationalInput({...input,context:{...input.context,params:{...input.context.params,m:NaN}}}));let payload;
 const result=await runInternationalTutor(data,{provider:'deepseek',model:'deepseek-chat',apiKey:'test'},async(url,request)=>{payload=JSON.parse(request.body);return new Response(JSON.stringify({choices:[{finish_reason:'stop',message:{content:JSON.stringify({answer:'需要先核对汇率预期与资本流动的假设。'})}}]}),{status:200})});assert.match(payload.messages[0].content,/Do not claim to change parameters, ledgers/);assert.match(result.answer,/预期/);assert.deepEqual(input.context.params,initialInternational('mf'))
})
