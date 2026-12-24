import test from 'node:test'
import {mapSize,roadSegments,riverBanks} from './townExterior.js'
import assert from 'node:assert/strict'
import {townPeople,townPlaces} from './testTownData.js'
import {walker,walkingPath,alongRoute,actorImage,placeImage} from './townWalking.js'
import {existsSync} from 'node:fs'
test('every walker has finite positions and valid direction frames across the complete town',()=>{for(const [i,p] of townPeople.entries()){assert.ok(existsSync('public'+actorImage(p.id,i)));for(const t of [0,1,20,60,150,300]){const w=walker(p,i,townPlaces,t);assert.ok(Number.isFinite(w.x)&&Number.isFinite(w.y));assert.ok(w.x>=0&&w.x<=mapSize.width&&w.y>=0&&w.y<=mapSize.height);assert.ok(w.frame+w.direction<24)}}for(const p of townPlaces)if(p.type!=='park')assert.ok(existsSync('public'+placeImage(p)),p.id)})

test('rental-only apartment keeps six distinct households and paths avoid building interiors',async()=>{const {streetRoute}=await import('./townWalking.js');const a=townPlaces.find(p=>p.id==='apartment');assert.equal(a.forSale,false);assert.equal(a.homeIds.length,6);for(const person of townPeople){const from=townPlaces.find(p=>p.id===person.home||p.homeIds?.includes(person.home)),to=townPlaces.find(p=>p.id===person.work);for(const [i,end] of streetRoute(from,to).entries()){if(!i)continue;const start=streetRoute(from,to)[i-1],n=Math.ceil(Math.hypot(end.x-start.x,end.y-start.y)/6);for(let k=1;k<n;k++){const x=start.x+(end.x-start.x)*k/n,y=start.y+(end.y-start.y)*k/n;for(const b of townPlaces)assert.ok(!(x>b.x-b.width/2+5&&x<b.x+b.width/2-5&&y>b.y-b.height/2+5&&y<b.y+b.height/2-5),`${person.name} walks through ${b.id}`)}}}})

test('ground-level navigation bounds clear each other and road paving, with all river crossings on the bridge',async()=>{
 for(const [i,p] of townPlaces.entries()){
  for(const q of townPlaces.slice(i+1))assert.ok(!(Math.abs(p.x-q.x)<(p.width+q.width)/2&&Math.abs(p.y-q.y)<(p.height+q.height)/2),`${p.id} overlaps ${q.id}`)
  for(const s of roadSegments){const pad=s.main?75:33,vertical=s.a[0]===s.b[0],l=Math.min(s.a[0],s.b[0])-(vertical?pad:0),r=Math.max(s.a[0],s.b[0])+(vertical?pad:0),t=Math.min(s.a[1],s.b[1])-(vertical?0:pad),b=Math.max(s.a[1],s.b[1])+(vertical?0:pad);assert.ok(!(p.x+p.width/2>l&&p.x-p.width/2<r&&p.y+p.height/2>t&&p.y-p.height/2<b),`${p.id} overlaps road paving`)}
 }
 const {streetRoute}=await import('./townWalking.js'),bridge=roadSegments.find(s=>s.bridge)
 for(const person of townPeople){const route=streetRoute(townPlaces.find(p=>p.id===person.home||p.homeIds?.includes(person.home)),townPlaces.find(p=>p.id===person.work));for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/5);for(let j=0;j<=n;j++){const x=a.x+(b.x-a.x)*j/(n||1),y=a.y+(b.y-a.y)*j/(n||1);if(x>riverBanks.west+8&&x<riverBanks.east-8)assert.ok(Math.abs(y-bridge.a[1])<=75,`${person.id} crosses the river outside the bridge`)}}}
})

test('ordinary streets keep each direction on its own right-hand lane, including corners',async()=>{
 const {rightLaneRoute}=await import('./townWalking.js')
 for(const [a,b,delta] of [
  [{x:100,y:350},{x:300,y:350},{x:0,y:16}],
  [{x:300,y:350},{x:100,y:350},{x:0,y:-16}],
  [{x:610,y:100},{x:610,y:300},{x:-16,y:0}],
  [{x:610,y:300},{x:610,y:100},{x:16,y:0}]
 ]){
  const route=rightLaneRoute([a,b]);assert.deepEqual(route[0],a);assert.deepEqual(route.at(-1),b)
  assert.deepEqual(route[1],{x:a.x+delta.x,y:a.y+delta.y})
  assert.deepEqual(route.at(-2),{x:b.x+delta.x,y:b.y+delta.y})
 }
 const corner=rightLaneRoute([{x:80,y:350},{x:610,y:350},{x:610,y:650}])
 assert.ok(corner.some(p=>p.x===594&&p.y===366))
 for(let i=1;i<corner.length;i++)assert.ok(corner[i].x===corner[i-1].x||corner[i].y===corner[i-1].y)
})

test('boulevard journeys use the correct sidewalk and walkers independently route their return',async()=>{
 const {streetRoute,alongRoute}=await import('./townWalking.js')
 const len=ps=>ps.slice(1).reduce((n,p,i)=>n+Math.hypot(p.x-ps[i].x,p.y-ps[i].y),0)
 for(const person of townPeople){
  const from=townPlaces.find(p=>p.id===person.home||p.homeIds?.includes(person.home)),to=townPlaces.find(p=>p.id===person.work)
  const forward=streetRoute(from,to),back=streetRoute(to,from)
  for(const path of [forward,back])for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i]
   if(a.y===b.y&&[734,866].includes(a.y)&&Math.abs(b.x-a.x)>32)assert.equal(a.y,b.x>a.x?866:734)
  }
  const distance=len(back)/2,actual=walker(person,0,townPlaces,(len(forward)+distance)/32),expected=alongRoute(back,distance)
  assert.ok(Math.abs(actual.x-expected.x)<1e-6&&Math.abs(actual.y-expected.y)<1e-6)
 }
})

test('a short lane change moves sideways without flashing a different facing direction',()=>{
 const points=[{x:0,y:0},{x:100,y:0},{x:100,y:16},{x:160,y:16},{x:160,y:100}]
 assert.deepEqual(alongRoute(points,108),{x:100,y:8,direction:0})
 assert.equal(alongRoute(points,182).direction,18)
 assert.deepEqual(alongRoute(points,260.000001),{x:160,y:100,direction:18})
})

test('cached commutes give the same sprite and position as a fresh route in both directions',()=>{
 for(const [i,person] of townPeople.entries()){
  const path=walkingPath(person,townPlaces)
  for(const t of [0,12.4,60,150,300]){
   assert.deepEqual(walker(person,i,townPlaces,t,path),walker(person,i,townPlaces,t))
  }
 }
})
