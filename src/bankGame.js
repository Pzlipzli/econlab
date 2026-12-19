import {equipmentLoanPrincipal} from './marketQuotes.js'
import {order,yuan} from './money.js'
import {deliveryResults} from './deliveryAccounting.js'
import {bondTrade} from './bondMarket.js'
// Authored branches. Balances are replayed from events, never mutated by opening a panel.
const line=(scene,speaker,zh,en,extra={})=>({scene,speaker,zh,en,...extra})
export const gameChapters={
intro:[
line('bank','Alice','我是 Alice Morgan，小镇银行的工作人员，负责为小镇居民办理储蓄和贷款业务。','I’m Alice Morgan, the town bank clerk handling saving and loan enquiries.'),
line('bank','Alice','在这个小镇的简化设定中，居民把储蓄留作现金，或购买有息债券。贷款利率参考债券收益率，银行按 0.01 个百分点报价。','In our simplified town, residents hold cash or interest-bearing bonds; loan rates track bond yields and are quoted to 0.01 percentage points.'),
line('bank','Alice','这里我可以查看自己的资产负债表和现金流量表。','Here I can review my balance sheet and cash flow.',{panel:'ledger',focus:'Alice',sheet:'balance'}),
line('bank','Alice','上月工资 3,000 元，纳税 300 元，消费 2,000 元，储蓄 700 元。其中 600 元买了债券，现金增加 100 元。','Last month: salary ¥3,000, tax ¥300, spending ¥2,000, saving ¥700. Bonds increased ¥600 and cash ¥100.',{panel:'ledger',focus:'Alice',sheet:'cash'}),
line('bank','Alice','我的期初资产为零，现在的资产就是上个月留下的 700 元。没有负债，所以这 700 元全部是我的净资产。','Starting from zero assets, I now hold ¥700 saved last month. With no debt, all ¥700 is my net worth.',{panel:'ledger',focus:'Alice',sheet:'balance'}),
line('bank','Alice','工作授权范围内，我也可以核对客户的记录。这里可以切换到其他居民。','Within my work authorization, I can switch to other residents’ records.',{panel:'ledger',focus:'Eric',sheet:'balance'}),
line('bank','Alice','Maya 拥有面包店，Noah 拥有维修店。企业账本和他们自己的生活账本分开。','Maya owns the bakery and Noah the repair shop. Business and personal accounts are separate.',{panel:'ledger',focus:'Maple Bakery',sheet:'balance'}),
line('bank','Alice','我把企业的利润表也翻开。借款到账时，现金和负债一起增加；支付旧欠款，则同时减少现金和应付款。经营赚了多少，要在收入和成本里核对。','I open the income statement too. Borrowing increases both cash and debt; settling an old bill reduces cash and payables. Revenue and costs tell us what the business earned.',{panel:'ledger',focus:'Maple Bakery',sheet:'profit',closeHint:true}),
line('bank','Alice','想起上学时学过的经济学：生产要与计划购买匹配。IS 曲线表示商品市场出清的收入和利率组合；利率较低时投资通常更多，对应较高的均衡产出。','IS describes income–interest combinations that clear the goods market. Lower rates generally raise investment and equilibrium output.',{panel:'economy',curve:'is'}),
line('bank','Alice','央行控制货币供给。在相同货币供给下，收入越高，付款需要越多，通常需要较高利率使货币需求与供给平衡。这些组合形成 LM 曲线。','LM balances money supply and demand. With fixed supply, higher income usually requires a higher rate to balance transaction demand.',{panel:'economy',curve:'lm'}),
line('bank','Alice','交点同时满足两个市场的条件。当前小镇月产出为 10,000,000 元，年利率为 5%。Maya 和 Noah 的店，只是小镇的一小部分。','The intersection clears both markets. The town produces ¥10,000,000 per month at a 5% annual interest rate. Maya and Noah run just two of its many businesses.',{panel:'economy',curve:'both',closeHint:true}),
line('bank','Alice','今天有两笔设备贷款咨询。先去 Maple Bakery 看看 Maya 的计划。','Two equipment loan enquiries today. Let’s visit Maya first.',{panel:'news',closeHint:true}),
line('bakery','Alice','Maya，听说你需要贷款购买烤箱？','Maya, do you need financing for an oven?'),
line('bakery','Maya','是的，我看中了一台烤箱，要借 10,000 元。预计一年净收益加上转卖设备的钱，能收回 10,450 元。','Yes. I need ¥10,000; net proceeds including resale are ¥10,450 after a year.'),
line('bakery','Alice','现在初步报价是年利率 5%，一年后还 10,500 元。','The indicative annual rate is 5%, with ¥10,500 due in one year.'),
line('bakery','Maya','那还差 50 元。这台烤箱就不买了，账户里的钱还得留着周转。','That leaves a ¥50 loss. I’ll pass and keep my working cash.'),
line('workshop','Alice','Noah，听说你需要贷款购买设备？','Noah, are you looking to finance equipment?'),
line('workshop','Noah','是的，我想添一台设备，接一笔一年期翻修合同。要借 10,000 元，预计一年净收益加上设备转卖的钱，能收回 10,550 元。','Yes. I need ¥10,000 for a one-year renovation contract. Net proceeds including resale are ¥10,550.'),
line('workshop','Alice','利率按 5% 算，一年后还 10,500 元。','At 5%, repayment in one year is ¥10,500.'),
line('workshop','Noah','可以，我愿意做。','That works for me.'),
line('workshop','Alice','明天你可以带资料来银行办理贷款。但是今天只是初步报价，还没有锁定利率。','Bring your documents tomorrow. Today’s indicative rate is not locked.'),
line('bank','Alice','一天的工作结束了。明天，小镇会遇到哪一种变化？两个故事都从今天的状态开始。','The working day is over. What changes tomorrow? Both branches start from this same baseline.',{choice:true})
],
fiscal:[
line('bank','Alice','手机新闻：政府新增 500,000 元公共采购，Maya 的早餐订单增加 500 元，其余订单分配给镇上其他企业。央行保持基础货币供给不变。','News: government purchases rise by ¥500,000. Maya receives ¥500; other town businesses receive the rest. The monetary base is unchanged.',{panel:'news',task:['追踪新增订单的款项','Follow the new order']}),
line('bakery','Alice','订单已交付。政府共支付 500,000 元，其中 500 元进入 Maple Bakery。财政账户从 10,000,000 元变为 9,500,000 元，没有新发债。','The order is delivered. Government pays ¥500,000 in total, including ¥500 to Maple Bakery. Its deposit falls from ¥10,000,000 to ¥9,500,000. No new debt is issued.',{panel:'ledger',focus:'政府',sheet:'policy',cast:['Maya','Eric'],event:'government',payment:{from:'government',to:'Maya',amount:'500'}}),
line('bakery','Maya','Eric，新增班次的工资 100 元已经转给你了。时薪还是原来的。','Eric, your extra-shift pay of ¥100 is sent, at the usual hourly rate.',{cast:['Maya','Eric'],event:'wage',payment:{from:'Maya',to:'Eric',amount:'100'}}),
line('workshop','Eric','Noah，车可以修了。这是 50 元，另外 50 元我先留着。','Noah, I can get the bike repaired now. Here’s ¥50; I’ll keep the other ¥50.',{cast:['Noah','Eric'],event:'repair',payment:{from:'Eric',to:'Noah',amount:'50'}}),
line('bank','Alice','一笔政府采购，变成店铺收入、Eric 的工资，又变成 Noah 的维修收入。同一笔钱在继续流转。','Government spending became shop revenue, Eric’s wages, then Noah’s repair revenue. Money keeps circulating.',{panel:'flows'}),
line('bank','Maya','Alice，把我个人账户里的 80 份债券卖掉吧。我准备拿出 6,000 元投入店里，帮店里结清面粉货款。','Alice, sell my 80 personal bonds. I will contribute ¥6,000 to the bakery to help settle its flour bill.',{task:['查看债券与付款需求','Review bonds and liquidity']}),
line('bank','Alice','大家都想多留付款的钱，但货币供给没增加。债券卖盘增加，价格下跌，收益率上升了。','People want more payment money, but supply is unchanged. Bond selling increases, prices fall and yields rise.',{panel:'bonds',rate:6}),
line('bank','Alice','你的 80 份债券按每份 99.06 元成交，7,924.80 元进入个人账户。原成本 8,000 元，个人处置损失 75.20 元。','Your 80 personal bonds sold at ¥99.06 for ¥7,924.80, a personal loss of ¥75.20 against cost of ¥8,000.',{panel:'economy',event:'sale',payment:{from:'bondMarket',to:'Maya',amount:'7,924.80'}}),
line('bakery','Maya','我先从个人账户转 6,000 元到面包店，作为追加投入。加上店里原有的周转金，就能结清货款了。','I’m transferring ¥6,000 from my personal account as additional capital. Together with the bakery’s existing cash, it covers the bill.',{cast:['Maya'],event:'contribution'}),
line('bakery','Maya','回到店里了。我用店铺账户付给面粉供应商 8,000 元，剩下的留作周转。','Back at the bakery, I’m paying the flour supplier ¥8,000 from the business account.',{cast:['Maya'],event:'supplier',payment:{from:'Maya',to:'supplier',amount:'8,000'}}),
line('bakery','Alice','欠款结清了。这 8,000 元付的是之前那批面粉，今天现金和应付款一起减少。我把回单附到原来的进货记录后面。','The bill is settled. This ¥8,000 pays for the earlier flour delivery, reducing cash and the payable together. I attach the receipt to that delivery record.',{panel:'ledger',cast:['Maya']}),
line('bank','Noah','Alice，我带齐资料了。一万元的设备贷款还是 5% 吗？','Alice, I brought the documents. Is my ¥10,000 loan still at 5%?',{task:['重新核对 Noah 的项目','Recheck Noah’s project']}),
line('bank','Alice','新报价是 6%，一年后还 10,600 元。你的风险没有变，变的是市场利率。','The new rate is 6%, so ¥10,600 is due in a year. Your risk hasn’t changed; market rates have.'),
line('bank','Noah','合同只能收回 10,550 元，那就亏 50 元。我先不做这个项目，维修店照常经营。','It only returns ¥10,550: a ¥50 loss. I’ll drop this project and keep the repair shop running.'),
line('bank','Alice','政府采购带来了收入，但更高利率让部分投资退出。这就是投资挤出。打开经济状态，可以看到两个市场怎样一起变化。','Government spending adds income, while higher rates displace some investment: crowding out. Open Economic state to see the two markets.',{panel:'economy',end:true})
],
monetary:[
line('bank','Alice','手机新闻：央行通过市场购债投放 2,499,971.52 元，面向全镇的债券持有人。政府采购保持不变。','News: the central bank purchases existing bonds across the town, injecting ¥2,499,971.52. Government purchases stay unchanged.',{panel:'news',task:['处理央行购债结算','Review the bond settlement']}),
line('bank','Alice','市场报价上涨，收益率约为 4.0016%。Maya 个人的 80 份债券按 100.96 元成交，8,076.80 元进入她的个人账户。','Yields are about 4.0016%. Maya’s 80 personal bonds sold at ¥100.96 for ¥8,076.80.',{panel:'economy',event:'sale',rate:4,payment:{from:'centralBank',to:'Maya',amount:'8,076.80'}}),
line('bank','Alice','央行共买入 2,499,971.52 元债券，资产和准备金负债同时增加。其中 8,076.80 元进入我们银行，记到 Maya 的个人账户；其余通过其他银行到账。','The central bank gains ¥2,499,971.52 in bonds and creates equal reserve liabilities. Our bank receives ¥8,076.80 and credits Maya’s personal account; the remainder settles through other banks.',{panel:'ledger',focus:'央行',sheet:'policy'}),
line('bank','Alice','Maya 个人债券减少 8,000 元，现金增加 8,076.80 元；76.80 元是她的个人投资收益，与面包店利润无关。','Maya’s personal bonds fall by ¥8,000 and cash rises by ¥8,076.80. Her ¥76.80 investment gain is separate from bakery profit.',{panel:'ledger',focus:'Maya',sheet:'balance'}),
line('bakery','Maya','我先从个人账户转 6,000 元到面包店，作为追加投入。加上店里原有的周转金，就能结清货款了。','I’m transferring ¥6,000 from my personal account as additional capital. Together with the bakery’s existing cash, it covers the bill.',{cast:['Maya'],event:'contribution'}),
line('bakery','Maya','投入的资金到账了。我在店里用手机把欠面粉供应商的 8,000 元结清。','The money arrived. I’ll pay the ¥8,000 flour bill from my phone here in the bakery.',{cast:['Maya'],event:'supplier',payment:{from:'Maya',to:'supplier',amount:'8,000'}}),
line('bakery','Alice','店铺用原有的 2,000 元和 Maya 投入的 6,000 元结清了欠款。此刻店铺付款账户为零，供货商欠款也归零。','The bakery used its ¥2,000 opening cash and Maya’s ¥6,000 contribution. Its cash and supplier payable are now both zero.',{panel:'ledger',cast:['Maya']}),
line('bank','Alice','报价屏更新了。同一张一年后支付 105 元的债券，现在要约 100.96 元，收益率约为 4.0016%。','Quotes updated: a bond paying ¥105 in a year now costs about ¥100.96, yielding about 4.0016%.',{panel:'bonds',rate:4,task:['观察债券报价','Inspect bond quotes']}),
line('bank','Alice','到期收到的钱没变，买入更贵，回报就低了。债券买卖结算后，款项转到了卖方账户，我再查一下新的贷款报价。','The payoff is unchanged, but buying costs more, so the return falls. Payment has moved to the seller’s account. I will check the new loan quotes.'),
line('bank','Alice','Maya 昨天放弃的烤箱，值得再算一次。我给她打个电话。','Maya’s oven deserves another look. I’ll call her.',{task:['联系 Maya','Call Maya']}),
line('bakery','Alice','Maya，设备贷款的新报价是年利率 4%。借 10,000 元，一年后还 10,400 元。','Maya, the new annual rate is 4%. Borrow ¥10,000 and repay ¥10,400 in one year.',{cast:['Maya'],channel:'phone'}),
line('bakery','Maya','我的项目能收回 10,450 元。现在能剩 50 元，可以做了，我带资料过去。','My project returns ¥10,450. That leaves ¥50 now. I’ll bring the documents.',{cast:['Maya'],channel:'phone'}),
line('bank','Maya','资料带齐了。刚才已经结清旧货款，烤箱单独融资。','Here are the documents. The old flour bill is settled; finance the oven separately.',{task:['核对设备贷款与支付','Review loan and payment']}),
line('bank','Alice','资料审核通过，期限一年，年利率 4%，到期还本付息。贷款 10,000 元已到账。','Approved: one year at 4%, principal and interest due at maturity. ¥10,000 has been credited.',{event:'loan'}),
line('bakery','Maya','设备送到店里了。我核对完订单，现在给设备商支付 10,000 元。','The equipment is here at the bakery. I’ve checked the order and am paying the supplier ¥10,000.',{cast:['Maya'],event:'equipment',payment:{from:'Maya',to:'supplier',amount:'10,000'}}),
line('bakery','Alice','设备已经到店，贷款也登记好了。店里同时增加设备和贷款，利息会随借款期间逐步发生。我把还款日期记进提醒。','The equipment and loan are now recorded. The shop gains an asset and a debt, while interest accrues over the borrowing period. I add the repayment date to the diary.',{panel:'ledger',cast:['Maya']}),
line('bank','Noah','Alice，我来办理昨天那笔贷款，资料带齐了。','Alice, here are the documents for yesterday’s loan.',{task:['向 Noah 更新报价','Update Noah’s quote']}),
line('bank','Alice','今天报价降到 4% 了，一年后还 10,400 元。','The quote is now 4%, with ¥10,400 due in a year.'),
line('bank','Noah','项目能收回 10,550 元，那就继续办吧。','It returns ¥10,550. Let’s proceed.'),
line('bank','Alice','Noah 的计划昨天就能做，今天继续办理。Maya 原先放弃的设备订单，因为利率下降才重新启动，这一笔体现了投资的新增反应。','Noah is proceeding with yesterday’s plan. Maya has revived the equipment order she had dropped: this is the additional investment prompted by lower rates.'),
line('workshop','Maya','Noah，新烤箱安装前还要改一下台面，你能过来看看吗？','Noah, could you check the counter before the new oven is installed?',{cast:['Maya','Noah']}),
line('workshop','Noah','可以，我去量一下。','Sure, I’ll take measurements.',{cast:['Maya','Noah']}),
line('bank','Alice','新的投资带来设备和安装需求。收入增加也会带来更多付款需求。一起查看经济状态，再回顾这条资金链。','New investment creates equipment and installation demand. Higher income also raises payment-money demand. Let’s review the economic state and the flow of funds.',{panel:'economy',end:true})
]}
export const events={government:{from:'政府 / Government',to:'Maple Bakery',amount:500,zh:'早餐已交付，确认销售收入',en:'Breakfast delivered; revenue recognized'},wage:{from:'Maple Bakery',to:'Eric',amount:100,zh:'额外班次工资',en:'Extra-shift wages'},repair:{from:'Eric',to:'Noah’s Repairs',amount:50,zh:'自行车维修',en:'Bicycle repair'},contribution:{from:'Maya',to:'Maple Bakery',amount:6000,zh:'店主投入资本',en:'Owner capital contribution'},sale:{from:'债券市场 / Bond market',to:'Maya',amount:8000,zh:'出售已有债券（按最新市场价格成交）',en:'Existing bonds sold at the latest market price'},supplier:{from:'Maple Bakery',to:'面粉供应商 / Flour supplier',amount:8000,zh:'清偿已有应付账款',en:'Settlement of existing payable'},loan:{from:'融资结算 / Financing settlement',to:'Maple Bakery',amount:equipmentLoanPrincipal,zh:'一年期设备融资到账',en:'One-year equipment financing credited'},equipment:{from:'Maple Bakery',to:'设备商 / Equipment supplier',amount:equipmentLoanPrincipal,zh:'设备交付并付款',en:'Equipment delivered and paid'}}
// Validate all fixed story payment quotes against the same cent tick.
for(const [id,event] of Object.entries(events)){
 const quantity=id==='government'?100:1,unitPrice=id==='government'?5:event.amount;
 const quote=order(unitPrice,quantity);event.priceCents=quote.priceCents;event.quantity=quantity;event.amountCents=quote.amountCents;event.amount=yuan(quote.amountCents);
}
export function reachedEvents(chapter,index){return (gameChapters[chapter]||[]).slice(0,index+1).filter(l=>l.event).map(l=>l.event)}
export function shopBalance(ids,chapter='monetary'){let b={cash:2000,bonds:0,equipment:28000,inventory:2000,payable:8000,loan:0,equity:24000};for(const id of new Set(ids)){if(id==='government'){b.cash+=500;b.equity+=500}if(id==='wage'){b.cash-=100;b.equity-=100}if(id==='contribution'){b.cash+=6000}if(id==='supplier'){b.cash-=8000;b.payable-=8000}if(id==='loan'){b.cash+=equipmentLoanPrincipal;b.loan+=equipmentLoanPrincipal}if(id==='equipment'){b.cash-=equipmentLoanPrincipal;b.equipment+=equipmentLoanPrincipal}}const d=deliveryResults(ids,chapter);b.inventory-=d.breadInventoryUsed;b.wagesPayable=d.breadWagesPayable;b.expensePayable=d.bakery.expense;b.taxPayable=d.bakery.tax;b.equity=24000+(ids.includes('contribution')?6000:0)+d.bakery.net;return b}
export const personalRecords=[{name:'Alice',income:3000,tax:300,consumption:2000,bought:600,cash:100},{name:'Eric',income:2500,tax:250,consumption:1800,bought:400,cash:50},{name:'Maya',income:4000,tax:400,consumption:2600,bought:800,cash:200},{name:'Noah',income:3500,tax:350,consumption:2250,bought:700,cash:200}]
