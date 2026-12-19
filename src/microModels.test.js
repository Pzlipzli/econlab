import test from 'node:test'
import assert from 'node:assert/strict'
import {microUnits} from './microUnits.js'
import {microModules} from './microQuiz.js'
import {microExperiments,initialMicro,solveMicro} from './microModels.js'
import {roomById,placeById} from './townTaskMovement.js'
import {townPeople} from './testTownData.js'
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)
test('Ten micro units align stories, quizzes, destinations and 21 experiments',()=>{
 assert.equal(microUnits.length,10);assert.equal(Object.values(microExperiments).flat().length,21)
 for(const u of microUnits){assert.equal(u.steps.length,4);assert.ok(roomById(townPeople.find(p=>p.id===u.hero).work));assert.equal(microModules[u.id].quiz.length,5);for(const s of u.steps){assert.ok(roomById(s.place));assert.ok(placeById(s.place));assert.equal(s.choices.filter(c=>c.ok).length,1);assert.equal(new Set(s.choices.map(c=>c.label)).size,4);assert.ok(s.preparation.length>15)}}
})
test('All parameter corner combinations produce finite plotted and computed values',()=>{
 const walk=v=>{if(typeof v==='number')assert.ok(Number.isFinite(v));else if(v&&typeof v==='object')Object.values(v).forEach(walk)}
 for(const [id,tabs] of Object.entries(microExperiments))tabs.forEach((t,i)=>{walk(solveMicro(t.kind,initialMicro(id,i)));for(let bits=0;bits<2**t.controls.length;bits++){const p=Object.fromEntries(t.controls.map((f,n)=>[f.key,bits&(1<<n)?f.max:f.min]));walk(solveMicro(t.kind,p))}})
})
test('Budget tangency, tax accounting, labor and risk limits preserve economic identities',()=>{
 for(const px of [5,10,20]){const r=solveMicro('choice',{income:120,px,alpha:.4});close(px*r.points[0][0]+5*r.points[0][1],120)}
 const p=solveMicro('policy',{tax:4,floor:0});close(p.q,60);close(p.revenue,240);close(p.welfare,p.cs+p.producer+p.revenue);close(640-p.welfare,40)
 const off=solveMicro('shutdown',{price:20,variable:14,fixed:800});assert.deepEqual(off.bars.map(b=>b[1]),[-200,-800])
 for(const prob of [0,20,100]){const risk=solveMicro('risk',{prob,loss:3000,premium:700,aversion:0});close(risk.ce,30*prob)}
 assert.ok(solveMicro('risk',{prob:20,loss:3000,premium:700,aversion:.4}).ce>600)
 const ext=solveMicro('externality',{damage:20,fee:20});close(ext.points[0][0],ext.points[1][0])
})
test('Strategic and linked-market equilibria are internally consistent',()=>{
 const r=solveMicro('matrix',{promo:0});assert.ok(r.matrix[1][1].bestA&&r.matrix[1][1].bestB)
 for(const shock of [0,30])for(const coupling of [0,.8]){const r=solveMicro('feedback',{shock,coupling});close(60+shock-4*r.p1+coupling*r.p2,4*r.p1);close(60-4*r.p2+coupling*r.p1,4*r.p2);if(!coupling)close(r.p1,r.partial)}
 const a=solveMicro('allocation',{x:5,y:5});assert.ok(a.pareto);close(a.ua,5);close(a.ub,5)
})
test('Every distractor has its own diagnosis, distinct from the supported answer',async()=>{
 const {microFeedback}=await import('./microFeedback.js')
 microUnits.forEach((u,i)=>microModules[u.id].quiz.forEach((q,j)=>{assert.equal(microFeedback[i][j].length,4);assert.equal(microFeedback[i][j][q.answer],'');q.options.forEach((_,k)=>{if(k!==q.answer)assert.ok(microFeedback[i][j][k].length>8)})}))
})
