import {longRunCase} from '../longRunComparisons.js'
import {line,say,unsure} from './guidedText.js'

export const labor = {
  goal:say("替维修工坊找合适的人，再用月度流动判断为什么仍会有失业。", "Staff the workshop, then use monthly flows to explain why unemployment can persist."),
  scenes:[
    {
      title:say("有空缺，为什么还找不到人？", "A vacancy with no hire?"), lab:longRunCase("labor", 1, 1),
      opening:[line("Ben Harris", say("检修单排到下周了。镇上明明有人在找工作，为什么我们还缺人？", "Repairs are backed up for a week. Why do we still need staff when people are looking for work?"))],
      context:say("工资可以调整。岗位需要独立检修温控器，申请人需要时间了解岗位，工坊也要核实技能。", "Pay is flexible. The job requires independent thermostat repair. Applicants need time to learn about it and the workshop needs to check skills."),
      question:say("如果介绍服务缩短了配对时间，在流动模型中首先调整哪个条件？", "If a referral service speeds up matching, which flow parameter would you change first?"),
      options:[
        say("提高失业者找到工作的概率", "Raise the job-finding rate"),
        say("提高在职者离职的概率", "Raise the separation rate"),
        say("直接把失业人数设为零", "Set unemployment to zero"), unsure
      ], answer:0,
      reveal:[
        line("Noah", say("我请人把有装配经验的申请者介绍过来。对接快了，培训和考核还得做。", "I asked for referrals with assembly experience. Faster introductions still leave training and assessment.")),
        line("Ben Harris", say("我先把每周三十小时和独立检修的要求写清。", "I’ll spell out the thirty hours and the diagnostic skills we need."))
      ],
      logic:say("摩擦性失业可与空缺并存。把找工率调高是检验匹配改善的一种假设，不能凭一个岗位估计全镇效果。", "Frictional unemployment can coexist with vacancies. A higher job-finding rate tests a hypothesis. One opening cannot measure the town-wide effect.")
    },
    {
      title:say("项目结束的这一天", "The day a project ends"), lab:longRunCase("labor", 0, 0),
      opening:[line("Chris Parker", say("昨天最后一班结束，今天我已能上工，正在找下一份。哪天才算进了新单位？", "My last shift ended yesterday. I’m available and looking today. When do I count as working again?"))],
      context:say("固定劳动力中，Chris 已离开原岗位，尚未入职，只有一场面试。按期初就业者与失业者分别计算两类流量。", "Chris remains in the labor force. He left a job and has an interview but no new job yet. Each monthly flow uses the relevant starting group."),
      question:say("在上月初他仍在职的条件下，本次项目结束属于哪种变化？", "If Chris was employed at the start of the month, which flow does the ending project generate?"),
      options:[
        say("退出劳动力", "Exit from the labor force"),
        say("一次离职和一次录用", "A separation and a hire"),
        say("从就业流向失业", "A flow from employment into unemployment"), unsure
      ], answer:2,
      reveal:[
        line("Mark Turner", say("我可以给你开离职证明。面试通知先留下，新单位还没给你排班。", "I can document the separation. Keep the interview notice. The next employer hasn’t started you yet.")),
        line("Chris Parker", say("那我继续投申请，等实际入职再更新名册。", "I’ll keep applying and update the roster once I start."))
      ],
      logic:say("仍在找工作且可上岗的人留在劳动力内。面试不会自动抵消一次离职。", "An available job seeker stays in the labor force. An interview alone does not offset a separation.")
    },
    {
      title:say("培训能立刻改变失业率吗？", "Will training change unemployment overnight?"), lab:longRunCase("labor", 1, 1),
      opening:[line("Chris Parker", say("我愿意先跟 Ben 做两周有薪培训。要是全镇都这么安排，下个月就能达到新水平吗？", "I’d take two weeks of paid training with Ben. If others did this too, would the town reach its new long-run level next month?"))],
      context:say("单独做试算。劳动力 1000，起初 100 人失业。月离职率为 2%，找工率从 18% 提高到 38%，并一直维持。", "In a separate trial 100 of 1,000 start unemployed. Monthly separation stays at 2%. Job finding rises from 18% to 38% permanently."),
      question:say("下月失业人数和长期人数有什么关系？", "How does next month’s unemployment compare with the new long run?"),
      options:[
        say("下月就降到长期人数", "Immediately at the long-run level"),
        say("下月下降，但仍高于长期人数", "Lower next month but still above the long run"),
        say("下月不变，以后才降", "Unchanged next month, lower later"), unsure
      ], answer:1,
      reveal:[
        line("Noah", say("下月预计 18 人离职、38 人上岗，失业先降到 80 人。以后每月找工作的人数也会变。", "We expect 18 separations and 38 hires. Unemployment first falls to 80. The pool of job seekers then changes.")),
        line("Chris Parker", say("那就把时间轴往后拉。我下周开始培训，检修考核另约。", "Let’s follow the time line further. I start training next week and my skills check comes later."))
      ],
      logic:say("流入等于流出时，稳态为 50 人。从 100 到 80 是第一步。培训成效的大小仍需数据检验。", "Flows balance at 50 unemployed. Moving from 100 to 80 is one step. The real effect of training needs evidence.")
    },
    {
      title:say("人数没变的两个月", "Two months with the same headcount"), lab:longRunCase("labor", 0, 1),
      opening:[line("Emily Davis", say("两个月都是 900 人就业。有人说招聘服务肯定没人用，你觉得这份汇总够吗？", "Employment stayed at 900. Someone says nobody used the hiring service. Is this total enough?"))],
      context:say("劳动力固定 1000 人。比较两组月离职率和找工率。甲为 2% 和 18%，乙为 4% 和 36%。", "The workforce stays at 1,000. Monthly separation and finding rates are 2% and 18% in A, and 4% and 36% in B."),
      question:say("两份月报可以同时正确吗？", "Can both reports show unchanged employment?"),
      options:[
        say("不能，乙一定失业更多", "No, B must have more unemployment"),
        say("不能，乙一定失业更少", "No, B must have less unemployment"),
        say("能，乙的双向流量更大", "Yes, B has larger flows both ways"), unsure
      ], answer:2,
      reveal:[
        line("Noah", say("甲是 18 人离开、18 人上岗。乙两边都是 36 人，月末还是 900 人在职。", "A has 18 departures and 18 hires. B has 36 of each. Both end at 900 employed.")),
        line("Emily Davis", say("我会把录用和离职分开问。只看净变化确实会漏掉换工作的人。", "I’ll ask about hires and departures separately. Net changes miss turnover."))
      ],
      logic:say("相同存量可能对应不同流量。两种比率同步翻倍不改变稳态比例，却会改变人员周转速度。", "The same stock can hide different flows. Doubling both rates preserves the steady share but changes turnover.")
    },
    {
      title:say("哪份名册作分母？", "Which roster is the denominator?"), lab:longRunCase("labor", 0, 3),
      opening:[line("Emily Davis", say("月报写着离职率 2%，找工率 20%。能把两个比率直接相减，当成失业率降幅吗？", "The report shows 2% separation and 20% job finding. Can we subtract them to get the unemployment rate change?"))],
      context:say("月初就业 900 人，失业 100 人。本月流量按各自月初人数计算，没有人退出劳动力。", "There are 900 employed and 100 unemployed initially. Flows use their separate starting populations. No one exits the labor force."),
      question:say("哪种判断正确？", "Which interpretation is correct?"),
      options:[
        say("失业率下降 0.2 个百分点", "Unemployment falls 0.2 percentage points"),
        say("失业率下降 18 个百分点", "It falls 18 percentage points"),
        say("失业率下降 2 个百分点", "It falls 2 percentage points"), unsure
      ], answer:0,
      reveal:[
        line("Noah", say("离职是 900 人的 2%，有 18 人。上岗是 100 人的 20%，有 20 人。", "Two percent of 900 gives 18 separations. Twenty percent of 100 gives 20 hires.")),
        line("Emily Davis", say("所以失业少了两人，占整个劳动力的千分之二。", "Unemployment fell by two people out of a workforce of a thousand."))
      ],
      logic:say("离职率以就业者为分母，找工率以失业者为分母。先算人数再求净变化，失业率从 10% 到 9.8%。", "Separations use workers and hires use job seekers. Compute counts before netting them. The rate moves from 10% to 9.8%.")
    },
    {
      title:say("工资下限能决定工资吗？", "Does the floor set pay?"), lab:longRunCase("labor", 2, 2),
      opening:[line("Ben Harris", say("有人说最低工资少一块，工资单上也一定少一块。我该怎么核实？", "Someone says cutting the wage floor by one always cuts pay by one. How can I check?"))],
      context:say("另一个竞争市场出清工资为 5，就业 70。工资每升 1，企业少要 10 人，愿工作者多 10 人。", "In a separate competitive market the clearing wage is 5 and employment 70. Each unit rise cuts demand by 10 and raises supply by 10."),
      question:say("把下限分别设为 4 和 7，哪种判断成立？", "Compare floors of 4 and 7. Which claim holds?"),
      options:[
        say("两次工资都等于下限", "Pay always equals the floor"),
        say("下限 4 不约束，下限 7 出现岗位缺口", "4 is slack and 7 creates excess labor supply"),
        say("两次都仍雇用 70 人", "Both leave employment at 70"), unsure
      ], answer:1,
      reveal:[
        line("Noah", say("下限 4 时市场还能按 5 成交。下限 7 时企业只要 50 人，有 90 人愿意来。", "With a floor of 4, pay can stay at 5. At 7, employers want 50 while 90 offer labor.")),
        line("Ben Harris", say("那多出的 40 人是这张局部市场图上的差额，我不能加进前一份月报。", "That gap of 40 belongs to this local market. I can’t add it to our previous report."))
      ],
      logic:say("下限只有高于出清工资才约束本模型。此处的岗位缺口与千人流动模型属于不同样本。", "Only a floor above the clearing wage binds here. The local gap and the thousand-person flows describe different samples.")
    }
  ]
}
