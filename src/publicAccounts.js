import {equipmentLoanPrincipal} from './marketQuotes.js'
import {policyBondQuantity} from './marketQuotes.js'
import {roundMoney,sumMoney} from './money.js'
import {deliveryResults,profitEntries} from './deliveryAccounting.js'
import {town} from './townEconomy.js'
import {bondTrade} from './bondMarket.js'
export const taxRate=.1
export const round=n=>roundMoney(n)
export const incomeTax=n=>round(Math.max(0,n)*taxRate)
export const businessPrior={
 'Maple Bakery':{revenue:8000,cost:3000,distribution:4000},
 'Noah’s Repairs':{revenue:9000,cost:5000,distribution:3500},
 'Maple Bank':{revenue:10000,cost:4000,distribution:0}
}
export const priorPersonalTax=1300,priorBusinessTax=Object.values(businessPrior).reduce((s,p)=>s+incomeTax(p.revenue-p.cost),0)
export function currentTaxes(ids,chapter){const d=deliveryResults(ids,chapter);return {Maya:d.mayaTax,Eric:d.ericTax,'Maple Bakery':d.bakery.tax,'Noah’s Repairs':d.repair.tax}}
export function publicState(ids=[],chapter='intro'){
 const has=x=>ids.includes(x),trade=bondTrade(chapter),sale=has('sale'),purchase=sale&&chapter==='monetary',fiscalSale=sale&&!purchase,g=has('government')?town.governmentShock:0;
 const otherPurchase=purchase?round(town.moneyShock-trade.proceeds):0,otherSoldPrincipal=purchase?(policyBondQuantity-trade.quantity)*100:0;
 const reserve=town.mapleReserves-(g?g-500:0)+(sale?trade.proceeds:0)-(has('supplier')?8000:0)-(has('equipment')?equipmentLoanPrincipal:0);
 const otherReserve=town.otherReserves+(g?g-500:0)+otherPurchase-(fiscalSale?trade.proceeds:0)+(has('supplier')?8000:0)+(has('equipment')?equipmentLoanPrincipal:0);
 const bonds=[['Alice 持有国债本金',600],['Eric 持有国债本金',6000],['Maya 个人持有国债本金',sale?0:8000],['Noah 个人持有国债本金',15000],['央行持有国债本金',town.cbBonds+(purchase?8000+otherSoldPrincipal:0)],['Maple Bank 持有国债本金',town.mapleBonds],['其他银行持有国债本金',town.otherBankBonds],['其他居民与企业持有国债本金',town.otherBondPrincipal-otherSoldPrincipal+(fiscalSale?8000:0)]];
 const money=[['公众持有现金',town.currency],['Maple Bank 央行准备金',round(reserve)],['其他银行央行准备金',round(otherReserve)]];
 const delivery=deliveryResults(ids,chapter),otherProfit=delivery.others.pretax;
 const otherTax=delivery.others.tax,knownTax=Object.values(currentTaxes(ids,chapter)).reduce((a,b)=>a+b,0);
 return {bonds,money,debt:town.debt,base:town.baseMoney+(purchase?town.moneyShock:0),cbBonds:town.cbBonds+(purchase?town.moneyShock:0),reserve,otherReserve,governmentCash:town.treasuryCash-g,taxDue:round(knownTax+otherTax),purchase,trade,otherPurchase,otherSoldPrincipal,otherProfit,otherTax,g,issued:purchase?town.moneyShock:0};
}
export function publicAccount(id,ids,chapter){const s=publicState(ids,chapter),government=id==='政府';
 if(government){const out=s.g;return {policy:policyPosting(id,ids,chapter),public:true,personal:false,assets:[['财政付款账户（Maple Bank）',s.governmentCash],['公共设施净值',town.publicAssets],['暂估应收所得税',s.taxDue]],liabilities:[['未偿国债本金',s.debt]],equity:town.treasuryCash+town.publicAssets-town.debt-out+s.taxDue,opening:town.treasuryCash,closing:s.governmentCash,net:-out,ops:out?[['新增采购：Maple Bakery',-500],['新增采购：其他部门',-(out-500)]]:[],invest:[],finance:[],profit:[['新增公共采购费用',-out],['暂估所得税收入',s.taxDue]],taxRows:[['四位居民上期个人税',priorPersonalTax],['其他居民上期个人税',800000-priorPersonalTax],['三家可见企业上期企业税',priorBusinessTax],['其他企业及银行上期企业税',300000-priorBusinessTax],['上期税收实收合计',1100000,'total']],reconciliation:[...s.bonds,['国债本金持有合计',s.debt,'total'],['政府国债负债',s.debt,'total'],['核对差额',round(s.bonds.reduce((n,r)=>n+r[1],0)-s.debt),'total']],note:'全镇政府新增采购 500,000 元，其中面包店获得 500 元，其他部门获得 499,500 元。款项从已有财政存款支付，不新发债。国债存量按本金 50,000,000 元核对，未来利息未计入本期负债。上期税已收。本期按居民已赚取工资、企业扣除成本费用后的累计利润暂估所得税，结账时再调整。“其他部门”属于小镇范围，按合并口径列示。'}}
 return {policy:policyPosting(id,ids,chapter),public:true,central:true,personal:false,assets:[['持有国债（取得成本）',s.cbBonds],['对其他银行再贷款',town.cbLoans]],liabilities:s.money.map(([n,v])=>[n+'（央行货币负债）',v]),equity:0,opening:0,closing:0,net:0,ops:[],invest:[],finance:[],profit:[],reconciliation:[...s.money,['基础货币总量',s.base,'total'],['央行货币负债合计',s.base,'total'],['核对差额',round(s.money.reduce((n,r)=>n+r[1],0)-s.base),'total'],['向 Maya 个人购债付款',s.purchase?s.trade.proceeds:0],['向其他部门购债付款',s.otherPurchase],['本期购债实际投放货币',s.issued,'total']],note:'央行购债投放总额为 2,499,971.52 元，Maya 个人收到 8,076.80 元，其余部门收到 2,491,894.72 元。新投放金额等额增加债券资产与准备金负债。基础货币是公众现金加银行准备金；商业银行存款另行核算。央行按每份 100.96 元买入 24,762 份，其中 Maya 个人卖出 80 份。本金按每份 100 元核对，成交金额按整数分计算。'}
}
export function policyPosting(id,ids,chapter){
 const s=publicState(ids,chapter),row=(label,before,after)=>({label,before,after,change:round(after-before)});
 if(id==='政府')return {active:s.g>0,title:s.g?'政府用财政存款支付全镇新增采购':'政府采购尚未新增',funding:'全镇新增采购 500,000 元：面包店 500 元，其他部门 499,500 元，均从财政存款支付。',explanation:'政府借记采购费用 500,000 元，贷记财政付款账户 500,000 元。面包店和其他部门分别确认收款及收入。交付方扣除成本与费用后暂估应付税，政府按对应金额暂估应收；不按采购总额直接乘税率。',rows:[row('财政付款账户',town.treasuryCash,s.governmentCash),row('全镇新增采购支出',0,s.g),row('其中：Maple Bakery',0,s.g?500:0),row('其中：其他部门',0,s.g?s.g-500:0),row('本次新发行国债本金',0,0),row('未偿国债本金',town.debt,s.debt)],journal:s.g?[{side:'借',account:'全镇公共采购费用',amount:s.g},{side:'贷',account:'财政付款账户',amount:s.g}]:[],links:[{entity:'Maple Bakery',label:'查看面包店收款'},{entity:'其他居民与企业',label:'查看其他部门收款'},{entity:'Maple Bank',label:'查看付款银行'}]};
 return {active:s.purchase,title:s.purchase?'央行购债，新增 约 250 万元基础货币':'央行尚未新增货币投放',funding:'央行购买全镇已有国债，增加商业银行准备金支付。Maya 个人的债券交易只是整次操作的一部分。',explanation:'债券资产与准备金负债均增加 2,499,971.52 元。其中 8,076.80 元进入 Maple Bank 准备金，其余进入其他银行准备金。后续跨行付款只重新分配准备金。政府未偿国债本金不变。',rows:[row('央行持有国债（取得成本）',town.cbBonds,s.cbBonds),row('银行准备金负债合计',town.baseMoney-town.currency,s.base-town.currency),row('公众持有现金',town.currency,town.currency),row('央行货币负债／基础货币',town.baseMoney,s.base),row('本次新增货币投放',0,s.issued),row('其中：Maya 个人收到',0,s.purchase?s.trade.proceeds:0),row('其中：其他部门收到',0,s.otherPurchase)],journal:s.purchase?[{side:'借',account:'持有国债',amount:s.issued},{side:'贷',account:'商业银行准备金负债',amount:s.issued}]:[],links:[{entity:'Maple Bank',label:'查看 Maple Bank'},{entity:'其他银行',label:'查看其他银行'},{entity:'其他居民与企业',label:'查看其他债券卖方'}]};
}

export function aggregateAccount(id,ids,chapter){
 const s=publicState(ids,chapter),d=deliveryResults(ids,chapter),has=x=>ids.includes(x),bank=id==='其他银行';
 if(bank){const change=round(s.otherReserve-town.otherReserves),ops=[];if(s.g)ops.push(['收到政府向其他部门付款',s.g-500]);if(s.otherPurchase)ops.push(['央行向其他部门购债结算',s.otherPurchase]);if(has('sale')&&!s.purchase)ops.push(['其他部门买入 Maya 个人债券',-s.trade.proceeds]);if(has('supplier'))ops.push(['面粉供应商收款',8000]);if(has('equipment'))ops.push(['设备商收款',equipmentLoanPrincipal]);return {aggregate:true,bankAggregate:true,personal:false,assets:[['央行准备金',s.otherReserve],['客户贷款',town.otherLoans],['持有国债（取得成本）',town.otherBankBonds]],liabilities:[['客户存款',town.otherDeposits+change],['央行再贷款',town.cbLoans]],equity:town.otherBankEquity,opening:town.otherReserves,closing:s.otherReserve,net:change,ops,invest:[],finance:[],cashRows:ops,profit:[],taxRows:[['上期税前利润',400000],['上期企业所得税（10%）',-40000],['上期税后利润',360000,'total']],reconciliation:[['本行央行准备金',s.otherReserve],['央行账面对应负债',s.money[2][1]],['差额',0,'total']],note:'其余商业银行合并列示。期初持有国债 7,000,000 元，按取得成本列示，本金同为 7,000,000 元；本段剧情未出售该持仓，不按市场报价重估。存款属于商业银行负债；准备金是商业银行资产，也是央行负债。政府向其余部门付款、央行购债和供应商收款均在此结算。'};}
 const ops=[],invest=[];if(s.g)ops.push(['政府采购收款',s.g-500]);if(has('supplier'))ops.push(['收回面粉应收款',8000]);if(has('equipment'))ops.push(['向面包店交付设备',equipmentLoanPrincipal]);if(s.purchase)invest.push(['出售国债给央行',s.otherPurchase]);else if(has('sale'))invest.push(['买入 Maya 个人国债',-s.trade.proceeds]);const change=round([...ops,...invest].reduce((n,r)=>n+r[1],0)),closing=town.otherPrivateDeposits+change;
 const bondBook=town.otherBondPrincipal-s.otherSoldPrincipal+(has('sale')&&!s.purchase?s.trade.proceeds:0),receivable=12000-(has('supplier')?8000:0)+d.serviceRevenue,openingEquity=town.otherPrivateDeposits+town.currency+town.otherBondPrincipal+200000000+12000+4000000-town.otherPrivateLoans;
 const profit=profitEntries(d.others);
 return {aggregate:true,profitSummary:d.others,personal:false,assets:[['银行付款账户',closing],['公众现金',town.currency],['持有国债（取得成本）',bondBook],['生产性资产净值',198000000-d.otherDepreciation],['待交付存货',2000000-d.otherCost],['对可见店铺应收款',receivable],['商业银行股权',4000000]],liabilities:[['商业银行借款',town.otherPrivateLoans],['暂估应付所得税',s.otherTax]],equity:openingEquity+d.others.net,opening:town.otherPrivateDeposits+town.currency,closing:closing+town.currency,net:change,ops,invest,finance:[],cashRows:[...ops,...invest],profit,taxRows:[['其他居民上期税前收入',7987000],['其他居民个人税（10%）',-798700],['其他非金融企业上期税前利润',2585000],['其他非金融企业企业税（10%）',-258500],['上期合计已缴所得税',1057200,'total']],reconciliation:[['其他部门国债本金',s.bonds.at(-1)[1]],['其他部门上月增加值',9379500]],note:'包含未出场的居民、供应商与非金融企业，均在小镇境内。部门内部工资、消费和原料交易相互抵销；与可见角色、政府、银行的往来单独列出。公共采购毛利率设为 30%，设备交付为 25%，并各计收入 5% 的管理及履约资产耗用费用。交付结转已持有存货，费用对应生产性资产折旧耗用；本期内部工资等不再重复列支。向可见店铺提供管理服务按 40% 毛利率确认应收和存货耗用。居民已包含在本合并部门，内部往来抵销；本期未另行分红。企业累计税前利润按 10% 暂估税。银行存款与实物现金分别列示。此页记录已发生的剧情交易，不提前记入均衡目标中的其他计划支出。'};
}
