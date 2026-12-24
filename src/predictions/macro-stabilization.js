import {macroCase} from '../macroCases.js'
import {line,say,unsure} from './guidedText.js'

export const stabilization={
  goal:say("帮 Emily 在旧数据、新订单与政策承诺之间作判断，给委员会一份带条件的建议。", "Help Emily advise the committee using dated evidence, new orders and policy commitments."),
  scenes:[
  {
    title:say("今天的月报，说的是哪一天？", "What date does today’s report describe?"), lab:macroCase("stabilization", 0, 0),
    opening:[line("Sarah Brown", say("刚收到月报，活动明显走弱。要不要按今天的情况安排新项目？", "The new bulletin shows a downturn. Can we treat it as today’s conditions when scheduling a project?"))],
    context:say("月报在今天公布，覆盖六周前。项目需审批和执行，之后才影响需求。", "The report arrives today but covers six weeks ago. The project needs approval and implementation before it affects demand."),
    question:say("哪条时间线最有助于决策？", "Which timeline is most useful?"),
    options:[
      say("把公布日当成低迷开始日", "Treat publication as the start of the slump"),
      say("标出数据期、决策日和预计生效日，再查近期活动", "Mark observation, decision and effect dates and seek recent evidence"),
      say("只比较项目规模和月报里的缺口", "Compare only project size and the reported gap"), unsure
    ], answer:1,
    reveal:[
      line("Emily Davis", say("如果到起效时订单已经回来，现在看到的缺口就高估了那时的需要。", "If orders recover before the effect arrives, today’s reported gap may overstate future need."))
    ],
    logic:say("观察、决策与生效各有时间差。工作台分别调整内部和外部时滞，比较生效期与低迷结束期。", "Observation, action and effects occur at different times. Compare inside and outside lags with the length of the downturn.")
  },
  {
    title:say("一家店的好消息", "One shop’s good news"), lab:macroCase("stabilization", 1, 0),
    opening:[line("Maya", say("这周又接到一批订单，但下月的排班还没定。你们要撤回月报吗？", "Orders picked up this week, but next month is open. Should the report be withdrawn?"))],
    context:say("旧月报覆盖全镇。新的订单只来自一家店，其他行业和就业数据尚未更新。", "The earlier report covered the town. New orders come from one shop. Other sectors and employment data have not been updated."),
    question:say("怎样处理两条不同方向的证据？", "How should the two pieces of evidence be handled?"),
    options:[
      say("保留历史记录，更新恢复情景并扩大核查", "Keep the historical observation, revise scenarios and widen the sample"),
      say("新订单推翻旧月报，证明全镇已经恢复", "The order invalidates the report and proves townwide recovery"),
      say("月报更全面，因此新订单毫无信息", "The report is broader, so the new order is useless"), unsure
    ], answer:0,
    reveal:[
      line("Emily Davis", say("我会问其他店铺。新消息能改变对今天的判断，不会抹掉六周前的事实。", "I’ll check other shops. This changes our view of today without erasing what happened six weeks ago."))
    ],
    logic:say("数据的新近程度与代表性是两件事。工作台提供方向相反的订单更新，试试核查原则是否仍成立。", "Timeliness and representativeness differ. Try the opposite order update in the lab and check whether the same reasoning holds.")
  },
  {
    title:say("自动发放就立刻有效吗？", "Does automatic payment mean immediate impact?"), lab:macroCase("stabilization", 0, 2),
    opening:[line("David Carter", say("现有补助按规则触发，新工程要等表决。我们能不能写成补助马上就把经济拉回去？", "Benefits trigger automatically. A new project needs a vote. Can we promise immediate recovery from benefits?"))],
    context:say("试算里冲击在第 1 期出现，自动措施当期实施。实施后仍过两期才影响需求，低迷持续至第 2 期末。", "The shock comes in period 1. Automatic action begins then. Demand responds two periods later. Weakness lasts through period 2."),
    question:say("哪项判断符合这组时序？", "Which statement fits this timing?"),
    options:[
      say("自动触发消除了所有时滞", "Automatic action removes every lag"),
      say("实施时经济疲弱，生效时也必然疲弱", "Weakness at implementation guarantees weakness on impact"),
      say("省去审批仍可能错过低迷期", "Removing approval delays may still miss the slump"), unsure
    ], answer:2,
    reveal:[
      line("Emily Davis", say("第一期就办了，第三期才起效。还得看家庭什么时候真正支出。", "It starts in period one and affects demand in three. We still need to know when households spend."))
    ],
    logic:say("自动机制可缩短决策等待，不能保证外部时滞消失。时间表只判断何时相遇，不能估计政策力度。", "Automatic rules can shorten decision delays. Outside lags may remain. Timing tells us about overlap, not effect size.")
  },
  {
    title:say("委员会要一份建议", "A recommendation for the committee"), lab:macroCase("stabilization", 0, 1),
    opening:[line("Sarah Brown", say("同样的项目第四期开始起效。两份预测对恢复日期意见不同。", "The same project takes effect in period four. Two forecasts disagree about recovery."))],
    context:say("甲预测低迷持续到第 2 期末，乙到第 6 期末。没有给出乘数、成本或目标权重。", "A expects weakness through period 2 and B through period 6. Multipliers, costs and policy weights are unknown."),
    question:say("哪句话可以写进报告？", "Which sentence belongs in the report?"),
    options:[
      say("只有乙与低迷重叠，还需复核方向与力度", "Only B overlaps the slump. Direction and size still need review."),
      say("两份预测都证明项目越大越好", "Both forecasts prove bigger projects are better"),
      say("甲证明所有稳定政策都没有用", "A proves all stabilization policies are useless"), unsure
    ], answer:0,
    reveal:[
      line("Emily Davis", say("我会列出两种结果，约好拿到新就业数据后重审。", "I’ll show both outcomes and schedule a review when employment data arrive."))
    ],
    logic:say("是否及时是评估条件之一。没有行为反应和福利信息，不能从时间线推出唯一最优方案。", "Timeliness is one criterion. A timeline alone cannot rank policies without behavioral and welfare information.")
  },
  {
    title:say("旧估计能搬到新制度吗？", "Can the old estimate travel?"), lab:macroCase("stabilization", 1, 1),
    opening:[line("Sarah Brown", say("过去临时补助每多一元，家庭平均多花四角。如果承诺长期发放，也用四角吗？", "Households spent forty cents of each temporary dollar. Can we use that estimate for a permanent promise?"))],
    context:say("旧估计来自临时措施。新制度提前公布并长期实施，家庭可以据此调整储蓄和借贷。", "The estimate came from temporary payments. The new permanent rule is announced in advance. Households can adjust saving and borrowing."),
    question:say("最该重新核查哪项假设？", "Which assumption most needs checking?"),
    options:[
      say("旧样本够大就不怕制度变化", "A large old sample eliminates policy changes"),
      say("收入预期改变后，消费反应是否仍稳定", "Whether spending responses remain stable when expectations change"),
      say("只要政策改变，历史数据就全部无用", "Any policy change makes historical data useless"), unsure
    ], answer:1,
    reveal:[
      line("Emily Davis", say("若家庭把收入看成长期的，今天可能多花一些。我会先比较两种预期。", "Households might spend more today if they expect lasting income. I’ll compare those expectations first."))
    ],
    logic:say("卢卡斯批判提醒我们，政策规则可能改变行为关系。旧系数是待验证的参考。", "The Lucas critique warns that policy rules can change behavior. Historical estimates need testing under the new rule.")
  },
  {
    title:say("能每次都给大家一个意外吗？", "Can we surprise everyone every time?"), lab:macroCase("stabilization", 2, 2),
    opening:[line("Sarah Brown", say("先承诺低通胀，等工资签好再扩张。如果这次能提产，下次能不能照办？", "Promise low inflation and expand once wages are fixed. If it raises output once, can we repeat it?"))],
    context:say("没有新冲击。公众了解决策者事后的扩张动机，下一轮能提前把它写入工资和定价。", "There is no new shock. People understand the incentive to expand after contracts are signed and can price it in next round."),
    question:say("反复使用同一策略，最可能失去哪项收益？", "Which benefit is likely to disappear with repetition?"),
    options:[
      say("所有政策应对新信息的能力", "All ability to respond to new information"),
      say("签约前公布规则的能力", "The ability to announce a rule"),
      say("靠出乎预期的扩张暂时提高产出的收益", "The temporary output gain from unexpected expansion"), unsure
    ], answer:2,
    reveal:[
      line("Emily Davis", say("大家预先涨了报价，同样的扩张就不再意外。我们可能只留下更高的通胀。", "Once people price it in, expansion is no surprise. We may be left with higher inflation."))
    ],
    logic:say("没有新信息，签约后却有反悔激励，这体现时间不一致性。根据新证据公开调整是另一种情形。", "An incentive to reverse a promise after contracts are fixed, without new information, illustrates time inconsistency. Revising policy after new evidence is different.")
  }
  ]
}
