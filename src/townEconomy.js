import {quotedBond,policyPurchase} from './marketQuotes.js'
// All flows are monthly; i is an annual decimal rate; prices are fixed at P=1.
// Initial bank portfolios include sovereign bonds at par. Relative to the earlier
// allocation, private bonds and private bank borrowing both fall by 10m;
// deposits, reserves, sovereign debt and every sector’s net worth stay unchanged.
export const town={output:10000000,consumption:6500000,investment:1500000,government:2000000,baseMoney:25000000,rate:.05,governmentShock:500000,moneyShock:policyPurchase.proceeds,debt:50000000,treasuryCash:10000000,publicAssets:70000000,cbBonds:15000000,cbLoans:10000000,currency:5000000,mapleReserves:2000000,mapleDeposits:20000000,mapleLoans:16000000,mapleBonds:3000000,mapleEquity:1000000,otherReserves:18000000,otherDeposits:30000000,otherLoans:18000000,otherBankBonds:7000000,otherBankEquity:3000000,otherBondPrincipal:24970400,otherPrivateDeposits:39981250,otherPrivateLoans:33986000}
export const consumption=y=>6500000+.65*(.72*y-7200000)
export const investment=i=>1500000-25000000*(i-.05)+100000000*(i-.05)**2
export const goodsOutput=(i,g)=>10000000+(investment(i)-1500000+g-2000000)/(1-.65*.72)
// Elasticities calibrated jointly to the two authored policy scenarios.
const fiscalRate=quotedBond('fiscal').rate,monetaryRate=quotedBond('monetary').rate
const incomeRatio=Math.log(goodsOutput(monetaryRate,2000000)/10000000)/Math.log(goodsOutput(fiscalRate,2500000)/10000000)
export const moneyRateElasticity=Math.log(1+town.moneyShock/town.baseMoney)/(Math.log(fiscalRate/.05)*incomeRatio+Math.log(.05/monetaryRate))
export const moneyIncomeElasticity=moneyRateElasticity*Math.log(fiscalRate/.05)/Math.log(goodsOutput(fiscalRate,2500000)/10000000)
export const liquidityDemand=(y,i)=>25000000*(y/10000000)**moneyIncomeElasticity*(.05/i)**moneyRateElasticity
export function townEquilibrium(chapter='intro',active=false){
 const g=town.government+(active&&chapter==='fiscal'?town.governmentShock:0),h=town.baseMoney+(active&&chapter==='monetary'?town.moneyShock:0)
 let lo=.01,hi=.12;for(let n=0;n<90;n++){const i=(lo+hi)/2,y=goodsOutput(i,g);if(liquidityDemand(y,i)>h)lo=i;else hi=i}
 const i=(lo+hi)/2,y=goodsOutput(i,g);return {y,i,c:consumption(y),investment:investment(i),g,h,householdIncome:.8*y,personalTax:.08*y,businessProfit:.3*y,businessTax:.03*y,totalTax:.11*y}
}
export function townProductionRows(){return [['Maple Bakery',7500],['Noah’s Repairs',4000],['Maple Bank',9000],['其他银行',600000],['其他居民与非金融企业',9379500]]}
export function economyChart(chapter,active){
 const eq=townEquilibrium(chapter,active),base=townEquilibrium();const x=y=>70+(y-8000000)/4500000*490,v=i=>280-(i-.01)/.09*250
 const isPath=g=>Array.from({length:100},(_,n)=>{const i=.10-n*.09/99;return `${n?'L':'M'}${x(goodsOutput(i,g))},${v(i)}`}).join(' ')
 const lmPath=h=>Array.from({length:100},(_,n)=>{const y=8000000+n*4500000/99,i=.05*(25000000/h*(y/10000000)**moneyIncomeElasticity)**(1/moneyRateElasticity);return `${n?'L':'M'}${x(y)},${v(i)}`}).join(' ')
 return {is:isPath(eq.g),lm:lmPath(eq.h),oldIS:isPath(base.g),oldLM:lmPath(base.h),point:{x:x(eq.y),y:v(eq.i)},old:{x:x(base.y),y:v(base.i)},equilibrium:eq,ticks:[8000000,10000000,12500000].map(y=>({x:x(y),label:y/10000}))}
}
