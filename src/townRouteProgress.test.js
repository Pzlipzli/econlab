import test from 'node:test'
import assert from 'node:assert/strict'
import {pathLength,routeSlice,projectToRoute,routeEndpoint} from './townRouteProgress.js'
import {townStories} from './townStories.js'
import {townPeople} from './testTownData.js'
import {taskStreetRoute} from './townTaskMovement.js'
const path=[{x:0,y:0},{x:100,y:0},{x:100,y:100},{x:200,y:100}]
test('fractional-coordinate journeys retain their exact destination and endpoint arrow',()=>{
 assert.equal(routeEndpoint([]),null)
 assert.equal(routeEndpoint([{x:1,y:1}]),null)
 for(const story of Object.values(townStories)){
  let from=townPeople.find(p=>p.id===story.hero).work
  for(const step of story.steps){
   const points=taskStreetRoute(from,step.place)
   if(pathLength(points)>0){const end=routeEndpoint(points);assert.ok(end);assert.equal(end.x,points.at(-1).x);assert.equal(end.y,points.at(-1).y);assert.ok(Number.isFinite(end.angle))}
   from=step.place
  }
 }
})
test('completed portions disappear while the current position and every remaining corner stay on the road',()=>{
 assert.deepEqual(routeSlice(path,125),[{x:100,y:25},{x:100,y:100},{x:200,y:100}])
 assert.deepEqual(routeSlice(path,100),path.slice(1))
 assert.deepEqual(routeSlice(path,500),[{x:200,y:100}])
 assert.deepEqual(routeSlice([],0),[])
})
test('a route click stops at its projected waypoint; resuming never returns to the building or shortcuts a corner',()=>{
 const hit=projectToRoute(routeSlice(path,50),{x:106,y:80})
 assert.equal(hit.distance,130)
 assert.deepEqual(routeSlice(routeSlice(path,50),0,hit.distance),[{x:50,y:0},{x:100,y:0},{x:100,y:80}])
 assert.deepEqual(routeSlice(path,50+hit.distance),[{x:100,y:80},{x:100,y:100},{x:200,y:100}])
})
test('every chapter journey preserves length and right-side lane vertices after arbitrary intermediate stops',()=>{
 for(const story of Object.values(townStories)){
  let from=townPeople.find(p=>p.id===story.hero).work
  for(const step of story.steps){
   const points=taskStreetRoute(from,step.place),length=pathLength(points)
   for(const fraction of [.1,.37,.75,.99]){
    const distance=length*fraction,prefix=routeSlice(points,0,distance),suffix=routeSlice(points,distance)
    assert.ok(Math.abs(pathLength(prefix)+pathLength(suffix)-length)<1e-7)
    assert.deepEqual(prefix.at(-1),suffix[0])
    assert.deepEqual(suffix.at(-1),points.at(-1))
    for(let i=1;i<suffix.length;i++)assert.ok(Math.abs(suffix[i].x-suffix[i-1].x)<1e-7||Math.abs(suffix[i].y-suffix[i-1].y)<1e-7)
   }
   from=step.place
  }
 }
})
