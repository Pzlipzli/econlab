import test from 'node:test'
import assert from 'node:assert/strict'
import {investmentUnits,investmentIds} from './investmentUnits.js'
import {investmentExperiments,initialInvestment,solveInvestment,investmentStoryState,bondPrice,bondRisk,portfolio,fillOrder} from './investmentModels.js'
import {investmentModules} from './investmentQuiz.js'
import {fields,parseRoute} from './catalog.js'
import {createTownRun,recordTownTask,auditTownAccounts,depositBalance} from './testTownLedger.js'
import {validateInvestmentInput,runInvestmentTutor} from '../server/investmentTutor.js'
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} ≠ ${b}`)
const metric=(r,label)=>r.metrics.find(m=>m.label===label)?.value
function finite(x){if(typeof x==='number')assert.ok(Number.isFinite(x));else if(x&&typeof x==='object')for(const v of Object.values(x))finite(v)}
test('investment routes expose exactly the eight retained units without performance evaluation',()=>{
 const f=fields.find(f=>f.id==='investment');assert.equal(f.enabled,true);assert.deepEqual(f.models.map(m=>m.id),investmentIds);assert.equal(investmentIds.length,8)
 for(const id of investmentIds){assert.deepEqual(parseRoute(`#/investment/${id}/lab`),{field:'investment',model:id,view:'lab'});assert.equal(investmentModules[id].quiz.length,5);assert.equal(investmentUnits.find(u=>u.id===id).steps.length,4)}
 assert.ok(!f.models.some(m=>/绩效|performance|Sharpe/i.test(m.name.zh)))
})
test('all story receipts and independent presets satisfy declared control grids; every tab and beat is aligned',()=>{
 for(const u of investmentUnits){const tabs=investmentExperiments[u.id];for(const [beat] of u.steps.entries()){
  const {index,params}=investmentStoryState(u.id,beat),tab=tabs[index];assert.ok(tab.beats.includes(beat));validateInvestmentInput({message:'解释这份凭证',context:{model:u.id,experiment:index,language:'zh',params}});finite(solveInvestment(tab.kind,params))
 }
 for(const [i,t]of tabs.entries())for(const preset of [{},t.change,t.edge]){const params={...initialInvestment(u.id,i),...preset};validateInvestmentInput({message:'解释变化',context:{model:u.id,experiment:i,language:'zh',params}});finite(solveInvestment(t.kind,params))}
 }
})
test('all Cartesian parameter endpoints produce finite results; undefined valuation is explicit',()=>{
 for(const [id,tabs]of Object.entries(investmentExperiments))for(const [i,t]of tabs.entries()){
  const corners=t.controls.reduce((a,c)=>a.flatMap(p=>[...new Set([c.min,c.value,c.max])].map(v=>({...p,[c.key]:v}))),[{}]);
  for(const params of corners){const r=solveInvestment(t.kind,params);finite(r);assert.ok(r.note);if(t.axes){for(const pt of r.points){assert.ok(pt[0]>=0&&pt[0]<=t.axes.x,`${t.kind}: current point x clipped`);assert.ok(pt[1]>=t.axes.minY&&pt[1]<=t.axes.y,`${t.kind}: current point y clipped`)}}}
 }
})
test('secondary government bond settlement preserves issuer liabilities, both claims and total wealth, executes once',()=>{
 const before=createTownRun(),snapshot=JSON.stringify(before),s=investmentUnits[0].steps[1],c=s.choices.find(c=>c.ok),event={id:'settle',payments:c.payments};const after=recordTownTask(before,event)
 assert.equal(JSON.stringify(before),snapshot);assert.equal(depositBalance(after.accounts,'Maya'),depositBalance(before.accounts,'Maya')-2000);assert.equal(depositBalance(after.accounts,'Pension Fund'),2000);assert.equal(after.accounts.Maya.assets.find(r=>r[0]==='持有政府债券')[1],200000);assert.deepEqual(after.accounts.Government,before.accounts.Government);assert.equal(after.accounts.Maya.equity,before.accounts.Maya.equity);assert.equal(after.accounts['Pension Fund'].equity,before.accounts['Pension Fund'].equity);auditTownAccounts(after.accounts);assert.deepEqual(recordTownTask(after,event),after)
 assert.throws(()=>recordTownTask(before,{id:'bad',payments:[{...c.payments[0],value:1e12}]}));assert.equal(JSON.stringify(before),snapshot)
 const tampered=structuredClone(after.accounts);tampered.Maya.assets.find(r=>r[0]==='持有政府债券')[1]++;tampered.Maya.equity++;assert.throws(()=>auditTownAccounts(tampered))
})
test('orders honor liquidity and limit; claim allocation never creates resources',()=>{
 assert.deepEqual(fillOrder(30,0),{filled:30,cost:3020,pending:0});assert.deepEqual(fillOrder(30,1),{filled:20,cost:2000,pending:10});assert.deepEqual(fillOrder(60,0),{filled:50,cost:5060,pending:10});for(const cash of [0,1800,2400,4000]){const r=solveInvestment('claims',{cash,promised:2100});assert.equal(r.audit.distributed,cash)}
})
test('portfolio formulas, compound returns and CAPM separate independent concepts',()=>{
 near(portfolio(.5,1).sd,15);near(portfolio(.5,0).sd,Math.sqrt(125));near(portfolio(2/3,-1).sd,0,1e-6);near(portfolio(.5,0).mean,10)
 const m=solveInvestment('moments',{prob:50,good:20,bad:-10});near(metric(m,'一年预期收益'),5);near(metric(m,'一年标准差'),15);near(metric(m,'指定先好后坏的两年终值'),108)
 const p={beta:1.2,market:8,unique:10,offer:11},a=solveInvestment('capm',p),b=solveInvestment('capm',{...p,unique:30});near(metric(a,'CAPM要求收益'),9);near(metric(b,'CAPM要求收益'),9);assert.ok(metric(b,'总标准差')>metric(a,'总标准差'))
})
test('news timing does not give postannouncement investors old prices; costs and reference frames conserve objective outcomes',()=>{
 const immediate=solveInvestment('event',{reaction:0,buy:0,cost:0});near(metric(immediate,'持有毛收益'),0);near(metric(solveInvestment('event',{reaction:0,buy:0,cost:.8}),'近似净收益'),-.8)
 near(metric(solveInvestment('costs',{gross:.5,cost:.8}),'近似净优势'),-.3)
 const a=solveInvestment('reference',{reference:80,wealth:100,lambda:2}),b=solveInvestment('reference',{reference:120,wealth:100,lambda:2});assert.equal(metric(a,'客观终值'),metric(b,'客观终值'));assert.ok(metric(a,'示意价值')>0);assert.ok(metric(b,'示意价值')<0)
 near(metric(solveInvestment('arbitrage',{price:50,interest:2,margin:20}),'权益比例'),16)
})
test('model comparison, multiple testing and survivor selection do not rewrite original evidence',()=>{
 const a=solveInvestment('joint',{observed:12,model:0,exposure:1}),b=solveInvestment('joint',{observed:12,model:1,exposure:1});assert.equal(metric(a,'观察到的样本平均'),12);assert.equal(metric(b,'观察到的样本平均'),12);near(metric(a,'模型残差'),3);near(metric(b,'模型残差'),1)
 near(metric(solveInvestment('search',{tests:2,sample:0}),'至少一次误报概率'),9.75);near(metric(solveInvestment('search',{tests:20,sample:0}),'合成企业样本平均'),0);near(metric(solveInvestment('search',{tests:20,sample:2}),'合成企业样本平均'),15)
})
test('bond cash flow valuation, finite difference sensitivities and spot pricing agree',()=>{
 near(bondPrice(5,3,5),1000);near(bondPrice(5,2,6),981.6660733357067);assert.ok(bondPrice(5,3,6)<1000);near(bondRisk(0,7,5).duration,7)
 const risk=bondRisk(5,5,5),eps=.001,d=(bondPrice(5,5,5+eps)-bondPrice(5,5,5-eps))/(2*eps/100);near(-d/risk.P,risk.modified,1e-6)
 near(metric(solveInvestment('term',{one:4,two:5}),'隐含一年远期'),6.009615384615397)
 const a=solveInvestment('matching',{face:1000,maturity:2,yield:5});near(metric(a,'资产当前现值'),metric(a,'未来支出当前现值'));assert.equal(a.cards[0].status,'good');assert.equal(solveInvestment('matching',{face:1000,maturity:3,yield:5}).cards[0].status,'caution')
})
test('equity valuation rejects divergent growth and preserves cash-flow signs',()=>{
 near(solveInvestment('ddm',{dividend:4,required:8,growth:3}).audit.price,80);for(const growth of [8,9]){const r=solveInvestment('ddm',{dividend:4,required:8,growth});assert.equal(r.audit.valid,false);assert.equal(r.audit.price,null);assert.equal(metric(r,'模型估值'),'不适用')}
 near(metric(solveInvestment('cashflow',{income:100,working:30,capex:40}),'股权自由现金流'),50);near(metric(solveInvestment('cashflow',{income:50,working:80,capex:100}),'股权自由现金流'),-110)
})
test('investment tutor validates controls and supplies deterministic state without mutating it (mock provider)',async()=>{
 const input={message:'为什么价格下降？',context:{model:'invest-bonds',experiment:0,language:'zh',params:initialInvestment('invest-bonds')}};const valid=validateInvestmentInput(input),snapshot=JSON.stringify(valid);for(const bad of [{...input,context:{...input.context,params:{...input.context.params,yield:Infinity}}},{...input,context:{...input.context,experiment:99}},{...input,context:{...input.context,params:{...input.context.params,extra:1}}}])assert.throws(()=>validateInvestmentInput(bad))
 let body;const fetchMock=async(url,init)=>{body=JSON.parse(init.body);return{ok:true,json:async()=>({choices:[{finish_reason:'stop',message:{content:JSON.stringify({answer:'固定现金流按更高收益率折现，现值下降。'})}}]})}};const result=await runInvestmentTutor(valid,{provider:'deepseek',apiKey:'test-key',model:'test-model'},fetchMock);assert.ok(result.answer);assert.ok(JSON.stringify(body).includes('981.666'));assert.equal(JSON.stringify(valid),snapshot)
})
