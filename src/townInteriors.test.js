import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {townInteriors,roomsForPlace,interiorActorPosition} from './townInteriors.js'
import {townPeople,townPlaces,townOrganizations} from './testTownData.js'
import {auditTownAccounts} from './testTownLedger.js'
test('every resident has one furnished home and their correct staffed workplace',()=>{
 assert.equal(townInteriors.length,35);assert.equal(new Set(townInteriors.map(r=>r.id)).size,35)
 for(const p of townPeople){const homes=townInteriors.filter(r=>r.kind==='home'&&r.actors.some(a=>a.id===p.id)),work=townInteriors.filter(r=>r.kind==='work'&&r.actors.some(a=>a.id===p.id));assert.equal(homes.length,1,p.id);assert.equal(work.length,1,p.id);assert.equal(homes[0].householdId,p.home);assert.equal(work[0].placeId,p.work);for(const fixture of ['bed','kitchen','stove','fridge','sink','toilet','shower'])assert.ok(homes[0].objects.some(o=>o.asset===fixture),`${p.id}: ${fixture}`);assert.ok(homes[0].objects.filter(o=>o.asset==='bed').length>=homes[0].actors.length)}
 for(const org of townOrganizations)assert.ok(roomsForPlace(org.place)[0].actors.length>0)
 for(const place of townPlaces.filter(p=>p.type!=='park'))assert.ok(roomsForPlace(place.id).length>0,place.id)
 auditTownAccounts()
})
test('six apartment units retain separate occupants and rental-only tenure',()=>{
 const rooms=roomsForPlace('apartment');assert.equal(rooms.length,7);assert.equal(rooms.filter(r=>r.kind==='lobby').length,1);for(const r of rooms){assert.equal(r.tenure,'rental_only');if(r.kind==='home'){assert.equal(r.actors.length,1);assert.ok(['h12','h13','h14','h15','h16','h17'].includes(r.householdId))}}assert.equal(roomsForPlace('vacant')[0].actors.length,0)
})
test('all interior art exists and actors stay within clear passages',()=>{
 for(const r of townInteriors){assert.ok(existsSync(`public/assets/town-interiors/${r.id}.png`));assert.ok(townPlaces.some(p=>p.id===r.placeId));for(const o of r.objects){assert.ok(existsSync(`public/assets/town-interiors/${o.asset}.png`),o.asset);assert.ok(o.x>=0&&o.y>=0&&o.x+o.w<=480&&o.y+o.h<=336,`${r.id}: ${o.label}`)}for(const a of r.actors){assert.ok(townPeople.some(p=>p.id===a.id));for(let t=0;t<14;t+=.25){const p=interiorActorPosition(a,t);assert.ok(p.x>=16&&p.x<=464&&p.y>=46&&p.y<=320);for(const o of r.objects.filter(o=>!o.asset.startsWith('rug-'))){assert.ok(!(p.x+5>o.x&&p.x-5<o.x+o.w&&p.y>o.y&&p.y-28<o.y+o.h),`${r.id}: ${a.id} overlaps ${o.label}`)}for(const [x,y,w,h] of r.walls)assert.ok(!(p.x+5>x&&p.x-5<x+w&&p.y>y&&p.y-28<y+h),`${r.id}: actor crosses wall`)}}}
})

test('denser furnishing still connects every resident position to the room exit',()=>{
 const step=4,key=(x,y)=>`${x},${y}`
 for(const r of townInteriors.filter(r=>r.actors.length)){
  const obstacles=[...r.objects.filter(o=>!o.passable&&!o.asset.startsWith('rug-')).map(o=>[o.x,o.y,o.w,o.h]),...r.walls]
  const free=(x,y)=>x>=20&&x<=460&&y>=48&&y<=320&&!obstacles.some(([a,b,w,h])=>x+4>a&&x-4<a+w&&y+4>b&&y-4<b+h)
  const visited=new Set([key(240,316)]),queue=[[240,316]]
  for(let i=0;i<queue.length;i++){const [x,y]=queue[i];for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const xx=x+dx,yy=y+dy,k=key(xx,yy);if(free(xx,yy)&&!visited.has(k)){visited.add(k);queue.push([xx,yy])}}}
  for(const a of r.actors)for(const p of a.route)assert.ok(visited.has(key(Math.round(p.x/step)*step,Math.round(p.y/step)*step)),`${r.id}: ${a.id} cannot reach exit`)
 }
})
