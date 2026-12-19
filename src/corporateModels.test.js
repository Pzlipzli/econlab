import test from 'node:test'
import assert from 'node:assert/strict'
import {corporateUnits,corporateIds} from './corporateUnits.js'
import {corporateExperiments,initialCorporate,solveCorporate,corporateStoryState,corporateValue,corporateStatementRun} from './corporateModels.js'
import {corporateModules} from './corporateQuiz.js'
import {fields,parseRoute} from './catalog.js'
import {createTownRun,recordTownTask,auditTownAccounts,depositBalance} from './testTownLedger.js'
import {validateCorporateInput,runCorporateTutor} from '../server/corporateTutor.js'
const near=(a,b,t=1e-7)=>assert.ok(Math.abs(a-b)<t,`${a} ≠ ${b}`)
const metric=(r,label)=>r.metrics.find(m=>m.label===label)?.value
function finite(x){if(typeof x==='number')assert.ok(Number.isFinite(x));else if(x&&typeof x==='object')for(const v of Object.values(x))finite(v)}
test('corporate curriculum exposes exactly the seven selected units and aligned assessments',()=>{
 const f=fields.find(f=>f.id==='corporate');assert.equal(f.enabled,true);assert.deepEqual(f.models.map(m=>m.id),corporateIds);assert.equal(corporateIds.length,7)
 for(const id of corporateIds){assert.deepEqual(parseRoute(`#/corporate/${id}/lab`),{field:'corporate',model:id,view:'lab'});assert.equal(corporateModules[id].quiz.length,5);for(const q of corporateModules[id].quiz){assert.equal(q.options.length,4);assert.ok(q.pitfalls.every(p=>p.zh));assert.ok(q.beat>=0&&q.beat<4)}}
})
test('corporate story evidence and independent presets remain on valid input grids',()=>{
 for(const u of corporateUnits){const tabs=corporateExperiments[u.id];for(const [beat] of u.steps.entries()){
  const {index,params}=corporateStoryState(u.id,beat),tab=tabs[index];assert.ok(tab.beats.includes(beat));validateCorporateInput({message:'解释凭证',context:{model:u.id,experiment:index,language:'zh',params}});finite(solveCorporate(tab.kind,params))
 }
 for(const [i,t]of tabs.entries())for(const preset of [{},t.change,t.edge]){const params={...initialCorporate(u.id,i),...preset};validateCorporateInput({message:'解释变化',context:{model:u.id,experiment:i,language:'zh',params}});finite(solveCorporate(t.kind,params))}
 }
})
test('all corporate Cartesian control endpoints stay finite, within graph bounds and solvent where required',()=>{
 for(const tabs of Object.values(corporateExperiments))for(const t of tabs){
  const corners=t.controls.reduce((a,c)=>a.flatMap(p=>[...new Set([c.min,c.value,c.max])].map(v=>({...p,[c.key]:v}))),[{}])
  for(const params of corners){const r=solveCorporate(t.kind,params);finite(r);assert.ok(r.note);if(t.axes){for(const pt of [...r.points,...r.series.flatMap(s=>s.points)]){assert.ok(pt[0]>=0&&pt[0]<=t.axes.x,`${t.kind}: x clipped`);assert.ok(pt[1]>=t.axes.minY&&pt[1]<=t.axes.y,`${t.kind}: y clipped`)}}if(t.kind==='valuation'){assert.ok(r.audit.equity>0);assert.ok(r.audit.fcfe>0);near(r.audit.value,r.audit.waccValue);near(r.audit.value,r.audit.fte+params.debt);near(r.audit.apv,r.audit.fteNpv)}}
 }
})
test('responsibility waterfall preserves promised debt and bounded personal collection',()=>{
 for(const form of [0,1,2])for(const guarantee of [0,1])for(const assets of [0,20000,40000]){const a=solveCorporate('liability',{form,guarantee,assets}).audit;assert.equal(a.paid+a.personal+a.loss,a.owed);assert.ok(a.personal<=15000);if(form===2&&!guarantee)assert.equal(a.personal,0)}
})
test('three accounting receipts reconcile cash, inventory, equipment, debt, equity and counterparty claims',()=>{
 const before=createTownRun(),snapshot=JSON.stringify(before),balances=[[35000,60000,80000],[40000,65000,80000],[37000,65000,80000],[39000,65000,81000]]
 for(let stage=0;stage<=3;stage++){const run=corporateStatementRun(stage),b=run.accounts['Maple Bakery'];auditTownAccounts(run.accounts);assert.equal(depositBalance(run.accounts,'Maple Bakery'),balances[stage][0]);assert.equal(b.liabilities.find(r=>r[0]==='经营贷款')[1]/100,balances[stage][1]);assert.equal(b.equity/100,balances[stage][2]);const r=solveCorporate('cashbridge',{stage});assert.equal(r.audit.cfo+r.audit.cfi+r.audit.cff,balances[stage][0]-35000)}
 const after=corporateStatementRun(3);assert.equal(after.accounts['Maple Bakery'].assets.find(r=>r[0]==='存货')[1]/100,14000);assert.equal(after.accounts['Maple Bakery'].assets.find(r=>r[0]==='生产设备')[1]/100,93000);assert.equal(after.accounts['Noah’s Repairs'].equity-before.accounts['Noah’s Repairs'].equity,120000);assert.equal(after.accounts['Main Street Market'].equity,before.accounts['Main Street Market'].equity);assert.equal(JSON.stringify(before),snapshot)
})
test('risk-adjusted NPV, market weights and real/nominal pairing use consistent cash flows',()=>{
 near(metric(solveCorporate('project',{beta:1.2,cash:11000}),'项目净现值'),91.743119266);near(metric(solveCorporate('project',{beta:1.6,cash:11000}),'项目净现值'),-90.09009009)
 near(metric(solveCorporate('wacc',{equityRate:9,debtRate:6,tax:25}),'WACC'),7.2)
 for(const inflation of [0,2,5]){const a=solveCorporate('real',{inflation,nominal:9}).audit;near(a.pvNominal,a.pvReal);if(inflation===0)near(a.wrong,a.pvReal);else assert.ok(a.wrong<a.pvReal)}
})
test('MM keeps no-tax value and WACC constant; tax shields distinguish annual flows and present value',()=>{
 for(const debt of [0,20000,40000]){const a=corporateValue({debt,tax:0});near(a.value,100000);near(a.wacc,.1);near(a.equity+a.interest/.05,a.value)}
 const a=corporateValue();near(a.vu,75000);near(a.shield,5000);near(a.value,80000);near(a.equity,60000);near(a.re,.1125);near(a.wacc,.09375);near(a.annualShield,250)
 near(metric(solveCorporate('taxcapacity',{ebit:500,interest:1000,tax:25}),'当前实际税盾'),125)
 near(metric(solveCorporate('taxcapacity',{ebit:0,interest:1000,tax:25}),'当前实际税盾'),0)
})
test('debt agency examples distinguish total value, creditor gains and shareholder incentives',()=>{
 const a=solveCorporate('overhang',{debt:10000,increment:1500}).audit;assert.deepEqual(a,{enterprise:500,shareholder:-1000,creditor:1500});assert.equal(a.enterprise,a.shareholder+a.creditor)
 const b=solveCorporate('riskshift',{debt:8000}).audit;assert.deepEqual(b,{safeE:2000,riskE:5000,safeD:8000,riskD:4000});assert.equal(b.safeE+b.safeD,10000);assert.equal(b.riskE+b.riskD,9000)
 const c=solveCorporate('riskshift',{debt:0}).audit;assert.ok(c.safeE>c.riskE)
 near(metric(solveCorporate('tradeoff',{debt:50000,loss:.5}),'模型企业价值'),106250);near(metric(solveCorporate('tradeoff',{debt:20000,loss:1}),'模型企业价值'),103000);near(metric(solveCorporate('tradeoff',{debt:40000,loss:1}),'模型企业价值'),102000)
})
test('APV, WACC and FTE values reconcile after accounting for debt and different initial outlays',()=>{
 const a=corporateValue();near(a.apv,4000);near(a.waccValue,80000);near(a.fte,60000);near(a.fteNpv,4000);near(a.fcfe,6750)
 const unknown=solveCorporate('valuationPolicy',{policy:1,info:0});assert.equal(unknown.metrics.length,0);assert.ok(unknown.cards.some(c=>c.status==='caution'));assert.match(unknown.cards[0].body,/暂不输出/)
})
test('owner distribution transfers once and keeps wealth and banking mirrors; unrelated recipient is rejected',()=>{
 const before=createTownRun(),snapshot=JSON.stringify(before),payment=corporateUnits.at(-1).steps[1].choices.find(c=>c.ok).payments[0],event={id:'distribution',payments:[payment]},after=recordTownTask(before,event)
 assert.equal(after.accounts.Maya.equity,before.accounts.Maya.equity);assert.equal(depositBalance(after.accounts,'Maya')-depositBalance(before.accounts,'Maya'),1000);assert.equal(depositBalance(after.accounts,'Maple Bakery'),34000);assert.equal(after.accounts['Maple Bakery'].equity/100,79000);auditTownAccounts(after.accounts);assert.deepEqual(recordTownTask(after,event),after);assert.equal(JSON.stringify(before),snapshot)
 assert.throws(()=>recordTownTask(before,{id:'wrong-owner',payments:[{...payment,to:'Eric'}]}));assert.equal(JSON.stringify(before),snapshot)
})
test('payout methods conserve aggregate and resident stock-plus-cash wealth at every supported amount',()=>{
 for(const method of [0,1])for(const amount of [0,5000,10000]){const a=solveCorporate('payout',{method,amount}).audit;near(a.total,100000);near(a.residentCash+a.residentStock,10000);near(a.price*a.shares,a.equity);near(a.residentShares,a.shares*.1);if(method)near(a.price,100)}
 assert.ok(metric(solveCorporate('budget',{reserve:30000,capex:15000,npv:1000}),'预算现金余量')<0)
})
test('corporate tutor only explains validated deterministic model output (mock provider)',async()=>{
 const input={message:'三种方法为什么一致？',context:{model:'corp-17',experiment:0,language:'zh',params:initialCorporate('corp-17')}},valid=validateCorporateInput(input),snapshot=JSON.stringify(valid)
 for(const bad of [{...input,context:{...input.context,params:{...input.context.params,debt:Infinity}}},{...input,context:{...input.context,params:{...input.context.params,debt:20001}}},{...input,context:{...input.context,experiment:99}},{...input,context:{...input.context,params:{...input.context.params,extra:1}}}])assert.throws(()=>validateCorporateInput(bad))
 let body;const fetchMock=async(url,init)=>{body=JSON.parse(init.body);return{ok:true,json:async()=>({choices:[{finish_reason:'stop',message:{content:JSON.stringify({answer:'先统一现金流、风险与融资假设，企业价值和权益价值应区分。'})}}]})}}
 const result=await runCorporateTutor(valid,{provider:'deepseek',apiKey:'test-key',model:'test-model'},fetchMock);assert.ok(result.answer);assert.ok(JSON.stringify(body).includes('6750'));assert.ok(JSON.stringify(body).includes('80000'));assert.equal(JSON.stringify(valid),snapshot)
})
