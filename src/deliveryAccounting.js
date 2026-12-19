import {equipmentLoanPrincipal} from './marketQuotes.js'
import {policyBondQuantity} from './marketQuotes.js'
import {roundMoney,sumMoney} from './money.js'
import {bondTrade} from './bondMarket.js'
import {town} from './townEconomy.js'
const round=n=>roundMoney(n)
const tax=n=>round(Math.max(0,n)*.1)
export const deliveryAssumptions={bakery:{margin:.4,expenseRate:.05},repair:{margin:.6,expenseRate:0},publicOrders:{margin:.3,expenseRate:.05},equipment:{margin:.25,expenseRate:.05}}
function result(revenue,cost,expense,gain,orders){const gross=round(revenue-cost),pretax=round(gross-expense+gain),incomeTax=tax(pretax);return {revenue,cost,expense,gain,gross,pretax,tax:incomeTax,net:round(pretax-incomeTax),orders}}
export function deliveryResults(ids,chapter){
 const has=x=>ids.includes(x),g=has('government'),r=has('repair'),equip=has('equipment'),sale=has('sale'),mon=chapter==='monetary',trade=bondTrade(chapter)
 const breadRevenue=g?500:0,repairRevenue=r?50:0,publicRevenue=g?town.governmentShock-500:0,equipmentRevenue=equip?equipmentLoanPrincipal:0,serviceRevenue=g?25:0
 const otherProceeds=sale&&mon?round(town.moneyShock-trade.proceeds):0,otherPrincipal=(sale&&mon?(policyBondQuantity-trade.quantity)*100:0)
 const bakery=result(breadRevenue,g?300:0,g?25:0,0,[{name:'早餐订单',...deliveryAssumptions.bakery}])
 bakery.noBondInvestment=true;
 bakery.costNotes='面包交付时：存货耗用 200 元、应付 Eric 工资 100 元，共计营业成本 300 元；另确认应付管理服务费 25 元。发放工资与结清旧货款均不再次影响利润。';
 const repair=result(repairRevenue,r?20:0,0,0,[{name:'维修服务',...deliveryAssumptions.repair}])
 repair.costNotes='维修完成时结转已有耗材存货 20 元，不发生新的耗材采购或管理服务交易。店主 Noah 的个人提款属于利润分配，不重复作为工资费用。';
 const otherCost=round(publicRevenue*.7+equipmentRevenue*.75+serviceRevenue*.6),otherDepreciation=round(publicRevenue*.05+equipmentRevenue*.05)
 const others=result(publicRevenue+equipmentRevenue+serviceRevenue,otherCost,otherDepreciation,round(otherProceeds-otherPrincipal),[{name:'公共采购',...deliveryAssumptions.publicOrders},{name:'设备交付',...deliveryAssumptions.equipment}])
 others.costNotes='采购和设备交付的营业成本从期初存货结转；5% 其他费用对应履约设备折旧、管理资产耗用。部门内部工资等已包含在存货成本中，合并时不再重复列支。向可见店铺提供管理服务按 40% 毛利率单列应收及耗用。';
 return {mayaGain:sale?trade.gain:0,mayaTax:sale?tax(trade.gain):0,bakery,repair,others,otherCost,otherDepreciation,serviceRevenue,ericIncome:g||has('wage')?100:0,ericReceivable:g&&!has('wage')?100:0,ericTax:g||has('wage')?10:0,breadInventoryUsed:g?200:0,repairInventoryUsed:r?20:0,breadWagesPayable:g&&!has('wage')?100:0}
}
export const profitEntries=p=>[['营业收入',p.revenue],['营业成本',-p.cost],['管理及履约费用',-p.expense],...(!p.noBondInvestment?[['债券处置损益',p.gain]]:[]),['暂估所得税费用（10%）',-p.tax]]
export const profitDisplay=p=>[['营业收入',p.revenue],['营业成本',-p.cost],['毛利润',p.gross,'total'],['管理及履约费用',-p.expense],...(!p.noBondInvestment?[['债券处置损益',p.gain]]:[]),['税前利润',p.pretax,'total'],['暂估所得税费用（10%）',-p.tax],['净利润',p.net,'total']]
