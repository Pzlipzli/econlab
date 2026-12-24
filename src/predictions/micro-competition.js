import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const competition = {
  goal:say("帮农场判断是否接单，再追踪价格政策会影响哪些买家和卖家。", "Decide whether to harvest. Then trace how price policy affects buyers and sellers."),
  scenes:[
    {
      title:say("亏钱的订单还接吗？", "Take a loss-making order?"), lab:storyCase("shutdown", 0),
      opening:[line("Thomas Clark", say("一百箱的订单算完还亏两百。要我通知大家停采吗？", "This hundred-box order shows a loss of 200. Should I call off the harvest?"))],
      context:say("每箱收 20 元，采收包装等每箱 14 元。不管接不接都要付 800 元。整单接或拒绝，没有其他用途。", "Price is 20 per box. Harvest and packing cost 14 each. Another 800 is due either way. Take all or none, with no other use."),
      question:say("只看本期损益，农场应怎样选？", "Which choice gives the better result this period?"),
      options:[
        say("接单，能少亏一些", "Accept to reduce the loss"),
        say("拒单，能避免全部损失", "Reject to avoid all losses"),
        say("两种方案损益相同", "The two payoffs match"), unsure
      ], answer:0,
      reveal:[
        line("Olivia Green", say("停采也要赔 800。采收后每箱多留 6 元，最后只亏 200。", "Closing still loses 800. Harvesting contributes 6 per box and leaves a loss of 200.")),
        line("Thomas Clark", say("那我安排采收，等对方验完再结算。", "I’ll organize the harvest and wait for acceptance before payment."))
      ],
      logic:say("比较两种选择的差额。接单新增贡献为正，即使不足以覆盖全部固定费用，短期也值得接。", "Compare the alternatives. A positive contribution makes harvesting preferable in the short run even when it cannot cover all fixed costs.")
    },
    {
      title:say("下季要不要续租？", "Renew the lease next season?"), lab:storyCase("shutdown", 1),
      opening:[line("Thomas Clark", say("今天的场地费退不了。下季还没签，退租就不用付这笔钱。", "Today’s site fee is locked in. Next season we can avoid it by leaving."))],
      context:say("每季只能接一单，扣除采收等费用剩 600 元。续租须另付 800 元，退出成本为零。", "Only one order per season leaves 600 after harvest costs. Renewal costs another 800. Leaving is free."),
      question:say("本期采收，能否推出下季值得续租？", "If harvesting pays today, should the farm renew?"),
      options:[
        say("应该，订单有正贡献", "Yes, contribution is positive"),
        say("无差别，租金总是固定的", "Indifferent, rent is always fixed"),
        say("不应，下季租金可以避免", "No, next season’s rent is avoidable"), unsure
      ], answer:2,
      reveal:[
        line("Olivia Green", say("我把两份合同摊开了。本期停采省不出租金，下季退出却可以省 800。", "The contracts differ. Closing today saves no rent. Leaving next season saves 800.")),
        line("Thomas Clark", say("那明年要有更好的报价才值得续约。", "We’ll need a better deal to renew."))
      ],
      logic:say("工作台提高不可避免费用，两种损益一起下降。续租决策则把租金变成可避免成本，净收益变为负 200。", "Higher unavoidable costs reduce both lab payoffs equally. At renewal rent becomes avoidable, so renewing yields a net loss of 200.")
    },
    {
      title:say("给农产品定个底价？", "A floor on farm prices?"), lab:storyCase("policy", 3),
      opening:[line("Emma Carter", say("如果规定每箱至少卖 16 元，大家是不是能多卖一些？", "If the minimum price is 16 a box, can farmers sell more?"))],
      context:say("另一个市场没有税。原价 12 元成交 80 箱。底价 16 元时想买 40 箱、想卖 120 箱，政府不收购。", "In a separate untaxed market, 80 boxes traded at 12. At a floor of 16, buyers want 40 and sellers offer 120. No public purchases."),
      question:say("底价生效后，实际成交量由什么限制？", "What limits actual sales under this floor?"),
      options:[
        say("供给意愿，成交 120 箱", "Supply, 120 boxes"),
        say("买方意愿，成交 40 箱", "Demand, 40 boxes"),
        say("原均衡，成交 80 箱", "Old equilibrium, 80 boxes"), unsure
      ], answer:1,
      reveal:[
        line("Olivia Green", say("找得到买家的只有 40 箱。剩下的 80 箱只是想卖，还不一定真的采。", "Only 40 have buyers. The other 80 are offers and may never be harvested.")),
        line("Emma Carter", say("我会把愿卖数量和成交记录分开列。", "I’ll separate offers from sales."))
      ],
      logic:say("底价高于均衡价格时，需求量约束成交。把底价调到 10 元，就不再限制原交易。", "Above equilibrium, demand limits transactions. A floor of 10 leaves the original trade feasible.")
    },
    {
      title:say("谁在承担税费？", "Who bears the tax?"), lab:storyCase("policy", 1),
      opening:[line("George Lee", say("这批合同的 100 箱已验收，照旧付 2000 元。另一份政策草案打算让卖家交税。", "We accepted 100 boxes under our existing contract for 2,000. A separate proposal would have sellers remit a tax."))],
      context:say("独立市场取消底价。每箱征 4 元，税前成交价 12 元，税后买家付 14 元，卖家净得 10 元。", "In the separate market there is no floor. A tax of 4 replaces the old price of 12 with a buyer price of 14 and a net seller price of 10."),
      question:say("哪一方承担了每箱税负？", "Who bears the tax per box?"),
      options:[
        say("卖家全付", "Sellers bear it all"),
        say("买家全付", "Buyers bear it all"),
        say("双方各承担 2 元", "Each bears 2"), unsure
      ], answer:2,
      reveal:[
        line("Olivia Green", say("买方比原来多付 2 元，我们拿到手也少了 2 元。", "The buyer pays 2 more and we keep 2 less.")),
        line("George Lee", say("那报税单上写谁的名字，还不能告诉我谁吃了亏。", "The name on the tax form doesn’t tell me who lost out."))
      ],
      logic:say("比较税前价格和双方税后价格。本例两侧斜率对称才平分税负。现有合同仍按原价入账。", "Compare each new price with the old one. The symmetric slopes here split the burden equally. The existing contract keeps its price.")
    }
  ]
}
