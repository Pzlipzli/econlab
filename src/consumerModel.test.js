import test from 'node:test'
import assert from 'node:assert/strict'
import {consumerSolve,consumerUtility,consumerAffordable,consumerBundle,consumerScaled,consumerCost,cleanConsumer} from './consumerModel.js'
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`)
test('Consumer optimum spends the budget and dominates feasible samples throughout the slider domain',()=>{
 for(const p1 of [2,4,6])for(const p2 of [2,4,6])for(const w of [0,1,24,32])for(const alpha of [.2,.5,.8]){
  const m={p1,p2,w,alpha},s=consumerSolve(m);assert.ok(consumerAffordable(s,m));near(consumerCost(s,m),w)
  for(let i=0;i<=25;i++)for(const spend of [.3,.8,1]){const b=consumerBundle(m,i/25,spend);assert.ok(consumerUtility(b.x,b.y,alpha)<=s.u+1e-8)}
  if(w){near(alpha/(1-alpha)*s.y/s.x,p1/p2);near(s.x/(w/p1)+s.y/(w/p2),1)}
 }
})
test('Nominal scaling preserves feasibility, both intercepts, utility and optimal quantities',()=>{
 const m={p1:2,p2:3,w:24,alpha:.4},base=consumerSolve(m)
 for(const t of [.5,1,2,3]){const n=consumerScaled(m,t),s=consumerSolve(n);near(s.x,base.x);near(s.y,base.y);near(s.u,base.u);near(n.w/n.p1,m.w/m.p1);near(n.w/n.p2,m.w/m.p2)
  for(const b of [{x:0,y:0},{x:4,y:3},{x:12,y:0},{x:14,y:2}])assert.equal(consumerAffordable(b,n),consumerAffordable(b,m))
 }
})
test('Zero wealth, axis bundles, and malformed saved values remain finite',()=>{
 assert.deepEqual(consumerSolve({p1:2,p2:2,w:0,alpha:.5}),{x:0,y:0,u:0})
 assert.equal(consumerUtility(0,4,.5),0);assert.equal(consumerUtility(4,0,.5),0)
 assert.deepEqual(cleanConsumer({p1:0,p2:NaN,w:Infinity,alpha:2}),{w:24,p1:2,p2:2,alpha:.8})
})
test('The animated budget-boundary path has nondecreasing utility and ends at the analytic solution',()=>{
 for(const alpha of [.2,.35,.5,.65,.8]){
  const m={p1:2,p2:5,w:32,alpha},a=consumerBundle(m,.2),s=consumerSolve(m);let before=-1
  for(let i=0;i<=100;i++){const r=i/100,b={x:a.x+(s.x-a.x)*r,y:a.y+(s.y-a.y)*r},u=consumerUtility(b.x,b.y,alpha);near(consumerCost(b,m),m.w);assert.ok(u>=before-1e-8);before=u}
  near(before,s.u)
 }
})
