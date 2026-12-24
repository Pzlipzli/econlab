import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Anna 判断银行遇到的是清算资金不足、资产损失，还是合同期限不匹配，并选择对应措施。", "Help Anna distinguish a settlement shortage, an asset loss and a maturity mismatch before choosing a remedy."),
  scenes:[
  {
    title:say("账上有资产，今天就能付款吗？", "Can a bank with assets pay today?"), lab:moneyCase("money-management", 0, 1),
    opening:[line("Robert Taylor", say("今早有一笔二十万元的跨行指令。要是再来一笔同样的，下午才到的贷款回款可等不了。", "A 200,000 interbank order is pending. A second would have to settle before our afternoon loan receipts."))],
    context:say("压力测试中，两笔合并一次结算。准备金 30 万，贷款资产 70 万，存款 90 万。贷款不能立即变现，未另借资金。", "For the stress test, settle both together. Reserves are 30, loans 70 and deposits 90 in units of 10,000. Loans are illiquid and no new funds are available."),
    question:say("合计支付 40 万的指令能揭示什么？", "What does a combined payment of 40 reveal?"),
    options:[
      say("资产够多，可以立即全额支付", "Total assets suffice for immediate settlement"),
      say("缺 10 万清算资金，账面权益仍为正", "A liquidity gap of 10 with positive book equity"),
      say("支付缺口说明权益已经为负", "The gap means equity is negative"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("我把两笔合在一起试算，清算系统暂缓了指令。但资产扣除负债，账面仍有十万元的余量。", "The combined order was held in the simulation. Assets still exceeded liabilities by 100,000."))],
    logic:say("结算要看当下可用的准备金。权益衡量资产扣除负债后的余额，长期贷款有价值也可能来不及用于支付。", "Settlement requires usable reserves now. Equity measures assets less liabilities. Valuable loans can be too illiquid for today’s payment.")
  },
  {
    title:say("借到资金，坏账就补上了吗？", "Does borrowing repair a loan loss?"), lab:moneyCase("money-management", 0, 3),
    opening:[line("Adam Scott", say("项目回款比原来估计的少。银行如果已经借到了周转资金，还需要重新算损失吗？", "The project will repay less than forecast. If the bank has borrowed for settlement, do we still need a loss estimate?"))],
    context:say("独立算例，单位万元。原资产 100，负债 90，准备金 30。银行借入 10 补足支付 40 的需要，另确认贷款损失 12。", "Separate scenario in units of 10,000. Assets 100, liabilities 90 and reserves 30. Borrow 10 to settle 40. A separate loan loss of 12 is recognized."),
    question:say("只按资产负债表和支付条件，哪项判断成立？", "What follows from the accounts and settlement condition alone?"),
    options:[
      say("支付仍缺 12，权益保持 10", "Payment falls short 12 and equity stays 10"),
      say("能够付款，借款后权益为 8", "Payment clears and borrowing leaves equity of 8"),
      say("清算资金足够，但权益降至负 2", "Settlement funds suffice but equity falls to negative 2"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("借款到账时准备金和债务都加了十万。付款能办，十二万贷款损失却超过原来十万的资本。", "Borrowing adds 10 to both reserves and debt. Settlement is funded, but the loss of 12 exceeds the original capital of 10."))],
    logic:say("融资解决的是付款时点问题。确认贷款损失会减少资产而不减少存款负债，权益承担损失。", "Borrowing bridges a timing gap. Writing down a loan reduces assets while deposits remain owed. Equity absorbs the loss.")
  },
  {
    title:say("加息一定帮银行多赚钱吗？", "Will a rate rise raise bank income?"), lab:moneyCase("money-management", 1, 0),
    opening:[line("Robert Taylor", say("贷款会涨息，可存款也要加息。我手上两张重定价清单，哪张更重要？", "Loans will pay more, but deposits will cost more too. I have two repricing schedules. Which matters more?"))],
    context:say("未来一年有 40 万元资产和 70 万元负债立即随利率调整，其余固定。两边年利率都上升 1 个百分点，余额不变。", "Assets of 400,000 and liabilities of 700,000 reprice immediately for a year. Both rates rise one point. Other rates and balances hold."),
    question:say("哪一项最准确地描述未来一年？", "What best describes the next year?"),
    options:[
      say("净利息收入减少 3,000，尚不知净值变化", "Net interest income falls 3,000. Value changes remain unknown"),
      say("净利息收入增加 4,000", "Net interest income rises 4,000"),
      say("银行权益市值必然减少 3,000", "Market equity must fall 3,000"), unsure
    ], answer:0,
    reveal:[line("Anna Taylor", say("我把两张清单都算进去了。贷款多收四千，付给资金提供者的利息却多七千。", "I used both lists. The assets earn 4,000 more, but funding costs rise 7,000."))],
    logic:say("敏感负债比敏感资产多 30 万，利率上升会压缩这段期间的净利息收入。要估算市值还需要现金流期限。", "Rate-sensitive liabilities exceed sensitive assets by 300,000. A rate rise squeezes income over this horizon. Valuation also needs cash-flow timing.")
  },
  {
    title:say("久期相同，净值就稳了吗？", "Do matching durations protect equity?"), lab:moneyCase("money-management", 2, 2),
    opening:[line("Robert Taylor", say("明天要交利率风险报告。两边久期都调成一年，是不是就能把净值风险一栏划掉？", "The rate risk report is due tomorrow. Can I cross off equity risk if both durations equal one year?"))],
    context:say("资产 100 万，负债 90 万，负债修正久期为一年。收益率小幅平行上移。价值变动近似等于负的金额乘修正久期乘收益率变动。", "Assets are 100 and liabilities 90 in the same units. Liability modified duration is one year. For a small parallel yield shift, value change is approximately minus amount times duration times yield change."),
    question:say("哪种资产修正久期能抵消一阶净值变化？", "What asset duration offsets the first-order change in equity?"),
    options:[
      say("1 年，期限相同即可", "1 year to match the duration"),
      say("0.9 年，使两边金额乘久期相等", "0.9 years to match amount times duration"),
      say("约 1.11 年，让较大一边更敏感", "About 1.11 years to add sensitivity to the larger side"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("我试了两边都一年。利率升一点，资产少一万，负债只少九千。把资产久期调到 0.9，两边才抵消。", "At one year each, a one-point rise cuts asset value by 10,000 and liabilities by 9,000. An asset duration of 0.9 balances those changes."))],
    logic:say("权益是资产减负债。金额不同，要匹配金额加权的久期。这个近似只针对小幅平行移动，不能保证所有风险消失。", "Equity is assets less liabilities. Match amount-weighted durations. This first-order hedge covers small parallel moves and leaves other risks.")
  }
  ]
}
