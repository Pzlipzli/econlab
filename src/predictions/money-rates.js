import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 George 追查续贷变贵的原因，再判断单凭债券价格、利差或收益率曲线能知道多少。", "Trace George’s higher renewal quote and test what prices, spreads and yield curves can actually tell him."),
  scenes:[
  {
    title:say("续贷变贵，是我信用变差了吗？", "A higher quote. Did my credit worsen?"), lab:moneyCase("money-rates", 1, 3),
    opening:[line("George Lee", say("超市的续贷从 6% 涨到 7%。如果是我店里的问题，我得赶快补材料。", "My renewal went from 6% to 7%. If the shop is the problem, I need to supply more records."))],
    context:say("同期限报价由参考利率和信用附加组成，无其他加项。同期参考利率从 4% 升至 5%。", "Both quotes equal the matching benchmark plus a credit spread, with no other charges. The benchmark rose from 4% to 5%."),
    question:say("这两张报价单支持哪项判断？", "Which conclusion do the quotes support?"),
    options:[
      say("信用附加没变，无法据此判定信用变差", "Same credit spread, insufficient evidence of deterioration"),
      say("信用附加增加一个百分点", "The credit spread rose a percentage point"),
      say("违约概率升到 7%", "Default probability reached 7%"), unsure
    ], answer:0,
    reveal:[line("James Anderson", say("两次报价扣掉同期参考利率，都只剩两个百分点。我先把市场那部分单列。", "Each quote leaves two points after subtracting its own benchmark. I’ll list that market component separately."))],
    logic:say("报价包含共同的市场条件和借款人附加。即使附加发生变化，也要核查担保、流动性等条件才能解释原因。", "Quotes reflect common conditions and borrower-specific additions. Even a changing spread requires checks on collateral and liquidity.")
  },
  {
    title:say("成交价一样，市场也一样？", "Same price, same market?"), lab:moneyCase("money-rates", 0, 1),
    opening:[line("Emily Davis", say("同一种债券的成交价降到了 85。经纪人说是新债太多，也有人说是买家走了。", "The same bond now trades at 85. Dealers blame new issues. Others say buyers left."))],
    context:say("一年后支付 100 的债券原来价格 90、成交量 20。需求向下，供给向上。假设只有增发或需求下降其中一项发生。", "A one-year claim on 100 traded at 90 with volume 20. Demand slopes down and supply up. Only issuance increased or demand fell."),
    question:say("如果新成交量是 25，哪种解释更符合，收益率如何变化？", "If new volume is 25, which explanation fits and what happens to yield?"),
    options:[
      say("买家减少，收益率提高", "Fewer buyers and higher yield"),
      say("供给增加，收益率提高", "More supply and higher yield"),
      say("供给增加，收益率降低", "More supply and lower yield"), unsure
    ], answer:1,
    reveal:[line("James Anderson", say("我查到成交量从 20 增至 25。到期仍收 100，买价却从 90 降到 85。", "I confirmed volume rose from 20 to 25. The payout stayed at 100 while the price fell from 90 to 85."))],
    logic:say("供给增加使价格跌、数量升。需求减少也会压低价格，却会减少成交。到期支付固定，低价对应更高的收益率。", "Supply growth lowers price and raises quantity. Weaker demand cuts both. At a fixed payout the lower price means a higher yield.")
  },
  {
    title:say("降了一点，银行更信任我了吗？", "Does a cheaper quote signal more trust?"), lab:moneyCase("money-rates", 1, 1),
    opening:[line("George Lee", say("另一家银行愿意少收一个百分点。是我交的那份进货记录起了作用吗？", "Another bank took a point off. Did my inventory records make the difference?"))],
    context:say("另一份报价原为参考 4%、信用附加 2 点、流动性附加 1 点。参考不变，新总价 6%，两项附加没有单列。", "A separate quote combined a 4% benchmark, two credit points and one liquidity point. The benchmark holds. The new quote is 6% without a breakdown."),
    question:say("能确定信用附加降低了吗？", "Can we infer a lower credit premium?"),
    options:[
      say("能，全部降幅都来自信用", "Yes, credit explains the whole drop"),
      say("不能，因为信用附加不可能改变", "No, credit spreads cannot change"),
      say("不能，流动性附加降低也能给出同一报价", "No, a lower liquidity premium could give the same quote"), unsure
    ], answer:2,
    reveal:[line("James Anderson", say("我调到了明细。这次信用附加确实降到 1 点，流动性附加仍为 1 点。只拿总价看不出来。", "The breakdown arrived. Credit fell to one point and liquidity stayed at one. The total alone could not reveal this."))],
    logic:say("固定参考利率，只能从总价识别两项附加之和。比较不同分项组合，再找额外记录排除其中一个。", "A fixed benchmark identifies the sum of the premiums. Compare alternative splits and use additional evidence to distinguish them.")
  },
  {
    title:say("三年借款贵，明年就要加息吗？", "Do higher three-year yields predict a hike?"), lab:moneyCase("money-rates", 2, 0),
    opening:[line("George Lee", say("一年期 4%，三年期 5%。我要买冷柜，应该把未来短期利率上升当成定局吗？", "One year costs 4% and three years cost 5%. Should I assume short rates will rise before I buy the freezer?"))],
    context:say("三年期收益率近似等于三年预期短率的平均值加期限溢价，首年短率 4%。", "The three-year yield approximates the average expected short rate plus a term premium. Year one is 4%."),
    question:say("哪种组合能解释 5% 的三年期报价？", "Which combination can explain the 5% three-year quote?"),
    options:[
      say("只有短率依次为 4%、5%、6%，溢价为零", "Only 4%, 5%, 6% with no premium"),
      say("短率平稳加 1 点溢价，或短率逐年升 1 点且无溢价", "Flat rates with one premium point, or a one-point annual rise without a premium"),
      say("只有短率平稳，溢价为零", "Only flat rates and no premium"), unsure
    ], answer:1,
    reveal:[line("James Anderson", say("我把两张试算单叠在一起。三年报价都为 5%，每一年预期借款成本却不一样。", "Both worksheets give 5% at three years, yet the expected yearly borrowing costs differ."))],
    logic:say("上斜曲线可以反映短率预期，也可以包含承担期限风险的补偿。需要额外信息才能分开两者。", "An upward slope can reflect rate expectations or compensation for maturity risk. Separating them requires additional information.")
  },
  {
    title:say("养老金买长债，会带动短债吗？", "Will pension demand spill into short bonds?"), lab:moneyCase("money-rates", 3, 3),
    opening:[line("George Lee", say("养老金只收长期债券。超市明年要付货款，不能跟着它把钱都锁上五年。", "A pension fund wants long bonds. The store has bills next year and cannot tie up funds for five years."))],
    context:say("严格分割的市场里，投资者不能跨期限替换债券。只有长债需求增加，各期限供给和短债需求固定。", "In strictly segmented markets investors cannot switch maturities. Only long-bond demand rises. Supplies and short-bond demand stay fixed."),
    question:say("在这些条件下，哪种结果合理？", "What follows under these assumptions?"),
    options:[
      say("长短债价格都会同比上涨", "Both prices rise proportionally"),
      say("长债价格下降，短债不变", "Long prices fall and short prices hold"),
      say("长债价格上涨，短债可以不变", "Long prices rise while short prices can hold"), unsure
    ], answer:2,
    reveal:[line("James Anderson", say("新的买单都在长债那一栏。短债那边的买家和卖家没有调整计划。", "All the extra orders were for long bonds. Neither side changed its short-bond plans."))],
    logic:say("严格分割下各期限分别定价。允许投资者在期限间替换时，还要考虑预期回报与期限偏好。", "Strict segmentation prices each maturity separately. With substitution, expected returns and maturity preferences matter too.")
  }
  ]
}
