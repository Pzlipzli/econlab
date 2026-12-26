import {investmentCase} from '../investmentCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("和 Alice 复核交易日记，分清账面财富与主观得失，再判断交易成绩和融资约束能说明什么。", "Review a trading diary with Alice. Separate wealth from perceived gains and losses, then investigate performance and funding limits."),
  scenes:[
  {
    title:say("赚二十能抵消亏二十的感受吗？", "Do equal gains and losses feel alike?"), lab:investmentCase('invest-behavior', 0, 1),
    opening:[line("Eric", say("日记里两次偏离目标的金额一样，为什么我更记得亏损那次？", "Two outcomes missed my target by the same amount in opposite directions. Why do I remember the loss more?"))],
    context:say("目标 100 元，两种可能终值为 80 和 120 元。示意模型两侧曲率相同，损失侧权重为收益侧的 2 倍。", "The target is 100 and possible balances are 80 and 120. The illustrative model uses equal curvature on each side and doubles the weight on losses."),
    question:say("按这个模型，哪一项解释合理？", "Which interpretation fits this model?"),
    options:[
      say("少了 20 元，账面实际要扣 40 元", "A loss of 20 removes 40 from the account"),
      say("离目标一样远，感受强度相同", "Equal distances imply equal intensity"),
      say("亏损的感受更强，账面差额仍各为 20 元", "The loss feels stronger while each monetary gap remains 20"), unsure
    ], answer:2,
    reveal:[line("Alice", say("我把两张回单各自放在目标两侧。模型给亏损的绝对分值更大，银行余额没有跟着翻倍变化。", "I placed the receipts on opposite sides of the target. The loss gets a bigger absolute score. The bank does not double the cash change."))],
    logic:say("损失厌恶描述相对参考点的价值权重。模型分值不是货币，也不能诊断某个居民的心理。", "Loss aversion weights changes around a reference point. The score has no currency units and cannot diagnose a resident.")
  },
  {
    title:say("同一余额，两本日记", "One balance, two diaries"), lab:investmentCase('invest-behavior', 0, 2),
    opening:[line("Eric", say("我们最后都有 100 元，我写的是失望，邻居写的却是惊喜。", "We both finished with 100. My diary says disappointment and my neighbor’s says relief."))],
    context:say("两人起初各投入 90 元，没有分红。现在都值 100 元。一人用目标 120 元作参考，另一人用目标 80 元。", "Both invested 90 without dividends and now hold 100. One compares with a target of 120 and the other with 80."),
    question:say("如果只换参考点，哪一项会反向？", "What reverses when only the reference point changes?"),
    options:[
      say("相对目标的得失，实际持有收益不变", "Perceived gain or loss reverses while realized price performance is unchanged"),
      say("实际持有收益，终值不变", "The holding return reverses while ending wealth stays fixed"),
      say("两人的持有收益和主观得失都反向", "Both holding returns and perceived outcomes reverse"), unsure
    ], answer:0,
    reveal:[line("Alice", say("同样从 90 到 100。对着 120 还差 20，对着 80 却多 20。", "Both moved from 90 to 100. Relative to 120 we are 20 short. Relative to 80 we are 20 ahead."))],
    logic:say("持有收益有实际买入成本作分母。参考点影响主观评价，单靠回本愿望无法推断未来价格。", "Holding returns use the purchase cost. A reference point affects appraisal. A desire to break even cannot predict prices.")
  },
  {
    title:say("晒出的盈利能证明眼光吗？", "Do posted wins prove skill?"), lab:investmentCase('invest-behavior', 1, 0),
    opening:[line("Eric", say("我挑了三笔最成功的交易贴出来。增加交易次数是不是能让我赚得更多？", "I posted my three best trades. Would trading more often help me earn more?"))],
    context:say("完整记录显示平均每轮比同风险基准多赚 0.5%，每轮买卖共花 0.8%。展示的三笔都是事后挑选。", "Full records show a gross edge of 0.5% per round over a matched benchmark. Each round costs 0.8%. The three posted wins were selected afterward."),
    question:say("怎样复核加大交易频率的理由？", "How should we evaluate the case for trading more?"),
    options:[
      say("按三次盈利的平均值外推", "Extrapolate from the three selected gains"),
      say("纳入亏损并扣费，再用新记录复核", "Include losses, deduct costs and check fresh records"),
      say("只看全部交易的毛优势是否为正", "Use only the sign of the full gross edge"), unsure
    ], answer:1,
    reveal:[line("Alice", say("把漏掉的交易加回来再扣费，每轮反而落后 0.3 个百分点。", "Restoring omitted trades and charging costs leaves us 0.3 points behind per round."))],
    logic:say("选择性回忆容易放大自信。需要完整且可复核的净表现，单次亏损也不能直接证明某人过度自信。", "Selective recall can inflate confidence. Review full net results. A single loss cannot establish overconfidence either.")
  },
  {
    title:say("能等到价格回来吗？", "Can we wait for recovery?"), lab:investmentCase('invest-behavior', 2, 1),
    opening:[line("Anna Taylor", say("研究员估值是 100 元。即使估值最后正确，借钱买入的居民能一直等吗？", "The analyst values it at 100. Even if that proves right, can a borrower wait it out?"))],
    context:say("以 80 元买入一股，借了 40 元，利息 2 元。现价跌至 50 元。贷款人要求净权益至少占现价的 20%。", "One share cost 80, financed with 40 of debt plus 2 interest due. It now trades at 50. The lender requires equity of at least 20% of market value."),
    question:say("在价格回升之前可能发生什么？", "What can happen before a rebound?"),
    options:[
      say("估值高于债务，融资必然安全", "Valuation exceeds debt, so financing is secure"),
      say("净权益为正就能继续持有", "Any positive equity lets the holder wait"),
      say("权益比例不足，可能要补钱或减仓", "The margin is too low and may force new funds or a sale"), unsure
    ], answer:2,
    reveal:[line("Alice", say("按现价算只剩 8 元权益，占 16%。贷款人已经要求处理缺口了。", "Only 8 of equity remains at the market price, or 16%. The lender is already asking for action."))],
    logic:say("维持要求取决于途中价格。资金约束可能迫使交易者在估值兑现前离场，估值本身也存在误差。", "Maintenance depends on prices along the way. Financing limits may force an early exit, and the valuation itself may be wrong.")
  }
  ]
}
