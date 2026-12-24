import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Noah 比较修理费的两种收款日期，再检查债券提前出售和物价变化怎样改变实际回报。", "Compare two payment dates for Noah’s repairs, then check how an early bond sale and rising prices affect his return."),
  scenes:[
  {
    title:say("晚收两年，还值这个价吗？", "Is the same payment worth a two-year wait?"), lab:moneyCase("money-bonds", 0, 1),
    opening:[line("Noah", say("客户说，可以今天给一万，也可以一年后给一万零五百。刚才他又想把付款日推到第三年。", "A client offered 10,000 today or 10,500 next year. Now he wants to delay the payment to year three."))],
    context:say("以后只付一次 10,500。可按年复利 5% 存钱，两种付款都确定，无税费。", "There is one future payment of 10,500. Savings compound at 5% annually. Payments are certain and free of taxes and fees."),
    question:say("只比较今天的价值，延后付款怎样改变选择？", "How does the delay affect the choice in present value terms?"),
    options:[
      say("无论哪年，10,500 都更值钱", "10,500 is worth more on either date"),
      say("一年时相当，三年时今天收款更值钱", "Equal at one year, cash today wins at three"),
      say("等待越久，未来款的现值越大", "Waiting longer raises the present value"), unsure
    ], answer:1,
    reveal:[line("Alice", say("今天的一万存一年就能变成一万零五百，再存两年还能继续生息。客户的承诺金额却没跟着变。", "Today’s 10,000 reaches 10,500 in a year and can earn interest for two more. The promised payment stays fixed."))],
    logic:say("贴现比较同一天的价值。给定正利率和固定到期金额，等待时间延长会降低现值。", "Discounting puts payments on one date. At a positive rate, delaying a fixed payment lowers its present value.")
  },
  {
    title:say("新债涨息，旧券改约吗？", "Do old coupons reset with new yields?"), lab:moneyCase("money-bonds", 1, 1),
    opening:[line("Noah", say("我有一张固定利息的债券。新发行的类似债券回报更高了，旧券要怎样才有人接手？", "I own a fixed-coupon bond. Similar new bonds offer a higher return. How can mine attract a buyer?"))],
    context:say("面值 10,000，每年付息 500，原期限五年。第一年收息后，同风险、同剩余期限债券收益率从 5% 升至 8%。", "A five-year bond pays 500 annually on 10,000 face value. After the first coupon, comparable yields rise from 5% to 8%."),
    question:say("旧券剩余现金流与市场价格如何变化？", "How do the remaining payments and market price respond?"),
    options:[
      say("票息升至 800，价格保持面值", "Coupons rise to 800 and price stays at par"),
      say("票息不变，价格高于面值", "Coupons stay fixed and price rises above par"),
      say("票息不变，价格低于面值", "Coupons stay fixed and price falls below par"), unsure
    ], answer:2,
    reveal:[line("Alice", say("合同里每年还是 500。买家拿新利率折算剩下四年的收款，报出的价格低于一万。", "The contract still says 500 a year. Discounting the remaining four years at the new yield gives a bid below 10,000."))],
    logic:say("市场利率改变贴现率。旧券要提供更高的到期收益率，只能靠更低的买价来补偿固定的现金流。", "The discount rate has changed. With payments fixed, a lower purchase price delivers the higher yield to maturity.")
  },
  {
    title:say("都收到利息，谁可能亏？", "Can the coupon fail to cover a loss?"), lab:moneyCase("money-bonds", 1, 2),
    opening:[line("Noah", say("工坊年底要付设备款。我只能持有一年，五年债和两年债看起来每年给的钱一样。", "The shop needs cash for equipment in a year. Both a five-year and a two-year bond pay the same coupon."))],
    context:say("两券均以面值 10,000 买入，年票息 500，无违约。收第一笔票息后立即出售，届时两券市场收益率都由 5% 升至 8%。", "Both cost 10,000 at par and pay 500 a year with no default. Sell just after the first coupon when both yields have risen from 5% to 8%."),
    question:say("哪一张的一年持有期回报更低？", "Which has the lower one-year holding return?"),
    options:[
      say("五年债，更多远期收款按高利率重估", "The five-year bond, with more distant payments repriced"),
      say("两年债，更早到期会放大损失", "The two-year bond because earlier maturity magnifies loss"),
      say("相同，因为第一笔票息一样", "Equal because the first coupons match"), unsure
    ], answer:0,
    reveal:[line("Alice", say("短债只剩一次收款，卖价约 9,722。长债还剩四年，卖价约 9,006。两张都收到 500，只有长债没补回价差。", "The shorter bond sells for about 9,722 and the longer one for about 9,006. Both pay 500. Only the longer one fails to cover the price loss."))],
    logic:say("持有期回报要合并票息和资本利得。现金流越靠后，对相同收益率变化越敏感。", "Holding return includes coupons and capital gains. More distant payments are more sensitive to the same yield change.")
  },
  {
    title:say("账户变多，零件买得更多吗？", "Can a larger balance buy more parts?"), lab:moneyCase("money-bonds", 2, 1),
    opening:[line("Noah", say("去年我估计零件会涨 3%。供货商刚报的实际涨幅却有 6%。", "I expected parts prices to rise 3%. The supplier’s actual increase came to 6%."))],
    context:say("另一笔存款一年名义回报 5%，无费用。只用这种零件衡量购买力。", "A separate deposit earns 5% for one year without fees. Measure purchasing power in parts."),
    question:say("按原先预期和事后价格计算，实际回报符号分别是什么？", "What are the signs of expected and realized real returns?"),
    options:[
      say("两者都为正", "Both positive"),
      say("预期为正，事后为负", "Positive expected, negative realized"),
      say("两者都为负", "Both negative"), unsure
    ], answer:1,
    reveal:[line("Alice", say("年初按 3% 估算能多买约 1.94%。按最终报价，同样的本息反而少买约 0.94%。", "At 3% inflation we expected to buy about 1.94% more. At the final price we can buy about 0.94% less."))],
    logic:say("把名义增长因子 1.05 分别除以预期和实际价格增长因子，再减 1。合同回报相同，购买力结果却不同。", "Divide 1.05 by each expected or realized price factor and subtract one. The contract return stays fixed while purchasing power changes.")
  }
  ]
}
