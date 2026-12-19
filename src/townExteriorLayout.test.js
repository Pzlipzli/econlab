import test from 'node:test'
import assert from 'node:assert/strict'
import {townPlaces,townPeople} from './testTownData.js'
import {roomsForPlace} from './townInteriors.js'
import {streetRoute} from './townWalking.js'
import {exteriorLayout,exteriorGreenery} from './townExteriorLayout.js'
import {streetNodes,streetEdges} from './townExterior.js'

test('page-two layout preserves the civic axis and relocated workplaces',()=>{
 const p=id=>townPlaces.find(p=>p.id===id)
 assert.ok(p('farm').y<p('hall').y&&p('hall').y<p('square').y&&p('square').y<p('monetary').y)
 assert.ok(p('workshop').x<610&&p('workshop').y<800)
 assert.ok(p('clinic').x<610&&p('clinic').y>800)
 assert.ok(p('bakery').y>1220&&p('school').y>1220&&p('water').y>1220)
 assert.ok(p('bank').x>1030&&p('bank').y<800)
 assert.ok(p('market').x>1030&&p('market').y>800)
 assert.deepEqual(townPlaces.filter(p=>p.x>1590).map(p=>p.id).sort(),['h4','h5','h6','vacant'])
 for(const p of townPlaces)assert.ok(exteriorLayout[p.id],p.id)
})
test('both apartment blocks provide ten independent rental households without moving people between households',()=>{
 const blocks=townPlaces.filter(p=>p.homeIds),ids=blocks.flatMap(p=>p.homeIds)
 assert.equal(blocks.length,2);assert.equal(new Set(ids).size,10)
 assert.deepEqual([...ids].sort(),['h12','h13','h14','h15','h16','h17','h18','h19','h20','h21'])
 for(const b of blocks){assert.equal(b.forSale,false);assert.equal(b.unitCount,b.homeIds.length);const rooms=roomsForPlace(b.id).filter(r=>r.kind==='home');assert.equal(rooms.length,b.homeIds.length);for(const r of rooms){assert.ok(b.homeIds.includes(r.householdId));assert.equal(r.tenure,'rental_only')}}
 for(const person of townPeople)assert.equal(townPlaces.filter(p=>p.id===person.home||p.homeIds?.includes(person.home)).length,1)
})
test('every building pair has a valid route, with no passage through another building or planted median',()=>{
 for(const from of townPlaces)for(const to of townPlaces){
  const route=streetRoute(from,to);assert.deepEqual(route[0],from.door);assert.deepEqual(route.at(-1),to.door)
  for(let i=1;i<route.length;i++){
   const a=route[i-1],b=route[i];assert.ok(a.x===b.x||a.y===b.y)
   const n=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/8))
   for(let j=0;j<=n;j++){
    const x=a.x+(b.x-a.x)*j/n,y=a.y+(b.y-a.y)*j/n
    for(const p of townPlaces)assert.ok(!(x>p.x-p.width/2+.1&&x<p.x+p.width/2-.1&&y>p.y-p.height/2+.1&&y<p.y+p.height/2-.1),`${from.id} → ${to.id} cuts ${p.id}`)
    for(const [lo,hi]of [[140,540],[1110,1430],[1660,1850]])assert.ok(!(x>lo&&x<hi&&y>788&&y<812),'route enters planted median')
    for(const g of exteriorGreenery){const r=g.median?4:7;assert.ok(!(Math.abs(x-g.x)<r&&Math.abs(y-g.y)<r),`${from.id} → ${to.id} crosses planting base`)}
   }
  }
 }
 for(const [a,b] of streetEdges){assert.ok(streetNodes[a]&&streetNodes[b]);assert.notDeepEqual(streetNodes[a],streetNodes[b])}
})

test('approved artwork keeps roof and street occlusion independently of ground navigation',()=>{
 const p=id=>townPlaces.find(p=>p.id===id)
 const hall=p('hall'),bank=p('bank'),apartment=p('apartment'),park=p('square')
 assert.ok(hall.artworkBox[1]<350&&hall.y-hall.height/2>350)
 assert.ok(bank.artworkBox[1]<apartment.artworkBox[3])
 assert.ok(bank.artworkOrder>apartment.artworkOrder)
 assert.ok(park.artworkBox[0]<park.x-park.width/2)
 for(const place of townPlaces){
  assert.equal(place.door.y,place.artworkBox[3])
  assert.equal(place.door.x,(place.artworkBox[0]+place.artworkBox[2])/2)
 }
})
