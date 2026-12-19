import {town} from './townEconomy.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {account,entities} from './gameAccounts.js'
import {gameChapters,reachedEvents,personalRecords} from './bankGame.js'
import {publicState,businessPrior,incomeTax,priorPersonalTax,priorBusinessTax} from './publicAccounts.js'
import {sum,accountSheets,statementRows,pendingStatements} from './gameStatements.js'
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)
test('all prior personal and corporate taxes use 10%, with saving and receipts reconciled',()=>{
 for(const p of personalRecords){assert.equal(p.tax,incomeTax(p.income));assert.equal(p.income-p.tax-p.consumption,p.bought+p.cash)}
 assert.equal(personalRecords.reduce((s,p)=>s+p.tax,0),priorPersonalTax)
 let total=0;for(const [id,p] of Object.entries(businessPrior)){const rows=account(id,[],'intro').taxRows;assert.equal(-rows.find(r=>r[0]==='企业所得税（10%）')[1],(p.revenue-p.cost)*.1);total+=(p.revenue-p.cost)*.1;assert.ok(p.revenue-p.cost-incomeTax(p.revenue-p.cost)>=p.distribution)}
 assert.equal(total,priorBusinessTax);assert.equal(priorPersonalTax+total,2800)
 for(const n of ['Eric','Maya','Noah']){const a=account(n,[],'intro');close(a.opening+a.net,a.closing)}
})
test('sovereign bonds and central money liabilities reconcile at every authored event',()=>{
 for(const c of Object.keys(gameChapters))for(let i=0;i<gameChapters[c].length;i++){
 const ids=reachedEvents(c,i),s=publicState(ids,c),g=account('政府',ids,c),cb=account('央行',ids,c),bank=account('Maple Bank',ids,c)
 close(sum(s.bonds),sum(g.liabilities));close(sum(s.money),sum(cb.liabilities));close(sum(s.money),s.base);close(sum(cb.assets),sum(cb.liabilities));close(bank.assets[0][1],s.reserve)
 close(sum(g.assets),sum(g.liabilities)+g.equity)
 const due=entities.filter(id=>id!=='政府'&&id!=='央行').reduce((n,id)=>n+sum(account(id,ids,c).liabilities.filter(([label])=>label.includes('所得税'))),0);close(due,s.taxDue)
 for(const id of ['政府','央行']){const a=account(id,ids,c);for(const sheet of accountSheets(a))assert.ok(statementRows(a,sheet).every(r=>Number.isFinite(r[1])))}
 }
})
test('purchases transfer existing bonds; only central bank buying expands the monetary base',()=>{
 const base=publicState(),f=publicState(reachedEvents('fiscal',999),'fiscal'),m=publicState(reachedEvents('monetary',999),'monetary')
 assert.equal(base.debt,50000000);assert.equal(f.debt,base.debt);assert.equal(m.debt,base.debt);assert.equal(f.base,base.base);close(m.base-base.base,town.moneyShock);close(m.cbBonds-base.cbBonds,town.moneyShock)
 close(publicState(['government'],'fiscal').reserve,base.reserve-499500)
 assert.ok(pendingStatements(['sale'],'monetary').some(p=>p.entity==='央行'&&p.sheet==='reconcile'))
 assert.ok(pendingStatements(['government'],'fiscal').some(p=>p.entity==='政府'))
})

test('policy journals show the funding source, equal debits and credits, and permanent before/after amounts',()=>{
 const gov=account('政府',['government'],'fiscal'),cb=account('央行',['sale'],'monetary')
 for(const a of [gov,cb]){assert.ok(a.policy.active);close(a.policy.journal.filter(j=>j.side==='借').reduce((s,j)=>s+j.amount,0),a.policy.journal.filter(j=>j.side==='贷').reduce((s,j)=>s+j.amount,0));for(const r of a.policy.rows)close(r.after-r.before,r.change)}
 assert.deepEqual(gov.policy.rows.find(r=>r.label==='财政付款账户'),{label:'财政付款账户',before:10000000,after:9500000,change:-500000})
 assert.equal(gov.policy.rows.find(r=>r.label==='本次新发行国债本金').after,0)
 close(sum(gov.profit),gov.equity-account('政府',[],'fiscal').equity)
 close(cb.policy.rows.find(r=>r.label==='央行货币负债／基础货币').change,town.moneyShock)
 const later=account('央行',reachedEvents('monetary',999),'monetary');assert.deepEqual(later.policy.rows,cb.policy.rows)
 assert.equal(account('央行',[],'monetary').policy.active,false)
 assert.equal(account('政府',[],'fiscal').policy.journal.length,0)
 const pending=pendingStatements(['sale'],'monetary'),entry=pending.find(p=>p.entity==='央行'&&p.sheet==='policy');assert.ok(entry)
 assert.ok(!pendingStatements(['sale'],'monetary',{[entry.key]:entry.values}).some(p=>p.key===entry.key))
 assert.equal(account('央行',['sale'],'monetary').policy.rows.find(r=>r.label==='本次新增货币投放').after,town.moneyShock)
})



test('initial bank sovereign portfolios reconcile with ownership and private borrowing throughout both branches',()=>{
 for(const chapter of Object.keys(gameChapters))for(let i=0;i<gameChapters[chapter].length;i++){
  const ids=reachedEvents(chapter,i),state=publicState(ids,chapter);
  for(const [id,amount] of [['Maple Bank',3000000],['其他银行',7000000]]){
   const a=account(id,ids,chapter);
   close(a.assets.find(([label])=>label==='持有国债（取得成本）')[1],amount);
   close(state.bonds.find(([label])=>label.replaceAll(" ","")===`${id}持有国债本金`.replaceAll(" ",""))[1],amount);
   close(sum(a.assets),sum(a.liabilities)+a.equity);
  }
  close(sum(state.bonds),50000000);
 }
 const bank=account('Maple Bank',[],'intro'),others=account('其他银行',[],'intro');
 close(sum(bank.assets),21000000);close(sum(others.assets),43000000);
 close(account('其他居民与企业',[],'intro').assets.find(([n])=>n==='持有国债（取得成本）')[1],24970400);
 close(account('其他居民与企业',[],'intro').liabilities.find(([n])=>n==='商业银行借款')[1],33986000);
});
