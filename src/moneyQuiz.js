import {moneyChapters} from './predictions/moneyChapters.js'
import {say,guidedEnglish} from './predictions/guidedText.js'
import {moneyBook,moneySources} from './moneySources.js'
import {moneyCase} from './moneyCases.js'
import {practice} from './transferQuestions.js'

// The review case shares the mechanism. Exercise assumptions and figures stand alone.
function chapter(id,[zh,en],[summary,summaryEn],sourceEn,labTitles,build){
 const topic={zh:say(zh,en),en}
 let index=0
 function question(step,plan,answer,stem,choices,why){
  const reviewLab=moneyCase(id,step,plan)
  const source=[
   `${moneySources[id]} · 迁移练习 · 建议回看「${reviewLab.tab}」`,
   `${sourceEn} · Application · Review “${labTitles[step]}”`
  ]
  const number=index++
  return {...practice(id+'-q'+number,source,stem,choices,answer,why),
   topic,level:number+1,book:moneyBook,reviewLab}
 }
 return {title:topic,story:moneyChapters[id].scenes.flatMap(s=>s.opening.map(l=>[l.speaker,{zh:l.text,en:guidedEnglish[l.text]}])),
  quiz:build(question),takeaway:{zh:say(summary,summaryEn),en:summaryEn}}
}

export const moneyModules={
 'money-system':chapter('money-system',["存款、支付与融资","Deposits, payments and finance"],
  ["先辨认资产和合同主体。一次支付可改变存款分布，账户余额本身不能告诉我们收入或净财富。","Identify the asset and the contracting parties. A payment can redistribute deposits. Balances alone reveal neither income nor net wealth."],
  "Chapter 2, pp. 18–32. Chapter 3, pp. 43–54",
  ["Both sides of a payment","Who holds a claim on whom"],question=>[
  question(0,1,1,
   ["居民持有银行卡和账户存款2,000元，哪项记录正确？","A resident holds a bank card and 2,000 dollars in account deposits. Which record is correct?"],[
    ["银行卡再算2,000元","Count another 2,000 dollars for the card.","卡是访问存款的工具，重复计量会虚增资金。","The card is a tool for accessing deposits. Double counting would inflate funds."],
    ["账户存款2,000元，银行卡不另加金额","Record 2,000 dollars of deposits, with no additional amount for the bank card."],
    ["本月收入必为2,000元","Monthly income must be 2,000 dollars.","时点余额不能确定一段时间的收入。","A balance at one date does not determine income over a period."],
    ["净财富必为2,000元","Net wealth must be 2,000 dollars.","还需其他资产和负债资料。","Other assets and liabilities must also be known."]
   ],["存款是货币资产，卡是支付工具。","Deposits are monetary assets. The card is a payment instrument."]),
  question(0,2,2,
   ["同一银行的书店和印厂互有欠款。书店转账 500 给印厂，印厂再转 300 给书店。没有其他交易。哪些余额变化成立？","A bookshop pays a printer 500 and the printer pays 300 back at the same bank. No other transactions occur. Which balances change?"],[
    ["全行存款增加 800","Bank deposits rise 800","把交易额当成了新增存款。","This counts turnover as deposit creation."],
    ["全行存款减少 200","Bank deposits fall 200","忽略了印厂净收入。","The printer gains that amount."],
    ["书店少 200，印厂多 200，全行不变","Shop down 200, printer up 200, bank total unchanged"],
    ["两户余额都不变","Neither balance changes","两笔支付并不等额。","The transfers differ in size."]
   ],["按账户分别合并流入与流出。支付总额为 800，存款只净转移了 200。","Net the inflows and outflows for each party. Gross payments total 800 but only 200 changes hands on net."]),
  question(1,1,1,
   ["居民购买银行发行的存款凭证，银行另向诊所贷款。诊所违约后，居民按原凭证首先向谁要求兑付？","A resident buys a bank deposit certificate. The bank separately lends to a clinic. If the clinic defaults, who owes payment on the certificate?"],[
    ["诊所，因为它最终用了资金","The clinic as final user","诊所对银行负债。","The clinic owes the bank."],
    ["发行凭证的银行","The issuing bank"],
    ["诊所的病人","The patients","病人没有签署该凭证。","Patients never signed the certificate."],
    ["办理转账的支付平台","The payment platform","代办付款不产生该债务。","Processing creates no such obligation."]
   ],["两份合同各有债务人。诊所的违约可能损伤银行资产，却不会把存款合同改写成对诊所的直接债权。","The two contracts have different debtors. A default hurts bank assets without turning a deposit into a claim on the clinic."]),
  question(0,0,3,
   ["两人本月工资相同、月末存款相同，一人有未偿贷款，另一人有养老金权益。能否由此确定两人净财富的差额？","Two workers have equal monthly pay and closing deposits. One has debt, the other pension rights. Can we determine their net wealth difference?"],[
    ["能，差额为零","Yes, zero","忽略了存款之外的项目。","Other balance sheet items matter."],
    ["能，等于工资差额","Yes, the pay difference","工资是流量。","Pay is a flow."],
    ["能，只要比较两个账户的当月交易次数","Yes, count monthly transactions","次数不能估计资产负债。","Counts do not value assets and debts."],
    ["不能，还需各项资产与负债的价值","No, we need the values of the assets and liabilities"]
   ],["净财富是同一时点全部资产减全部负债。相同工资和存款没有给出其他项目价值。","Net wealth measures all assets less liabilities on one date. Equal wages and deposits omit the other values."]),
  question(1,0,1,
   ["一家企业通过手机平台发行五年债券，居民直接持有。如何分类？","A firm issues five-year bonds through a mobile platform, held directly by residents. How is this classified?"],[
    ["有平台就是银行间接融资","Having a platform makes it indirect bank financing.","技术中介不自动成为合同债务人。","A technology intermediary does not automatically become the contractual debtor."],
    ["属于直接融资和资本市场工具","Direct financing using a capital-market instrument"],
    ["期限五年仍属一年内货币市场工具","A five-year maturity is still a money-market instrument of up to one year.","货币市场通常对应短期工具。","Money markets generally concern short-term instruments."],
    ["发行债券等于销售产品收入","Bond issuance is equivalent to product sales revenue.","融资带来债务或资本，不是产品营业收入。","Financing creates debt or capital, not operating revenue from products."]
   ],["合同直接连接居民与企业，五年期属于长期融资。","The contract directly connects residents and the firm. A five-year maturity is long-term financing."])
 ]),
 'money-bonds':chapter('money-bonds',["贴现与持有期回报","Discounting and holding returns"],
  ["先把收款换算到同一时点。提前出售时还要看卖价，用购买力评价时再扣除物价变化。","Value cash flows on one date. Include the sale price for an early exit and account for inflation when assessing purchasing power."],
  "Chapter 4, pp. 59–79",
  ["Future receipts and present value","Fixed bonds and early sale","Nominal return and purchasing power"],question=>[
  question(0,0,0,
   ["无违约的一年后1,100元收款，年贴现率10%，现值是多少？","A default-free receipt of 1,100 dollars is due in one year. At a 10% annual discount rate, what is its present value?"],[
    ["1,000元","1,000 dollars"],
    ["1,100元","1,100 dollars","这是未来金额，未贴现。","That is the future amount without discounting."],
    ["1,210元","1,210 dollars","把未来收款继续复利了。","This compounds the future receipt again."],
    ["100元","100 dollars","这是现值1,000元对应的利息额。","That is the interest on a present value of 1,000 dollars."]
   ],["1,100/1.1=1,000。","1,100/1.1=1,000。"]),
  question(1,1,2,
   ["两张面值相同的固定息债券今天均按面值交易，票息率相同，甲明年到期，乙十年后到期。收益率同步小幅上升，谁的价格跌幅通常更大？","Two bonds trade at par with the same annual coupon rate. A matures next year, B in ten years. For the same small yield rise, which price usually falls more in percentage terms?"],[
    ["甲，最先到期","A, which matures sooner","最近的收款受贴现影响较小。","Near payments are less sensitive."],
    ["两者相同，因为票息率相同","Equal because coupons match","付款日期不同。","Payment dates differ."],
    ["乙，因为更多价值来自远期收款","B because more value comes from distant payments"],
    ["乙不会下跌，因为本金固定","B cannot fall with fixed principal","固定本金的现值会变。","Present value changes even with fixed principal."]
   ],["相同的贴现率变化对更远的现金流影响更大。在这些条件下，期限长的债券价格更敏感。","The same yield change affects distant payouts more. Under these conditions the longer bond is more price sensitive."]),
  question(1,1,0,
   ["市价低于面值的固定票息债券，若无违约且持有到期，哪种量会把到期收回面值产生的价差也算进去？","A fixed-coupon bond trades below face value. With no default and holding to maturity, which measure accounts for the gain when principal is redeemed at par?"],[
    ["到期收益率","Yield to maturity"],
    ["票息率","Coupon rate","票息率以面值为分母。","Coupon rate uses face value."],
    ["当期收益率","Current yield","当期收益率只用年票息除以市价。","Current yield divides annual coupons by price."],
    ["当年通胀率","Current inflation","物价变化不等于债券回款。","Price inflation is not the bond payout."]
   ],["到期收益率使未来全部现金流的现值等于买价，既包含票息，也包含到期本金。","Yield to maturity equates purchase price with the present value of every coupon and the redemption payment."]),
  question(1,1,1,
   ["买价1,000元，持有一年收票息40元，收息后卖950元，不计费用，回报是多少？","A bond costs 1,000 dollars, pays a 40-dollar coupon over one year, and is sold for 950 after the coupon. With no fees, what is the return?"],[
    ["4%","4%","只算票息，漏掉50元价格损失。","This counts only the coupon and omits the 50-dollar price loss."],
    ["−1%","−1%"],
    ["−5%","−5%","只算价差，漏掉40元票息。","This counts only the price change and omits the 40-dollar coupon."],
    ["9%","9%","把价格损失当作收益。","This treats the price loss as a gain."]
   ],["(40+950−1,000)/1,000=−1%。","(40+950−1,000)/1,000=−1%。"]),
  question(2,1,3,
   ["一份合同按年支付 4% 名义利率。签约时预计物价涨 5%，实际只涨 1%。不计税费，事后购买力变化最接近哪项？","A contract pays 4% nominal interest. Expected inflation was 5% but actual inflation was 1%. Ignore taxes and fees. What is the realized change in purchasing power?"],[
    ["下降 0.95%","Down 0.95%","用到了签约时的预期。","That uses expected inflation."],
    ["上升 4%","Up 4%","遗漏了实际通胀。","Actual inflation is omitted."],
    ["上升 3.96%","Up 3.96%","只把利息除以价格因子。","That deflates only interest."],
    ["上升 2.97%","Up 2.97%"]
   ],["实际本息购买力为 1.04 ÷ 1.01 倍，减去本金对应的 1，得到约 2.97%。","The real payoff factor is 1.04 divided by 1.01. Subtract one to get about 2.97%."])
 ]),
 'money-rates':chapter('money-rates',["收益率与利差","Yields and spreads"],
  ["同一个报价可由不同机制产生。用成交量、利差构成和期限替代条件区分解释。","Different mechanisms can produce one quote. Check quantities, spread components and substitution across maturities."],
  "Chapter 5, pp. 83–109. Chapter 6, pp. 113–136",
  ["Buying and selling plans in the bond market","Breaking down a financing quote","Two sources of the yield curve","Conditions for interpreting the term structure"],question=>[
  question(0,0,0,
   ["债券供给不变、购买需求增加，固定偿付债券的价格与收益率通常怎样变化？","Bond supply is unchanged and purchase demand rises. What generally happens to the price and yield of a fixed-payment bond?"],[
    ["价格升、收益率降","Price rises and yield falls."],
    ["价格降、收益率升","Price falls and yield rises.","把需求增加方向反了。","This reverses the effect of higher demand."],
    ["价格与收益率都升","Both price and yield rise.","固定偿付的收益率与价格反向。","Yield and price move inversely for fixed payments."],
    ["票息合同必须作废","The coupon contract must be canceled.","市场需求变化不撤销合同。","A change in market demand does not cancel the contract."]
   ],["需求右移推高价格，固定到期偿付相对买价的收益下降。","A rightward demand shift raises price. The return from a fixed maturity payment relative to the purchase price falls."]),
  question(1,2,1,
   ["甲债税前 6%，利息税率 25%。同期限乙债免税，收益率 4.8%。给定相同风险与流动性，只比较税后利息，哪种较高？","Bond A pays 6% with 25% interest tax. B pays 4.8% tax free. Risk, maturity and liquidity match. Which has the higher after-tax interest yield?"],[
    ["甲高 1.2 个百分点","A by 1.2 points","比较了税前数字。","That compares gross rates."],
    ["乙高 0.3 个百分点","B by 0.3 points"],
    ["乙高 1.5 个百分点","B by 1.5 points","这是甲的税负。","That is A’s tax reduction in yield."],
    ["两者税后相同","They tie after tax","甲的税后利率为 4.5%。","A nets 4.5%."]
   ],["甲的 6% 乘 0.75 得 4.5%。税收待遇不同会改变投资者的收益排序。","A nets 6% times 0.75, or 4.5%. Tax treatment can reverse the ranking."]),
  question(2,1,3,
   ["三年预期短率依次为 5%、4%、3%。三年收益率近似为预期短率平均加期限溢价。若长率为 5%，隐含溢价是多少？","Expected short rates are 5%, 4% and 3%. The three-year yield is approximated by their mean plus a term premium. What premium gives a 5% long rate?"],[
    ["0 点","Zero","把首年利率当平均值。","This uses year one alone."],
    ["2 个百分点","Two points","只用了最后一年。","This uses the last year alone."],
    ["4 个百分点","Four points","这是平均短率。","That is the average short rate."],
    ["1 个百分点","One point"]
   ],["三年平均预期短率为 4%。正的期限溢价可以使长短端相同，即使预期短率逐年下降。","Expected rates average 4%. A premium can flatten the yield curve even with falling expected short rates."]),
  question(0,1,1,
   ["一年零息债到期付100元，价格由80升到90，收益率怎样变化？","A one-year zero-coupon bond pays 100 dollars at maturity. Its price rises from 80 to 90. How does its yield change?"],[
    ["20%→10%","20%→10%","把收益除以面值，分母应为买价。","This divides the gain by face value. The denominator should be the purchase price."],
    ["25%→约11.11%","25% → about 11.11%"],
    ["80%→90%","80%→90%","价格/面值不是收益率。","Price divided by face value is not yield."],
    ["约11.11%→25%","About 11.11% → 25%","把新旧价格颠倒了。","The old and new prices are reversed."]
   ],["100/80−1=25%，100/90−1≈11.11%。","100/80−1=25%，100/90−1≈11.11%。"]),
  question(3,3,2,
   ["保险公司因负债期限要求只能买十年债，新的购买需求完全落在十年期。严格市场分割下，一年期债券的供需均未变。推论是什么？","Insurers can buy only ten-year bonds to match liabilities. All new buying is at ten years. Under strict segmentation, one-year supply and demand stay fixed. What follows?"],[
    ["所有期限收益率都降","Yields fall at every maturity","没有跨期限替代。","There is no substitution across maturities."],
    ["十年期收益率上升","Ten-year yields rise","新增需求会推高价格。","Extra demand raises prices."],
    ["十年期收益率下降，一年期不一定跟随","Ten-year yields fall without requiring a one-year change"],
    ["未来短率必然下调","Future short rates must fall","期限偏好也能解释价格变化。","Maturity-specific demand explains the move."]
   ],["独立市场中，新增长债需求抬高其价格。短端没有直接受到这一冲击。","Additional demand raises long-bond prices in that segment. The short end faces no direct shock."])
 ]),
 'money-intermediation':chapter('money-intermediation',["筛选与监督","Screening and monitoring"],
  ["区分签约前难辨的风险类型与签约后难观察的行为。集中核验的价值取决于规模和信息质量。","Separate hidden types before contracting from hidden actions afterward. The value of shared screening depends on scale and information quality."],
  "Chapter 8, pp. 169–182, 186–192",
  ["The cost of verifying information","Different evidence before and after signing"],question=>[
  question(1,1,1,
   ["贷款签约前，银行难区分项目风险类型，主要对应什么信息问题？","Before a loan is signed, the bank cannot easily distinguish project risk types. What information problem is this mainly?"],[
    ["签约后的隐藏行动","Hidden actions after signing","时间点在签约前，核心是既有隐藏信息。","The timing is before signing, and the issue is existing hidden information."],
    ["签约前的逆向选择问题","Adverse selection before contracting"],
    ["借款已违约","The loan has already defaulted.","不知道类型不等于已经发生违约。","An unknown type does not mean default has occurred."],
    ["准备金结算失败","Reserve settlement failure","未涉及支付清算。","Payment clearing is not involved."]
   ],["先核验类型、用途和偿付能力，不把未知类型等同于欺诈。","First verify the type, use of funds, and repayment capacity. An unknown type is not automatically fraud."]),
  question(1,3,2,
   ["冷链运输商借款购买制冷设备。银行有权检查安装记录，却看不到日常运营。哪一项最能检验企业是否按合同购置了设备？","A carrier borrows to install refrigeration. The lender can inspect installation records but cannot observe daily operations. Which evidence best tests compliance with the equipment clause?"],[
    ["签约前的信用评级","The original credit rating","旧评级不记录实际购置。","A rating does not document a purchase."],
    ["本月的营业收入","Monthly sales","销量有很多成因。","Many factors affect sales."],
    ["付款凭证与现场设备序列号一致","Paid invoice matches installed serial numbers"],
    ["贷款利率较低","A low loan rate","报价无法确认资金流向。","Pricing does not track use of funds."]
   ],["付款和现场记录可以相互核验。查实这项用途后，仍需另查后续维护和偿付情况。","Payment and inspection records corroborate each other. Maintenance and repayment still need separate checks."]),
  question(0,2,1,
   ["独立核验每人 150，集中核验固定成本 900，另收每人 50，质量相同。至少多少人参加才严格省钱？","Separate checks cost 150 each. A common check costs 900 plus 50 per participant at equal quality. What is the smallest group with a strict saving?"],[
    ["6 人","6 people","漏掉了每人服务费。","This omits service costs."],
    ["10 人","10 people"],
    ["9 人","9 people","此时两种方式成本相同。","Costs tie at nine."],
    ["18 人","18 people","应以每人节约额分摊固定成本。","Divide by savings per person."]
   ],["每人净节约 100。超过 9 人后才超过固定成本，因此最小整数为 10。","Net savings are 100 per participant. Covering more than 900 takes at least ten people."]),
  question(1,0,3,
   ["出资者共用一家核验机构，调查成本下降。后来发现该机构的报酬只取决于贷款能否获批。最应补查什么？","Shared screening cut costs. The reviewer is paid only when loans are approved. What deserves further scrutiny?"],[
    ["成本下降能否保证更少违约","Whether savings guarantee fewer defaults","成本与违约没有必然联系。","Savings cannot guarantee loan performance."],
    ["每笔贷款是否都应直接拒绝","Whether all loans must be denied","有利益冲突并不证明每个项目都坏。","A conflict does not condemn every project."],
    ["能否取消借款合同","Whether to eliminate loan contracts","合同仍规定双方义务。","Contracts still assign obligations."],
    ["审核人是否有动机隐瞒不利材料","Whether the reviewer has incentives to hide adverse evidence"]
   ],["节约调查费用与提高信息质量是两个目标。检查激励和独立核验有助于判断信息是否可靠。","Lower review costs and reliable evidence are separate goals. Incentives and independent checks matter for information quality."]),
  question(1,1,1,
   ["提高所有申请人的利率，能否保证贷款组合更安全？","Does raising interest rates for every applicant guarantee a safer loan portfolio?"],[
    ["能，收费高就消除风险","Yes. Higher charges eliminate risk.","利率不是安全证明。","An interest rate is not proof of safety."],
    ["不能，申请者构成与贷后激励也可能改变","No. Applicant composition and post-loan incentives may also change."],
    ["能，所有低风险客户一定留下","Yes. All low-risk customers will certainly remain.","提价可能使低风险客户退出。","Higher rates may cause low-risk customers to withdraw."],
    ["不能，因为利率完全不影响行为","No, because interest rates never affect behavior.","恰恰需要考虑利率对行为和选择的影响。","The effects on behavior and selection are precisely what must be considered."]
   ],["信息不对称下，提价可能带来选择和激励效应，还需核验与合约设计。","With asymmetric information, higher prices can affect selection and incentives. Verification and contract design remain necessary."])
 ]),
 'money-management':chapter('money-management',["银行清算与风险","Settlement and risk"],
  ["分别核对即时支付、股东权益、一年利息流和资产负债现值。同一冲击对四者的影响可能不同。","Check settlement capacity, equity, one-year interest flows and present values separately. A single shock can affect each differently."],
  "Chapter 13, pp. 314–342",
  ["Check liquidity and capital separately","The one-year repricing gap","Duration and bank net worth"],question=>[
  question(0,1,2,
   ["有足够长期贷款资产的银行，是否一定能立即完成所有跨行支付？","Can a bank with sufficient long-term loan assets necessarily complete all interbank payments immediately?"],[
    ["一定，所有资产都等同准备金","Yes. Every asset is equivalent to reserves.","贷款不能直接作为清算资金。","Loans cannot directly serve as settlement funds."],
    ["一定，只要有利润即可","Yes, as long as it earns a profit.","会计利润不等于当前可用资金。","Accounting profit is not the same as funds currently available."],
    ["不一定，要查可用准备金与融资条件","Not necessarily. Available reserves and financing conditions must be checked."],
    ["不一定，因为资产永远不能出售","Not necessarily, because assets can never be sold.","有些资产可售，但价格与速度有约束。","Some assets can be sold, but prices and timing are constrained."]
   ],["流动性是按时支付能力，需要可用清算资金。","Liquidity is the ability to pay on time and requires available settlement funds."]),
  question(0,2,2,
   ["银行借入 15 万以支付客户 15 万的跨行转账。转账前准备金为 6 万。忽略费用和利息，全部结算后相比最初有什么变化？","A bank borrows 15 to settle a customer transfer of 15. Initial reserves are 6. Ignore interest and fees. What changes after both transactions?"],[
    ["准备金增加 15，权益增加 15","Reserves and equity each rise 15","遗漏了转出和借款负债。","The transfer and debt are omitted."],
    ["准备金减少 15，权益不变","Reserves fall 15 and equity holds","借款先补入准备金。","The borrowing first adds reserves."],
    ["准备金回到 6，存款减少且借款增加","Reserves return to 6, deposits fall and debt rises"],
    ["准备金回到 6，负债总额增加 15","Reserves return to 6 and liabilities rise 15","转账也减少存款负债。","The transfer reduces deposit liabilities."]
   ],["借款增加准备金与债务，付款减少准备金与存款。结果是负债构成改变，权益未变。","Borrowing adds reserves and debt. Payment removes reserves and deposits. The liability mix changes with equity unaffected."]),
  question(0,2,3,
   ["向央行借入20万元准备金，对银行权益的直接影响是什么？","What is the direct effect on bank equity of borrowing 200,000 dollars in reserves from the central bank?"],[
    ["增加20万元","It rises by 200,000 dollars.","同时承担了央行借款负债。","An equal central bank borrowing liability is incurred."],
    ["减少20万元","It falls by 200,000 dollars.","借入本金不是费用损失。","Borrowed principal is not an expense or loss."],
    ["变为原来两倍","It doubles.","权益变化与借款金额不存在这种比例。","No such proportional relationship links equity to the borrowing amount."],
    ["不变，资产与负债同增20万元","It is unchanged: assets and liabilities both rise by 200,000 dollars."]
   ],["负债融资改善支付资金，不直接补权益。","Debt financing improves payment funds without directly adding equity."]),
  question(1,2,3,
   ["未来一年立即重定价的资产 80 万，负债 30 万。两边利率同时下降半个百分点，无其他变化。全年净利息收入怎样变化？","Assets of 800,000 and liabilities of 300,000 reprice immediately. Both rates fall half a point for one year. What is the change in net interest income?"],[
    ["增加 2,500","Up 2,500","重定价缺口为正，利率却下降。","A positive gap meets falling rates."],
    ["减少 4,000","Down 4,000","遗漏了融资成本也下降。","Funding costs fall too."],
    ["减少 5,500","Down 5,500","收入和成本变化应相减。","Subtract the cost change from the income change."],
    ["减少 2,500","Down 2,500"]
   ],["利息收入少 4,000，利息支出少 1,500，净额减少 2,500。","Interest income falls 4,000 and interest expense falls 1,500. The net decline is 2,500."]),
  question(2,1,1,
   ["两家银行一年内重定价缺口都为零。甲的资产和负债金额加权久期相等，乙的资产金额加权久期更长。若收益率小幅平行上升，哪种推断合理？","Two banks have zero one-year repricing gaps. A matches amount-weighted durations. B has greater weighted duration on assets. For a small parallel yield rise, what follows?"],[
    ["两行净值都不会变化","Neither equity value changes","一年缺口不衡量全部现金流。","One-year gaps omit later flows."],
    ["乙仍可能出现净值下降","B can still lose equity value"],
    ["乙净值一定增加","B must gain equity value","资产现值会下降更多。","Asset value falls more."],
    ["甲的利息收入必定归零","A earns no interest","缺口为零只说明敏感金额相等。","Zero gap means equal repricing amounts."]
   ],["利息流的短期敏感性和净值的久期暴露不同。乙的资产价值下降超过负债价值下降。","Income sensitivity and duration exposure differ. B’s asset value falls more than its liabilities."])
 ]),
 'money-regulation':chapter('money-regulation',["资本与保障","Capital and insurance"],
  ["资本率依赖风险权重。合规、流动性和损失分担需要分别核查，保障安排也可能影响监督。","Capital ratios depend on weights. Check compliance, liquidity and loss allocation separately. Insurance may also affect monitoring."],
  "Chapter 10, pp. 225–235",
  ["Capital buffers and risk weights","Coverage and supervision"],question=>[
  question(0,1,0,
   ["同一资产组合没有交易，也没有新损失，监管机构上调其中一类贷款的风险权重。资本不变，哪个比率直接下降？","No trades or losses occur. The supervisor raises the risk weight on some loans. With capital fixed, which ratio falls directly?"],[
    ["资本除以风险加权资产","Capital divided by risk-weighted assets"],
    ["资本除以总资产","Capital divided by total assets","总资产没有变。","Total assets do not change."],
    ["准备金除以存款","Reserves divided by deposits","没有结算交易。","There is no settlement."],
    ["存款除以总负债","Deposits divided by total liabilities","负债没有变动。","Liability balances are unchanged."]
   ],["风险权重只扩大了本例的加权分母。报告的资本率可以变化而账面权益保持不变。","Only the weighted denominator increases. Reported adequacy can change at fixed book equity."]),
  question(0,0,1,
   ["银行资本率达到本课门槛，可否据此停止检查贷款集中度和信息披露？","A bank meets this course's capital-ratio threshold. Can it stop checking loan concentration and disclosure obligations?"],[
    ["可以，一个比率涵盖全部风险","Yes. One ratio covers every risk.","资本率无法涵盖所有行为与风险。","A capital ratio cannot cover every behavior and risk."],
    ["不可以，仍要核验其他风险与义务","No. Other risks and obligations still require review."],
    ["可以，只要所有贷款都有名称","Yes, as long as every loan has a name.","命名不等于资产质量检查。","Naming loans is not an asset-quality review."],
    ["不可以，因为资本完全没有作用","No, because capital serves no purpose.","资本能吸收损失，但作用不是无限的。","Capital absorbs losses, but its capacity is not unlimited."]
   ],["资本、监督和披露互相补充。","Capital, supervision, and disclosure complement one another."]),
  question(1,1,2,
   ["假设限额按每人每家银行分别为 5 万，存款均合格。储户在甲行有 6 万，在乙行有 3 万。若两行合并，合并后立即统一计算，保障总额怎样变？","The eligible deposit limit is 5 per person per bank. One saver holds 6 at A and 3 at B. After a merger accounts are immediately pooled. How does total coverage change?"],[
    ["从 9 变成 5","From 9 to 5","甲行原来只能保 5。","A originally covers only 5."],
    ["始终是 5","Always 5","合并前两家银行分别计算。","Separate limits applied before the merger."],
    ["从 8 变成 5","From 8 to 5"],
    ["始终是 8","Always 8","合并后不再有两个独立限额。","Only one limit remains."]
   ],["合并前保障为 5 加 3，合并后 9 共用一个限额。比较制度时要先确定合并口径。","Coverage was 5 plus 3 before the merger. Afterward one limit covers the combined 9. Identify the aggregation unit first."]),
  question(0,3,0,
   ["贷款损失使银行权益不足，补入现金股本与借入同额资金有什么区别？","Loan losses leave a bank undercapitalized. How does a cash equity injection differ from borrowing the same amount?"],[
    ["现金股本增加权益，借款增加负债","Cash equity increases equity. Borrowing increases liabilities."],
    ["两者都自动增加等额权益","Both automatically increase equity by the same amount.","借款有对应偿还义务。","Borrowing carries a corresponding repayment obligation."],
    ["股本不能提供流动资金","Equity cannot provide liquid funds.","题目明确以现金缴入。","The question specifies a cash contribution."],
    ["借款能消除已确认损失","Borrowing eliminates the recognized losses.","负债融资没有冲回损失。","Debt financing does not reverse the loss."]
   ],["两者都可增加可用资金，但只有股本投入直接补充权益。","Both can increase available funds, but only the equity contribution directly replenishes equity."]),
  question(1,2,3,
   ["保障范围扩大后，研究者观察到贷款违约增加。同期当地主要工厂倒闭。怎样检验保障是否改变了银行放贷激励？","Defaults rise after coverage expands. A major employer closes at the same time. How could we examine whether insurance changed lending incentives?"],[
    ["只看违约是否发生在扩保后","Check only that defaults followed expansion","时序无法排除工厂倒闭。","Timing cannot exclude the closure."],
    ["直接用新增违约额衡量激励变化","Use additional defaults as the incentive effect","违约也受经济环境影响。","Economic conditions also affect default."],
    ["只看获得赔付的储户人数","Count insured payouts only","赔付没有反映贷款筛选。","Payouts do not capture screening."],
    ["比较受扩保影响不同但面临类似冲击的银行，检查新贷款审核变化","Compare similarly shocked banks with different exposure to expansion and check new underwriting"]
   ],["保障可能改变监督激励，但违约率也受经济冲击影响。对照组和审核记录有助于区分这两条机制。","Insurance may affect monitoring while local shocks affect repayment. Comparison banks and underwriting records help distinguish the mechanisms."])
 ]),
 'money-demand':chapter('money-demand',["持币动机与流通速度","Money demand and velocity"],
  ["比较持币的用途和替代收益。由货币变化推断物价还需要流速与产出的条件。","Compare payment needs and alternative yields. Inferring prices from the money stock also requires velocity and output assumptions."],
  "Chapter 21, pp. 552–569",
  ["The payment calendar and opportunity cost","Income, returns, and money demand","Conditions behind the quantity identity"],question=>[
  question(0,0,0,
   ["持币交易与预防动机分别主要对应什么？","What do transaction and precautionary motives for holding money mainly correspond to?"],[
    ["日常支付与应付意外支出","Routine payments and unexpected expenses"],
    ["只要收入高就无任何持币需求","High income eliminates every motive to hold money.","收入与支付需要仍可相关。","Income can still be related to payment needs."],
    ["股票投机与企业生产成本","Stock speculation and business production costs","没有对应两种持币目的。","These do not match the two stated purposes."],
    ["已经赚到的钱与尚未赚到的钱","Money already earned and money not yet earned","动机不是收入发生时间的划分。","The motives are not a classification by when income occurs."]
   ],["交易动机服务已知支付，预防动机应对不确定需要。","The transaction motive serves known payments. The precautionary motive addresses uncertain needs."]),
  question(0,2,1,
   ["一家旅社全年平均保留 2,000 周转金，活期年息 1%，同风险替代存款年息 4%。按简单年息，保留周转金的年机会成本是多少？","An inn keeps an average operating balance of 2,000 earning 1% annually. An equally risky alternative pays 4%. What is the annual opportunity cost using simple interest?"],[
    ["80","80","未扣除活期利息。","This omits earned interest."],
    ["60","60"],
    ["20","20","这是活期利息收入。","That is actual interest earned."],
    ["100","100","应取收益差而非和。","Use the difference in yields."]
   ],["放弃的是多赚的 3 个百分点，乘平均余额得到 60。","The lost yield is three percentage points on the average balance, or 60."]),
  question(1,1,2,
   ["替代资产收益率和交易账户利率都上升一个百分点。若模型只看相对利差、收入和支付条件，后两项不变，货币需求怎样变化？","The alternative yield and checking rate both rise one point. Money demand depends only on their spread, income and payment conditions. The latter two are fixed. What changes?"],[
    ["沿线减少","Falls along the curve","替代收益与持币收益之差没有上升。","The relative yield did not rise."],
    ["整条曲线上移","The curve shifts up","没有收入或支付条件变化。","Income and payment conditions are fixed."],
    ["给定条件下需求不变","Demand is unchanged"],
    ["减少一半","Falls by half","没有给出这种比例反应。","No such proportional response is implied."]
   ],["两种回报同幅变化，放弃的利差不变。只看某一个名义利率会误判持币成本。","Equal changes leave the opportunity spread fixed. A single nominal rate can misstate the cost of holding money."]),
  question(2,2,3,
   ["支付技术改变后，货币量上升 20%，流通速度下降 25%，实际产出保持不变。按 MV=PY，价格水平怎样变？","After a payment change, money rises 20% and velocity falls 25% at constant real output. Under MV=PY, how do prices change?"],[
    ["上升 20%","Rise 20%","遗漏流速变化。","Velocity also changes."],
    ["下降 5%","Fall 5%","直接相加只是近似。","Adding percentage changes is only approximate."],
    ["下降 25%","Fall 25%","遗漏货币量变化。","Money also changes."],
    ["下降 10%","Fall 10%"]
   ],["名义支出变为原来的 1.20 × 0.75 = 0.90。实际产出不变，价格也变为原来的九成。","Nominal spending becomes 1.20 times 0.75, or 0.90 of its starting value. Prices follow at fixed output."]),
  question(1,3,0,
   ["支付技术改变后，用旧参数预测余额持续偏高，最合适的下一步是什么？","After payment technology changes, old parameters persistently overpredict balances. What is the best next step?"],[
    ["检查需求关系和支付条件是否变化","Check whether money demand relationships and payment conditions have changed."],
    ["断定货币完全没有功能","Conclude that money has no function.","预测失准不意味着交易媒介消失。","Forecast errors do not mean the medium of exchange has disappeared."],
    ["把所有金融转账加总当GDP以修正V","Add up all financial transfers as GDP to correct V.","名义产出口径不能用全部金融转账替代。","All financial transfers cannot replace nominal output as the relevant measure."],
    ["假定所有人的永久收入必减半","Assume everyone's permanent income must have halved.","没有支持这一精确变化的证据。","There is no evidence for that precise change."]
   ],["重新核对支付便利、收入、相对回报与口径，不强行保留旧参数。","Recheck payment convenience, income, relative returns, and definitions instead of forcing the old parameters to remain valid."])
 ]),
 'money-central-bank':chapter('money-central-bank',["授权与问责","Mandates and accountability"],
  ["分清谁有权限、依据什么执行、事后怎样评价。机构安排本身不能证明宏观成效。","Distinguish authority, execution and evaluation. Institutional design alone cannot establish macroeconomic outcomes."],
  "Chapter 15, pp. 383–390, 399–401",
  ["The responsibility board","Mandates, instruments, and accountability"],question=>[
  question(0,1,3,
   ["一家商业银行需要在营业结束前结清对另一家银行的付款。按小镇分工，货币局处理时首先检查哪项记录？","A commercial bank must settle with another before closing. Under the town charter, which records should the monetary authority check first?"],[
    ["最终顾客的房贷还款能力","The retail customer’s mortgage capacity","这是个人信贷审核。","That is retail underwriting."],
    ["全镇下一年度的工程预算","Next year’s public works budget","预算不能证明此笔清算条件。","Budget plans do not establish settlement capacity."],
    ["银行股东上一年的分红","Prior shareholder dividends","分红不能核实这笔指令。","Dividends do not verify this instruction."],
    ["付款指令、对手行和可用准备金","Instructions, counterparty bank and available reserves"]
   ],["核验谁向谁结算以及可用的结算资产，才能判断付款能否执行。","Check the counterparties and available settlement assets to establish whether payment can go through."]),
  question(0,2,2,
   ["央行为政府提供账户和结算服务，能否推出财政可无限支取资金？","If the central bank provides government accounts and settlement services, does this mean the treasury can withdraw unlimited funds?"],[
    ["可以，账户等于无限额度","Yes. An account is an unlimited credit line.","账户服务和融资授权不同。","Account services differ from financing authority."],
    ["可以，央行无需负债记账","Yes. The central bank need not record liabilities.","发行与准备金存在对应负债。","Currency issuance and reserves have corresponding liabilities."],
    ["不可以，仍需预算、融资授权与对应账务","No. Budget authority, financing authorization, and corresponding accounts are still required."],
    ["不可以，因为政府不能有任何账户","No, because a government cannot hold any account.","政府可以持有并使用账户。","Governments can hold and use accounts."]
   ],["服务职能不消除财政授权和融资约束。","Service functions do not eliminate fiscal authorization or financing constraints."]),
  question(1,2,1,
   ["某地区议会确定目标，同时要求央行每次改变工具都先获得一家融资协会的同意。即使每次决定都公开，哪一维度仍直接受限？","A legislature sets the goal. A borrowers’ association must approve each instrument change. All decisions are published. Which dimension is directly restricted?"],[
    ["公布决定的能力","Ability to publish decisions","已知决定均公开。","Decisions are published."],
    ["在授权范围内自主选择工具的能力","Discretion to select authorized instruments"],
    ["衡量物价水平的能力","Ability to measure prices","题中没有统计限制。","No measurement constraint was specified."],
    ["制定预算的法定职责","The statutory budget role","工具审批不等于预算审批。","Instrument approval differs from budget authorization."]
   ],["披露和选择工具是不同权限。外部逐次否决权会限制授权内的实际选择空间。","Disclosure and instrument choice are distinct. An external veto restricts operational discretion."]),
  question(1,1,2,
   ["某机构承诺两年内把通胀拉回目标。半年后物价受进口成本冲击上升。哪种材料最有助于公众判断该机构是否按原计划行事？","An authority promises inflation will return to target within two years. Import costs rise six months later. What best helps the public evaluate conduct under the original plan?"],[
    ["只看当月通胀是否达标","Only this month’s target miss","承诺期限尚未结束。","The horizon is two years."],
    ["只统计开会次数","Only count meetings","频率没有给出决策依据。","Frequency omits reasoning."],
    ["对照原预测、已知风险、实际决策和修订理由","Compare the initial forecast, risks, actions and reasons for revision"],
    ["只比较其他地区的利率水平","Only compare other regions’ rates","各地冲击和目标可能不同。","Shocks and objectives can differ."]
   ],["同一目标下，情况变化可以引起合理调整。核对当时的信息和公开解释有助于评价决策。","Changing information can warrant adjustments under one target. Evaluate the contemporaneous evidence and published reasons."]),
  question(1,0,1,
   ["比较两种央行制度，只有独立性、透明度与问责材料，没有识别效果的数据，能推出什么？","Two central bank systems are compared using only material about independence, transparency, and accountability, without data identifying effects. What can be concluded?"],[
    ["独立性每增10%必让通胀降1%","Every 10% increase in independence must reduce inflation by 1%.","没有定义这种尺度或估计因果系数。","No such scale or causal coefficient has been defined or estimated."],
    ["可比较授权与解释条件，不能给出精确通胀效果","Mandates and explanatory conditions can be compared, but precise inflation effects cannot be stated."],
    ["完全不能进行任何制度比较","No institutional comparison of any kind is possible.","可比较机制和证据，只是不能捏造数量效果。","Mechanisms and evidence can be compared. Numerical effects must not be invented."],
    ["最透明制度必保证没有经济波动","The most transparent system guarantees no economic fluctuations.","制度不能保证消除所有冲击。","Institutions cannot guarantee the elimination of every shock."]
   ],["制度证据支持机制讨论，精确效果需另有经验依据。","Institutional evidence supports discussion of mechanisms. Precise effects need separate empirical support."])
 ]),
 'money-creation':chapter('money-creation',["存款创造与清算","Deposit creation and settlement"],
  ["分清新增贷款、存款转移和偿还本金。准备金变化还要看交易对手、准入条件与银行行为。","Separate loan creation, deposit transfers and repayment. Interpret reserve changes using counterparties, access and bank behavior."],
  "Chapter 16, pp. 405–424. Chapter 17, pp. 432–457",
  ["Lending, payments, and principal repayment","The counterparty to a central bank transaction","Which conditions does the multiplier require?","Overnight interest-rate corridor"],question=>[
  question(0,2,0,
   ["诊所和设备商在 A 行开户。诊所从已有存款付款 3,000，商户改用 B 行收款，交易成功。相比原先同行收款，新增哪项变化？","A clinic and supplier bank at A. The clinic pays 3,000 from an existing deposit but the supplier switches to B. What additional change accompanies successful settlement?"],[
    ["A 向 B 转移准备金，系统准备金合计不变","A transfers reserves to B with total reserves unchanged"],
    ["A 需要重新发放一笔同额贷款","A must issue a matching new loan","诊所已有存款。","The clinic already has funds."],
    ["系统存款增加 3,000","Total deposits rise 3,000","付款方同时被扣款。","The payer is debited."],
    ["两行权益相差 3,000","Equity diverges by 3,000","资产和负债成对转移。","Assets and liabilities move together."]
   ],["收款行改变使银行之间多了一层清算。没有新放款、还本或央行操作，存款和准备金系统合计均不变。","Changing the receiving bank adds interbank settlement. Without new loans, repayments or central bank operations, system deposits and reserves hold."]),
  question(3,3,3,
   ["两家银行面对相同隔夜走廊，甲可使用贷款便利，乙无合格抵押。观察到乙借款利率越过上沿，首先该如何判断？","Two banks face the same overnight corridor. A has facility access. B lacks eligible collateral. B pays above the ceiling. What is the first interpretation to examine?"],[
    ["两家都必定能按上沿借到","Both can necessarily borrow at the ceiling","乙没有合格抵押。","B lacks collateral."],
    ["贷款便利应改用存款便利利率计价","Price borrowing at the deposit rate","存款便利是另一个方向的交易。","The deposit facility works in the opposite direction."],
    ["央行一定已经取消该走廊","The corridor must have been abolished","单家银行的成交无法证明制度取消。","One trade cannot establish abolition."],
    ["先检查乙能否实际使用该融资选择","Check whether B can actually access the facility"]
   ],["只有可用的融资选择才能约束银行愿意支付的利率。先核实抵押、资格和额度。","Only accessible alternatives constrain willingness to pay. Check collateral, eligibility and limits."]),
  question(1,1,0,
   ["央行分别向银行和非银行公众买入同额债券，通常哪种直接增加公众存款？","The central bank buys equal amounts of bonds from a bank and from the nonbank public. Which purchase usually directly increases public deposits?"],[
    ["向公众买债","The purchase from the public"],
    ["向银行买债","The purchase from the bank","银行卖债直接把债券换准备金，不必增加客户存款。","A bank selling bonds directly exchanges them for reserves, without necessarily increasing customer deposits."],
    ["两者都必然等额增加公众存款","Both necessarily increase public deposits by the same amount.","交易对手决定客户存款是否直接出现。","The counterparty determines whether customer deposits arise directly."],
    ["两者都不增加准备金","Neither increases reserves.","两种购买都通常增加银行准备金。","Both purchases usually increase bank reserves."]
   ],["向公众购买通常经其银行增加存款和准备金，向银行购买只直接改变银行资产构成。","A purchase from the public usually raises deposits and reserves through the seller's bank. A purchase from a bank directly changes only that bank's asset composition."]),
  question(0,2,1,
   ["银行向书店新贷 5 万。书店跨行支付 3 万后，从剩余存款还本金 1 万。无利息、费用、现金或其他融资，付款成功。系统存款和准备金相对起初如何变化？","A bank lends 5 to a bookstore. The shop pays 3 across banks and repays 1 of principal. No fees, cash, interest or other financing. Settlement succeeds. What are the system changes?"],[
    ["存款增加 1 万，准备金减少 3 万","Deposits up 1, reserves down 3","只看了付款行。","This looks only at the sending bank."],
    ["存款增加 4 万，准备金不变","Deposits up 4, reserves unchanged"],
    ["存款增加 5 万，准备金不变","Deposits up 5, reserves unchanged","漏掉还本。","Principal repayment is missing."],
    ["存款不变，准备金增加 4 万","Deposits flat, reserves up 4","商业贷款不直接创造准备金。","Bank lending does not directly create reserves."]
   ],["系统存款净变动为放款 5 减去还本 1。跨行支付只重新分配两行的存款与准备金。","System deposits change by lending of 5 less repayment of 1. The transfer redistributes both deposits and reserves."]),
  question(2,1,2,
   ["简单乘数m=(1+c)/(r+c)算出5，能保证央行每增加1元基础货币就多5元货币吗？","The simple multiplier m = (1 + c)/(r + c) equals 5. Does this guarantee that every extra dollar of monetary base creates 5 dollars of money?"],[
    ["能，银行必定无条件放满","Yes. Banks must always lend the maximum without conditions.","贷款需求、资本与行为条件仍约束。","Loan demand, capital, and behavior still impose constraints."],
    ["能，这是所有国家法定比率","Yes. This is a statutory ratio in every country.","r在本例是期望准备金比率。","r in this example is a desired reserve ratio."],
    ["不能，结果依赖固定比率与贷款等条件","No. The result depends on fixed ratios, lending, and other conditions."],
    ["不能，因为任何恒等式都没有核算价值","No, because identities have no accounting value.","模型有条件性核算价值，不是现实保证。","The model has conditional accounting value, not a real-world guarantee."]
   ],["现金与准备金行为、合格需求及资本等条件改变时，机械倍数不成立。","A mechanical multiple fails when cash and reserve behavior, eligible demand, capital, or other conditions change."])
 ]),
 'money-policy':chapter('money-policy',["政策规则与传导","Rules and transmission"],
  ["把工具决定、合同报价、信贷可得性和实际支出分开。每条渠道都需要证据支持。","Separate instruments, contract quotes, credit access and spending. Each link needs evidence."],
  "Chapter 18, pp. 462–480. Chapter 25, pp. 639–659",
  ["Policy-rule recommendations and objectives","From a loan quote to an equipment plan","Evidence for different transmission channels","Monetary anchors and inflation targeting"],question=>[
  question(2,3,0,
   ["贷款合同固定7%，本期不重定价，政策参考降息对本期合同利息的直接影响是什么？","A loan contract is fixed at 7% and does not reprice this period. What is the direct effect of a policy reference-rate cut on this period's contractual interest?"],[
    ["无直接变化","No direct change"],
    ["必同步下调","It must fall simultaneously.","题干明确合同本期不重定价。","The question explicitly says the contract does not reprice this period."],
    ["贷款本金自动减少","Loan principal automatically falls.","利率变化不是本金减免。","An interest rate change is not principal forgiveness."],
    ["贷款不再需要还款","The loan no longer requires repayment.","合同义务仍在。","The contractual obligation remains."]
   ],["合同重定价条件决定本期现金流是否直接变化。","Contractual repricing conditions determine whether this period's cash flow changes directly."]),
  question(1,2,3,
   ["参考利率从 6% 降至 4%，风险附加由 1 点升至 2.5 点，合同立即重定价。其他费用不变。企业适用利率怎样变？","The benchmark falls from 6% to 4% while the spread rises from 1 to 2.5 points. The loan reprices immediately. How does the borrower’s rate change?"],[
    ["下降 2 个百分点","Falls two points","只看参考利率。","This ignores the spread."],
    ["上升 1.5 个百分点","Rises 1.5 points","只看附加变化。","This ignores the benchmark."],
    ["不变，方向相反会抵消","Unchanged because the changes offset","两项幅度并不同。","The magnitudes differ."],
    ["下降 0.5 个百分点","Falls half a point"]
   ],["原报价 7%，新报价 6.5%。附加上升抵消了部分降息。","The quote falls from 7% to 6.5%. A wider spread absorbs part of the cut."]),
  question(3,1,0,
   ["地区甲的支付创新使流速持续波动，地区乙较稳定。两地希望用货币增速指导名义支出。只看这项差异，哪一判断有依据？","Payment innovation makes velocity volatile in A while it is stable in B. Both use money growth to guide nominal spending. What follows from this difference alone?"],[
    ["甲更需要重估货币量和支出的关系","A has stronger reason to reassess the spending link"],
    ["两地设相同货币增速必有相同支出增速","Equal money growth ensures equal spending growth","流速也影响名义支出。","Velocity also affects nominal spending."],
    ["乙必定实现所有政策目标","B must meet every policy objective","还有冲击和控制误差。","Other shocks and control errors remain."],
    ["甲改为通胀目标就能免除预测","Targeting inflation frees A from forecasting","通胀目标也依赖预测。","Inflation targeting also needs forecasts."]
   ],["流速越不稳定，给定货币增速越难映射到稳定的名义支出增长。判断其他框架还需要更多条件。","Unstable velocity weakens the mapping from money growth to nominal spending growth. Comparing alternative frameworks requires more information."]),
  question(0,1,2,
   ["按 i=2+π+0.5(π−2)+0.5x 计算规则参考值，通胀由 2% 升至 3%，产出缺口由 0 降至 −3%，输入均为百分点。参考值如何变化？","Use i=2+π+0.5(π−2)+0.5x in percentage points. Inflation rises from 2% to 3% while the output gap falls from zero to −3%. How does the reference rate change?"],[
    ["上升 1.5 点","Up 1.5 points","忽略了产出变化。","This ignores output."],
    ["下降 1.5 点","Down 1.5 points","忽略了通胀变化。","This ignores inflation."],
    ["保持在 4%","Stays at 4%"],
    ["下降 1 点","Down one point","漏算了通胀水平项。","The inflation level term is missing."]
   ],["通胀相关两项合计增加 1.5 点，产出项减少 1.5 点。规则给出相同参考值，背后的经济状况不同。","Inflation terms add 1.5 points and output subtracts 1.5. Distinct conditions can give the same reference rate."]),
  question(2,0,1,
   ["降息后投资增加，同时出口订单也增加，能否把投资增加全部归因于降息？","Investment rises after a rate cut, while export orders also rise. Can the entire investment increase be attributed to the rate cut?"],[
    ["能，只看先后即可","Yes. Chronological order is sufficient.","时间先后不能排除订单变化。","Timing alone does not rule out the order change."],
    ["不能，还须分辨其他冲击与反向因果","No. Other shocks and reverse causality must also be distinguished."],
    ["不能，因为货币政策永远无效","No, because monetary policy is always ineffective.","无法识别全部效果不等于没有效果。","Failure to identify the full effect does not mean there is no effect."],
    ["能，订单不会影响投资","Yes. Orders do not affect investment.","订单预期会影响项目收益。","Expected orders influence project returns."]
   ],["传导渠道可提出机制，但识别政策效果需适当对照和证据。","Transmission channels suggest mechanisms, but identifying policy effects requires appropriate comparisons and evidence."])
 ]),
}
