import {investmentCase} from '../investmentCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 David 为到期支出配债。先给现金流定价，再检验久期误差、付款日错配和远期利率的含义。", "Help David fund a scheduled payment. Price cash flows, then examine duration error, timing mismatches and forward rates."),
  scenes:[
  {
    title:say("票息没变，报价该变吗？", "Same coupon, different quote?"), lab:investmentCase('invest-bonds', 0, 0),
    opening:[line("Alice", say("镇里还按合同付息，新债的收益率却涨了。旧债还能照面值转手吗？", "The town still pays the agreed coupon, but new yields rose. Will the old bond trade at face value?"))],
    context:say("无违约风险的债券剩两年，面值 1,000 元，年票息率 5%，每年末付息。可比债券到期收益率为 6%。", "A default-free bond has two years left, face value 1,000 and a 5% annual coupon paid at year end. Comparable bonds yield 6%."),
    question:say("哪种报价和合同安排能同时成立？", "Which price and payment terms are consistent?"),
    options:[
      say("仍按面值交易，票息自动升到 6%", "It trades at par and the coupon rises to 6%"),
      say("高于面值，因为市场收益率更高", "It trades above par because market yields rose"),
      say("低于面值，合同票息保持不变", "It trades below par with the original coupon"), unsure
    ], answer:2,
    reveal:[line("David Carter", say("我把第一年的 50 和第二年的 1,050 按 6% 折现，合计约 981.67 元。", "Discounting 50 in year one and 1,050 in year two at 6% gives about 981.67."))],
    logic:say("固定票息决定合同现金流，市场要求收益率决定折现。将收益率调回票息率，价格就回到面值。", "Fixed coupons determine contractual payments. The market yield discounts them. Set the yield equal to the coupon rate to recover par.")
  },
  {
    title:say("久期估价差了一点", "Why is the duration estimate off?"), lab:investmentCase('invest-bonds', 1, 0),
    opening:[line("Alice", say("另一份报价单用一条直线估价。利率大幅变化时，还能照抄这个斜率吗？", "Another sheet prices with a straight line. Can I reuse its slope for a large rate move?"))],
    context:say("普通无期权债券，面值 1,000 元，五年期，年票息 5%。收益率从 5% 升到 6%，起点修正久期约 4.33。", "An option-free five-year bond has face value 1,000 and annual coupon 5%. Yield rises from 5% to 6%. Initial modified duration is about 4.33."),
    question:say("久期一阶估价与精确折现相比如何？", "How does a first-order duration estimate compare with repricing?"),
    options:[
      say("精确相同，因为现金流固定", "Identical because cash flows are fixed"),
      say("估价略低，正凸性可解释差距", "Slightly low, consistent with positive convexity"),
      say("估价略高，正凸性会加大跌幅", "Slightly high because positive convexity increases the fall"), unsure
    ], answer:1,
    reveal:[line("David Carter", say("直线给出约 956.71 元，逐期折现是 957.88 元。我加上凸性项后，误差只剩约三分钱。", "The line gives about 956.71 versus 957.88 by discounting. Adding convexity leaves an error of about three cents."))],
    logic:say("久期描述起点附近的斜率。正凸性使价格曲线位于切线上方。把变动放大到四个百分点，再核对近似误差。", "Duration captures the local slope. Positive convexity puts the price curve above its tangent. Check the approximation again for a four-point move.")
  },
  {
    title:say("哪天能拿到这笔钱？", "When will the money arrive?"), lab:investmentCase('invest-bonds', 2, 0),
    opening:[line("Alice", say("两年后要付一笔工程款。我担心中途利率变了，哪一张凭证能直接交差？", "A construction bill falls due in two years. Which receipt covers it even if rates move?"))],
    context:say("两年末要付 1,000 元。可选无违约风险的零息债券，均到期支付 1,000 元，期限分一年、两年或三年。无其他资金。", "A payment of 1,000 is due in two years. Default-free zero-coupon bonds each pay 1,000 at maturity in one, two or three years. No other funds are available."),
    question:say("哪种能直接匹配这笔支出的日期和金额？", "Which directly matches the amount and date?"),
    options:[
      say("两年期，持有到期用于付款", "Hold the two-year bond to maturity"),
      say("一年期，第二年再按今天利率续投", "Roll the one-year bond at today’s rate"),
      say("三年期，两年后按面值卖出", "Sell the three-year bond at par in year two"), unsure
    ], answer:0,
    reveal:[line("David Carter", say("两年期到期那天正好到账 1,000 元。提前到期需要安排余款，晚到期则要在付款日找买家。", "The two-year bond pays 1,000 on the due date. Early cash needs interim management. Late cash requires a buyer."))],
    logic:say("精确现金流匹配要同时对齐金额和日期。提前再投资的利率和提前出售的价格都可能变化。", "Exact matching aligns dates and amounts. Reinvestment rates and early sale prices can change.")
  },
  {
    title:say("曲线能预告明年的利率吗？", "Does the curve tell us next year’s rate?"), lab:investmentCase('invest-bonds', 3, 0),
    opening:[line("Alice", say("报价员用今天的两张零息债算出了明年的一年利率。我能把它当作明年的实际报价吗？", "The dealer used two zero prices to infer a one-year rate for next year. Is that next year’s actual quote?"))],
    context:say("同一信用条件下，一年与两年即期年利率分别为 4%、5%，按年复利。比较锁定两年和先投一年再锁定第二年。", "One- and two-year annual spot rates for equal credit risk are 4% and 5% with annual compounding. Compare locking two years with a one-year investment plus a forward."),
    question:say("曲线隐含的第二年利率说明什么？", "What does the implied second-year rate tell us?"),
    options:[
      say("明年的即期利率必为 5%", "Next year’s spot must be 5%"),
      say("明年的即期利率必为约 6.01%", "Next year’s spot must be about 6.01%"),
      say("约 6.01% 能使两条锁定路径等价", "About 6.01% equates the two locked paths"), unsure
    ], answer:2,
    reveal:[line("David Carter", say("我用 1.05 的平方除以 1.04，第二年的增长倍数约为 1.0601。明年市场还没开价。", "Dividing 1.05 squared by 1.04 gives a second-year factor of about 1.0601. Next year’s market has yet to quote."))],
    logic:say("远期利率来自今天的无套利定价关系。未来即期利率取决于届时环境，远期中还可能含风险溢价。", "Forward rates follow from today’s no-arbitrage relation. Future spot rates depend on later conditions and forwards may embed risk premiums.")
  }
  ]
}
