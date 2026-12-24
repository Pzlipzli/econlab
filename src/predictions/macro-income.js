import {longRunCase} from '../longRunComparisons.js'
import {line,say,unsure} from './guidedText.js'

export const income = {
  goal:say("帮 Maya 判断一笔新订单能否增加产出，再查清全镇的投资资金从哪里来。", "Help Maya test whether new orders expand output and trace the funds available for investment."),
  scenes:[
    {
      title:say("再接三十份早餐？", "Thirty more breakfasts?"), lab:longRunCase("income", 0, 3),
      opening:[line("Henry Walker", say("诊所还想要三十份。收下预付款，明早就能多烤三十份吗？", "The clinic wants thirty more. Would taking a deposit let us bake thirty extra breakfasts tomorrow?"))],
      context:say("烤箱和班次最多做 100 份，已有 90 份订单。不能加班、外购或挪用别人的订单。", "Capacity is 100 with 90 already booked. No overtime, outside purchases or displacement of existing orders."),
      question:say("什么变化能让我们承诺全部新增订单？", "What would let us promise the entire extra order?"),
      options:[
        say("提前收到全部货款", "Collect the full price early"),
        say("把每份报价提高两成", "Increase the price by 20%"),
        say("让同样的设备和工时能多做两成", "Raise output at the same inputs by 20%"), unsure
      ], answer:2,
      reveal:[
        line("Maya", say("现在还能做十份。要给诊所三十份，得把产能提到一百二十。", "We have ten slots left. We’d need capacity of 120 to promise all thirty.")),
        line("Henry Walker", say("我先确认十份。等流程真能提速，再接更多。", "I’ll confirm ten and wait for a real improvement before promising more."))
      ],
      logic:say("订单与付款不能直接改变产能。工作台用全镇的产出指数比较技术与投入。把技术从 10 调到 12 可检验同样的比例。", "Orders and payments alone cannot raise capacity. The lab uses a town output index. Move technology from 10 to 12 to test the same proportional gain.")
    },
    {
      title:say("诊所拿到早餐后", "After delivery"), lab:longRunCase("income", 1, 1),
      opening:[line("Nina Scott", say("十份都验收了，按约付 110 元。明年公共培训餐想多订一些，还能同时添设备吗？", "We accepted ten breakfasts for 110. If public training orders rise next year, will there still be room for equipment?"))],
      context:say("另做封闭经济试算。总产出固定，居民消费不变，产出只有消费、投资和政府购买三种用途。政府购买增加 100 单位。", "In a separate closed economy, output and consumption are fixed. Output goes to consumption, investment and public purchases. Public purchases rise by 100."),
      question:say("投资会怎样变化？", "What happens to investment?"),
      options:[
        say("减少 100", "Falls by 100"),
        say("不变，因为订单能融资", "Unchanged if orders are financed"),
        say("增加 100", "Rises by 100"), unsure
      ], answer:0,
      reveal:[
        line("Maya", say("同一份 1000 单位的产出里，消费是 580，公共购买从 200 到 300，留给设备的从 220 到 120。", "Out of 1,000 units, consumption stays at 580. Public purchases rise from 200 to 300, leaving 120 for investment instead of 220.")),
        line("Nina Scott", say("那我分开记。今天付的是早餐钱，这张表说的是全镇的资源。", "I’ll keep the two separate. Today’s bill covers breakfast. The plan describes town resources."))
      ],
      logic:say("在产出和消费都固定的条件下，政府多用一单位，投资就少一单位。有闲置产能时需要重新判断。", "When output and consumption are fixed, an extra unit of public use displaces one unit of investment. Spare capacity can change that conclusion.")
    },
    {
      title:say("少扣税，储蓄会更多吗？", "Would a tax cut raise saving?"), lab:longRunCase("income", 1, 2),
      opening:[line("Eric", say("工资单上实发 800，代扣 200。假如下期全镇都少交税，大家手里多了钱，投资也会更多吗？", "My pay slip shows 800 after 200 withheld. If the town cut taxes next period, would more cash in hand mean more investment?"))],
      context:say("本期工资照常结算。另做全镇试算，产出与政府购买固定，减税 100，居民每多拿 1 单位会多消费 0.6。", "Today’s payroll is unchanged. In a separate town model, output and public purchases stay fixed. Taxes fall by 100 and households spend 0.6 per additional unit of income."),
      question:say("私人储蓄和国民储蓄如何变化？", "How do private and national saving change?"),
      options:[
        say("都增加 40", "Both rise by 40"),
        say("私人增加 40，国民减少 60", "Private rises 40, national falls 60"),
        say("私人减少 60，国民不变", "Private falls 60, national unchanged"), unsure
      ], answer:1,
      reveal:[
        line("Maya", say("家庭多拿 100，花掉 60，留下 40。政府少收 100，支出没减。", "Households keep 100 more, spend 60 and save 40. The government collects 100 less and spends as before.")),
        line("Eric", say("那全镇能留下的反而少了。今天这张工资单还是按原数结清。", "So the town saves less overall. Today’s pay slip stays as issued."))
      ],
      logic:say("国民储蓄合并私人和公共储蓄。新增的私人储蓄只抵消了部分公共储蓄下降。", "National saving adds private and public saving. The private gain offsets only part of the public decline.")
    },
    {
      title:say("想买设备的人变多了", "More investment plans"), lab:longRunCase("income", 2, 2),
      opening:[line("Noah", say("搅拌机报价三千，下周交货。好几家都想添设备，银行那边会怎样？", "The mixer quote is 3,000 for delivery next week. Several shops want equipment. What happens to borrowing costs?"))],
      context:say("假定封闭经济的国民储蓄固定在 220。每个利率下企业都比原来多计划投资 100。投资需求随实际利率上升而下降。", "Closed-economy national saving is fixed at 220. Firms want to invest 100 more at each real rate. Investment demand slopes down."),
      question:say("新均衡的实际利率和投资量如何变化？", "How do the equilibrium real rate and investment change?"),
      options:[
        say("利率上升，投资量不变", "Rate rises, investment unchanged"),
        say("利率不变，投资增加", "Rate unchanged, investment rises"),
        say("两者都上升", "Both rise"), unsure
      ], answer:0,
      reveal:[
        line("Maya", say("原来利率 5% 刚好够分。试算后得升到 10%，想借的总量才又回到 220。", "The old rate of 5% cleared the market. Now it takes 10% to bring planned borrowing back to 220.")),
        line("Noah", say("那先留下报价。下周验收前，我不会把它记成已经交付的设备。", "I’ll leave the quote open. We won’t log a delivery before next week’s inspection."))
      ],
      logic:say("储蓄供给固定时，利率上升筛掉部分计划。比较投资需求右移和储蓄左移，两者都能推高利率。", "With fixed saving, higher rates price out some plans. Compare stronger investment demand with lower saving. Both can raise rates.")
    },
    {
      title:say("多一套工具会怎样？", "Another set of tools?"), lab:longRunCase("income", 0, 2),
      opening:[line("Henry Walker", say("试做时产量从 80 到 88，再到 92。是不是把厨房整个扩大一倍也做不出两倍早餐？", "Trial output went from 80 to 88 to 92. Does that mean doubling the whole kitchen would less than double output?"))],
      context:say("试做时只增加相同的设备，人手固定。另有生产函数 Y = A × K^0.3 × L^0.7，K 是资本，L 是劳动。", "The trial adds identical equipment while staffing is fixed. For comparison, Y = A × K^0.3 × L^0.7 with capital K and labor L."),
      question:say("边际产量递减和规模报酬不变能同时成立吗？", "Can diminishing marginal product coexist with constant returns to scale?"),
      options:[
        say("不能，增量递减就是规模报酬递减", "No, smaller increments imply decreasing returns to scale"),
        say("能，改变的投入范围不同", "Yes, different inputs are varied"),
        say("不能，总产量必须下降", "No, total output must fall"), unsure
      ], answer:1,
      reveal:[
        line("Maya", say("在全镇模型里，资本单独多一成，产出只多约 2.9%。两种投入都多一成，产出就多一成。", "In the town model 10% more capital raises output about 2.9%. Raising both inputs by 10% raises output by 10%.")),
        line("Henry Walker", say("我会分开写两份试算。添工具和整套扩建是两件事。", "I’ll separate the plans for new tools and a complete expansion."))
      ],
      logic:say("固定劳动时资本边际产量递减。两种投入同比扩大时，指数之和为 1，所以产出同比增加。", "Capital has diminishing marginal product at fixed labor. The exponents sum to one, so scaling both inputs scales output equally.")
    },
    {
      title:say("同样的利率，两种原因", "One interest rate, two causes"), lab:longRunCase("income", 2, 1),
      opening:[line("David Carter", say("两份报告都说利率从 5% 到 10%。我能据此断定大家更想投资了吗？", "Both reports show the rate rising from 5% to 10%. Does that prove firms want to invest more?"))],
      context:say("原储蓄 220，投资需求为 320 减去 20 倍实际利率百分点。甲只减少储蓄 100，乙只提高投资需求截距 100。", "Initial saving is 220. Investment demand is 320 minus 20 times the real rate in percentage points. A cuts saving by 100. B raises the demand intercept by 100."),
      question:say("哪项观察能区分这两个情形？", "Which observation distinguishes the two cases?"),
      options:[
        say("只有甲的利率上升", "Only A has a rate rise"),
        say("只有乙的投资量下降", "Only B has lower investment"),
        say("甲投资为 120，乙仍为 220", "A invests 120 and B still invests 220"), unsure
      ], answer:2,
      reveal:[
        line("Maya", say("甲的资金池缩小，乙的资金池没变。两种情况下利率都涨到了 10%。", "The pool of funds shrinks in A and stays fixed in B. The rate reaches 10% in both.")),
        line("David Carter", say("我把利率和投资量并排列出来，再决定还需查哪份报告。", "I’ll put rates and investment side by side before deciding which report to investigate."))
      ],
      logic:say("同样的价格变化可以来自供给或需求。固定产出、封闭经济且储蓄不随利率变化时，均衡投资等于可用储蓄。", "The same price movement can come from supply or demand. With fixed output and rate-independent saving in a closed economy, available saving pins down investment.")
    }
  ]
}
