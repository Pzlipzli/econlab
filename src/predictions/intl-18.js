import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("和 Michael 复核央行干预，分清能抵消的货币变化、已经兑出的外汇和仍待兑现的承诺。", "Audit intervention with Michael. Separate monetary effects, actual FX payments and promises still outstanding."),
  scenes:[
  {
    title:say("央行向谁付款？", "How does the central bank pay?"), lab:internationalCase('intl-18', 0, 0),
    opening:[line("Sarah Brown", say("交易台要买外汇。采购单写清了买到多少，可没说银行准备金会怎样。", "The desk wants to buy foreign exchange. The ticket lists the purchase, but what happens to bank reserves?"))],
    context:say("央行买入价值 20 万元的外汇，向卖方银行的准备金账户付款。国内资产不动，无估值变化。", "The central bank buys FX worth 200,000 by crediting the selling bank’s reserve account. Domestic assets and valuations stay fixed."),
    question:say("对央行资产和基础货币的直接影响是什么？", "What happens immediately to central-bank assets and base money?"),
    options:[
      say("两种资产互换，基础货币不动", "An asset swap leaves base money unchanged"),
      say("资产增加，基础货币减少", "Assets rise and base money shrinks"),
      say("资产与基础货币同额增加", "Assets and base money rise equally"), unsure
    ], answer:2,
    reveal:[line("Michael Brown", say("外汇资产从 100 到 120 万，基础货币从 200 到 220 万。准备金记在央行负债一侧。", "FX assets rise from 1 to 1.2 million and base money from 2 to 2.2 million. Reserves are central-bank liabilities."))],
    logic:say("央行以新增准备金支付，买汇会扩大基础货币。要抵消它还需另一笔操作。", "Paying with new reserves expands base money. Offsetting that effect requires another operation.")
  },
  {
    title:say("多出来的准备金", "Extra reserves"), lab:internationalCase('intl-18', 0, 1),
    opening:[line("Anna Taylor", say("如果既要留下新买的外汇，又要把基础货币调回去，能用手里的国内债券吗？", "Can we keep the FX just purchased and use domestic bonds to restore base money?"))],
    context:say("同一组合先买外汇 20 万，再按账面价值卖出国内债券 20 万，买方银行用准备金支付。", "The same package buys 200,000 in FX then sells domestic bonds worth 200,000 at book value. Banks pay in reserves."),
    question:say("两笔做完，与操作前相比还留下什么变化？", "After both trades, what remains different?"),
    options:[
      say("外汇占比上升，基础货币回到起点", "Higher FX share, original monetary base"),
      say("基础货币继续增加，资产结构复原", "More base money, original asset mix"),
      say("外汇和国内资产都增加", "Both FX and domestic assets increase"), unsure
    ], answer:0,
    reveal:[line("Michael Brown", say("卖债收回了刚投放的准备金，资产端却变成外汇 120 万、国内资产 80 万。", "Bond sales drain the new reserves. Assets now include 1.2 million in FX and 800,000 in domestic claims."))],
    logic:say("冲销抵消基础货币变化，但保留资产构成变化。后者能否影响汇率，取决于资产替代程度和预期。", "Sterilization offsets the monetary effect while retaining the portfolio change. Any exchange-rate effect depends on substitutability and expectations.")
  },
  {
    title:say("窗口前排起长队", "A queue at the window"), lab:internationalCase('intl-18', 1, 1),
    opening:[line("Alice", say("今天想换走的外汇超过昨天了。能把所有申请都放进已兑付栏吗？", "Requests exceed yesterday’s total. Can I put every order in the paid column?"))],
    context:say("另做固定 E=1 的压力测试。储备 100 万外币元，申请 120 万。没有新融资，也不能以本币替代交付。", "Separate stress test at E = 1. Reserves are 1 million foreign units against orders of 1.2 million. No new funding or home-currency substitution."),
    question:say("这张表能支持哪条结论？", "What can the desk conclude?"),
    options:[
      say("可全部兑付，储备余额记为负数", "Pay all and record negative reserves"),
      say("至少 20 万无法按原条件交付", "At least 200,000 cannot be delivered as agreed"),
      say("差额决定汇率精确贬值 20%", "The gap fixes depreciation at exactly 20%"), unsure
    ], answer:1,
    reveal:[line("Michael Brown", say("按现有资金最多付 100 万，余下 20 万得另列。新融资还没有批。", "At most 1 million can be paid. The other 200,000 stays outstanding. New credit awaits approval."))],
    logic:say("承诺的价格不创造外汇。储备约束给出可支付上限，不能据此推算危机时刻或汇率跌幅。", "A promised price creates no FX. Reserves bound payments without determining crisis timing or the size of a devaluation.")
  },
  {
    title:say("换一种资产能解围吗？", "Can a portfolio switch help?"), lab:internationalCase('intl-18', 1, 3),
    opening:[line("Anna Taylor", say("有人说只要国内外债券不再完全替代，刚才的缺口就不用管了。", "Someone says if domestic and foreign bonds cease to be perfect substitutes we can forget the gap."))],
    context:say("仍有 100 万储备和 120 万已提交需求。只放宽资产完全替代假设，尚无风险溢价估计或新融资。", "Keep 1 million in reserves and 1.2 million in submitted orders. Relax only perfect asset substitution. There is no premium estimate or new credit."),
    question:say("哪项推断最稳妥？", "Which inference is defensible?"),
    options:[
      say("风险溢价必定补足缺口", "The risk premium must fill the gap"),
      say("冲销一定失去抵消基础货币的能力", "Sterilization can no longer offset money creation"),
      say("汇率可能受资产构成影响，当前缺口仍在", "Portfolio effects become possible, the payment gap remains"), unsure
    ], answer:2,
    reveal:[line("Michael Brown", say("我会把溢价单列成待估项。窗口还没收到新增外汇，欠付栏不能清零。", "I’ll flag the premium for estimation. The desk received no additional FX, so the unpaid balance remains."))],
    logic:say("不完全替代打开风险溢价渠道。它可能改变后续需求，却没有自动增加今天可用的外币。", "Imperfect substitution opens a premium channel. It might change later demand without adding foreign currency today.")
  }
  ]
}
