import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const work = {
  goal:say("为周六的订单安排工时，再从单个工坊走到整个劳动力市场。", "Schedule Saturday work, then compare the workshop with the wider labor market."),
  scenes:[
    {
      title:say("第四小时也要排吗？", "Schedule a fourth hour?"), lab:storyCase("work", 1),
      opening:[line("Noah", say("周六可以多开四小时。只要还有顾客，我是不是就该多排一小时？", "We can stay open four hours longer on Saturday. Is another hour worth it whenever someone wants service?"))],
      context:say("前三小时每小时收入 90 元、耗材 30 元。第四小时收入 30 元、耗材 10 元。每小时时薪 40 元。工人最多可做四小时。", "Each of the first three hours brings 90 and uses 30 of materials. Hour four brings 30 and uses 10. Pay is 40 per hour. Four hours are available."),
      question:say("按小时选择，工坊最多愿意购买几个严格有利的工时？", "How many hours strictly increase workshop profit?"),
      options:[
        say("四小时，总利润仍为正", "Four, total profit stays positive"),
        say("三小时，第四小时会拉低利润", "Three, the fourth cuts profit"),
        say("零小时，最后一小时亏损", "None, the last hour loses money"), unsure
      ], answer:1,
      reveal:[
        line("Ben Harris", say("前三小时各多留 20 元。再多干一小时，扣完耗材和工资要少 20 元。", "The first three each add 20. One more costs 20 after materials and wages.")),
        line("Noah", say("那我把最后那单挪开，前三单照接。", "I’ll set aside the last job and keep the first three."))
      ],
      logic:say("逐小时比较新增收入扣除其他投入后的贡献与工资。四小时合计赚钱也可能比三小时赚得少。", "Compare each hour’s contribution after materials with pay. Four hours can earn a positive profit yet earn less than three.")
    },
    {
      title:say("如果订单缩水", "If orders shrink"), lab:storyCase("work", 3),
      opening:[line("Noah", say("周末有人可能取消订单。要是剩下的活只值原来一半，排班还照旧吗？", "Some customers might cancel. What if the remaining work contributes only half as much?"))],
      context:say("假设每小时扣除耗材后的贡献都减半，原本前三小时各贡献 60 元，第四小时 20 元。时薪仍为 40 元。", "Suppose contributions after materials halve from 60 for each of the first three hours and 20 for the last. Pay stays at 40."),
      question:say("工坊的最优新增工时怎样变化？", "What happens to optimal extra hours?"),
      options:[
        say("降到零", "They fall to zero"),
        say("仍是三小时", "They stay at three"),
        say("正好减半", "They halve exactly"), unsure
      ], answer:0,
      reveal:[
        line("Ben Harris", say("前三小时各只能留下 30 元付工资，连第一小时也不够。", "Just 30 remains to pay wages in each of the first three hours. Even the first falls short.")),
        line("Noah", say("我会先确认订单再发排班表。这只是取消订单的试算。", "I’ll confirm bookings first. This is just a cancellation scenario."))
      ],
      logic:say("劳动需求来自产品需求。贡献跌破工资门槛时，工时可能跳跃式变化。", "Demand for labor depends on demand for output. Hours can change abruptly when contributions cross the wage threshold.")
    },
    {
      title:say("工人愿意来多久？", "How much time is available?"), lab:storyCase("work", 2),
      opening:[line("Noah", say("电话里再确认一次。三单都保住了。要是你只能来两小时呢？", "Calling to confirm all three jobs are back on. What if you only had two hours?"))],
      context:say("工坊愿买三个小时，每小时净增利润 20 元。假设 Ben 最多愿意工作两小时，无其他工人。", "Three hours would each add 20 to profit. Suppose Ben offers at most two hours and no one else is available."),
      question:say("哪个条件限制了实际工时？", "What limits the actual shift?"),
      options:[
        say("第三小时利润为负", "A loss on hour three"),
        say("企业只需要两小时", "The workshop wants only two"),
        say("个人可用时间", "The worker’s availability"), unsure
      ], answer:2,
      reveal:[
        line("Ben Harris", say("那样就只能安排两小时。不过这周六我查过了，可以来三小时。", "Then we could schedule only two. I checked Saturday and I can actually do three.")),
        line("Noah", say("好，实际工单仍排三小时。两小时的情况留作备用。", "I’ll book three. Two was just our backup case."))
      ],
      logic:say("工时受雇主需求与工人自愿供给共同约束。试算上限不会替代实际合同。", "Hiring depends on employer demand and voluntary availability. The hypothetical limit does not change the contract.")
    },
    {
      title:say("涨薪背后的两条消息", "Two reports of rising wages"), lab:storyCase("laborMarket", 1),
      opening:[line("Noah", say("三小时已验收，按 40 元结算。镇上另有一份行业报告，说时薪涨到了 70。", "Your three hours are approved at 40. A separate industry report says hourly pay has risen to 70."))],
      context:say("竞争市场原工资 60、总工时 20。新工资 70、总工时 25。只有岗位需求增加或劳动供给减少之一发生。", "In a competitive market pay and hours move from 60 and 20 to 70 and 25. Either hiring demand rose or labor supply fell."),
      question:say("哪一种解释和两条记录都一致？", "Which explanation fits both observations?"),
      options:[
        say("劳动供给减少", "Lower labor supply"),
        say("岗位需求增加", "Higher labor demand"),
        say("两种变化都能解释工时增加", "Both explain the rise in hours"), unsure
      ], answer:1,
      reveal:[
        line("Ben Harris", say("如果愿意上班的人减少，我试出来也是 70 元，但工时只有 15。", "With fewer workers I also get 70, but just 15 hours.")),
        line("Noah", say("那我会连工时一起看。你的 120 元按原工单支付。", "I’ll check hours alongside wages. Your payment is 120 under our order."))
      ],
      logic:say("需求右移推高工资和工时，供给左移推高工资却压低工时。单笔工资记录不能代表整个市场。", "Demand growth raises wages and hours. A supply contraction raises wages but lowers hours. One pay slip cannot describe the whole market.")
    }
  ]
}
