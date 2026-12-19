import test from 'node:test'
import assert from 'node:assert/strict'
import {marketDay,marketPoint,predictionEvent,marketDayEnglish} from './marketDay.js'
import {auditTownAccounts,createTownRun,depositBalance,recordTownTask} from './testTownLedger.js'
import {appendStoryEntry,rewindStoryEntry} from './storyHistory.js'

const [fair,ingredients]=marketDay.steps
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} differs from ${b}`)

test('The ingredient order starts at the fair equilibrium and holds demand fixed',()=>{
 const opening=marketPoint(fair),crowd=marketPoint(fair,fair.max),delivery=marketPoint(ingredients,ingredients.max)
 near(opening.price,10)
 near(opening.quantity,30)
 near((crowd.demand-opening.price)/.4,45)
 near(crowd.price,12)
 near(crowd.quantity,40)
 assert.deepEqual(marketPoint(ingredients),crowd)
 near(delivery.price,12.8)
 near(delivery.quantity,38)
 near(delivery.cost-crowd.cost,(ingredients.payments[0].value-40)/10)
 for(const step of marketDay.steps){
  const base=marketPoint(step)
  for(let i=0;i<=Math.round(step.max/step.increment);i++){
   const point=marketPoint(step,Number((i*step.increment).toFixed(2)))
   near(point.price,point.demand-.4*point.quantity)
   near(point.price,point.cost+.2*point.quantity)
   if(step===fair)near(point.cost,base.cost)
   else near(point.demand,base.demand)
  }
  for(const v of [-1,NaN,step.max+step.increment])assert.throws(()=>marketPoint(step,v))
 }
})
test('Every prediction is recordable in both languages, with no cash effect from the first scene',()=>{
 const start=createTownRun()
 for(const price of [-1,0,1])for(const quantity of [-1,0,1]){
  const event=predictionEvent(fair,{price,quantity})
  assert.ok(marketDayEnglish[event.choice])
  assert.deepEqual(recordTownTask(start,event).accounts,start.accounts)
 }
 assert.throws(()=>predictionEvent(ingredients,{price:1,quantity:null}))
})
test('Only collecting the box transfers 52, and replaying the choice settles it once',()=>{
 const first=recordTownTask(createTownRun(),predictionEvent(fair,{price:1,quantity:-1}))
 const log=appendStoryEntry([],{kind:'choice',snapshot:{run:first}})
 const collect=predictionEvent(ingredients,{price:1,quantity:-1})
 const paid=recordTownTask(first,collect)
 const cash=(run,name)=>depositBalance(run.accounts,name)
 assert.equal(cash(first,'Maple Bakery')-cash(paid,'Maple Bakery'),52)
 assert.equal(cash(paid,'Main Street Market')-cash(first,'Main Street Market'),52)
 assert.equal(auditTownAccounts(paid.accounts),true)
 assert.equal(recordTownTask(paid,collect),paid)
 const restored=rewindStoryEntry(log,0).entry.snapshot.run
 assert.deepEqual(recordTownTask(restored,collect),paid)
})
