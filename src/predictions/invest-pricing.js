import {investmentCase} from '../investmentCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Anna 审核收益预测。用市场和因子暴露建立基准，判断预测差距能否变成无风险收益。", "Audit return forecasts with Anna. Build benchmarks from market and factor exposures, then check whether a forecast gap can be locked in."),
  scenes:[
  {
    title:say("预测高就能多赚吗？", "Can we pocket the forecast gap?"), lab:investmentCase('invest-pricing', 0, 0),
    opening:[line("Robert Taylor", say("报告把预期收益写得比市场还高。我该用什么标准判断补偿是否足够？", "The forecast beats the market. What compensation should I compare it with?"))],
    context:say("无风险利率 3%，市场预期收益 8%，项目的市场 β 为 1.2，分析员预测项目收益 11%。采用 CAPM。", "The safe rate is 3%, expected market return is 8%, market beta is 1.2 and the analyst forecasts 11%. Use CAPM."),
    question:say("哪种说法适合写进审核意见？", "Which statement belongs in the audit?"),
    options:[
      say("项目比市场高 3 个百分点，全是超额补偿", "All three points above the market are abnormal"),
      say("预测比模型基准高 2 个百分点，能否实现仍未知", "The forecast beats the benchmark by two points, subject to uncertainty"),
      say("β 大于 1，模型要求收益必然高于 11%", "Beta exceeds one, so required return must exceed 11%"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("市场溢价是 5 个百分点，乘 1.2 再加 3%，得到 9%。分析员多预测的两点还没赚到。", "The market premium is five points. Scaling by 1.2 and adding 3% gives 9%. The forecast’s extra two points have yet to materialize."))],
    logic:say("用市场风险暴露调整基准，再比较预测。预测误差和实际冲击都可能改变结果。", "Adjust the benchmark for market exposure before comparing forecasts. Forecast errors and realized shocks can change the outcome.")
  },
  {
    title:say("停工风险要加价吗？", "Does a shutdown warrant a premium?"), lab:investmentCase('invest-pricing', 0, 1),
    opening:[line("Noah", say("只有这家厂的机器容易坏。给持有许多家公司股票的客户算要求收益时，该加一笔吗？", "Only this factory has unreliable machines. Should we raise the required return for a diversified client?"))],
    context:say("机器故障与市场无关，特有风险标准差从 10% 升到 20%。β 仍为 1.2，市场预期 8%，无风险利率 3%。沿用 CAPM。", "Independent breakdowns raise firm-specific volatility from 10% to 20%. Beta stays at 1.2, the market mean at 8% and the safe rate at 3%. Use CAPM."),
    question:say("个股总波动与要求收益怎样变？", "What happens to total stock volatility and required return?"),
    options:[
      say("都上升", "Both rise"),
      say("两者都不变", "Both stay unchanged"),
      say("总波动上升，要求收益不变", "Volatility rises and required return stays fixed"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("个股风险表上调了，市场暴露那一栏没动。要求收益仍是 9%。", "The stock risk entry rises while market exposure stays put. Required return remains 9%."))],
    logic:say("分散投资可以削弱独立故障的影响。CAPM 补偿市场协动风险，集中持股的人仍会承受特有波动。", "Diversification can dilute independent shocks. CAPM prices market exposure. Concentrated holders still experience specific risk.")
  },
  {
    title:say("第二种风险如何计价？", "How should a second factor be priced?"), lab:investmentCase('invest-pricing', 1, 0),
    opening:[line("Robert Taylor", say("换一张两因子表。同一项风险在有些项目上能起到对冲作用，还能一律加分吗？", "Here is a two-factor sheet. One exposure can hedge risk. Should it always add a premium?"))],
    context:say("无风险利率 3%。两项因子溢价为 5% 和 2%，项目暴露分别为 1 和 0.5。考虑只把第二项暴露改为 −0.5。", "The safe rate is 3%. Factor premiums are 5% and 2%, with loadings of 1 and 0.5. Consider reversing only the second loading to −0.5."),
    question:say("第二项暴露反向会怎样改变要求收益？", "What does reversing the second loading do to required return?"),
    options:[
      say("从 9% 降到 7%", "It falls from 9% to 7%"),
      say("仍为 9%，暴露绝对值相同", "It stays at 9% because exposure magnitude is unchanged"),
      say("降至 8%，负暴露按零计", "It falls to 8% because negative exposure counts as zero"), unsure
    ], answer:0,
    reveal:[line("Anna Taylor", say("我把第二项贡献从加一点改成减一点，合计从 9% 变为 7%。", "The second contribution goes from plus one point to minus one, moving the total from 9% to 7%."))],
    logic:say("每一项风险补偿等于带符号的暴露乘以该因子的溢价。暴露反向会改变贡献的符号。", "Each contribution is the signed loading times its premium. Reversing a loading reverses its contribution.")
  },
  {
    title:say("两份预测能锁住价差吗？", "Can we lock in the spread?"), lab:investmentCase('invest-pricing', 1, 1),
    opening:[line("James Anderson", say("两只组合在表上的风险暴露完全一样，预期收益却不一样。差额可以先入账吗？", "Two portfolios show identical exposures but different expected returns. Can we book the spread now?"))],
    context:say("两组合的因子暴露均为 1 和 0.5。各自仍有独立风险，且低预期收益的组合不能卖空。", "Both portfolios have loadings of 1 and 0.5. Each has independent residual risk. The lower-return portfolio cannot be sold short."),
    question:say("根据现有资料能得出什么结论？", "What does the evidence support?"),
    options:[
      say("因子相同就能抵掉所有亏损", "Matching factors eliminates all losses"),
      say("值得核查定价，尚不能认定有无风险套利", "Investigate pricing, but riskless arbitrage is unproven"),
      say("只买预期较高的组合便能锁定差额", "Buying only the higher forecast locks in the spread"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("我试着配对下单，卖出腿没法建立。即使能卖空，两边的独立冲击也未必抵消。", "I cannot place the short leg. Even with shorting, the independent shocks could fail to offset."))],
    logic:say("相同因子暴露只能抵消所列共同风险。确认套利还要检查各状态的净支付、融资和交易可行性。", "Matched loadings offset the specified common risks. Arbitrage also requires checking net payoffs across states, funding and trade feasibility.")
  }
  ]
}
