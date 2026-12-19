import test from 'node:test'
import assert from 'node:assert/strict'
import {chapters} from './islmStory.js'
import {entryPlan,visibleCast,destination,walkPosition,paymentEvent} from './storyMotion.js'
import {placeTourCard} from './tourLayout.js'
test('Arrivals precede dialogue; Noah enters the bank only when his loan conversation starts',()=>{
 const lines=chapters.fiscal.lines,repair=lines.findIndex(l=>l.event==='repair'),loan=lines.findIndex(l=>l.who==='Noah'&&l.scene==='bank')
 assert.deepEqual(entryPlan('fiscal',repair,lines),{changed:true,entrants:['Eric']})
 assert.ok(!visibleCast('fiscal',loan-1,lines[loan-1]).includes('Noah'))
 assert.ok(entryPlan('fiscal',loan,lines).entrants.includes('Noah'))
 const goal=destination('workshop','Eric');assert.deepEqual(walkPosition(goal,0),{x:110,y:410,direction:6});const end=walkPosition(goal,1);assert.equal(end.x,goal.x);assert.equal(end.y,goal.y)
})
test('Payments occur once on actual transfers, never on a quote or a proposed future wage',()=>{
 for(const [id,chapter] of Object.entries(chapters))for(const [i,line] of chapter.lines.entries()){
 const payment=paymentEvent(id,i,line)
 if(payment)assert.ok(line.event,'payments require an actual authored transaction')
 if(!line.event)assert.equal(payment,null)
 }
 const repair=chapters.fiscal.lines.findIndex(l=>l.event==='repair')
 assert.deepEqual(paymentEvent('fiscal',repair,chapters.fiscal.lines[repair]),{from:'Eric',to:'Noah',amount:'50'})
 const sale=chapters.monetary.lines.findIndex(l=>l.event==='sale')
 assert.equal(paymentEvent('monetary',sale,chapters.monetary.lines[sale]),null)
 const equipment=chapters.monetary.lines.find(l=>l.event==='equipment')
 assert.equal(equipment.payment.amount,'10,000')

})
test('Tour cards use space outside the target for wide and narrow layouts',()=>{
 for(const [v,r] of [[{width:1440,height:900},{left:20,top:80,width:670,height:700}],[{width:608,height:642},{left:20,top:0,width:560,height:212}],[{width:390,height:700},{left:12,top:80,width:366,height:200}]]){
  const w=Math.min(360,v.width-24),h=250,p=placeTourCard(r,v,w,h)
  assert.ok(p.left>=0&&p.top>=0&&p.left+w<=v.width&&p.top+h<=v.height)
  assert.ok(!(p.left<r.left+r.width&&p.left+w>r.left&&p.top<r.top+r.height&&p.top+h>r.top))
 }
})
