import {roundedCents} from './money.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {account} from './gameAccounts.js'
import {replayLedger} from './settlementInfra.js'
import {bondTrade} from './bondMarket.js'
import {businessRecords} from './businessRecords.js'
const row=(a,k,n)=>a[k].find(([label])=>label===n)?.[1]||0;
test('personal sale never affects bakery profit, cash or bond holdings; capital is a distinct event',()=>{
 for(const chapter of ['fiscal','monetary']){
 const trade=bondTrade(chapter),m=account('Maya',[],chapter),b=account('Maple Bakery',[],chapter),sold=account('Maya',['sale'],chapter),shop=account('Maple Bakery',['sale'],chapter);
 assert.equal(row(m,'assets','债券'),8000);assert.equal(trade.quantity,80);
 assert.deepEqual(shop.assets,b.assets);assert.deepEqual(shop.profit,b.profit);
 assert.equal(row(sold,'assets','债券'),0);assert.equal(roundedCents(row(sold,'assets','付款账户'))-490000,trade.amountCents);
 assert.ok(!shop.assets.some(([n])=>n==='债券'));assert.ok(!shop.profit.some(([n])=>n.includes('债券')));
 const funded=account('Maple Bakery',['sale','contribution'],chapter),owner=account('Maya',['sale','contribution'],chapter);
 assert.equal(funded.closing,8000);assert.equal(funded.equity-shop.equity,6000);assert.deepEqual(funded.profit,shop.profit);
 assert.equal(row(owner,'assets','面包店股权（投入成本）'),30000);assert.ok(Math.abs(row(sold,'assets','付款账户')-row(owner,'assets','付款账户')-6000)<1e-8);
 assert.deepEqual(funded.finance,[['Maya 投入资本',6000]]);
 assert.equal(businessRecords(['sale','contribution'],chapter).at(-1).title,'Maya 向面包店投入资本');
 replayLedger(['sale','contribution','supplier'],chapter);
 }
});
