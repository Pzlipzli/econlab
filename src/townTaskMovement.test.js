import test from 'node:test'
import assert from 'node:assert/strict'
import {townStories} from './townStories.js'
import {townPeople,townPlaces} from './testTownData.js'
import {riverBanks} from './townExterior.js'
import {roomById,taskTarget,roomRoute,roomFree,initialRoomPoint,taskStreetRoute,placeById} from './townTaskMovement.js'
test('all task objects and people can be approached from the door without crossing furniture',()=>{
 for(const story of Object.values(townStories))for(const step of story.steps){const base=roomById(step.place),target=taskTarget(story,step),room=target.kind==='person'?{...base,objects:[...base.objects,{x:target.point.x-7,y:target.point.y-4,w:14,h:8}]}:base,path=roomRoute(room,{x:240,y:316},target.stand);assert.ok(Math.hypot(path.at(-1).x-target.stand.x,path.at(-1).y-target.stand.y)<35,step.title);for(let i=0;i<path.length;i++){assert.ok(roomFree(room,path[i]),step.title);if(i)assert.equal(Math.abs(path[i].x-path[i-1].x)+Math.abs(path[i].y-path[i-1].y),4)}const back=roomRoute(room,path.at(-1),{x:240,y:316});assert.deepEqual(back.at(-1),{x:240,y:316});assert.ok(roomFree(base,initialRoomPoint(base)))}
})
test('all chapter journeys use connected frontage paths and roads, crossing the river only on the bridge',()=>{
 for(const story of Object.values(townStories)){let from=townPeople.find(p=>p.id===story.hero).work;for(const step of story.steps){const path=taskStreetRoute(from,step.place);assert.deepEqual(path[0],placeById(from).door);assert.deepEqual(path.at(-1),placeById(step.place).door);for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i];assert.ok(a.x===b.x||a.y===b.y);for(let t=0;t<=1;t+=.02){const x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;if(x>riverBanks.west&&x<riverBanks.east)assert.ok([734,866].includes(y),'only bridge sidewalks cross river');for(const p of townPlaces.filter(p=>p.type!=='park'))assert.ok(!(x>p.x-p.width/2+.1&&x<p.x+p.width/2-.1&&y>p.y-p.height/2+.1&&y<p.y+p.height/2-.1),`${story.hero}: route cuts ${p.name}`)}}from=step.place}}
})
