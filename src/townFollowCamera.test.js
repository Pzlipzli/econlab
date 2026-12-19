import test from 'node:test'
import assert from 'node:assert/strict'
import {followView,trackPoint} from './townFollowCamera.js'
import {mapSize} from './townExterior.js'
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} vs ${b}`)
test('follow view enlarges actors, fills the stage and stays within map boundaries on all screen shapes',()=>{
 for(const [w,h] of [[1400,650],[390,550],[1000,250],[2200,900]])for(const x of [0,80,610,1155,1920,2000])for(const y of [0,100,350,800,1220,1500,1600]){
  const v=followView({x,y},w,h);assert.ok(v.x>=0&&v.y>=0);assert.ok(v.x+v.width<=mapSize.width+1e-7);assert.ok(v.y+v.height<=mapSize.height+1e-7);near(v.width/v.height,w/h)
  assert.ok(x>=v.x&&x<=v.x+v.width+1e-7);assert.ok(y>=v.y&&y<=v.y+v.height+1e-7)
  const scale=w/v.width;assert.ok(scale>=.85-1e-7);assert.ok(52*scale>=44,'sprite remains readable')
 }
})
test('moving focus stays centered away from boundaries without changing scale or dialogue layout',()=>{
 const start=followView({x:900,y:700},1200,700),end=followView({x:1100,y:850},1200,700)
 near(start.width,end.width);near(start.height,end.height);near(end.x-start.x,200);near(end.y-start.y,150)
 near((1100-end.x)/end.width,.5);near((850-24-end.y)/end.height,.55)
})
test('tracking is smooth, frame-rate independent, bounded and settles exactly when the actor stops',()=>{
 const start={x:100,y:200},target={x:500,y:600};const one=trackPoint(start,target,.04),half=trackPoint(trackPoint(start,target,.02),target,.02);near(one.x,half.x);near(one.y,half.y)
 let p=start;for(let i=0;i<120;i++){const next=trackPoint(p,target,1/60);assert.ok(next.x>=p.x&&next.x<=target.x);assert.ok(next.y>=p.y&&next.y<=target.y);p=next}
 assert.deepEqual(p,target);assert.deepEqual(trackPoint(p,target,1/60),target);assert.deepEqual(trackPoint(start,target,0),start)
})
