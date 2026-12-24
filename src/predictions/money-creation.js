import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 Michael 追踪一笔烤箱贷款，区分贷款、付款和还本，再判断央行操作何时会改变客户存款。", "Trace an oven loan with Michael. Separate lending, payment and repayment, then identify which central bank operations change customer deposits."),
  scenes:[
  {
    title:say("面包店借到的一万从哪来？", "Where does the bakery’s 10,000 come from?"), lab:moneyCase("money-creation", 0, 0),
    opening:[line("Alice", say("面包店的一万元贷款已经批了。现在要入它在我们银行的账户，我该动哪几栏？", "The bakery’s 10,000 loan is approved. We’re crediting its account here. Which entries should change?"))],
    context:say("银行新发放一笔贷款，借款人尚未付款。没有现金提取、跨行指令或央行操作。", "A bank issues a new loan. The borrower has yet to pay anyone. There is no cash withdrawal, interbank transfer or central bank operation."),
    question:say("就在放款这一刻，银行账上会怎样？", "What changes on the bank’s books at origination?"),
    options:[
      say("另一位储户存款减少，存款总额不变", "Another depositor loses the amount and deposits stay flat"),
      say("贷款资产和客户存款同增，准备金未动", "Loans and customer deposits rise together. Reserves hold"),
      say("准备金和贷款资产同增，客户存款不动", "Reserves and loans rise together. Deposits hold"), unsure
    ], answer:1,
    reveal:[line("Michael Brown", say("我找到了两条一万的分录。面包店欠银行一万，银行也承诺向面包店支付这笔存款。其他储户没被扣款。", "I found two entries of 10,000. The bakery owes the bank. The bank owes the bakery its deposit. No other saver was debited."))],
    logic:say("银行确认贷款债权，同时记入存款负债。后续付款可能需要清算资金，放款能力还受到资本和风险条件约束。", "A loan claim and deposit liability arise together. Later payments may require settlement funds. Capital and risk conditions still limit lending.")
  },
  {
    title:say("换个收款账户，什么会跟着走？", "What travels if the seller changes banks?"), lab:moneyCase("money-creation", 0, 1),
    opening:[line("Noah", say("烤箱验收好了。工坊和面包店都在 Maple 开户。要是我改用另一家银行收款，会有什么区别？", "The oven passed inspection. Both shops use Maple. What if I ask for payment at another bank?"))],
    context:say("面包店支付 8,000 元。实际使用同行账户。另比较收款人在 B 行且两行准备金充足的情况。无现金、费用或新贷款。", "The bakery pays 8,000 within Maple. Compare payment to B with adequate reserves. No cash, fees or new borrowing."),
    question:say("两种支付都成功时，哪项不同？", "If both payments clear, what differs?"),
    options:[
      say("只有同行付款会增加系统存款", "Only the same-bank payment raises system deposits"),
      say("跨行付款使系统准备金减少 8,000", "The interbank payment cuts system reserves by 8,000"),
      say("只有跨行付款需在两行间转移准备金", "Only interbank payment moves reserves between banks"), unsure
    ], answer:2,
    reveal:[line("Michael Brown", say("实际回单上是一户少八千、一户多八千。假如工坊在 B 行，Maple 还得把八千准备金划给 B 行。", "One account lost 8,000 and the other gained it. If the shop banked at B, Maple would also send B 8,000 in reserves."))],
    logic:say("同行支付改变存款归属。跨行时存款和准备金还会在银行间重新分布。两种支付本身都不改变系统合计。", "Same-bank payment reallocates deposits. Interbank payment also redistributes deposits and reserves across banks. Neither payment alone changes system totals.")
  },
  {
    title:say("还本和买烤箱一样吗？", "Is repaying principal like buying the oven?"), lab:moneyCase("money-creation", 0, 3),
    opening:[line("Maya", say("烤箱只用了八千。剩下两千我想直接还给银行，跟再买两千元设备的记账方法相同吗？", "The oven used only 8,000. If I return the other 2,000 to the bank, is it like buying more equipment?"))],
    context:say("面包店用本行存款提前偿还贷款本金 2,000，不含利息和手续费。对照是付给另一名本行客户。", "The bakery repays 2,000 of principal from its deposit at the lender, without interest or fees. Compare paying another customer there."),
    question:say("哪种方式会减少全行客户存款总额？", "Which action reduces total customer deposits at the bank?"),
    options:[
      say("偿还本金会，转给商户不会", "Repayment does. Paying a vendor does not"),
      say("两种都会，因为面包店余额下降", "Both because the bakery balance falls"),
      say("两种都不会，因为钱还在银行里", "Neither because the money stays at the bank"), unsure
    ], answer:0,
    reveal:[line("Michael Brown", say("我把两千冲减了贷款和存款。这笔新贷款还剩八千本金，没有第二位客户收到两千。", "I reduced both the loan and deposit by 2,000. This new loan has 8,000 outstanding. No second customer received 2,000."))],
    logic:say("还本抵消银行的债权和存款负债。与放款前相比，新增存款净额是已发放的一万减去已还的两千。", "Principal repayment cancels a loan claim and deposit liability. The net deposit gain since origination is 10,000 less 2,000 repaid.")
  },
  {
    title:say("早间缓冲，谁能花这笔钱？", "Who can spend the morning buffer?"), lab:moneyCase("money-creation", 1, 3),
    opening:[line("Sarah Brown", say("你们申请两万元日内融资。抵押品和额度都查好了，入账后面包店的余额会变吗？", "You requested 20,000 in intraday funding. Collateral and limits check out. Will the bakery’s balance change?"))],
    context:say("Maple 计划把准备金缓冲从 30 万提高到 32 万。货币局向银行提供两万元贷款，没有给企业发放新贷款。", "Maple plans to lift reserves from 300,000 to 320,000 with a 20,000 loan from the authority. No new business loan is issued."),
    question:say("哪项是这次融资的直接结果？", "What changes directly with this funding?"),
    options:[
      say("客户存款和银行利润各增加两万", "Deposits and bank profits both rise 20,000"),
      say("银行准备金和对央行债务同增，客户存款不变", "Bank reserves and central bank debt rise. Customer deposits hold"),
      say("只增加准备金，没有对应负债", "Reserves rise with no offsetting liability"), unsure
    ], answer:1,
    reveal:[line("Michael Brown", say("清算账户到了三十二万，同时多了一笔今天要还的两万借款。面包店余额没动。", "The settlement balance reached 320,000 with a new 20,000 debt due today. The bakery account was untouched."))],
    logic:say("银行持有的准备金与企业持有的存款是不同主体的资产。借入准备金增加清算能力，同时形成还款义务。", "Reserves belong to the bank and deposits to its customers. Borrowed reserves add settlement capacity and an obligation to repay.")
  },
  {
    title:say("央行买债，卖家是谁？", "Who sold the bond to the central bank?"), lab:moneyCase("money-creation", 1, 1),
    opening:[line("Emily Davis", say("两份购债方案金额都一样。有人说，只看投放的准备金就能写出居民存款增加多少。", "Both proposals buy the same amount of bonds. Someone says the reserve injection alone tells us how much deposits rise."))],
    context:say("独立试算，各购入 1 万元旧债券。甲由商业银行出售自有债券，乙由居民出售并收款到商业银行存款账户。两项都未实际执行。", "Separate simulations purchase 10,000 of existing bonds. A buys from a bank’s own portfolio. B buys from a resident paid into a bank deposit. Neither is executed."),
    question:say("哪种方案会同时增加准备金和客户存款？", "Which raises both reserves and customer deposits?"),
    options:[
      say("两者都会，因为都是央行买入", "Both because the central bank buys"),
      say("只有甲，因为银行持有准备金", "Only A because the bank holds reserves"),
      say("只有乙，因为居民收到了存款", "Only B because a resident receives a deposit"), unsure
    ], answer:2,
    reveal:[line("Michael Brown", say("甲的银行账上少了债券，多了准备金。乙还要在居民账户记入一万存款。两份单据我都标为试算。", "In A the bank exchanges bonds for reserves. B also credits the seller’s deposit by 10,000. I marked both as simulations."))],
    logic:say("交易对手决定资金进入哪种账户。相同的准备金变动可以对应不同的客户存款变动。", "The counterparty determines which account is credited. Identical reserve changes can accompany different deposit changes.")
  },
  {
    title:say("基础货币翻倍，能承诺放贷翻倍吗？", "Does twice the monetary base guarantee twice the lending?"), lab:moneyCase("money-creation", 2, 1),
    opening:[line("Robert Taylor", say("有人拿乘数算了一张放贷计划。假如居民想留更多现金，原来的倍数还能直接用吗？", "A lending plan uses a multiplier. If households keep more cash, does the old multiple still apply?"))],
    context:say("条件模型中 m=(1+c)/(r+c)，c 为现金存款比，r 为准备金存款比。保持 r=10%，c 从 0 提至 20%。", "In the conditional model m=(1+c)/(r+c). The cash-to-deposit ratio c rises from 0 to 20% while the reserve-to-deposit ratio r stays at 10%."),
    question:say("基础货币相同时，哪项判断成立？", "What follows at the same monetary base?"),
    options:[
      say("乘数从 10 降到 4，实际放贷还需其他条件", "The multiplier falls from 10 to 4. Actual lending needs other conditions"),
      say("乘数保持 10，只有银行行为重要", "The multiplier stays 10 because only banks matter"),
      say("乘数上升，因为公众现金也算货币", "The multiplier rises because public cash counts as money"), unsure
    ], answer:0,
    reveal:[line("Michael Brown", say("我用同样一百单位基础货币试算。公众不留现金时货币量一千，改为两成现金存款比后只有四百。", "With a base of 100, the worksheet gives 1,000 in money without cash and 400 with a 20% cash ratio."))],
    logic:say("公众持现也占用基础货币。这个乘数依赖给定比率，不能替代对借款需求、银行资本和信用风险的判断。", "Public cash also uses the monetary base. Fixed ratios drive this multiplier. Borrower demand, capital and credit risk still matter.")
  },
  {
    title:say("下午归还资金，明天还能借到吗？", "After repayment, can we borrow again tomorrow?"), lab:moneyCase("money-creation", 3, 3),
    opening:[line("Robert Taylor", say("早上的备用资金没用上，今天先还掉。要是明天抵押品不足，能直接按走廊上沿写融资预算吗？", "We didn’t use the morning buffer. Let’s return it. If collateral runs short tomorrow, can we budget at the corridor ceiling?"))],
    context:say("今天归还 2 万元日内本金，不计息。另看明天的隔夜市场，存款便利 3%，贷款便利 4%，后者要求准入与合格抵押。", "Today’s interest-free 20,000 intraday loan is repaid. Tomorrow’s separate overnight facilities pay 3% and lend at 4%, subject to access and collateral."),
    question:say("若明天没有合格抵押，4% 对这家银行意味着什么？", "Without eligible collateral tomorrow, what does 4% mean for this bank?"),
    options:[
      say("仍是银行任何融资的硬上限", "A hard cap on every source of funding"),
      say("不能据此保证银行能按 4% 或更低利率融资", "It cannot guarantee funding at 4% or less"),
      say("今天还了本金，明天就能按 3% 借", "Repayment today grants access at 3% tomorrow"), unsure
    ], answer:1,
    reveal:[line("Michael Brown", say("今天还款后，准备金回到三十万，日内借款也结清了。明天若抵押不足，我得另查能用的融资渠道。", "Repayment restored reserves to 300,000 and cleared the intraday debt. If collateral is insufficient tomorrow I must check other funding options."))],
    logic:say("便利利率要在相应工具可用时才构成融资选择。今天的日内结算与明天的隔夜融资是不同业务。", "Facility rates are available alternatives only for eligible participants. Today’s intraday settlement and tomorrow’s overnight borrowing are separate transactions.")
  }
  ]
}
