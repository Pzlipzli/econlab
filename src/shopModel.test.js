import test from 'node:test'
import assert from 'node:assert/strict'
import {CUSTOMERS,PRODUCERS,personalSupply,shopFormula,SHOP_FORMS,shopDemand,shopSupply,shopSolve,personalDemand,shopPreset,shopChanged,cleanShopState,shopStageState,shopDerivation} from './shopModel.js'
import {shopStages,shopNarration,shopTheory} from './shopLesson.js'
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)
function corners(form){const ps=SHOP_FORMS[form].params;return Array.from({length:16},(_,mask)=>Object.fromEntries(ps.map((p,i)=>[p.key,mask&(1<<i)?p.max:p.min])))}
test('Both function families share the baseline and individual demand sums at every observation price',()=>{
 for(const form of ['linear','elastic']){const b=SHOP_FORMS[form].base;near(shopSolve(b,form).p,6);near(shopSolve(b,form).q,40)
 for(const m of [b,...corners(form)]){const r=shopSolve(m,form);near(shopDemand(r.p,m,form),shopSupply(r.p,m,form));assert.ok(r.p>=3&&r.p<=16&&r.q>0);for(const price of [3,6,8,12,r.p]){near(CUSTOMERS.reduce((s,a)=>s+personalDemand(a.id,price,m,form),0),shopDemand(price,m,form));assert.ok(shopDemand(price,m,form)>=0&&shopSupply(price,m,form)>=0)}}}
})
test('Income and input-cost shocks have textbook direction in each family; all presets stay inside slider limits',()=>{
 for(const form of ['linear','elastic']){for(const id of ['income','cost','technology']){const p=shopPreset(id,form),r=shopSolve(p,form);assert.ok(shopChanged(p,form));assert.deepEqual(cleanShopState(form,p),p);if(id==='income')assert.ok(r.p>6&&r.q>40);if(id==='cost')assert.ok(r.p>6&&r.q<40);if(id==='technology')assert.ok(r.p<6&&r.q>40)}}
})
test('Constant elasticity really has the specified elasticities and rejects zero-price demand',()=>{
 const m={a:48,b:1.3,c:32,d:.8};near(Math.log(shopDemand(8,m,'elastic')/shopDemand(4,m,'elastic'))/Math.log(2),-1.3);near(Math.log(shopSupply(8,m,'elastic')/shopSupply(4,m,'elastic'))/Math.log(2),.8);assert.throws(()=>shopDemand(0,m,'elastic'),RangeError)
})
test('All actor, stage, language and function combinations have valid synchronized narratives',()=>{
 for(const form of ['linear','elastic'])for(const lang of ['zh','en'])for(const scenario of ['', 'income','cost','technology']){const m=scenario?shopPreset(scenario,form):SHOP_FORMS[form].base;assert.equal(shopStages(!!scenario,lang).length,4);assert.equal(shopTheory(m,form,scenario,lang).length,4);for(const actor of ['eric','maya','noah','olivia','james','market','supply'])for(let stage=0;stage<4;stage++){const r=shopNarration({m,form,stage,actor,price:6,scenario,lang});assert.ok(r.speaker&&r.text);assert.ok(!/NaN|undefined|Infinity/.test(r.text));if(lang==='en')assert.ok(!/[\u3400-\u9fff]/.test(r.text))}}
})
test('A shock immediately exposes its new curve; demand is aggregated in step 2 and supply is added in step 3',()=>{
 for(const form of ['linear','elastic'])for(const scenario of ['income','cost','technology']){
  const m=shopPreset(scenario,form),first=shopStageState(m,form,0)
  assert.equal(first.identify,true);assert.deepEqual(first.model,m)
  assert.equal(first.demandAffected,scenario==='income');assert.equal(first.supplyAffected,scenario!=='income')
  for(let stage=0;stage<4;stage++){
   const view=shopStageState(m,form,stage)
   assert.equal(view.showDemandShares,stage===1||stage===2)
   assert.equal(view.showSupplyShares,stage===2)
   assert.deepEqual(view.model,m)
  }
  for(const lang of ['zh','en'])for(const actor of ['eric','maya','noah','olivia','james','market','supply']){
   const text=shopNarration({m,form,stage:0,actor,price:6,scenario,lang}).text
   assert.ok(text.includes(lang==='zh'?'相同价格':'same price'))
   assert.ok(text.includes(lang==='zh'?(scenario==='cost'?'向左':'向右'):(scenario==='cost'?'left':'right')))
   const last=shopNarration({m,form,stage:3,actor,price:6,scenario,lang}).text
   assert.ok(last.includes(lang==='zh'?'新交点':'new intersection'))
   assert.ok(last.includes(shopSolve(m,form).p.toFixed(2).replace(/\.?0+$/,'')))
  }
 }
})
test('Two separate bakeries sum to market supply at every price, without changing market equilibrium',()=>{
 near(PRODUCERS.reduce((s,p)=>s+p.weight,0),1)
 for(const form of ['linear','elastic'])for(const m of [SHOP_FORMS[form].base,...corners(form)])for(const price of [3,6,9,12,shopSolve(m,form).p]){
  near(PRODUCERS.reduce((s,p)=>s+personalSupply(p.id,price,m,form),0),shopSupply(price,m,form))
  for(const p of PRODUCERS){assert.ok(shopFormula('supply',m,form,p.id).startsWith(p.id==='olivia'?'qˢᴼ':'qˢᴶ'));assert.ok(personalSupply(p.id,price,m,form)>=0)}
 }
 const m=shopPreset('income','linear'),r=shopSolve(m,'linear')
 near(r.p,7);near(r.q,50);near(personalSupply('olivia',r.p,m,'linear'),30);near(personalSupply('james',r.p,m,'linear'),20)
})
test('Equilibrium derivations verify both sides using unrounded solutions throughout the parameter domain',()=>{
 for(const form of ['linear','elastic'])for(const m of [SHOP_FORMS[form].base,...corners(form)]){
  const d=shopDerivation(m,form)
  assert.equal(d.equations.length,4)
  assert.ok(d.equations.every(s=>s&&!/NaN|undefined|Infinity/.test(s)))
  near(d.qd,d.qs);near(d.q,d.qd);near(d.p,shopSolve(m,form).p)
 }
})
