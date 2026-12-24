import {macroCase} from '../macroCases.js'
import {line,say,unsure} from './guidedText.js'

export const consumption={
  goal:say("帮 Eric 安排课程费，判断收入持续多久、能否借款和退休安排怎样影响今天的消费。", "Help Eric budget for tuition. Test how persistence, credit and retirement affect current spending."),
  scenes:[
  {
    title:say("临时多拿的钱，够加一项固定开销吗？", "Can a bonus fund a recurring expense?"), lab:macroCase("consumption", 0, 1),
    opening:[line("Maya", say("本周实发工资 800 元，另外 300 元是临时顶班。下周未必还有。", "Your net pay is $800 plus $300 for covering a shift. The bonus may not recur."))],
    context:say("比较两份计划。本期都额外收入 300 元，只有乙下期也多 300。利率为零，两期同等重要，可自由借贷。", "Both plans add $300 today. Only B adds another $300 next period. Interest is zero, periods matter equally and credit is unrestricted."),
    question:say("希望两期消费均匀的人会怎样调整本期消费？", "How does a household smoothing consumption adjust current spending?"),
    options:[
      say("两份计划都增加 300", "Increase it by 300 in both plans"),
      say("甲增加 150，乙增加 300", "Increase it by 150 in A and 300 in B"),
      say("甲增加 300，乙增加 150", "Increase it by 300 in A and 150 in B"), unsure
    ], answer:1,
    reveal:[
      line("Eric", say("工资和顶班费到账了。我先留一部分，不把顶班当成每周收入。", "My pay and bonus arrived. I’ll keep some aside instead of counting on extra shifts every week."))
    ],
    logic:say("一次性收入由两期分享。持续收入提高两期的资源。工作台用额外 20 个单位重做这个比较。", "A one-time gain is spread across periods. Recurring income raises resources in each. The lab repeats the comparison with 20 units.")
  },
  {
    title:say("学费今天到期", "Tuition is due today"), lab:macroCase("consumption", 1, 2),
    opening:[line("Eric", say("房租今天扣 310 元，周末还得留 150 元。假如学费超过手头的钱，下月加薪能帮我报名吗？", "Rent takes $310 today. I need $150 this weekend. If tuition exceeded cash on hand, could next month’s raise get me in?"))],
    context:say("先支付房租。假设另一位学员手头不足、不能透支也不能分期，未来加薪已确定。", "Pay the rent first. Consider a classmate short of cash, with no overdraft or installment plan and a guaranteed future raise."),
    question:say("加薪本身能否解决这位学员今天的缺口？", "Does the raise alone close the classmate’s cash gap today?"),
    options:[
      say("不能，资源增加但本期支付上限没变", "No. Lifetime resources rise but today’s limit is unchanged"),
      say("能，未来工资可以直接用于付款", "Yes. Future pay can be spent immediately"),
      say("能，只要这门课预期收益很高", "Yes, if the course promises a high return"), unsure
    ], answer:0,
    reveal:[
      line("Eric", say("我付了房租，还够交自己的学费。那位同学要等发薪，或者先谈分期。", "After rent I can cover my own fee. My classmate needs to wait or arrange installments."))
    ],
    logic:say("有约束时，未来收入可能提高理想消费，却无法提高今天能支付的金额。", "Under a binding constraint, future income can raise desired consumption without increasing what can be spent today.")
  },
  {
    title:say("有额度就要借满吗？", "Use the whole credit line?"), lab:macroCase("consumption", 1, 3),
    opening:[line("Alice", say("你的账户目前不能透支。我们先试算一户能借款的家庭。", "Your account has no overdraft. Let’s test a household that can borrow."))],
    context:say("本期收入 40，下期 100，零利率，家庭希望两期消费相同。银行最多能借 40。", "Income is 40 now and 100 later. Interest is zero. The household wants equal consumption and can borrow up to 40."),
    question:say("放宽到 50 会进一步提高今天的消费吗？", "Would a limit of 50 raise consumption further?"),
    options:[
      say("会，多出的 10 都会花掉", "Yes, the extra 10 will all be spent"),
      say("不会，因为未来收入始终不能用于本期", "No, future income can never finance spending today"),
      say("不会，原额度已足够实现平滑", "No, the original limit already permits smoothing"), unsure
    ], answer:2,
    reveal:[
      line("Eric", say("两期各花 70，只要借 30。银行给的上限并不是我的借款目标。", "Spending 70 each period needs a loan of only 30. A limit is not a target."))
    ],
    logic:say("只有约束真正卡住最优选择，放宽它才会直接改变消费。试算没有给 Eric 的账户发放贷款。", "A looser limit matters when it binds the desired plan. This calculation grants Eric no loan.")
  },
  {
    title:say("付完学费以后", "After paying tuition"), lab:macroCase("consumption", 0, 2),
    opening:[line("Eric", say("生活用品 150 元，课程 800 元。我能付得出，就说明今天多花的钱都来自顶班吗？", "Supplies cost $150 and tuition $800. Does being able to pay mean the bonus funded every extra purchase?"))],
    context:say("付款前有以前的结余。要研究临时顶班费怎样改变消费，能观察到今天的实际付款。", "Past savings are available. We observe today’s payments and want to measure how the temporary bonus affected spending."),
    question:say("还缺哪种比较？", "What comparison is missing?"),
    options:[
      say("把课程费用除以顶班费", "Divide tuition by the bonus"),
      say("同样条件下没有顶班费时的消费计划", "Spending under the same conditions without the bonus"),
      say("把所有付款都算成新增消费", "Treat every payment as extra consumption"), unsure
    ], answer:1,
    reveal:[
      line("Eric", say("两笔都付了，还剩 840 元。我本来就打算报名，不能把整笔学费都归给顶班。", "Both payments cleared and I have $840 left. I already planned to enroll. The whole fee cannot be credited to the bonus."))
    ],
    logic:say("消费水平和收入变化引发的消费增量不同。工作台保留共同起点，可比较收入有无变动以及变动是否持续。", "Spending levels differ from changes caused by income. Compare against the same starting point and vary the duration of the gain.")
  },
  {
    title:say("同一笔补贴，谁先花？", "Who spends the payment first?"), lab:macroCase("consumption", 2, 1),
    opening:[line("Emily Davis", say("学校想知道，每户今天多拿 20，平均会多花多少？", "The school asks how much more a household spends today when everyone gets 20."))],
    context:say("一半家庭能平滑消费，另一半无法借款且仍受约束。两类原收入都是本期 40、下期 80。补贴仅本期发放，利率为零。", "Half can smooth consumption. Half cannot borrow and remain constrained. Income starts at 40 then 80 for everyone. Only this period receives a payment. Interest is zero."),
    question:say("平均本期消费增加多少？", "How much does average current consumption rise?"),
    options:[
      say("10，所有家庭都把补贴分两期", "10, everyone spreads the payment"),
      say("20，所有家庭都立即花完", "20, everyone spends it all immediately"),
      say("15，两类家庭反应不同", "15, the groups respond differently"), unsure
    ], answer:2,
    reveal:[
      line("Eric", say("能借的家庭从 60 增到 70，受限家庭从 40 增到 60。", "Those with credit move from 60 to 70. The constrained group moves from 40 to 60."))
    ],
    logic:say("比较增量时各组都要用自己的原始消费作基准，再按占比加权。试着改变受限家庭的比例。", "Compute each group’s change from its own baseline and weight the changes. Vary the constrained share.")
  },
  {
    title:say("早退休三年", "Retiring three years early"), lab:macroCase("consumption", 3, 3),
    opening:[line("Megan Collins", say("我在算退休预算。少工作三年，能用现有财富补上吗？", "I’m planning for retirement. Could existing wealth make up for three fewer working years?"))],
    context:say("剩余十年，每个工作年收入 60。原计划工作五年、无初始财富。新计划工作两年、初始财富 180。零利率、无遗赠，消费均匀。", "Ten years remain. Each working year pays 60. Plan A has five working years and no wealth. B has two and wealth of 180. Zero interest, no bequest, equal annual spending."),
    question:say("哪项比较正确？", "Which comparison is correct?"),
    options:[
      say("两种计划年消费相同，资金来源不同", "Same annual consumption, different funding"),
      say("新计划年消费下降，因为工作年限缩短", "Lower annual spending in B because work ends sooner"),
      say("新计划年消费增加 180", "Annual spending rises by 180 in B"), unsure
    ], answer:0,
    reveal:[
      line("Eric", say("两份计划总资源都是 300，都能每年用 30。新计划要更早动用财富。", "Both provide 300 in total and 30 per year. B starts drawing down wealth sooner."))
    ],
    logic:say("生命周期预算把初始财富和剩余劳动收入一起分配。退休后的支出可以来自过去的积累。", "A life-cycle budget allocates both initial wealth and remaining earnings. Retirement spending can draw on earlier savings.")
  }
  ]
}
