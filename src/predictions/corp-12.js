import {corporateCase} from '../corporateCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Noah 给新业务定投资门槛。先看回款承担什么风险，再核对融资成本和通胀口径。", "Help Noah set a hurdle rate for a new line. Identify cash-flow risk and check financing costs and inflation units."),
  scenes:[
  {
    title:say("新业务沿用老门槛吗？", "Does the old hurdle rate fit?"), lab:corporateCase('corp-12', 0, 0),
    opening:[line("Laura Martin", say("维护合同很稳定。新设备却靠工厂扩建才有订单，我还能照搬维修店平时的回报要求吗？", "Service contracts are steady. The new equipment depends on factory expansion. Can I use the shop’s usual hurdle rate?"))],
    context:say("两个项目均全权益融资。旧业务 β 为 0.6，新项目可比业务 β 为 1.2。β 衡量回报随市场波动的程度。无风险利率 3%，市场风险溢价 5%。", "Both projects use equity only. The old business has beta 0.6. Comparable new projects have beta 1.2. Beta measures market sensitivity. The risk-free rate is 3% and the market premium 5%."),
    question:say("按市场风险定价，新项目应使用哪种门槛？", "If investors price market risk, which hurdle fits the new project?"),
    options:[
      say("沿用旧门槛，因为股东没变", "Keep the old rate because ownership is unchanged"),
      say("用新业务的风险估算更高门槛", "Use the new business risk to set a higher rate"),
      say("用无风险利率，因为没有贷款", "Use the risk-free rate because there is no loan"), unsure
    ], answer:1,
    reveal:[line("Noah", say("老业务是 6%，新项目要 9%。投 10,000，预计一年收回 11,000，按 9% 折回今天只多出约 92。", "The old rate is 6% and the new one 9%. Investing 10,000 for an expected 11,000 in one year adds only about 92 today."))],
    logic:say("按 CAPM，要求回报等于无风险利率加 β 乘市场风险溢价。应匹配项目的系统性风险，股权融资也有机会成本。", "CAPM adds beta times the market premium to the risk-free rate. Match systematic risk to the project. Equity has an opportunity cost too.")
  },
  {
    title:say("报价单上只有 6%", "The quote says 6%"), lab:corporateCase('corp-12', 1, 0),
    opening:[line("Alice", say("这是银行能给的利率。你们还有股东出钱，打算用哪一个数字评估整项业务？", "That’s our loan rate. Your owners contribute too. What rate will you use for the whole business?"))],
    context:say("独立融资方案按市场价值由 40% 债务、60% 权益构成。债息 6%，股东要求 9%，公司税率 25%，利息可全额抵税。项目与原业务风险及融资比例相同。", "A separate plan uses market weights of 40% debt and 60% equity. Debt costs 6%, equity requires 9% and the corporate rate is 25%. Interest is fully deductible. Project risk and leverage match the firm."),
    question:say("给付息前的税后经营现金流折现，应怎样计入融资成本？", "How should we discount after-tax operating cash before interest?"),
    options:[
      say("只用贷款利率，权益没有固定利息", "Use only the loan rate since equity pays no fixed coupon"),
      say("两项回报都扣除公司税，再加权", "Apply the corporate tax adjustment to both rates"),
      say("只调整债务的税后成本，再按市场权重合并", "Tax-adjust debt alone and weight both market costs"), unsure
    ], answer:2,
    reveal:[line("Noah", say("每一百元资金，股权成本占 5.4，债务税后成本占 1.8。合起来是 7.2%。", "Per hundred financed, equity contributes 5.4 and after-tax debt 1.8. Together that is 7.2%."))],
    logic:say("加权平均资本成本 WACC 同时反映两类出资人的要求。只有利息产生这里的公司税抵扣，权重取市场价值。", "Weighted average cost of capital (WACC) incorporates both claims. Only interest gets this corporate deduction. Use market values.")
  },
  {
    title:say("订单没少，为什么再审？", "Same forecast, another review?"), lab:corporateCase('corp-12', 0, 1),
    opening:[line("Mark Turner", say("新客户都来自建筑业。要是市场转冷，他们可能同时砍单。我把可比项目重新挑了一遍。", "The new buyers are all builders. They might cut orders together in a downturn. I revised the comparable projects."))],
    context:say("回到全权益项目。投入 10,000 元，一年后预期净收 11,000 元。β 由 1.2 改为 1.6，无风险利率 3%，每单位 β 要求 5 个百分点溢价。", "Return to the all-equity project. It costs 10,000 for expected cash of 11,000 in a year. Beta rises from 1.2 to 1.6. The safe rate is 3% with five extra points per beta unit."),
    question:say("现金预测没变，原来略为正的净现值会如何变化？", "Expected cash is unchanged. What happens to the slightly positive NPV?"),
    options:[
      say("转负，因为要求回报超过项目预期回报", "It turns negative as required return exceeds expected return"),
      say("保持原值，因为预期回款没变", "It holds because expected cash is unchanged"),
      say("变得更高，因为市场补偿更高", "It rises because the required premium is higher"), unsure
    ], answer:0,
    reveal:[line("Noah", say("一年预期赚一成。现在同风险投资要求 11%，折回今天约差 90 元才够本。", "We expect a 10% return. Comparable risk now requires 11%, leaving a present shortfall of about 90."))],
    logic:say("NPV 是未来预期现金的现值减初始投入。要求的风险补偿提高不会自动增加项目回款，折现率上升可改变决策。", "NPV subtracts initial cost from discounted expected cash. A higher required premium adds no cash by itself. The higher rate can reverse the decision.")
  },
  {
    title:say("同样写着一万一", "Two forecasts of 11,000"), lab:corporateCase('corp-12', 2, 0),
    opening:[line("Laura Martin", say("财务这张表也写 11,000，可旁边多了一行小字，说是按今天的购买力算的。", "Finance also shows 11,000. The footnote says it is measured in today’s purchasing power."))],
    context:say("独立报价。今天投 10,000，一年后预计获得相当于今天 11,000 元的购买力。预期通胀 2%，名义要求回报 9%。", "New quote. Invest 10,000 today for the purchasing power of 11,000 today in one year. Expected inflation is 2% and the nominal required return 9%."),
    question:say("若直接把 11,000 按 9% 折现，会发生什么？", "What happens if we discount 11,000 directly at 9%?"),
    options:[
      say("低估现值，回款少换算了一次通胀", "Value is understated by omitting inflation from the cash flow"),
      say("高估现值，因为名义利率较高", "Value is overstated because the nominal rate is higher"),
      say("结果不变，单位都是元", "Value is unchanged since both figures use dollars"), unsure
    ], answer:0,
    reveal:[line("Noah", say("换成明年的货币要写 11,220。按 9% 折现，净现值约 294。直接用 11,000 就只剩约 92。", "In next year’s money that is 11,220. At 9%, NPV is about 294. Using 11,000 gives only about 92."))],
    logic:say("名义现金配名义折现率，实际现金配实际折现率。两条正确路径的现值相同，零通胀时口径差异消失。", "Match nominal cash with nominal rates and real cash with real rates. Both correct paths agree. With zero inflation the distinction disappears.")
  }
  ]
}
