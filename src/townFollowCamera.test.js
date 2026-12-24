import test from 'node:test'
import assert from 'node:assert/strict'
import {followView} from './townFollowCamera.js'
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
test('view and actor stay in lockstep through a corner at fractional zoom',()=>{
 for(const [w,h] of [[1333,597],[1568,792]])for(let d=0;d<500;d+=400/120){
  const p={x:850+Math.min(220,d),y:960-Math.max(0,d-220)}
  const view=followView(p,w,h)
  near((p.x-view.x)/view.width,.5);near((p.y-24-view.y)/view.height,.55)
 }
})
