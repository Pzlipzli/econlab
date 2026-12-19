import test from 'node:test'
import assert from 'node:assert/strict'
import {sampleControl,checkpoint,changedControls} from './explorationState.js'
import {solveMicro} from './microModels.js'
import {dataExploration,cycleExploration,longRunExploration,advancedExploration} from './explorationAdapters.js'
import {baselineData} from './dataChapter.js'
import {laborBase} from './longRunModels.js'
import {cycleBase} from './cycleModels.js'
test('market alternatives raise prices through different quantity responses',()=>{
 const p={a:20,b:.4,cost:4},solve=p=>solveMicro('market',p)
 const demand=sampleControl({key:'a',min:10,max:30,step:1},p,solve,'均衡数量')
 const supply=sampleControl({key:'cost',min:0,max:10,step:1},p,solve,'均衡数量')
 assert.ok(demand.at(-1).y>demand[0].y);assert.ok(supply.at(-1).y<supply[0].y)
 assert.deepEqual(p,{a:20,b:.4,cost:4})
})
test('saving branches keeps earlier parameter states and their parent',()=>{
 const root={id:'s0',name:'初始条件',parent:null,params:{a:20,cost:4}},nodes=[root],p={a:28,cost:4}
 const demand=checkpoint(nodes,'s0',p,'需求增加');p.cost=8
 const both=checkpoint(nodes,demand.id,p,'同时成本上涨')
 const supply=checkpoint(nodes,'s0',{a:20,cost:8},'只涨成本')
 assert.equal(both.parent,demand.id);assert.equal(supply.parent,'s0');assert.equal(demand.params.cost,4)
 assert.equal(checkpoint(nodes,'s0',{a:20,cost:8}),supply);assert.equal(nodes.length,4)
 assert.equal(changedControls([{key:'a'},{key:'cost'}],both.params,root.params).length,2)
})
test('statistical rate changes do not invent employment',()=>{
 const before=dataExploration(2,{...baselineData,exit:0,hire:0}),after=dataExploration(2,{...baselineData,exit:5,hire:0})
 const value=(r,k)=>r.metrics.find(m=>m.label===k).value
 assert.equal(value(before,'就业人数'),value(after,'就业人数'));assert.ok(value(after,'失业率')<value(before,'失业率'))
})
test('dynamic adapters retain observation time and undefined results',()=>{
 const m=longRunExploration(false,1,{...laborBase,s:0,f:0,__month:20})
 assert.equal(m.context,'第 20 月');assert.equal(m.metrics.find(x=>x.label==='稳态失业人数').value,null)
 const r=cycleExploration(true,2,{...cycleBase,years:2,__year:10});assert.equal(r.metrics.find(x=>x.label==='通胀率').value,cycleBase.target)
 const q=advancedExploration('stabilization',2,{__expand:true,__aware:false});assert.ok(q.metrics.every(m=>typeof m.value==='string'))
})

import {validateMicroInput,runMicroTutor} from '../server/microTutor.js'
import {validateInput} from '../server/tutor.js'
test('tutor receives recomputed selected reference and rejects invalid comparison state',async()=>{
 const input={message:'为什么变化？',context:{mode:'micro',model:'micro-market',experiment:0,language:'zh',params:{a:28,b:.4,cost:8},reference:{a:28,b:.4,cost:4}}}
 const validated=validateMicroInput(input);assert.deepEqual(validated.context.reference,input.context.reference)
 assert.throws(()=>validateMicroInput({...input,context:{...input.context,reference:{a:999,b:.4,cost:4}}}))
 let payload
 await runMicroTutor(validated,{provider:'deepseek',model:'test-model',apiKey:'test'},async(_url,init)=>{payload=JSON.parse(init.body);return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify({answer:'模型对照'})}}]})})
 const context=JSON.parse(payload.messages[0].content.split('Context: ')[1]);assert.equal(context.baselineParams.a,28);assert.ok(Math.abs(context.baseline.metrics[0].value-12)<1e-9)
 const islm=validateInput({message:'比较',context:{model:'islm',language:'zh',step:2,params:{g:60,tax:50,m:100,investment:100},reference:{g:80,tax:50,m:100,investment:100}}});assert.equal(islm.context.reference.g,80);assert.ok(islm.context.referenceEquilibrium.y>islm.context.equilibrium.y)
})
