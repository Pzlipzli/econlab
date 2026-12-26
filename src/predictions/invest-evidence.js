import {investmentCase} from '../investmentCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Emily 审阅回测报告，检验风险基准、尝试次数和样本去留怎样改变结论。", "Audit a backtest with Emily. Check how the benchmark, number of trials and sample selection affect the conclusion."),
  scenes:[
  {
    title:say("多出来的收益算本事吗？", "Is the extra return evidence of skill?"), lab:investmentCase('invest-evidence', 0, 0),
    opening:[line("Sarah Brown", say("镇报要把这一年的研究报告登在头版。标题写成“发现稳定超额收益”合适吗？", "The paper wants a headline for this year’s research report. Can it claim a persistent edge?"))],
    context:say("一组样本平均收益为 12%，CAPM 基准为 9%。报告没有列出样本量、标准误或独立验证。", "The sample mean is 12% against a CAPM benchmark of 9%. The report omits sample size, standard error and independent validation."),
    question:say("目前证据能支持哪句话？", "What can the evidence support?"),
    options:[
      say("策略有显著且稳定的优势", "The edge is significant and persistent"),
      say("该基准下观察到正残差，显著性未知", "There is a positive residual under this benchmark with unknown significance"),
      say("正残差已经证明市场无效", "A positive residual establishes market inefficiency"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("现在只能填上 3 个百分点的差距。误差栏还空着，标题里的“稳定”没有依据。", "I can enter a three-point gap. The uncertainty column is empty, leaving no support for persistence."))],
    logic:say("残差是观察值与模型预测的差。要评估抽样波动和可重复性，还需误差估计与新数据。", "A residual compares an observation with a model prediction. Assessing sampling noise and repeatability needs uncertainty estimates and new data.")
  },
  {
    title:say("换一把尺，收益去哪了？", "Where did the extra return go?"), lab:investmentCase('invest-evidence', 0, 1),
    opening:[line("Anna Taylor", say("研究员又交来一张表，这次的差距更小。难道历史收益变了吗？", "The researcher submitted another table with a smaller gap. Did the historical return change?"))],
    context:say("保持原样本平均 12%。原基准 9%，第二个风险因子溢价为 2%，该组合暴露为 1。", "Keep the same 12% mean. The initial benchmark is 9%. An added factor has a 2% premium and the portfolio has a loading of one."),
    question:say("加入这个因子后，能得出什么结论？", "What follows after adding the factor?"),
    options:[
      say("观察值降低，模型基准不变", "Observed returns fall and the benchmark stays fixed"),
      say("残差变小足以证明新模型正确", "A smaller residual validates the new model"),
      say("基准上升，观察值不变，残差缩小", "The benchmark rises, the mean stays fixed and the residual shrinks"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("两张表都写着 12%。第二张基准变成 11%，剩下 1 个百分点没有解释。", "Both tables show 12%. The second benchmark is 11%, leaving one point unexplained."))],
    logic:say("市场效率与风险模型会被同时检验。改变风险补偿假设能改变残差，拟合改善还需独立验证。", "Efficiency and the risk model are tested jointly. Different risk compensation changes the residual. Better fit needs independent validation.")
  },
  {
    title:say("二十次里挑一次", "Picking a winner from twenty"), lab:investmentCase('invest-evidence', 1, 0),
    opening:[line("Sarah Brown", say("报告只列了一条通过检验的规则。研究日志里却有二十条，这影响判断吗？", "The report lists one passing rule. The notebook contains twenty. Does that matter?"))],
    context:say("假设 20 条规则都没有真实效果，各次检验独立，单次误报率为 5%。只要一条通过就报道。", "Assume all 20 rules have no effect. Tests are independent with a 5% false-positive rate each. Any passing result gets published."),
    question:say("在该假设下，至少出现一次误报的概率怎样？", "Under those assumptions, how likely is at least one false positive?"),
    options:[
      say("超过一半，但不能据此判断某一条为假的概率", "Over half, without giving the probability a specific claim is false"),
      say("仍为 5%，因为只报道一次", "Still 5% because only one result is reported"),
      say("正好 100%，因为试了二十次", "Exactly 100% because there are twenty tests"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("二十次都不误报的概率约为 36%。取补集，至少一次误报约为 64%。", "The chance of no false positives is about 36%. Its complement is about 64%."))],
    logic:say("独立时可以连乘未误报的概率。要披露全部尝试并固定规则，在新样本中复核。", "Independence allows multiplication of no-error probabilities. Disclose the full search, freeze the rule and check new data.")
  },
  {
    title:say("退出的小店算不算？", "Should closed shops count?"), lab:investmentCase('invest-evidence', 1, 1),
    opening:[line("George Lee", say("我按原先定好的规则找了另一批店。有一家年底关门，名单里还留着它吗？", "I applied the frozen rule to new shops. One closed at year end. Does it stay on the list?"))],
    context:say("验证期初等额投入 A、B、C。三家含清算在内的回报为 +20%、+10%、−30%。只有 C 在期末退出。", "At the start of validation, equal sums went into A, B and C. Returns including liquidation were +20%, +10% and −30%. Only C exited."),
    question:say("要估计期初照规则投入的表现，该怎样报告？", "How should we report the experience of an investor at inception?"),
    options:[
      say("按期末仍营业的两家计算，平均 15%", "Use the two survivors for a 15% mean"),
      say("保留期初三家及退出损失，平均 0%", "Keep all three and the exit loss for a 0% mean"),
      say("保留三家，把退出者回报改为零，平均 10%", "Keep three but assign zero to the exit for a 10% mean"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("删除 C 就会把整组从持平写成赚了 15%。它关门时的损失真实发生在验证期内。", "Dropping C turns a flat result into a 15% gain. Its loss occurred during the validation period."))],
    logic:say("独立样本仍可能有幸存者偏差。按当时可得信息确定样本，并追踪退出时的支付。", "An independent sample can still suffer survivorship bias. Define membership using information available then and track exit proceeds.")
  }
  ]
}
