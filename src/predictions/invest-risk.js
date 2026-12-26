import {investmentCase} from '../investmentCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("和 Anna 为明年的学费做预算。区分平均收益与实际复利，再分别检验分散投资和降低风险仓位的作用。", "Plan next year’s tuition with Anna. Separate an average return from compounded wealth and distinguish diversification from reducing risky exposure."),
  scenes:[
  {
    title:say("学费能按平均数来安排吗？", "Can we budget tuition at the mean?"), lab:investmentCase('invest-risk', 0, 0),
    opening:[line("Kate Morgan", say("我正好攒够了本金，还差 5% 就够交下一年的学费。这笔投资能保证补上吗？", "My savings need to grow 5% to cover next year’s tuition. Can this investment guarantee the difference?"))],
    context:say("一年后必须交 105 元。投入 100 元，好年收益 20%，坏年收益 −10%，两种情况各占一半，没有其他资金。", "Tuition of 105 is due in a year. Investing 100 earns 20% in a good year or −10% in a bad one, equally likely. No other funds are available."),
    question:say("应怎样向家长汇报这份计划？", "How should we describe the plan to the family?"),
    options:[
      say("预期刚好够，交费就有保障", "The mean covers tuition, so payment is secure"),
      say("坏年可能亏损，平均也一定不够", "A loss is possible, so the mean must fall short"),
      say("预期刚好够，仍有一半概率短缺", "The mean covers tuition, with a 50% chance of a shortfall"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("两张预算表分别剩 120 和 90 元。平均是 105，可坏年会缺 15 元。", "The budgets end at 120 and 90. Their mean is 105, yet the bad year leaves a gap of 15."))],
    logic:say("预期收益按概率加权。面对固定支出，要逐个情景检查终值能否覆盖支出，标准差描述波动幅度。", "Expected return weights outcomes by probability. Check each terminal balance against a fixed liability. Standard deviation measures dispersion.")
  },
  {
    title:say("一涨一跌能回到原点吗？", "Do equal gains and losses cancel?"), lab:investmentCase('invest-risk', 0, 1),
    opening:[line("Kate Morgan", say("我找到一份两年账单，两个百分数正好抵消。余额也能复原吗？", "Two percentages on this statement cancel out. Does the balance recover too?"))],
    context:say("另一笔 100 元连续持有两年，第一年涨 20%，第二年跌 20%，没有存取款。", "A separate 100 stays invested for two years. It gains 20%, then loses 20%, with no deposits or withdrawals."),
    question:say("这两年的算术平均收益和最终余额有什么关系？", "How does the arithmetic mean relate to ending wealth?"),
    options:[
      say("算术平均为零，余额低于本金", "The mean is zero and wealth falls below principal"),
      say("算术平均为零，余额回到本金", "The mean is zero and wealth returns to principal"),
      say("余额低于本金，算术平均也为负", "Wealth falls, so the arithmetic mean is negative too"), unsure
    ], answer:0,
    reveal:[line("Anna Taylor", say("第二年从 120 元开始，跌掉的是 24 元。最后剩 96 元，即便两个收益率的平均值为零。", "Year two starts at 120, so the loss is 24. The balance ends at 96 even though the two rates average zero."))],
    logic:say("情景均值回答单期预期。跨期持有要连乘每期的增长倍数，复合年收益取决于最终财富。", "A scenario mean describes a single period. For a sequence, multiply gross returns. Compound annual growth depends on ending wealth.")
  },
  {
    title:say("换搭档会改变风险吗？", "Does a different partner change risk?"), lab:investmentCase('invest-risk', 1, 1),
    opening:[line("Kate Morgan", say("两笔基金各投一半。我能换一只单独看起来完全一样、却不再跟另一只同步波动的基金。", "We split our money equally. I can swap one fund for another with identical individual statistics but different co-movement."))],
    context:say("A、B 的预期收益为 8% 和 12%，标准差为 10% 和 20%。两者权重各半。替换后只有相关系数从 1 降为 0。", "A and B have means of 8% and 12% and standard deviations of 10% and 20%. Each has half the funds. Only correlation changes, from 1 to 0."),
    question:say("这次替换怎样影响组合？", "What changes for the portfolio?"),
    options:[
      say("平均收益和波动都不变", "Both mean and volatility stay fixed"),
      say("平均收益不变，波动降低但仍存在", "Mean stays fixed and volatility falls but remains positive"),
      say("平均收益不变，波动完全消失", "Mean stays fixed and volatility vanishes"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("预期收益两次都是 10%。把两只基金的共同波动去掉，组合标准差从 15% 降到约 11.18%。", "Expected return stays at 10%. Removing co-movement cuts portfolio volatility from 15% to about 11.18%."))],
    logic:say("组合均值取决于权重和各自均值。方差还包含协方差项。零相关仍保留两项自身方差。", "Weights and means determine expected return. Variance also includes covariance. At zero correlation both individual variance terms remain.")
  },
  {
    title:say("再留一笔安全垫", "Setting aside a reserve"), lab:investmentCase('invest-risk', 2, 0),
    opening:[line("Kate Morgan", say("如果把一部分钱留在安全账户里，我和能承受更大波动的家庭还该用同一个比例吗？", "If I keep some funds in a safe account, should every family use the same split regardless of risk tolerance?"))],
    context:say("安全账户一年确定收益 3%，风险组合预期收益 10%、标准差 15%。目前各投一半，考虑再减少风险仓位，不借款。", "The safe account pays 3% for sure. The risky portfolio has a 10% mean and 15% volatility. We start half in each and may cut risky exposure without borrowing."),
    question:say("进一步降低风险仓位会怎样？", "What follows from cutting risky exposure further?"),
    options:[
      say("波动下降，预期仍是原组合的水平", "Volatility falls with no change in expected return"),
      say("波动降到零，预期仍高于安全利率", "Volatility vanishes while expected return stays above the safe rate"),
      say("预期和波动都下降，合适比例取决于需求", "Both fall and the appropriate mix depends on needs"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("各半时预期为 6.5%，波动为 7.5%。全转入安全账户就只剩确定的 3%。", "An equal split has a 6.5% mean and 7.5% volatility. Moving everything to the safe account leaves a certain 3%."))],
    logic:say("降低风险资产权重会同时缩小风险溢价和波动。比较可接受的短缺风险，才能讨论适合的仓位。", "Reducing the risky weight scales down both the risk premium and volatility. The allocation depends on the shortfall risk the household can bear.")
  }
  ]
}
