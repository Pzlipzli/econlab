import test from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import {translateEnglish} from './english.js'
import {workbenchTheory} from './workbenchTheory.js'
import {microExperiments,initialMicro,solveMicro} from './microModels.js'
import {moneyExperiments,initialMoney,solveMoney} from './moneyModels.js'
import {internationalExperiments,initialInternational,solveInternational} from './internationalModels.js'
import {investmentExperiments,initialInvestment,solveInvestment} from './investmentModels.js'
import {corporateExperiments,initialCorporate,solveCorporate} from './corporateModels.js'
import {baselineData} from './dataChapter.js'
import {incomeBase,laborBase} from './longRunModels.js'
import {growthBase} from './growthModels.js'
import {cycleBase} from './cycleModels.js'
import {advancedDefaults,advancedLabConfig} from './advancedLabContent.js'
import {dataExploration,longRunExploration,growthExploration,cycleExploration,advancedExploration} from './explorationAdapters.js'
import {configs,solveISLM} from './classicModels.js'
function check(key,p,result){const t=workbenchTheory(key,p,result);assert.ok(t.source);assert.ok(t.steps.length);for(const tex of [...t.abstract,...t.numeric,...t.steps.map(s=>s.tex).filter(Boolean)]){assert.ok(!tex.includes('{{'),key+': '+tex);katex.renderToString(tex,{throwOnError:true,strict:'ignore'});const english=translateEnglish(tex);assert.ok(!/[\u3400-\u9fff]/.test(english),key+': '+english);katex.renderToString(english,{throwOnError:true,strict:'ignore'})}return t}
for(const [experiments,initial,solve] of [[microExperiments,initialMicro,solveMicro],[moneyExperiments,initialMoney,solveMoney],[internationalExperiments,initialInternational,solveInternational],[investmentExperiments,initialInvestment,solveInvestment],[corporateExperiments,initialCorporate,solveCorporate]])for(const [id,tabs] of Object.entries(experiments))test('Theory renders baseline and control limits: '+id,()=>{tabs.forEach((c,i)=>{const p=initial(id,i);for(const v of [p,...c.controls.flatMap(f=>[f.min,f.max].map(x=>({...p,[f.key]:x})))])check(id+':'+i,v,solve(c.kind,v))})})
const macros=[['data',3,()=>({...baselineData}),dataExploration],['income',3,()=>({...incomeBase}), (i,p)=>longRunExploration(true,i,p)],['labor',3,()=>({...laborBase,__month:0}), (i,p)=>longRunExploration(false,i,p)],...['solow','technology'].map(id=>[id,id==='solow'?3:4,()=>({...growthBase,...id==='technology'?{s:30,g:2,k0:6.25}:{},__year:0,__reference:20,__neighbor:-1}),(i,p)=>growthExploration(id==='technology',i,p)]),...['fluctuations','inflation'].map(id=>[id,3,()=>({...cycleBase,__year:0,__horizon:'short'}),(i,p)=>cycleExploration(id==='inflation',i,p)]),...Object.entries(advancedLabConfig).map(([id,c])=>[id,c.tabs.length,i=>({...advancedDefaults(id,i),__period:0,__evidence:'forecast',__aware:false,__expand:false}),(i,p)=>advancedExploration(id,i,p)])]
for(const [id,count,initial,solve] of macros)test('Macro theory and timeline: '+id,()=>{for(let i=0;i<count;i++){const p=initial(i);const variants=[p];if('__year'in p)variants.push({...p,__year:2});if('__month'in p)variants.push({...p,__month:5});if('__period'in p)variants.push({...p,__period:3});if('__horizon'in p)variants.push({...p,__horizon:'long'});if(advancedLabConfig[id])for(const c of advancedLabConfig[id].controls[i])variants.push({...p,[c.key]:c.min},{...p,[c.key]:c.max});for(const v of variants)check(id+':'+i,v,solve(i,v))}})
test('ISLM formulas use the same live equilibrium as the graph',()=>{const p={...configs.islm.base},m=solveISLM(p);const result={metrics:[{label:'产出',value:m.y},{label:'利率',value:m.i}]};check('islm',p,result)})
test('Numeric substitution changes with the current market parameters',()=>{const p=initialMicro('micro-market',0),c=microExperiments['micro-market'][0];const a=check('micro-market:0',p,solveMicro(c.kind,p));const q={...p,[c.controls[0].key]:c.controls[0].max};const b=check('micro-market:0',q,solveMicro(c.kind,q));assert.notDeepEqual(a.numeric,b.numeric);assert.deepEqual(a.abstract,b.abstract)})
