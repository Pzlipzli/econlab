import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Alice 核对一笔进口付款，再给工坊比较存款和远期报价，分清预期回报与合同承诺。", "Help Alice settle an import and compare deposits with forward quotes. Separate expected returns from contractual commitments."),
  scenes:[
  {
    title:say("一张只能花 1,200 元的订单", "A budget of 1,200"), lab:internationalCase('intl-14', 0, 1),
    opening:[line("Laura Martin", say("今天这批备件按老报价成交了。明天要是再订一批，预算还够吗？", "Today’s parts are booked at the old quote. Can the same budget cover a repeat order tomorrow?"))],
    context:say("今日 1,000 外币元按 E=1.2 成交。E 是每单位外币的本币价格。新单报价 1.5，外币单价不变，无费用。", "Today’s 1,000 foreign units traded at E = 1.2 home units per foreign unit. A fresh quote is 1.5. Foreign unit prices are unchanged and there are no fees."),
    question:say("新单仍只能花 1,200 本币元，采购能力会怎样？", "With the same home budget of 1,200, what can the workshop buy?"),
    options:[
      say("能买更多，报价数字变大了", "More goods because the quote rose"),
      say("只能买原数量的八成", "Only 80% of the original quantity"),
      say("仍买原数量，外币单价没变", "The same quantity at unchanged foreign prices"), unsure
    ], answer:1,
    reveal:[line("Alice", say("新报价下只能换到 800 外币元。今天那张确认单仍按 1.2 结算。", "The new quote buys just 800 foreign units. Today’s confirmed order still settles at 1.2."))],
    logic:say("E 上升表示本币贬值。固定本币预算能买的外币等于预算除以 E，已锁定的成交不重新定价。", "A higher E means home depreciation. Divide the fixed budget by E to find foreign purchasing power. Confirmed trades keep their price.")
  },
  {
    title:say("谁付给海外供应商？", "Who pays the overseas supplier?"), lab:internationalCase('intl-14', 0, 0),
    opening:[line("Laura Martin", say("我只看见工坊账户的本币扣款。银行把哪笔钱汇到海外了？", "I see the debit at the workshop. Which funds did the bank send abroad?"))],
    context:say("今日工坊用本币存款购买 1,000 外币元备件，E=1.2。银行直接动用已有境外存款，按成交价记账，无费用。", "Today the workshop pays for 1,000 foreign units of parts at E = 1.2. The bank draws on its foreign deposit at book value with no fee."),
    question:say("支付对本地银行资产负债表有什么影响？", "How does payment affect the local bank’s balance sheet?"),
    options:[
      say("资产不变，客户存款转为银行利润", "Assets unchanged, customer deposits become profit"),
      say("境外资产下降，客户存款负债增加", "Foreign assets fall, deposit liabilities rise"),
      say("境外资产与客户存款负债等值下降", "Foreign assets and deposit liabilities fall equally"), unsure
    ], answer:2,
    reveal:[line("Alice", say("供应商收到 1,000 外币元。银行少了这笔境外存款，同时少欠工坊 1,200 本币元。", "The supplier received 1,000 foreign units. The bank used its foreign deposit and now owes the shop 1,200 fewer home units."))],
    logic:say("分清工坊与银行的视角。工坊用存款换库存，银行用境外资产清偿对应的存款负债。", "The workshop exchanges deposits for inventory. The bank uses foreign assets to settle the matching deposit liability.")
  },
  {
    title:say("换成高息存款呢？", "What about the higher rate?"), lab:internationalCase('intl-14', 1, 1),
    opening:[line("Laura Martin", say("外币存款给 8%，本币只有 5%。如果人人都想换过去，今天的报价会怎么动？", "Foreign deposits pay 8% against 5% at home. If savers switch, what happens to today’s quote?"))],
    context:say("独立一年期比较。起初两地利率同为 5%，预期一年后 E 保持 1.2。仅外币利率升至 8%，无风险溢价和交易费用。", "In a separate one-year comparison both rates start at 5%. Expected future E stays at 1.2. Only the foreign rate rises to 8%. No risk premium or fees."),
    question:say("若预期本币回报重新相等，今天的 E 怎么变？", "If expected home-currency returns equalize again, what happens to spot E?"),
    options:[
      say("上升，今天买入外币更贵", "It rises, making entry costlier"),
      say("下降，买入更多外币抵消利差", "It falls, buying more foreign currency offsets the spread"),
      say("不变，到期实际回报必定相等", "Unchanged, realized returns must match"), unsure
    ], answer:0,
    reveal:[line("Alice", say("今天买外币的成本升到约 1.2343，按预期换回来，两边才都赚 5%。", "At about 1.2343 today, converting back at the forecast rate gives 5% on either deposit."))],
    logic:say("未抛补利率平价比较预期终值。今天的买价上升会抵消利息优势，到期实际汇率仍有风险。", "Uncovered interest parity compares expected payoffs. A higher entry price offsets extra interest. The actual conversion rate remains uncertain.")
  },
  {
    title:say("采购预算能不能锁住？", "Can we lock the budget?"), lab:internationalCase('intl-14', 2, 1),
    opening:[line("Noah", say("明年还得付 1,000 外币元。我怕超支，也怕签完后碰上更便宜的市价。", "We owe another 1,000 foreign units next year. I worry about overruns and about missing a cheaper spot rate."))],
    context:say("一年期远期约定按 1.2 买足货款，双方必须履约。假设到期 E 降至 0.9，无其他费用。", "A binding one-year forward covers the invoice at 1.2. Suppose spot E falls to 0.9 at maturity. There are no other fees."),
    question:say("若签约，怎样评价这次套期保值？", "If signed, how would you assess this hedge?"),
    options:[
      say("改用 0.9 支付，保留原预算上限", "Pay at 0.9 while keeping the budget ceiling"),
      say("成本确定，但比到期现买多花 300", "A certain cost, 300 more than buying at maturity"),
      say("远期锁定了市场价，0.9 不可能出现", "The contract prevents the market from reaching 0.9"), unsure
    ], answer:1,
    reveal:[line("Alice", say("签约预算是 1,200。到期现买只要 900，可合同里没有按低价改选的权利。", "The contract budgets 1,200. Spot would cost 900, but we have no right to switch to the cheaper quote."))],
    logic:say("远期锁住双方的交割价格。利差影响签约报价，到期市价决定事后比较结果。", "A forward fixes the delivery price for both parties. Rate spreads affect the initial quote. Future spot determines the eventual comparison.")
  }
  ]
}
