import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const publicGoods = {
  goal:say("为居民比较施工收费、照明筹资与共用水池的不同问题。", "Compare construction charges, lighting finance and access to a shared water supply."),
  scenes:[
    {
      title:say("夜间施工要做多少？", "How much night work?"), lab:storyCase("externality", 0),
      opening:[line("Nina Scott", say("工地每晚都开到很迟。合同里算了机器和工资，有没有算上我们失眠的代价？", "Work runs late every night. The contract covers labor and equipment. Does it count our lost sleep?"))],
      context:say("每多做一单，额外收益递减，企业边际成本递增。居民每单另受 20 元损害，企业未承担，无其他外部影响。", "Marginal benefit falls and private marginal cost rises with output. Residents suffer an extra 20 per job that the firm does not pay. No other spillovers."),
      question:say("企业自行选择的施工量与社会有效量相比怎样？", "How does private output compare with efficient output?"),
      options:[
        say("高于有效量", "Above efficient output"),
        say("正好相同", "The same"),
        say("低于有效量", "Below efficient output"), unsure
      ], answer:0,
      reveal:[
        line("Jack Wilson", say("工地自己算会接 20 单。把居民损失算进去，最后值得接的是第 15 单附近。", "The firm chooses 20 jobs. Including harm to residents gives an efficient level of 15.")),
        line("Nina Scott", say("那我们先讨论最扰民的额外几单。", "Let’s discuss the extra jobs first."))
      ],
      logic:say("负外部性让社会边际成本高于私人成本。在相同收益曲线下，私人选择量过大。", "The negative spillover puts social marginal cost above private cost. With the same benefits the private quantity is too high.")
    },
    {
      title:say("收费后噪声消失了吗？", "Does a fee end the noise?"), lab:storyCase("externality", 1),
      opening:[line("David Carter", say("如果每单都收 20 元，账面上就能把噪声损失全抹掉吗？", "If we collect 20 per job, does the noise damage vanish from our accounts?"))],
      context:say("每单损害仍为 20 元。收费使企业从 20 单减到有效量 15 单。收款进入公共预算。", "Damage remains 20 per job. A charge reduces output from 20 to the efficient 15. Receipts enter the public budget."),
      question:say("达到有效量后，应该怎样记这两笔钱？", "At efficient output, how should we count the two amounts?"),
      options:[
        say("损害降到零", "Damage falls to zero"),
        say("损害与收费都算资源损失", "Both are resource losses"),
        say("仍有损害，收费属于转移", "Damage remains, the fee is a transfer"), unsure
      ], answer:2,
      reveal:[
        line("Jack Wilson", say("居民还承担 300 元的噪声损失。企业交的 300 元转到了公共账户。", "Residents still bear 300 in harm. The firm’s 300 moves to the public account.")),
        line("David Carter", say("我会分开列。再加一倍收费，可能把仍值得做的工程也挤掉。", "I’ll list them separately. Doubling the charge could deter worthwhile jobs."))
      ],
      logic:say("收费等于边际损害可对齐私人和社会选择。有效量可能伴随损害，收费本身不能重复扣作资源成本。", "A charge equal to marginal harm aligns incentives. Efficient output can still cause harm. Do not deduct the transfer as another resource loss.")
    },
    {
      title:say("路灯和水池能一起管吗？", "One rule for lights and water?"), lab:storyCase("commons", 3),
      opening:[line("Sam Evans", say("隔壁也能借路灯照明。水池也开放，大家多取一桶也没关系吗？", "Our neighbor can share the streetlight. Does that mean taking another bucket from the open tank is harmless too?"))],
      context:say("路灯照明不会因多一个行人而减弱。水池只有 60 桶水，30 户都想取 3 桶，期间不补水。", "Another pedestrian does not dim the light. The tank holds 60 buckets. Each of 30 households wants three, without refills."),
      question:say("哪项特征使两种开放服务需要不同安排？", "Which feature distinguishes these open resources?"),
      options:[
        say("两者都没有收费", "Neither charges users"),
        say("一户取水会减少别人可用量", "One household’s water use leaves less for others"),
        say("照明没有建设成本", "Lighting is costless to build"), unsure
      ], answer:1,
      reveal:[
        line("Jack Wilson", say("想取的共 90 桶，缺了 30 桶。一个人路过却不会用掉别人的光。", "People want 90 buckets, leaving a shortfall of 30. Passing under a light uses up no one else’s light.")),
        line("Sam Evans", say("我会把取水额度和路灯筹款分开讨论。", "I’ll separate withdrawal limits from lighting funds."))
      ],
      logic:say("开放使用不代表没有竞争性。有限水源会被耗用，照明在这里近似非竞争。", "Open access does not imply nonrivalry. Water is depleted by use. Light here is approximately nonrival.")
    },
    {
      title:say("认捐不够就不值得修？", "Is the repair worth funding?"), lab:storyCase("commons", 0),
      opening:[line("Emma Carter", say("现有路灯已验收，预算批了 800 元。有人说当初认捐凑不够就不该修。", "The light passed inspection. The budget covered 800. Some argue low pledges meant the repair was not worthwhile."))],
      context:say("假设 30 户各估值 40 元，只有 10 户各承诺 40 元，修复资源成本 800 元，其他影响忽略。", "Each of 30 households values repair at 40. Only ten pledge 40 each. The repair costs 800 in resources. Ignore other effects."),
      question:say("自愿筹资和社会净收益是什么关系？", "How do voluntary funding and net benefit compare?"),
      options:[
        say("筹资不足，净收益为正", "Funding gap, positive net benefit"),
        say("筹资不足，净收益为负", "Funding gap, negative net benefit"),
        say("净收益为正就能筹足", "Positive net benefit ensures funding"), unsure
      ], answer:0,
      reveal:[
        line("Jack Wilson", say("大家合计愿意给这盏灯估 1200 元，承诺支付的只有 400 元。", "Total value comes to 1,200, but only 400 was pledged.")),
        line("Emma Carter", say("实际维修走已批准的预算，验收后付 800 元，不把假设认捐再入账。", "We’ll pay 800 from the approved budget. The hypothetical pledges stay off the books."))
      ],
      logic:say("社会净收益比较全部受益与成本。筹资缺口比较实际承诺与支出。难排除没出钱的人，会有搭便车的激励。", "Net benefit compares total value with cost. A funding gap compares pledges with spending. Nonexclusion can encourage free riding.")
    }
  ]
}
