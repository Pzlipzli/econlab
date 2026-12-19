import test from 'node:test'
import assert from 'node:assert/strict'
import {newsAgency,newsBudget,newResidentBudgets,livingBasket,residentBudget,supplyExpansion} from './newsAgency.js'
import {townPeople} from './testTownData.js'
import {personFinance,firmFinance,rentalProperty} from './townCalibration.js'
import {townAccounts,auditTownAccounts,createTownRun,recordTownTask} from './testTownLedger.js'
test('news staff income, operating budget and household plans reconcile without double owner income',()=>{
 const b=newsBudget();assert.equal(b.revenue,216000);assert.equal(b.cost,210200);assert.equal(b.retained,4930)
 assert.equal(newsAgency.costs.filter(r=>newsAgency.staff.includes(r.counterparty)).reduce((n,r)=>n+r.annual,0),newsAgency.staff.reduce((n,id)=>n+personFinance[id].annual,0))
 for(const id of newsAgency.staff){const r=residentBudget(id);assert.equal(r.gross,r.tax+r.rent+r.consumption+r.pensionContribution+r.saving);assert.ok(r.saving>0);assert.ok(townPeople.some(p=>p.id===id&&p.work==='newsroom'))}
 assert.equal(personFinance['Daniel Reed'].ownerSalary,true)
 assert.equal(newsAgency.income[0].annual,new Set(townPeople.map(p=>p.home)).size*15*12)
 assert.equal(newsAgency.deposit+Object.values(newResidentBudgets).reduce((n,r)=>n+r.deposit,0),newsAgency.loan)
 assert.equal(townAccounts['Creek Gazette'].equity,4000000)
 assert.equal(auditTownAccounts(),true)
})
test('housing and necessity expansion count purchases once and keep existing property value',()=>{
 for(const id of ['Main Street Market','Maple Bakery','Oak Clinic'])assert.equal(supplyExpansion[id].annual,livingBasket.filter(r=>r.payee===id).reduce((n,r)=>n+r.monthly*12*2,0))
 assert.equal(supplyExpansion['Creek Homes'].annual,2*310*52+12000)
 assert.equal(rentalProperty.count,10);assert.equal(rentalProperty.value,4000000)
 assert.equal(firmFinance['Creek Homes'].stock+firmFinance['Creek Homes'].rentalOffice,750000)
 assert.equal(firmFinance['Creek Gazette'].wageRatio,null)
})
test('news payroll uses the existing audited transfer ledger and cannot post twice',()=>{
 const start=createTownRun(),event={id:'news-payroll-test',title:'记者周薪',payments:[{from:'Creek Gazette',to:'Chloe Bennett',value:1400,kind:'service',label:'记者合同周薪'}]}
 const result=recordTownTask(start,event)
 assert.equal(result.accounts['Creek Gazette'].assets[0][1],(33000-1400)*100)
 assert.equal(result.accounts['Chloe Bennett'].assets[0][1],(3000+1400)*100)
 assert.equal(start.journal.length,0);assert.equal(result.journal.length,1)
 assert.equal(recordTownTask(result,event),result);assert.equal(auditTownAccounts(result.accounts),true)
})
