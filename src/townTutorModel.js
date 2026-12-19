import {town,consumption,investment,liquidityDemand,moneyIncomeElasticity,moneyRateElasticity} from './townEconomy.js'
export const townScenarios={baseline:['共同起点','Baseline'],fiscal_expansion:['政府采购增加','Government purchases rise'],fiscal_contraction:['政府采购减少','Government purchases fall'],monetary_expansion:['央行投放货币','Monetary expansion'],monetary_contraction:['央行回收货币','Monetary contraction'],investment_decline:['投资意愿下降','Investment demand falls'],consumption_decline:['消费意愿下降','Consumption demand falls'],money_demand_increase:['货币需求增加','Money demand rises']}
export function simulateTown(scenario){
 if(!Object.hasOwn(townScenarios,scenario))throw Error('unsupported_scenario')
 const g=town.government+(scenario==='fiscal_expansion'?town.governmentShock:scenario==='fiscal_contraction'?-town.governmentShock:0)
 const h=town.baseMoney+(scenario==='monetary_expansion'?town.moneyShock:scenario==='monetary_contraction'?-town.moneyShock:0)
 const di=scenario==='investment_decline'?-250000:0,dc=scenario==='consumption_decline'?-250000:0,k=scenario==='money_demand_increase'?1.1:1
 const output=i=>town.output+(investment(i)-town.investment+g-town.government+di+dc)/.532
 let lo=.01,hi=.12;for(let n=0;n<90;n++){let i=(lo+hi)/2;if(k*liquidityDemand(output(i),i)>h)lo=i;else hi=i}
 const i=(lo+hi)/2,y=output(i),c=consumption(y)+dc,inv=investment(i)+di
 const x=y=>70+(y-8000000)/4500000*490,v=i=>280-(i-.01)/.09*250
 const path=points=>points.map(([a,b],n)=>`${n?'L':'M'}${x(a)},${v(b)}`).join(' ')
 return {scenario,label:townScenarios[scenario],changes:{government:g-town.government,baseMoney:h-town.baseMoney,autonomousInvestment:di,autonomousConsumption:dc,moneyDemandFactor:k},equilibrium:{y,i,c,investment:inv,g,h},is:path(Array.from({length:100},(_,n)=>{const i=.10-n*.09/99;return [output(i),i]})),lm:path(Array.from({length:100},(_,n)=>{const y=8000000+n*4500000/99;return [y,.05*(k*town.baseMoney/h*(y/town.output)**moneyIncomeElasticity)**(1/moneyRateElasticity)]})),point:{x:x(y),y:v(i)}}
}
