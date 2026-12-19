import test from 'node:test'
import assert from 'node:assert/strict'
import {moneyUnits,moneyIds,moneyStories} from './moneyUnits.js'
import {moneyExperiments,initialMoney,solveMoney,bondPrice} from './moneyModels.js'
import {moneyModules} from './moneyQuiz.js'
import {createTownRun,recordTownTask,auditTownAccounts} from './testTownLedger.js'
import {townPeople} from './testTownData.js'
import {roomById,placeById,roomRoute,roomFree,taskTarget,taskStreetRoute} from './townTaskMovement.js'
import {storyWorkbenchAlignment} from './townStoryAlignment.js'
import {parseRoute} from './catalog.js'
import {validateMoneyInput,runMoneyTutor} from '../server/moneyTutor.js'
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)
const amount=(run,id,label,side='assets')=>run.accounts[id][side].find(r=>r[0]===label)?.[1]||0
const finite=v=>{if(typeof v==='number')assert.ok(Number.isFinite(v));else if(v&&typeof v==='object')Object.values(v).forEach(finite)}
test('Selected ten topics each have aligned playable tasks, experiments and diagnostic transfer exercises',()=>{
 assert.equal(moneyUnits.length,10);assert.deepEqual(moneyUnits.map(u=>u.original),[1,2,3,5,10,7,'15B',12,13,14]);assert.equal(moneyUnits.reduce((n,u)=>n+u.steps.length,0),45)
 for(const u of moneyUnits){assert.ok(townPeople.some(p=>p.id===u.hero));assert.equal(moneyModules[u.id].quiz.length,5);assert.equal(parseRoute(`#/money/${u.id}/lab`).view,'lab');assert.ok(storyWorkbenchAlignment[u.id]);u.steps.forEach((s,i)=>{assert.ok(roomById(s.place));assert.ok(placeById(s.place));assert.equal(s.choices.filter(c=>c.ok).length,1);assert.equal(new Set(s.choices.map(c=>c.label)).size,4);assert.ok(s.preparation.length>15);if(i)assert.ok(s.at>u.steps[i-1].at)});moneyExperiments[u.id].forEach(t=>{assert.ok(t.beats.length);t.beats.forEach(i=>assert.ok(u.steps[i]));assert.ok(t.assumptions.length>20)});moneyModules[u.id].quiz.forEach(q=>{assert.equal(q.options.length,4);assert.equal(q.pitfalls.length,4);assert.ok(q.pitfalls.every(p=>p.zh.trim().length>0));assert.match(q.book,/2011/);assert.match(q.source.zh,/建议回看/)})}
})
test('All money story targets have reachable interaction positions and valid street routes',()=>{
 for(const u of moneyUnits){let place=townPeople.find(p=>p.id===u.hero).work;for(const s of u.steps){const t=taskTarget(u,s),room=roomById(s.place),walking=t.kind==='person'?{...room,objects:[...room.objects,{x:t.point.x-7,y:t.point.y-4,w:14,h:8}]}:room;const route=roomRoute(walking,{x:240,y:316},t.stand);assert.ok(route.length);assert.ok(route.every(p=>roomFree(walking,p)));assert.ok(Math.hypot(route.at(-1).x-t.stand.x,route.at(-1).y-t.stand.y)<20,`${s.id} unreachable`);if(place!==s.place)assert.ok(taskStreetRoute(place,s.place).length>1);place=s.place}}
})
test('Every parameter corner, baseline and preset produces finite results and balanced bank statements',()=>{
 for(const [id,tabs]of Object.entries(moneyExperiments))tabs.forEach((t,i)=>{const states=[initialMoney(id,i),{...initialMoney(id,i),...t.change},{...initialMoney(id,i),...t.edge}];for(let bits=0;bits<2**t.controls.length;bits++)states.push(Object.fromEntries(t.controls.map((c,n)=>[c.key,bits&(1<<n)?c.max:c.min])));for(const p of states){const result=solveMoney(t.kind,p);finite(result);for(const bank of result.banks){close(bank.assets.reduce((s,r)=>s+r[1],0),bank.liabilities.reduce((s,r)=>s+r[1],bank.equity));bank.assets.concat(bank.liabilities).forEach(r=>assert.ok(r[1]>=-1e-8))}if(result.series.length)assert.ok(t.axes)}})
})
test('Interest, prices, realized returns, rule arithmetic and weighted duration agree with independent solutions',()=>{
 close(bondPrice(5,5),10000);assert.ok(bondPrice(5,8)<10000);close(bondPrice(4,0),12000)
 close(solveMoney('discount',{future:1100,rate:10,years:1}).metrics[0].value,1000)
 close(solveMoney('real',{rate:6,inflation:8}).metrics[2].value,(1.06/1.08-1)*100)
 close(solveMoney('taylor',{inflation:3,gap:-2,target:2}).metrics[0].value,4.5)
 close(solveMoney('gap',{assets:40,liabilities:70,shock:1}).metrics[1].value,-3000)
 close(solveMoney('duration',{da:4,dl:1,shock:1}).metrics[2].value,-3.1)
 close(solveMoney('quantity',{money:200,velocity:2,output:200}).metrics[1].value,2)
 for(const i of [0,4,8])close(solveMoney('transmission',{policy:i,spread:2,cashflow:650,repricing:1,credit:0}).metrics[0].value,7)
})
test('Settlement creates deposits only on lending, moves reserves on payment and destroys deposits on principal repayment',()=>{
 for(const stage of [0,1,2,3]){const r=solveMoney('settlement',{stage,loan:1,pay:80,repay:.2,funding:.4}).audit;close(r.deposits,18+r.newLoan-r.repaid);close(r.reserves,4+r.funding);close(r.borrower,r.newLoan-r.paid-r.repaid)}
 const blocked=solveMoney('settlement',{stage:3,loan:4,pay:100,repay:1,funding:0}).audit;assert.ok(blocked.blocked);close(blocked.paid,0);close(blocked.repaid,0)
 const funded=solveMoney('settlement',{stage:2,loan:4,pay:100,repay:0,funding:2}).audit;assert.equal(funded.blocked,false);close(funded.paid,4);close(funded.reserves,6)
 for(const operation of [0,1,2]){const r=solveMoney('central-operations',{operation,amount:1});close(r.metrics[0].value,operation===1?1:0);close(r.metrics[1].value,1);close(r.metrics[2].value,0)}
})
test('Loan and central-bank postings use the shared cents ledger and are atomic and replay-safe',()=>{
 for(const u of moneyUnits){let run=createTownRun();const initial=JSON.stringify(run);for(const s of u.steps){const c=s.choices.find(c=>c.ok),event={id:s.id,title:s.title,result:c.result,choice:c.label,payments:c.payments};run=recordTownTask(run,event);assert.ok(auditTownAccounts(run.accounts));const again=recordTownTask(run,event);assert.equal(again,run)}assert.equal(JSON.stringify(createTownRun()),initial);assert.equal(run.records.length,u.steps.length)}
 let run=createTownRun();for(const s of moneyStories['money-creation'].steps){const c=s.choices.find(c=>c.ok);run=recordTownTask(run,{id:s.id,payments:c.payments})}
 assert.equal(amount(run,'Maple Bakery','银行存款'),3500000);assert.equal(amount(run,'Maple Bakery','经营贷款','liabilities'),6800000);assert.equal(amount(run,'Maple Bank','央行准备金'),30000000);assert.equal(amount(run,'Maple Bank','央行借款','liabilities'),0);assert.equal(run.journal.length,5)
 const before=JSON.stringify(run);assert.throws(()=>recordTownTask(run,{id:'overpay',payments:[{from:'Maple Bakery',to:'Maple Bank',kind:'repayment',value:999999}]}));assert.equal(JSON.stringify(run),before)
 assert.throws(()=>recordTownTask(run,{id:'bad-bank',payments:[{from:'Eric',to:'Maple Bakery',kind:'loan',value:100}]}));assert.equal(JSON.stringify(run),before)
})
test('Money tutor validates parameters and supplies computed context without mutating experiments',async()=>{
 const input={message:'为什么存款和准备金不同？',context:{mode:'money',model:'money-creation',experiment:0,params:initialMoney('money-creation',0),language:'zh'}};const validated=validateMoneyInput(input);assert.equal(validated.context.mode,'money');assert.throws(()=>validateMoneyInput({...input,context:{...input.context,params:{...input.context.params,loan:NaN}}}));assert.throws(()=>validateMoneyInput({...input,context:{...input.context,model:'unknown'}}));let seen;
 const result=await runMoneyTutor(validated,{provider:'deepseek',model:'deepseek-chat',apiKey:'test'},async(url,request)=>{seen=JSON.parse(request.body);return new Response(JSON.stringify({choices:[{finish_reason:'stop',message:{content:JSON.stringify({answer:'贷款和存款同增，准备金尚未转移。'})}}]}),{status:200,headers:{'Content-Type':'application/json'}})});assert.match(result.answer,/准备金/);assert.match(seen.messages[0].content,/18|19/);assert.match(seen.messages[0].content,/do not invent statistics/);assert.deepEqual(input.context.params,initialMoney('money-creation',0))
})
