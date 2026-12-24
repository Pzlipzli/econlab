import {macroCase} from '../macroCases.js'
import {line,say,unsure} from './guidedText.js'

export const technology={
  goal:say("帮 Henry 判断该不该停工培训，再查清一次提速能否带来持续增长。", "Help Henry weigh time spent training and test whether a one-off improvement can sustain growth."),
  scenes:[
  {
    title:say("烤箱没换，为什么多出了面包？", "More bread from the same oven?"), lab:macroCase("technology", 3, 0),
    opening:[line("Eric", say("昨天两个人做了两小时，合格 80 份，另有 20 份要返工。我想先换一下工序。", "Two of us worked two hours yesterday. Eighty passed inspection and twenty need rework. I want to change the sequence."))],
    context:say("有人建议多上一班，有人提议按新顺序做。要判断工序本身是否有用，预算只够一次对照。", "We can add a shift or change the sequence. We can afford one comparison to isolate the effect of the new sequence."),
    question:say("你会拿哪一批来比较？", "Which batch would you compare with yesterday’s?"),
    options:[
      say("同样两人多做一小时，比较总份数", "Keep both staff an extra hour and compare totals"),
      say("同样人时、设备和材料，按同一标准验收", "Hold hours, equipment, materials and quality standards fixed"),
      say("工时相同，把返工品也算合格", "Keep hours fixed but accept rework as finished"), unsure
    ], answer:1,
    reveal:[
      line("Henry Walker", say("如果放宽标准，我今天就能报一百份，可客人还是拿不到那些面包。", "I could report a hundred by relaxing inspection. Customers still wouldn’t get that bread.")),
      line("Eric", say("那我保留验收单，也记录每人的工时。", "I’ll keep the inspection sheets and log everyone’s hours."))
    ],
    logic:say("先固定投入和质量，再看合格产出。增长核算会扣除可观察投入的贡献，余下的变化仍需要调查。", "Compare usable output at fixed inputs and quality. Growth accounting removes measured input contributions. The remainder still needs investigation.")
  },
  {
    title:say("两小时的课值不值？", "Is the workshop worth two hours?"), lab:macroCase("technology", 2, 2),
    opening:[line("Maya", say("流程课要付 200 元，还得让出一个烘焙时段。能不能只把学费记在成本里？", "The course costs $200 and takes one baking slot. Should I count only the fee?"))],
    context:say("明天的生产时段已排满。两小时的课可能减少以后的返工，效果还未知。", "Tomorrow is fully booked. Two hours of training may reduce future rework, but the benefit is uncertain."),
    question:say("决定是否报名，应该比较哪两项？", "What should the decision compare?"),
    options:[
      say("未来增益的现值与学费加放弃的净收益", "Present value of future gains versus the fee and forgone net earnings"),
      say("培训结束后一天的销量与学费", "Sales on the next day versus the fee"),
      say("学费与两小时营业额，不必考虑未来", "The fee versus two hours of revenue, ignoring the future"), unsure
    ], answer:0,
    reveal:[
      line("Henry Walker", say("要是只看明天，少做几盘就显得不划算。可省下来的工时也许能用上好几个月。", "Tomorrow alone will look bad if we bake fewer trays. But saved hours might last for months.")),
      line("Maya", say("我付这次 200 元，预留两小时试学。续不续课得看复做结果。", "I’ll pay $200 for this trial and reserve two hours. Renewal depends on repeat trials."))
    ],
    logic:say("培训占用当前生产资源。工作台用研发分工演示同一取舍，效率增长率是教学假设，不能据此估算这笔学费的回报。", "Training uses time that could produce today. The lab models a similar trade-off with research labor. Its assumed growth rate cannot price this course.")
  },
  {
    title:say("第二轮做到了九十份", "Ninety in the second trial"), lab:macroCase("technology", 0, 1),
    opening:[line("Eric", say("试做第一轮只有 75 份合格，调整顺序后第二轮有 90 份。下周能不能按这个速度继续增长？", "Only 75 passed the first trial and 90 passed after we adjusted the sequence. Will that growth continue next week?"))],
    context:say("旧流程每批合格 80 份。两次试做的投入和标准都相同，之后只重复第二轮的操作。", "The old process yielded 80 per batch. Both trials used the same inputs and standards. Future batches simply repeat the second method."),
    question:say("目前哪项判断有依据？", "Which conclusion fits the evidence?"),
    options:[
      say("以后每批都比上一批多 15 份", "Every future batch will add another 15"),
      say("第一轮低于 80，已经能断定培训无效", "The first result below 80 proves training failed"),
      say("观察到一次水平提高，持续增速仍待验证", "We saw a higher level once. Sustained growth remains unproven."), unsure
    ], answer:2,
    reveal:[
      line("Henry Walker", say("我把 75 也留在表上。下一批即使还是 90，客人能多拿面包，增长却停了。", "I’ll keep 75 on the sheet. Another 90 would maintain the gain over 80, even with no further growth."))
    ],
    logic:say("一次改进能抬高水平。持续的人均增长需要持续的效率进步等机制。把效率增速调成零，看改进能否自己重复。", "One improvement can raise the level. Sustained growth needs a continuing mechanism. Set efficiency growth to zero and look for repeated gains.")
  },
  {
    title:say("把师傅调离生产线", "Taking a baker off the line"), lab:macroCase("technology", 2, 3),
    opening:[line("Eric", say("师傅，明天你还在生产线吗？", "Will you still be on the line tomorrow?")),line("Henry Walker", say("我把顺序写成卡片了。要是我花更多时间带教，出炉量一定会追上来吗？", "I wrote down the sequence. If I spend more time coaching, will output always catch up?"))],
    context:say("考虑一个极端试算。总人数固定，更多人转去改进流程，但方法始终没能推广，研发效率为零。", "Consider an extreme case. Total staff is fixed. More staff develop methods, but none spread to production. Research productivity is zero."),
    question:say("与留在生产线相比，会怎样？", "What happens compared with keeping those staff in production?"),
    options:[
      say("只要安排研发，效率增长就会加快", "Assigning research staff automatically speeds efficiency growth"),
      say("当期少生产，未来也没有新增知识收益", "Less is produced now and no new knowledge gains follow"),
      say("资本没变，当期产出不变", "Current output is unchanged because capital is fixed"), unsure
    ], answer:1,
    reveal:[
      line("Eric", say("我自己照卡片做还是会弄错。你得带我做一遍，再让我独立试一次。", "I still make mistakes with the card alone. Show me, then let me try independently.")),
      line("Henry Walker", say("那就把带教占的时间和你独立做出的合格数分开记录。", "Let’s record coaching time separately from what you can produce independently."))
    ],
    logic:say("研发比例决定当期生产用工。未来能否受益还依赖研发效率。比较相同研发比例、不同研发效率下的第 20 年。", "Research takes labor out of current production. Its future payoff also depends on effectiveness. Compare year 20 at equal staffing but different research productivity.")
  },
  {
    title:say("两份人均报告", "Two reports per worker"), lab:macroCase("technology", 0, 0),
    opening:[line("Emily Davis", say("一份报告写着产出没增长，另一份说每位工人多做了 2%。Henry，你觉得哪张错了？", "One report shows no growth and another says each worker produces 2% more. Is one wrong?"))],
    context:say("效率每年提高 2%，有效劳动等于人数乘以效率。每单位有效劳动的产出保持不变。", "Efficiency rises 2% a year. Effective labor is workers times efficiency. Output per unit of effective labor stays fixed."),
    question:say("按实际工人数算，人均产出怎样变？", "What happens to output per actual worker?"),
    options:[
      say("也保持不变", "It stays flat too"),
      say("每年提高 2%", "It grows by 2% a year"),
      say("取决于总人数增加多少", "It depends on headcount growth"), unsure
    ], answer:1,
    reveal:[
      line("Henry Walker", say("同一个人代表的有效劳动多了。两张表的分母居然不同。", "Each person represents more effective labor. The two reports use different denominators."))
    ],
    logic:say("每位工人的产出等于效率乘以每单位有效劳动的产出。工作台起点恰好在这条平衡增长路径上。", "Output per worker equals efficiency times output per effective worker. The baseline begins on this balanced growth path.")
  },
  {
    title:say("邻镇能追上吗？", "Will the neighbor catch up?"), lab:macroCase("technology", 1, 2),
    opening:[line("Maya", say("隔壁镇设备少，他们添一台的增产更多。是不是迟早能追上我们？", "Our neighbors have less equipment and gain more from another machine. Will they catch up eventually?"))],
    context:say("两镇生产技术、效率增速和折旧相同。本镇储蓄率 30%，邻镇 20%，两地各自积累资本。", "Technology, efficiency growth and depreciation match. Our town saves 30% and the neighbor saves 20%. Each accumulates its own capital."),
    question:say("比较每单位有效劳动的长期资本，能得出什么？", "Compare long-run capital per effective worker."),
    options:[
      say("邻镇的稳态水平更低", "The neighbor approaches a lower steady level"),
      say("起点低就一定追到同一水平", "A lower start guarantees catch-up to the same level"),
      say("只要效率增速相同，长期资本就相同", "Equal efficiency growth ensures equal long-run capital"), unsure
    ], answer:0,
    reveal:[
      line("Henry Walker", say("把储蓄率也设成一样，两条路径才朝同一个目标靠近。", "When I match saving rates too, the paths head for the same target."))
    ],
    logic:say("低起点可能带来较快的过渡增长。储蓄率等长期条件决定目标，判断趋同要先检查这些条件。", "A lower starting point can mean faster transitional growth. Saving and other lasting conditions determine the destination.")
  },
  {
    title:say("增长的功劳归谁？", "Who gets credit for growth?"), lab:macroCase("technology", 3, 2),
    opening:[line("Emily Davis", say("全镇产出增了 5%，资本增 4%，劳动增 1%。有人想把剩下的增长全算给培训班。", "Town output grew 5%, capital 4% and labor 1%. Someone wants to credit our training for all unexplained growth."))],
    context:say("资本和劳动权重为 0.3 和 0.7。补录工时后，劳动增速修正为 3%，实际生产没变。", "Capital and labor weights are 0.3 and 0.7. Late timesheets revise labor growth to 3%. Actual production is unchanged."),
    question:say("修订会怎样影响结论？", "How does the revision change the conclusion?"),
    options:[
      say("产出没变，残差也不会变", "Unchanged output means an unchanged residual"),
      say("残差变小，证明培训效果恶化", "A smaller residual proves training deteriorated"),
      say("残差变小，仍不能单独识别培训效果", "The residual shrinks and still cannot isolate training"), unsure
    ], answer:2,
    reveal:[
      line("Henry Walker", say("只补了工时，未解释的增长就从 3.1 降到 1.7 个百分点。课程本身没有变化。", "Timesheets alone cut unexplained growth from 3.1 to 1.7 points. The course itself never changed."))
    ],
    logic:say("残差是产出增速扣除加权投入贡献后的余额。测量变化、遗漏投入和真正的效率改进都可能影响它。", "The residual subtracts weighted input growth from output growth. Measurement changes, omitted inputs and genuine efficiency gains can all affect it.")
  }
  ]
}
