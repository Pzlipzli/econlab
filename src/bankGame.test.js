import test from 'node:test'
import assert from 'node:assert/strict'
import {gameChapters,reachedEvents,shopBalance,personalRecords,events} from './bankGame.js'
test('both story branches keep every event balance sheet balanced, without double posting',()=>{
 for(const c of ['fiscal','monetary'])for(let i=0;i<gameChapters[c].length;i++){
 const ids=reachedEvents(c,i),b=shopBalance(ids)
 assert.equal(new Set(ids).size,ids.length)
 assert.ok(Math.abs(b.cash+b.bonds+b.equipment+b.inventory-b.payable-b.loan-b.taxPayable-b.wagesPayable-b.expensePayable-b.equity)<1e-6)
 assert.ok(b.cash>=0&&b.bonds>=0&&b.payable>=0)
 assert.deepEqual(shopBalance(ids),b)
 }
 const b=shopBalance(reachedEvents('monetary',999));assert.ok(Math.abs(b.cash-0)<1e-6);assert.equal(b.loan,10000);assert.equal(b.equipment,38000);assert.ok(Math.abs(b.equity-30000)<1e-6)
 assert.deepEqual(reachedEvents('intro',999),[])
})
test('monthly saving allocations and bilingual branch script are complete',()=>{
 for(const p of personalRecords)assert.equal(p.income-p.tax-p.consumption,p.bought+p.cash)
 for(const lines of Object.values(gameChapters))for(const l of lines){assert.ok(l.zh&&l.en);assert.ok(['bank','bakery','workshop'].includes(l.scene));if(l.event)assert.ok(events[l.event])}
 assert.ok(gameChapters.intro.at(-1).choice);assert.ok(gameChapters.fiscal.at(-1).end);assert.ok(gameChapters.monetary.at(-1).end)
})
import {account,entities} from './gameAccounts.js'
test('every personal and business statement reconciles at every story event',()=>{
for(const c of Object.keys(gameChapters))for(let i=0;i<gameChapters[c].length;i++)for(const id of entities){const a=account(id,reachedEvents(c,i),c);const sum=rows=>rows.reduce((s,r)=>s+r[1],0);assert.ok(Math.abs(sum(a.assets)-sum(a.liabilities)-a.equity)<1e-6);assert.ok(Math.abs(a.opening+a.net-a.closing)<1e-6);assert.ok(Math.abs((a.personal?sum(a.cashRows):sum(a.ops)+sum(a.invest)+sum(a.finance))-a.net)<1e-6)}
})
