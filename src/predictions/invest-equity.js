import {investmentCase} from '../investmentCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("和 Laura 审核股票估值。核对股利日期和增长假设，剔除一次性盈利，再追踪利润能否转成股权现金流。", "Audit a valuation with Laura. Check dividend timing and growth, strip out one-off earnings and reconcile profit with equity cash flow."),
  scenes:[
  {
    title:say("第一笔股利是哪年的？", "Which dividend comes first?"), lab:investmentCase('invest-equity', 0, 0),
    opening:[line("Noah", say("我拿到两份估价，一份先把股利乘了一次增长率。该用哪一份？", "I have two estimates. One grows the dividend once before pricing. Which should we use?"))],
    context:say("公司预计一年后每股派 4 元，此后股利每年永久增长 3%。要求回报率为 8%，今天还没有收到这笔股利。", "The firm expects to pay 4 per share one year from now, then grow dividends at 3% forever. Required return is 8%. Today precedes the payment."),
    question:say("按稳定增长模型，今天的估值如何计算？", "How should the constant-growth model value the share today?"),
    options:[
      say("先把 4 元增长一次再除以 5%", "Grow 4 once and divide by 5%"),
      say("直接用 4 元除以 5%", "Divide 4 directly by 5%"),
      say("用 4 元除以 8%，未来增长不计", "Divide 4 by 8%, ignoring future growth"), unsure
    ], answer:1,
    reveal:[line("Laura Martin", say("我把 4 元贴到第一年末，第二年才轮到 4.12 元。今天的模型估值为 80 元。", "I placed 4 at the end of year one. The 4.12 belongs in year two. Today’s model value is 80."))],
    logic:say("稳定增长公式的分子是下一期股利。只有已知最近一期股利时，才要先向前推一期。", "The numerator is the next dividend. Grow the quoted amount first only if it represents the most recent payment.")
  },
  {
    title:say("扩张期能持续多久？", "How long can rapid expansion last?"), lab:investmentCase('invest-equity', 0, 1),
    opening:[line("Anna Taylor", say("新店开张后增长很快。如果把这一年的速度一直填下去，会得到什么？", "The new branch grew fast. What if I carry that rate forward forever?"))],
    context:say("明年股利仍为 4 元，要求回报率 8%。新方案把永久增长率改成 9%，没有给出高增长结束日期。", "Next dividend remains 4 and required return 8%. The proposal assumes 9% perpetual growth with no end to rapid expansion."),
    question:say("应该如何处理这份估价？", "How should we handle the estimate?"),
    options:[
      say("接受公式算出的负价格", "Accept a negative price from the formula"),
      say("把分母取绝对值再报价", "Quote a price using the absolute denominator"),
      say("停止套用公式，明确高增长期限及稳定期假设", "Stop and specify the growth horizon and stable phase"), unsure
    ], answer:2,
    reveal:[line("Laura Martin", say("每年股利增速超过折现率，远期股利的现值没有缩小。这张表无法报出有限的稳定增长估值。", "Dividends outgrow the discount rate. Distant payments do not shrink in present value. This sheet cannot give a finite value."))],
    logic:say("永续模型要求回报率高于增长率。短期高速增长可单独预测，稳定期要重新检验收敛条件。", "The perpetuity requires a return above growth. Forecast rapid growth separately and check convergence again in the stable phase.")
  },
  {
    title:say("便宜是卖地卖出来的吗？", "Did a land sale create a bargain?"), lab:investmentCase('invest-equity', 1, 1),
    opening:[line("Noah", say("我们股价 50 元，每股盈利 5 元，同行却要付十五倍盈利。我们真便宜这么多吗？", "Our price is 50 and EPS is 5. Peers trade at fifteen times earnings. Are we really that cheap?"))],
    context:say("报告每股盈利中有 2 元来自一次性卖地。同行的 15 倍市盈率使用经常性盈利。假设本次只统一盈利口径。", "Reported EPS includes 2 from a one-time land sale. The peer P/E of 15 uses recurring earnings. Adjust only the earnings definition."),
    question:say("用可比口径重算，原有的倍数折价怎样变化？", "How does the apparent multiple discount change?"),
    options:[
      say("变为略有溢价，但仍需比较风险和增长", "It becomes a small premium, with risk and growth still to check"),
      say("折价扩大，因为可持续盈利减少", "It widens as sustainable earnings shrink"),
      say("股价没变，倍数也不会变", "The multiple stays fixed because price is unchanged"), unsure
    ], answer:0,
    reveal:[line("Laura Martin", say("我删掉卖地收益后，每股只剩 3 元。市盈率从 10 倍升到约 16.67 倍，跨过了同行的 15 倍。", "Removing the sale leaves EPS of 3. P/E rises from 10 to about 16.67, crossing the peer multiple of 15."))],
    logic:say("倍数对分母的口径敏感。先统一盈利定义，再比较成长、风险和资本需求，不能单凭低倍数判断低估。", "Multiples depend on the denominator. Standardize earnings and compare growth, risk and capital needs before interpreting a low multiple.")
  },
  {
    title:say("利润够不够全部分掉？", "Can all the profit be paid out?"), lab:investmentCase('invest-equity', 2, 0),
    opening:[line("Noah", say("股东看着利润表问，既然赚了一百万元，能把这笔钱全部分掉吗？", "Shareholders see a million in profit. Can the business distribute that much from this year’s cash?"))],
    context:say("单位为万元。净利润 100，折旧 20，营运资本增加 30，资本支出 40，净借款为零。没有其他现金来源。", "In units of 10,000, net income is 100, depreciation 20, additional working capital 30, capital spending 40 and net borrowing zero. No other cash is available."),
    question:say("简化口径下，本期股权自由现金流能支持多少支付？", "How much could this period’s simplified equity cash flow support?"),
    options:[
      say("90，经营现金流都可分配", "90, distributing all operating cash flow"),
      say("50，还需为扩建留出资金", "50, after setting aside expansion spending"),
      say("100，净利润就是可用现金", "100, treating net income as available cash"), unsure
    ], answer:1,
    reveal:[line("Laura Martin", say("我加回折旧，再扣下被存货等占用的资金，经营现金流约 90。支付扩建款后只余 50。", "Adding back depreciation and deducting tied-up funds leaves about 90 in operating cash flow. Expansion leaves just 50."))],
    logic:say("把利润转成现金，再扣投资并计入净借款，才得到简化股权自由现金流。实际分红还取决于分配政策。", "Convert profit to cash, deduct investment and include net borrowing to estimate FCFE. Dividends also depend on payout policy.")
  }
  ]
}
