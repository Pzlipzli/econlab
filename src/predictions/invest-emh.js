import {investmentCase} from '../investmentCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 Emily 复盘一份公告，按消息可得时间、可成交价格和成本检验交易优势。", "Reconstruct an announcement with Emily. Test a trading edge using information timing, executable prices and costs."),
  scenes:[
  {
    title:say("公告日大涨推翻了什么？", "What does an announcement jump disprove?"), lab:investmentCase('invest-emh', 0, 1),
    opening:[line("George Lee", say("工厂公布大订单，股价立刻跳高。有人说，有效市场就不该有这种大涨。", "The factory announced a big order and its stock jumped. Someone says an efficient market should never move so much."))],
    context:say("订单此前出乎预期，中午首次向所有人发布。要检验半强式有效性。", "The unexpected order first becomes public at noon. We want to test semi-strong efficiency."),
    question:say("最有针对性的问题是什么？", "Which question best tests the claim?"),
    options:[
      say("当天收盘价是否等于昨天收盘价？", "Did the stock close at yesterday’s price?"),
      say("公开后还能否据此反复赚取扣费后的风险调整超额收益？", "Can public news repeatedly earn abnormal returns after risk and costs?"),
      say("发布前是否有人知道订单内容？", "Did someone know the order before release?"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("我把公告时刻标在图上。新消息可以使估值跳变，我们要追查的是消息公开后还剩多少机会。", "I marked the release on the chart. News can move valuation. We need to trace the opportunity remaining after release."))],
    logic:say("半强式涉及所有公开信息。剧烈调整也可能意味着消息迅速进入价格，单次跳涨无法判定市场效率。", "Semi-strong efficiency covers public information. A sharp move may reflect rapid adjustment. One jump cannot settle efficiency.")
  },
  {
    title:say("读完消息还赶得上吗？", "Can we capture the jump after reading?"), lab:investmentCase('invest-emh', 2, 0),
    opening:[line("Sarah Brown", say("报纸写着上涨 10%。如果我是看到报纸才下单，这张图的起点该放在哪里？", "The paper reports a 10% gain. Where should my return start if I ordered after reading it?"))],
    context:say("公告前价格为 100。公告时立即跳至 110，这是读完后首个可买价。第 6 期以 110 卖出，无分红、费用。", "The pre-release price is 100. It jumps to 110, the first executable price after reading. Exit in period 6 at 110. No dividends or fees."),
    question:say("怎样分别记录公告涨幅和读者持有收益？", "How should we record the jump and the reader’s return?"),
    options:[
      say("两者都是 10%", "Both are 10%"),
      say("两者都是零", "Both are zero"),
      say("公告涨幅 10%，读者收益为零", "The jump is 10% and the reader earns zero"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("买入和卖出回单都是 110。100 到 110 的变化发生在读者能成交之前。", "Both receipts say 110. The move from 100 to 110 happened before the reader could trade."))],
    logic:say("事件窗口和持有窗口可能不同。切换为逐步反映，再比较立即买入与晚四期买入能捕捉的变化。", "Event and holding windows can differ. With gradual adjustment, compare buying immediately with waiting four periods.")
  },
  {
    title:say("扣完交易成本还剩多少？", "What survives trading costs?"), lab:investmentCase('invest-emh', 1, 0),
    opening:[line("Alice", say("另一位研究员汇总了很多次公告交易。毛表现优于同风险基准，能据此发表结论吗？", "Another researcher pools many announcements. Gross results beat a matched-risk benchmark. Can we report a profitable edge?"))],
    context:say("每次交易相对同风险基准的毛优势为 0.5%，买卖合计成本为 0.8%，按百分点相减。", "The gross edge over a risk-matched benchmark is 0.5% per trade. Total round-trip cost is 0.8%. Use simple subtraction."),
    question:say("这组结果支持什么判断？", "Which interpretation follows?"),
    options:[
      say("净优势为负，降低成本可能改变结论", "Net edge is negative and lower costs could change the finding"),
      say("毛优势为正，已证明能赚取净超额收益", "A positive gross edge establishes net outperformance"),
      say("净优势为负，所以所有公开信息都已充分定价", "A negative net edge proves all public information is priced"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("扣完这一轮的成本，优势只剩 −0.3 个百分点。若成本只需 0.2%，符号会反过来。", "After costs the edge is −0.3 points. It changes sign if costs fall to 0.2%."))],
    logic:say("策略的净可行性取决于成本。单条策略失败不能证明所有公开信息都被充分利用。", "Costs affect implementability. Failure of a single rule cannot establish efficiency for all public information.")
  },
  {
    title:say("能把内部记录也算进去吗？", "Do private records count too?"), lab:investmentCase('invest-emh', 0, 3),
    opening:[line("George Lee", say("复盘材料里多了一份没公开的订单草稿。把它混进公告样本会怎样？", "An unpublished order draft appears in the files. What if we mix it into the public sample?"))],
    context:say("一份模拟回测假设研究者在公告前就读到了内部草稿，优势只在使用草稿时出现。原命题是半强式有效。", "A hypothetical backtest assumes access to an internal draft before release. Only that version shows an edge. The original claim is semi-strong efficiency."),
    question:say("这份结果能直接检验原命题吗？", "Does this result directly test the original claim?"),
    options:[
      say("可以，草稿后来公开就算当时公开", "Yes, later disclosure makes it public at the earlier date"),
      say("不能，交易时信息仍属私有，涉及强式范围", "No, it was private at the time and falls under the strong form"),
      say("可以，凡是价格变动都在弱式范围内", "Yes, any price change is a weak-form test"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("我按当时能否看到重排样本，草稿被移出了公开信息组。", "I sorted records by availability at the time. The draft leaves the public-information group."))],
    logic:say("检验必须先界定信息集合。弱式关注历史交易信息，半强式扩展至公开信息，强式还涵盖私有信息。", "Define the information set first. Weak-form tests use trading history, semi-strong tests include all public information and strong-form claims extend to private information.")
  }
  ]
}
