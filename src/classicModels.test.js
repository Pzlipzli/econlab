import test from 'node:test'
import assert from 'node:assert/strict'
import {configs,solveISLM,solveMF,solveMM,clampState} from './classicModels.js'
import {classicLessons} from './classicLessons.js'
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`)
function corners(id){const ps=configs[id].params;return Array.from({length:2**ps.length},(_,mask)=>Object.fromEntries(ps.map((p,i)=>[p.key,mask&(1<<i)?p.max:p.min])))}
test('IS–LM clears both markets, has positive investment throughout slider domain, and has textbook policy signs',()=>{
 const b=configs.islm.base;const r=solveISLM(b);close(r.y,200);close(r.i,5)
 for(const p of [...corners('islm'),b]){const q=solveISLM(p);close(q.y,q.c+q.investment+p.g);close(p.m,q.y-20*q.i);assert.ok(q.investment>=0&&q.c>=0&&q.i>=0)}
 const fiscal=solveISLM({...b,g:80}),money=solveISLM({...b,m:140});assert.ok(fiscal.y>r.y&&fiscal.i>r.i&&fiscal.investment<r.investment);assert.ok(money.y>r.y&&money.i<r.i)
})
test('MF respects the regime constraint, accounts for intervention, and reproduces policy effectiveness',()=>{
 const b=configs.mf.base;for(const regime of ['fixed','floating'])for(const p of [...corners('mf'),b]){const q=solveMF(p,regime);close(q.y,40+.6*(q.y-p.tax)+20+p.g+q.nx);close(q.money,q.y-80);assert.ok(q.e>0);if(regime==='fixed')close(q.e,1);else close(q.money,p.m);close(q.money,p.m+q.intervention)}
 const floatF=solveMF({...b,g:70}),floatM=solveMF({...b,m:140});close(floatF.y,200);assert.ok(floatF.e<1);assert.ok(floatM.y>200&&floatM.e>1)
 const fixedF=solveMF({...b,g:70},'fixed'),fixedM=solveMF({...b,m:140},'fixed');assert.ok(fixedF.y>200&&fixedF.money>120);close(fixedM.y,200);close(fixedM.money,120);close(fixedM.intervention,-20)
})
test('MM preserves the value and capital-cost identities under both tax regimes across the input domain',()=>{
 for(const p of [...corners('mm'),configs.mm.base,{...configs.mm.base,tax:25}]){const q=solveMM(p),l=p.leverage/100;close(q.d+q.e,q.v);close(q.v,q.vu+p.tax/100*q.d);close(q.wacc,p.ru*(1-p.tax/100*l));close(q.v,p.ebit*(1-p.tax/100)/(q.wacc/100));close(q.re,q.wacc/(1-l)-4*(1-p.tax/100)*l/(1-l));if(!p.tax){close(q.v,q.vu);close(q.wacc,p.ru)}}
 const taxed=solveMM({...configs.mm.base,tax:25});close(taxed.vu,750);close(taxed.v,750/.9);close(taxed.re,13);close(taxed.wacc,9)
})
test('Bilingual lessons cover six synchronized stages with speakers and no invalid numerical text',()=>{
 for(const id of ['islm','mf','mm'])for(const lang of ['zh','en'])for(const regime of ['floating','fixed'])for(const preset of configs[id].presets){const p={...configs[id].base,...preset.values};const steps=classicLessons(id,p,regime,lang);assert.equal(steps.length,6);for(const s of steps){assert.ok(s.label&&s.explanation&&s.bubbles[0].speaker);assert.ok(!/NaN|Infinity|undefined/.test(JSON.stringify(s)))}}
 assert.equal(clampState('mm',{leverage:100,ebit:'bad',ru:10,tax:25}).leverage,70)
})
