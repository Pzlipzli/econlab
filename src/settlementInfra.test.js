import test from 'node:test'
import assert from 'node:assert/strict'
import {cents,order,ratio} from './money.js'
import {quotedBond,policyPurchase} from './marketQuotes.js'
import {replayLedger,auditLedger,settleEvent} from './settlementInfra.js'
import {gameChapters,reachedEvents} from './bankGame.js'
import {candlesFor} from './bondMarket.js'
test('quotes require a cent tick, integer quantities, and safe settlement totals',()=>{
 assert.equal(order('100.96',200).amountCents,2019200);assert.equal(order('99.06',200).amountCents,1981200);
 for(const args of [[100.961538,200],[1,1.5],[1,0],[NaN,1],[1,Number.MAX_SAFE_INTEGER]])assert.throws(()=>order(...args));
 assert.equal(ratio(1,1,2),1);assert.equal(ratio(-1,1,2),-1);assert.equal(cents('0.01'),1);
 for(const c of ['intro','fiscal','monetary']){const q=quotedBond(c);assert.equal(q.rate,105/q.price-1);for(const candle of candlesFor(c))for(const n of Object.values(candle))assert.doesNotThrow(()=>cents(n))}
 assert.equal(policyPurchase.proceeds,2499971.52);
});
test('every authored transition passes exact cent accounting and replay is deterministic',()=>{
 for(const [chapter,lines] of Object.entries(gameChapters))for(let i=0;i<lines.length;i++){
 const ids=reachedEvents(chapter,i),state=replayLedger(ids,chapter);assert.equal(auditLedger(state),true);assert.deepEqual(replayLedger(ids,chapter),state);
 }
});
test('a one-cent imbalance, duplicate settlement, and invalid event are rejected',()=>{
 const state=replayLedger(['government','wage','repair'],'fiscal');state.accounts.Eric.assets[0][1]++;assert.throws(()=>auditLedger(state),/结算核对失败/);
 assert.throws(()=>settleEvent(['government'],'government','fiscal'),/重复/);
 assert.throws(()=>settleEvent([],'fake','fiscal'),/未知/);
});
