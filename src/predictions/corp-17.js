import {corporateCase} from '../corporateCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("和 Noah 审核同一项目的三份估值。追踪每份现金流属于谁、该扣多少投入，再判断换融资政策后还能否沿用旧表。", "Audit three valuations with Noah. Match cash flows to their owners and outlays, then test whether a new borrowing policy invalidates the sheets."),
  scenes:[
  {
    title:say("不借钱，这条生产线值得买吗？", "Would the line pay without borrowing?"), lab:corporateCase('corp-17', 0, 1),
    opening:[line("Laura Martin", say("供应商报价 76,000。银行想提供贷款，我想先知道只靠这条线本身能不能回本。", "The supplier wants 76,000. The bank has a loan offer, but can the line justify its own price first?"))],
    context:say("生产线报价 76,000，先按全权益估算。每年息税前利润 10,000，税率 25%，折旧等于更新支出，无新增营运资金。现金永久不增长，同风险要求回报 10%。", "The line costs 76,000. Start with equity only. Perpetual operating income is 10,000 a year, tax 25%. Depreciation covers replacement spending, working capital is unchanged and the required return is 10%."),
    question:say("判断经营项目是否覆盖报价，应该比较什么？", "Which comparison tells us whether operations cover the asking price?"),
    options:[
      say("将每年税后经营现金的现值与全部报价比较", "Compare the present value of after-tax operating cash with the full price"),
      say("将税前利润的现值与股东出资比较", "Compare pretax income value with the equity contribution"),
      say("从报价扣掉拟议贷款再和经营价值比较", "Subtract the proposed loan from cost before comparing operations"), unsure
    ], answer:0,
    reveal:[line("Noah", say("税后一年留 7,500。按 10% 永续折现只值 75,000，离报价还差 1,000。", "Annual after-tax cash is 7,500. At 10% the perpetuity is worth 75,000, which falls 1,000 short."))],
    logic:say("调整现值法 APV 先独立评价经营项目，再加入融资副作用的现值。借到的本金对应偿还义务，不能当作净收益。", "Adjusted present value (APV) starts with unlevered project NPV and adds financing effects. Borrowed principal carries an obligation and is no gain by itself.")
  },
  {
    title:say("银行多算了一次吗？", "Did the bank count it twice?"), lab:corporateCase('corp-17', 0, 0),
    opening:[line("Alice", say("银行的表上单列了利息抵税。我的表用加权平均资本成本折现，最后也要加上这一行吗？", "The bank lists a separate interest tax benefit. I discounted at the weighted average cost of capital. Should I include that line too?"))],
    context:say("项目报价 76,000，永久借款 20,000，税率 25%，税盾现值 5,000。每年自由现金流 7,500，按税后 WACC 9.375% 折现得 80,000。", "The price is 76,000. Permanent debt of 20,000 at a 25% tax rate generates a shield worth 5,000. Annual free cash flow of 7,500 discounted at an after-tax WACC of 9.375% gives 80,000."),
    question:say("怎样用这 80,000 算净现值，与调整现值法（APV）核对？", "How should we use the 80,000 to check NPV against adjusted present value (APV)?"),
    options:[
      say("80,000 再加税盾 5,000 后扣总报价", "Add 5,000 to 80,000 then subtract full cost"),
      say("80,000 只扣股东出资 56,000", "Subtract only the equity outlay of 56,000 from 80,000"),
      say("80,000 直接扣总报价 76,000", "Subtract the full 76,000 directly from 80,000"), unsure
    ], answer:2,
    reveal:[line("Noah", say("只扣报价还剩 4,000。上一张表先亏 1,000，再加 5,000，正好也是 4,000。", "Subtracting the price leaves 4,000. The earlier sheet started at minus 1,000 and added 5,000, also giving 4,000."))],
    logic:say("税后 WACC 已通过债务成本反映税盾。APV 将其单列，企业口径都要扣项目总投入。", "After-tax WACC incorporates the shield through debt costs. APV adds it separately. Both firm-level methods deduct total investment.")
  },
  {
    title:say("股东的表少了两万", "The owners’ sheet is 20,000 lower"), lab:corporateCase('corp-17', 0, 0),
    opening:[line("Laura Martin", say("我用股东能拿走的现金算，股权只值 60,000。难道这个项目从赚 4,000 变成亏 16,000 了？", "Using cash available to owners, equity is worth only 60,000. Did a gain of 4,000 become a loss of 16,000?"))],
    context:say("项目总投入 76,000，其中 20,000 靠借款。股东每年可得 6,750，按权益要求回报 11.25% 折现得到 60,000。", "The project requires 76,000 including 20,000 borrowed. Owners receive 6,750 annually, worth 60,000 at the 11.25% equity return."),
    question:say("用股权现金流法 FTE 时，应该从 60,000 扣什么？", "Under flow to equity (FTE), what should we deduct from 60,000?"),
    options:[
      say("项目全部投入 76,000", "The full project cost of 76,000"),
      say("股东实际投入 56,000", "The owners’ outlay of 56,000"),
      say("股东出资加上贷款本金共 76,000，再扣利息", "The full 76,000 plus interest"), unsure
    ], answer:1,
    reveal:[line("Noah", say("银行先出了 20,000，我们出 56,000。拿 60,000 的股权价值减自己的投入，还是多 4,000。", "The bank provides 20,000 and we put up 56,000. Subtract our investment from 60,000 and we still gain 4,000."))],
    logic:say("FTE 估股权，APV 和 WACC 从企业整体出发。用各自对应的投入计算，假设一致时三者净现值相同。", "FTE values equity. APV and WACC work at firm level. Matching each value to its own outlay gives equal NPVs under consistent assumptions.")
  },
  {
    title:say("把固定金额换成固定比例", "From fixed debt to a fixed ratio"), lab:corporateCase('corp-17', 1, 1),
    opening:[line("Alice", say("新协议想让债务跟着项目价值调整。今天仍借两万，明年可能不同。原表能直接签字吗？", "The new agreement ties debt to project value. Today’s loan is still 20,000 but next year’s may differ. Can we sign off on the old sheet?"))],
    context:say("目标债务比例需要定期再平衡。尚未提供调整日期、未来价值路径和税盾风险。经营项目暂时不变。", "A target ratio requires rebalancing. Dates, future value paths and tax shield risk are unspecified. Operations are unchanged."),
    question:say("哪个判断有充分依据？", "Which conclusion is justified?"),
    options:[
      say("需重估各期税盾，现有资料不足以更新精确价格", "Revalue future shields. Inputs are insufficient for an exact price"),
      say("今天借款相同，税盾现值仍必为 5,000", "Today’s borrowing guarantees the same 5,000 shield"),
      say("换成 WACC 就能直接沿用原折现率", "Using WACC automatically preserves the old rate"), unsure
    ], answer:0,
    reveal:[line("Noah", say("我可以留下经营现金那一列。未来每期欠多少、能省多少税，要等新条款才能填。", "I can keep the operating column. Debt and tax savings by period must wait for the new terms."))],
    logic:say("税率乘债务的简式依赖固定永久债务和充分抵扣等条件。改变融资政策，需要重新匹配现金流、风险和折现率。", "The tax-rate-times-debt shortcut requires fixed perpetual borrowing and usable deductions. A policy change calls for matching future flows, risk and discount rates again.")
  }
  ]
}
