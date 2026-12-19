import test from 'node:test'
import assert from 'node:assert/strict'
import {account,entities} from './gameAccounts.js'
import {deliveryResults} from './deliveryAccounting.js'
import {gameChapters,reachedEvents,shopBalance} from './bankGame.js'
import {sum,statementRows} from './gameStatements.js'
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} != ${b}`)
test('bread delivery recognizes materials, earned wages, overhead and tax before payroll settlement',()=>{
 const ids=['government'],d=deliveryResults(ids,'fiscal'),b=account('Maple Bakery',ids,'fiscal'),e=account('Eric',ids,'fiscal')
 assert.equal(d.bakery.revenue,500);assert.equal(d.bakery.cost,300);assert.equal(d.bakery.gross,200);assert.equal(d.bakery.expense,25);assert.equal(d.bakery.pretax,175);assert.equal(d.bakery.tax,17.5);assert.equal(d.bakery.net,157.5)
 assert.equal(d.ericReceivable,100);assert.equal(d.breadWagesPayable,100)
 const after=account('Maple Bakery',['government','wage'],'fiscal');close(after.closing,b.closing-100);assert.deepEqual(after.profit,b.profit);close(after.equity,b.equity);assert.equal(deliveryResults(['government','wage'],'fiscal').breadWagesPayable,0)
 close(e.assets.find(r=>r[0]==='应收已赚取工资')[1],100)
})
test('repair and aggregate deliveries apply margins and settle old payables without expensing them twice',()=>{
 const d=deliveryResults(['government','repair'],'fiscal');assert.equal(d.repair.gross,30);assert.equal(d.repair.pretax,30);assert.equal(d.repair.tax,3)
 const m=deliveryResults(['equipment'],'monetary');assert.equal(m.others.revenue,10000);assert.equal(m.others.gross,2500);assert.equal(m.others.expense,500);assert.equal(m.others.tax,200)
 const before=account('Maple Bakery',['sale'],'monetary'),after=account('Maple Bakery',['sale','supplier'],'monetary');assert.deepEqual(before.profit,after.profit);close(after.closing,before.closing-8000)
 const p=deliveryResults(['government'],'fiscal');assert.equal(p.others.revenue,499525);assert.equal(p.others.tax,12488.5)
 close(account('政府',['government'],'fiscal').assets.find(r=>r[0]==='暂估应收所得税')[1],12516)
 assert.equal(deliveryResults(['government','sale'],'fiscal').bakery.tax,17.5)
})
test('every narrative step balances taxes, unpaid wages, supplier receivables and profit-to-equity changes',()=>{
 for(const [c,lines]of Object.entries(gameChapters))for(let i=0;i<lines.length;i++){
 const ids=reachedEvents(c,i),a=id=>account(id,ids,c),g=a('政府'),b=a('Maple Bakery'),n=a('Noah’s Repairs'),e=a('Eric'),o=a('其他居民与企业');
 const tax=entities.filter(id=>!['政府','央行'].includes(id)).reduce((s,id)=>s+sum(a(id).liabilities.filter(([label])=>label.includes('所得税'))),0);close(g.assets.find(([label])=>label==='暂估应收所得税')[1],tax)
 close(e.assets.find(([label])=>label==='应收已赚取工资')[1],b.liabilities.find(([label])=>label==='应付 Eric 工资')[1])
 close(o.assets.find(([label])=>label==='对可见店铺应收款')[1],sum([...b.liabilities,...n.liabilities].filter(([label])=>label==='应付供货商'||label==='应付管理服务费')))
 for(const id of ['Maple Bakery','Noah’s Repairs','其他居民与企业']){const v=a(id),base=account(id,[],c);close(v.equity-base.equity,sum(v.profit)+(id==='Maple Bakery'&&ids.includes('contribution')?6000:0));assert.ok(v.assets.filter(([label])=>label.includes('存货')).every(([,value])=>value>=0));const rows=statementRows(v,v.aggregate?'activity':'profit');close(rows.at(-1)[1],sum(v.profit))}
 }
})
