import {quotedBond} from './marketQuotes.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {town,townEquilibrium,consumption,investment,liquidityDemand,townProductionRows} from './townEconomy.js'
import {account,entities} from './gameAccounts.js'
import {gameChapters,reachedEvents,personalRecords} from './bankGame.js'
import {publicState,businessPrior} from './publicAccounts.js'
import {sum} from './gameStatements.js'
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} ≠ ${b}`)
test('town monthly production, expenditure, taxes, and saving reconcile at baseline and both equilibria',()=>{
 close(sum(townProductionRows()),town.output)
 for(const chapter of ['intro','fiscal','monetary']){const q=townEquilibrium(chapter,true);close(q.y,q.c+q.investment+q.g);close(liquidityDemand(q.y,q.i),q.h);close(q.householdIncome-q.personalTax-q.c + q.businessProfit-q.businessTax-.1*q.y + q.totalTax-q.g,q.investment);close(q.householdIncome,.8*q.y)}
 const f=townEquilibrium('fiscal',true),m=townEquilibrium('monetary',true);close(f.i,quotedBond('fiscal').rate);close(m.i,quotedBond('monetary').rate);close(f.investment,investment(f.i));close(m.investment,investment(m.i));assert.ok(f.y>town.output&&m.y>town.output)
 for(let i=.01;i<.10;i+=.005)assert.ok(investment(i+.001)<investment(i))
 assert.ok(consumption(11000000)>consumption(10000000))
 close(personalRecords.reduce((n,p)=>n+p.tax,0)+798700,800000)
 close(Object.values(businessPrior).reduce((n,p)=>n+(p.revenue-p.cost)*.1,0)+258500+40000,300000)
})
test('every settlement has matching deposits, reserves, debt holdings, and tax receivables across all sectors',()=>{
 for(const [chapter,lines] of Object.entries(gameChapters))for(let i=0;i<lines.length;i++){
 const ids=reachedEvents(chapter,i),s=publicState(ids,chapter),a=id=>account(id,ids,chapter),banks=[a('Maple Bank'),a('其他银行')],deposits=banks.reduce((n,b)=>n+b.liabilities.find(r=>r[0]==='客户存款')[1],0)
 const holders=entities.filter(id=>!['Maple Bank','其他银行','央行'].includes(id)).reduce((n,id)=>n+a(id).assets.filter(r=>['付款账户','银行付款账户','财政付款账户（Maple Bank）'].includes(r[0])).reduce((k,r)=>k+r[1],0),0)
 close(deposits,holders)
 close(sum(s.bonds),town.debt);close(sum(s.money),s.base)
 close(banks.reduce((n,b)=>n+b.assets.find(r=>r[0].includes('准备金'))[1],0)+town.currency,s.base)
 const borrowing=entities.filter(id=>!['Maple Bank','其他银行','央行','政府'].includes(id)).reduce((n,id)=>n+sum(a(id).liabilities.filter(r=>r[0].includes('借款')||r[0]==='设备贷款')),0)
 close(borrowing,banks.reduce((n,b)=>n+b.assets.find(r=>r[0]==='客户贷款')[1],0))
 for(const id of entities){const v=a(id);close(sum(v.assets),sum(v.liabilities)+v.equity)}
 }
})
