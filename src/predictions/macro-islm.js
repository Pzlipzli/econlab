import {macroCase} from '../macroCases.js'
import {line,say,unsure} from './guidedText.js'

export const islm={
  title:say("降息后，谁才决定借款？", "Who borrows only after the rate cut?"),
  goal:say("跟踪同一笔贷款，判断政策先改变哪个市场，利率怎样影响真正新增的投资。", "Follow the same loan through two policy changes. Identify the first market affected and the investment that depends on the new rate."),
  scenes:{
  "intro.cash": {
    title:say("工资去了哪里？", "Where did the paycheck go?"), lab:macroCase("islm", 1, 0),
    opening:[line("Alice", say("我正给上个月的工资记账。买债券这笔，该放在消费栏吗？", "I’m sorting last month’s pay. Does buying a bond belong under consumption?"))],
    context:say("工资 3,000，税款 300，日常消费 2,000。余款中 600 买了别人转卖的债券，100 留作现金。", "Pay was 3,000, taxes 300 and spending 2,000. I bought existing bonds for 600 and kept 100 in cash."),
    question:say("假如我把这 100 也换成旧债券，当月储蓄和全镇新增实物投资会怎样？", "If I used the last 100 to buy existing bonds too, what would that trade do to my saving and new physical investment?"),
    options:[
      say("储蓄减少 100，投资不变", "Saving falls by 100, investment is unchanged"),
      say("储蓄和投资都不变", "Both are unchanged"),
      say("储蓄不变，投资增加 100", "Saving is unchanged, investment rises by 100"), unsure
    ], answer:1,
    reveal:[
      line("Alice", say("两份账单的税后收入和消费完全一样。债券换了主人，镇上没有多一台机器。", "After-tax pay and spending match on both statements. The bond changed hands. No new machine appeared."))
    ],
    logic:say("储蓄是可支配收入减去消费，两份账单都是 700。现金与债券的分配决定个人持币量，交易旧债券本身不计入当期实物投资。", "Saving equals disposable income less consumption, or 700 in either case. The split affects individual money holdings. Trading an existing bond adds no new physical capital.")
  },
  "intro.maya": {
    title:say("烤箱的报价单", "An oven on credit"), lab:macroCase("islm", 0, 0),
    opening:[line("Maya", say("我想添一台烤箱。银行只肯把今天的利率保留到下班。", "I’d like a second oven. The bank can hold today’s rate only until closing."))],
    context:say("借 10,000 一年，到期一次还本付息。烤箱一年后总共收回 10,450，已扣除其他成本并计入残值。按预计净收益为正才投。", "Borrow 10,000 for one year. The total expected payoff including resale is 10,450 after other costs. Invest only for a positive net gain."),
    question:say("订单不变。利率从 5% 改成 4%，这台烤箱会列入计划吗？", "Orders stay the same. Would a quote of 4% instead of 5% change the oven plan?"),
    options:[
      say("两种报价都买，回款高于本金", "Buy at either rate because receipts exceed principal"),
      say("两种报价都不买，销售前景没有改善", "Reject both because sales prospects are unchanged"),
      say("只在 4% 时买，融资成本跨过了回报门槛", "Buy only at 4% because financing crosses the return threshold"), unsure
    ], answer:2,
    reveal:[
      line("Maya", say("按今天的 5% 得还 10,500，比回款多 50。我先把报价单收好，等利率再低些。", "Today’s 5% means repaying 10,500, a shortfall of 50. I’ll keep the quote and wait for a lower rate."))
    ],
    logic:say("项目回报率是 4.5%。降息把还款降到 10,400，项目才有净收益。给定预期回款，利率改变了计划投资。", "The project returns 4.5%. Repayment of 10,400 leaves a gain. A lower rate changes intended investment even with unchanged expected receipts.")
  },
  "intro.noah": {
    title:say("同一张利率表", "One rate sheet"), lab:macroCase("islm", 0, 0),
    opening:[line("Noah", say("我也问了同一家银行。修车设备和烤箱，得用同一条标准比较吧？", "I asked the same bank. Can we use the same test for repair tools and an oven?"))],
    context:say("两个项目各借 10,000 一年。扣除其他成本后的预计总回款分别是设备 10,550、烤箱 10,450。报价都是 5%，都只接受正净收益。", "Each project needs a one-year loan of 10,000 at 5%. Expected total payoffs after other costs are 10,550 for tools and 10,450 for the oven. Require a positive net gain."),
    question:say("谁会在今天登记投资意向？", "Who would register an intention to invest today?"),
    options:[
      say("只有维修店", "Only the repair shop"),
      say("两家都会，因为贷款条件相同", "Both because borrowing terms match"),
      say("两家都不会，因为利率还没降", "Neither until rates fall"), unsure
    ], answer:0,
    reveal:[
      line("Noah", say("按这个报价，我还完本息还能剩 50。我先登记意向，明天再确认实际报价。", "I would have 50 left after repayment. I’ll register interest and check the actual quote tomorrow."))
    ],
    logic:say("同样要还 10,500，两项回款分居门槛两侧。计划投资取决于多少项目能覆盖资金成本。登记意向还没有发放贷款。", "Repayment is 10,500 for either shop. Only one project clears the hurdle. Planned investment counts viable projects even before a loan is issued.")
  },
  "fiscal.funding": {
    title:say("谁先收到订单？", "Who gets the first order?"), lab:macroCase("islm", 2, 1),
    opening:[line("Alice", say("财政部门要动用存款给学校采购。其中 500 元的早餐订单交给了 Maya。", "The treasury is using deposits for school purchases. Maya received a breakfast order for 500."))],
    context:say("政府额外购买 500,000 的商品和服务。假定税收、物价和实际货币供给不变，利率由市场决定。", "Government purchases rise by 500,000. Taxes, prices and real money supply are fixed. The interest rate adjusts in the market."),
    question:say("在这次政策变化中，哪条曲线先移动？", "Which curve shifts directly in response to this policy?"),
    options:[
      say("LM 右移，因为商户收到了钱", "LM shifts right because vendors receive money"),
      say("IS 右移，因为每个给定利率下计划支出增加", "IS shifts right as planned spending rises at each interest rate"),
      say("两条都右移，因为付款经过银行", "Both shift right because banks process the payments"), unsure
    ], answer:1,
    reveal:[
      line("Alice", say("学校发来了面包订单。财政存款划走了，央行没有改变货币供给目标。", "The school placed a bread order. The treasury drew down its account. The central bank kept its money supply target."))
    ],
    logic:say("政府购买直接进入总支出。收入上升又增加交易所需的货币，在给定实际货币供给下，新均衡沿原 LM 向右上方移动。", "Purchases enter spending directly. Higher income increases transactions demand for money. With real balances fixed, the new equilibrium lies farther up the existing LM curve.")
  },
  "fiscal.bonds": {
    title:say("同一张债券的新报价", "A new price for the same bond"), lab:macroCase("islm", 1, 0),
    opening:[line("Alice", say("商户都要留钱周转，卖债券的委托越来越多。票面承诺还和昨天一样。", "Shops need cash for transactions. More orders to sell bonds are arriving. The promised payment is unchanged."))],
    context:say("收入上升，实际货币供给不变。一年期债券到期固定支付 105，昨天成交价 100。", "Income rises with real money supply fixed. A one-year bond pays 105 at maturity and traded at 100 yesterday."),
    question:say("大家都想多持现金，债券价格和新买入者的收益率会怎样调整？", "When people want more cash, how will the bond price and the yield to a new buyer adjust?"),
    options:[
      say("价格和收益率一起上升", "Both price and yield rise"),
      say("价格下降，收益率不变，因为到期金额固定", "Price falls but yield stays fixed with the payout"),
      say("价格下降，收益率上升", "Price falls and yield rises"), unsure
    ], answer:2,
    reveal:[
      line("Alice", say("最新成交价是 99.06。卖掉 80 张收回 7,924.80，比买入时少了 75.20。", "The latest trade was at 99.06. Selling 80 bonds brings in 7,924.80, or 75.20 less than their cost."))
    ],
    logic:say("固定的 105 除以更低的买价，再减 1，新买家的收益率约为 6%。利率上升提高持币机会成本，使货币需求重新匹配供给。", "Divide 105 by the lower price and subtract one. The new yield is about 6%. A higher rate raises the opportunity cost of money and restores money market balance.")
  },
  "fiscal.reprice": {
    title:say("新订单与旧计划", "New orders and an old plan"), lab:macroCase("islm", 2, 1),
    opening:[line("Noah", say("学校采购多了，我的设备回款预估却没变。今天还要按昨天的意向借钱吗？", "School purchases rose, but my expected equipment payoff hasn’t changed. Should I follow yesterday’s plan?"))],
    context:say("维修店预计一年后收回 10,550，借款 10,000。采购扩张后，报价从 5% 升至 6%。只在净收益为正时投资。", "Repair tools should return 10,550 on a 10,000 loan in one year. After the spending increase, the quote rises from 5% to 6%. Require a positive net gain."),
    question:say("若货币政策配合采购，把利率维持在 5%，相比现在的 6% 会有什么不同？", "If monetary policy kept the rate at 5% during the expansion, what would differ from the 6% outcome?"),
    options:[
      say("5% 能保留原计划，6% 会挤出它", "5% preserves the plan and 6% crowds it out"),
      say("两种情况下都会取消，因为政府买走了设备", "Both cancel because the government bought the tools"),
      say("两种情况下都能做，因为总需求上升", "Both proceed because aggregate demand rose"), unsure
    ], answer:0,
    reveal:[
      line("Noah", say("按 6% 要还 10,600，我只能暂缓。要是报价守在 5%，原来的 50 元余量还在。", "Repayment at 6% is 10,600. I have to wait. The old margin of 50 would survive at 5%."))
    ],
    logic:say("财政扩张可以同时提高总产出和利率。利率上升使部分私人项目退出。对照工作台里的财政扩张和两者同时，可以分辨这条渠道。", "A fiscal expansion can raise both output and the interest rate. Higher rates remove some private projects. Compare fiscal expansion alone with both policies in the lab.")
  },
  "monetary.purchase": {
    title:say("央行的买单", "The central bank’s order"), lab:macroCase("islm", 2, 2),
    opening:[line("Alice", say("央行在全镇购债 2,499,971.52。Maya 用个人账户卖出了其中一小部分。", "The central bank is buying 2,499,971.52 in bonds across town. Maya is selling a small share from her personal account."))],
    context:say("央行购入存量债券并增加银行准备金。假设实际货币供给随之增加，物价、政府采购与税收不变。", "The central bank buys outstanding bonds and adds reserves. Assume real money supply rises with prices, government purchases and taxes unchanged."),
    question:say("哪一个变化可以直接解释新的均衡？", "Which direct effect starts the adjustment?"),
    options:[
      say("IS 右移，面包店新增销售", "IS shifts right as bakery sales rise"),
      say("IS 右移，债券成交额计入政府购买", "IS shifts right because the trade is government spending"),
      say("LM 右移，原收入下的均衡利率降低", "LM shifts right and the clearing rate falls at the old income"), unsure
    ], answer:2,
    reveal:[
      line("Alice", say("80 张债券按 100.96 成交。8,076.80 进了个人账户，面包店没有接到订单。", "Eighty bonds sold at 100.96. The 8,076.80 reached Maya’s personal account. No bread was ordered."))
    ],
    logic:say("购入旧债券是资产交易。实际货币余额增加，在给定收入下，利率下降才会让大家愿意持有更多货币。随后计划投资才可能增加。", "Buying existing bonds is an asset trade. At a given income, a lower rate makes people willing to hold more real balances. Planned investment may then rise.")
  },
  "monetary.oven": {
    title:say("烤箱重新入选", "The oven is back on the list"), lab:macroCase("islm", 0, 0),
    opening:[line("Alice", say("昨天那张烤箱报价单还在。今天回款预估没变，银行却愿意报 4% 了。", "I still have yesterday’s oven quote. The payoff forecast holds, but the bank now offers 4%."))],
    context:say("借款 10,000 一年，预计收回 10,450。利率从 5% 降到 4%，政府购买、税率、投资回报预期都不变。", "Borrow 10,000 for one year and expect 10,450 back. The rate falls from 5% to 4%. Purchases, tax rates and expected project returns are unchanged."),
    question:say("这项计划重新可行，在产品市场图上怎样表示？", "How does the project becoming viable appear in the goods market diagram?"),
    options:[
      say("投资增加必然让 IS 右移", "Any rise in investment shifts IS right"),
      say("利率下降带动投资，沿原 IS 移动", "The lower rate induces investment along the original IS"),
      say("贷款增加使 IS 左移", "More borrowing shifts IS left"), unsure
    ], answer:1,
    reveal:[
      line("Alice", say("今天还款只要 10,400。烤箱可以留下 50，我现在就给 Maya 打电话。", "Today’s repayment is 10,400. The oven leaves 50. I’ll call Maya."))
    ],
    logic:say("给定利率下的投资意愿没有改变。变化来自利率下降。若每个利率下的预计收益都改善，才会通过自主投资推动 IS 右移。", "Investment plans at any given rate are unchanged. The lower rate explains the move. Better returns at every rate would instead raise autonomous investment and shift IS right.")
  },
  "monetary.credit": {
    title:say("放款的那一刻", "The moment a loan is issued"), lab:macroCase("islm", 2, 2),
    opening:[line("Maya", say("资料带齐了。假如贷款到账时还没下订单，这一笔算买设备了吗？", "I have the paperwork. Suppose the loan arrives before I order from the manufacturer. Does that count as buying equipment?"))],
    context:say("银行把贷款 10,000 划入企业账户，店里同时承担还款义务。厂家还未生产或交货。", "The bank credits the business with a 10,000 loan and the shop owes repayment. The manufacturer has yet to produce or deliver the oven."),
    question:say("单看放款这一步，可以确认什么？", "What does the loan transaction alone establish?"),
    options:[
      say("存款和债务同增，尚无新设备产出", "Deposits and debt rise together, with no new equipment output yet"),
      say("利润和产出都增加 10,000", "Profits and output both rise by 10,000"),
      say("投资和产出都已增加，付款日期无关", "Investment and output have already risen regardless of payment"), unsure
    ], answer:0,
    reveal:[
      line("Maya", say("按这份合同，存款和贷款会各多 10,000。接下来还得请厂家生产这台烤箱。", "Under this contract, deposits and debt will both rise by 10,000. I still have to commission the oven."))
    ],
    logic:say("资金到账让投资计划可以执行。核算新增实物投资还要看新资本品的生产和取得，把贷款本身计入产出会重复计算。", "Financing enables the plan. New physical investment depends on the production and acquisition of capital goods. Counting the loan as output would double count.")
  },
  "monetary.additional": {
    title:say("降息究竟多带来几笔？", "Which investment did the rate cut add?"), lab:macroCase("islm", 2, 2),
    opening:[line("Noah", say("我和 Maya 都准备签字。报表问的是哪笔投资因降息才发生，我该怎么填？", "Maya and I are ready to sign. The form asks which investment depended on the cut. What do I enter?"))],
    context:say("两个项目各借 10,000 一年，只在净收益为正时做。预计回款分别为烤箱 10,450、维修设备 10,550。报价从 5% 降至 4%。", "Each project borrows 10,000 for a year and needs a positive gain. The oven returns 10,450 and the tools 10,550. The rate falls from 5% to 4%."),
    question:say("假如报价仍是 5%，哪项计划会消失？", "Which project would disappear had the quote stayed at 5%?"),
    options:[
      say("两项都会消失", "Both projects"),
      say("只有烤箱", "Only the oven"),
      say("只有维修设备", "Only the tools"), unsure
    ], answer:1,
    reveal:[
      line("Noah", say("我的设备昨天就值得买。Maya 的烤箱今天才过线。两张申请里只有一张是新增的。", "My tools already paid off yesterday. Maya’s oven cleared the hurdle only today. Just one of the two applications is additional."))
    ],
    logic:say("比较有降息和没有降息时的计划。两家都少付利息，但只有原来低于门槛的项目改变决定。衡量政策效果要扣除原本就会发生的投资。", "Compare plans with and without the rate cut. Both save interest, but only one decision changes. Subtract investment that would have happened anyway.")
  }
  }
}
