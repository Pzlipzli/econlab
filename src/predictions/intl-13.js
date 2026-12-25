import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("和 Emily 追查三笔跨境资金的来路，再判断两张相抵的货单能否解释全镇的融资需求。", "Trace three cross-border payments with Emily. Can two offsetting invoices explain the town’s financing needs?"),
  scenes:[
  {
    title:say("钱没跨境，货算出口吗？", "Did the money cross the border?"), lab:internationalCase('intl-13', 0, 0),
    opening:[line("Noah", say("海外买家验收了工具。他就在我们银行有存款，连换汇都省了。", "The overseas buyer accepted the tools. He banks here, so we can skip the currency exchange."))],
    context:say("境外客户从本地银行已有存款支付 1,200 元，工具成本 800 元。银行欠境外居民的存款计作本地对外负债。", "A nonresident pays 1,200 from a local deposit for tools that cost 800 to make. Deposits held by nonresidents are external liabilities here."),
    question:say("结算后，本地出口额和对外负债各怎么变？", "How will settlement affect exports and external liabilities?"),
    options:[
      say("出口为零，负债不变", "No export, liabilities unchanged"),
      say("出口增加 1,200，负债减少 1,200", "Exports up 1,200, liabilities down 1,200"),
      say("出口增加 400，负债减少 1,200", "Exports up 400, liabilities down 1,200"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("买家名下少了 1,200，工坊收到了货款。400 是扣除这批存货成本后的毛利。", "The buyer’s balance fell by 1,200 and the workshop got paid. The 400 is gross profit after inventory cost."))],
    logic:say("货物在居民与非居民间转手就产生出口。经常账户 CA 记录全额，金融账户 FA 按对外资产增加减负债增加计算，两项均为正。", "A sale to a nonresident counts as an export. The current account (CA) records its full value. The financial account (FA) subtracts liability growth from asset growth. Both entries are positive.")
  },
  {
    title:say("仓库里多出一批货", "A delivery fills the shelves"), lab:internationalCase('intl-13', 0, 1),
    opening:[line("Alice Lee", say("我也要付 1,200。货是从海外进的，还没卖出去。月底能把这批货算进镇里的产出吗？", "I owe 1,200 too. The goods came from abroad and are still unsold. Can we count them in town output?"))],
    context:say("商店给境外供应商的本地存款账户付款。库存按进口价入账，无本地加工、运费和加价。", "The shop pays the overseas supplier’s local account. It books inventory at the import price with no local processing, freight or markup."),
    question:say("这笔入库对本地 GDP 和对外负债有什么直接影响？", "What is the direct effect on local GDP and external liabilities?"),
    options:[
      say("GDP 增加，负债增加", "GDP rises, liabilities rise"),
      say("GDP 减少，负债减少", "GDP falls, liabilities fall"),
      say("GDP 不变，负债增加", "GDP unchanged, liabilities rise"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("货架上多了 1,200 元的货。支出表里库存投资和进口也都多了 1,200，供应商的存款增加了。", "Inventory investment and imports both rose by 1,200. The foreign supplier’s deposit grew by the same amount."))],
    logic:say("进口在支出法中扣除，抵消新增库存。进口使 CA 减少，外商存款增加使 FA 减少。两笔货款相抵，交易各自仍须记录。", "Imports offset inventory investment in GDP. The import lowers CA and the foreign deposit increases liabilities, lowering FA. The two sales offset in net terms but both need entries.")
  },
  {
    title:say("农场账户突然多了一万", "An extra 10,000 on the farm’s statement"), lab:internationalCase('intl-13', 0, 2),
    opening:[line("James Anderson", say("农场问我，海外贷款到账后能不能把这笔钱也列进收入证明？还没签，我先做一张试算表。", "The farm wants to list an overseas loan as income. Nothing is signed, so I’m preparing a mock statement."))],
    context:say("假设借入折合 10,000 元并全部存于境外银行，暂不计息，也不买货。", "Suppose a loan worth 10,000 is left in full at a foreign bank. No interest accrues or purchases occur yet."),
    question:say("如果提款，外部净资产和 CA 怎样变化？", "On drawdown, what happens to net foreign assets and CA?"),
    options:[
      say("两者都不变，资产和债务同时增加", "Neither changes as assets and debt both grow"),
      say("净资产增加，CA 不变", "Net assets rise, CA unchanged"),
      say("净资产不变，CA 增加", "Net assets unchanged, CA rises"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("试算表有两行，一行是可用存款，另一行是等额欠款。我没把咨询登记成放款。", "The draft shows a deposit and an equal debt. I left the inquiry off the actual ledger."))],
    logic:say("融资可以同时放大外部资产与负债。净 FA 为零仍有债务要还，借款本金不计入 CA。对照亲属无偿汇入的生活费，这类经常转移会增加 CA，无需归还。", "Financing can expand both sides of the external balance sheet. A zero net FA can coexist with debt due. Loan principal leaves CA unchanged. A gift for living expenses is a current transfer that raises CA and requires no repayment.")
  },
  {
    title:say("月末两张单据够了吗？", "Are two receipts enough?"), lab:internationalCase('intl-13', 1, 0),
    opening:[line("Sarah Brown", say("进出口两张货单刚好抵消。预算会上有人说，今年就不用向外筹钱了。", "The two invoices cancel. Someone at the budget meeting says we won’t need outside funds this year."))],
    context:say("另看全镇年度计划，国民储蓄 30 万元，国内投资 40 万元。资本账户和统计误差为零。", "The separate annual plan has 300,000 in national saving and 400,000 in domestic investment. The capital account and statistical errors are zero."),
    question:say("若两项计划都实现，哪种解释成立？", "If both plans materialize, what follows?"),
    options:[
      say("两张货单相抵，全年对外收支各项为零", "Offsetting invoices imply every annual balance is zero"),
      say("全镇需净融资 10 万，资金用途还要核查", "Net financing of 100,000 is needed. Check its use"),
      say("全镇净贷出 10 万，说明投资回报高", "Net lending of 100,000 proves high returns"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("把年度投资和储蓄放在一起，少的 10 万要从外部补。那两张单据只是一个月里的两笔。", "Annual investment exceeds saving by 100,000. The invoices cover just two transactions in one month."))],
    logic:say("CA 等于国民储蓄减国内投资。逆差说明有净融资需求，是否值得取决于用途、回报和偿付条件。", "CA equals national saving less domestic investment. A deficit signals a funding need. Its merits depend on uses, returns and repayment terms.")
  }
  ]
}
