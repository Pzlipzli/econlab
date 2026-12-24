import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const risk = {
  goal:say("替工坊评估二手设备，分清签约前的质量信息、风险偏好和签约后的维护激励。", "Evaluate a used machine. Separate hidden quality, risk preferences and maintenance incentives."),
  scenes:[
    {
      title:say("这台旧设备值得保吗？", "Cover the used machine?"), lab:storyCase("risk", 0),
      opening:[line("Mark Turner", say("这台机器能启动。维修全保一年 700 元，你要不要一起买？", "It starts up. Full repair cover costs 700 a year. Would you add it?"))],
      context:say("独立试算中，五分之一的概率要修 3000 元，其余情况不用修。只看维修费。全保无自付额。", "In a trial, repairs cost 3,000 with probability one fifth and zero otherwise. Full cover pays the entire repair bill. Ignore downtime."),
      question:say("只知道平均维修成本，能判断所有买家都会拒保吗？", "Does the average repair bill imply every buyer rejects cover?"),
      options:[
        say("能，保费高于平均支出", "Yes, the premium exceeds the average"),
        say("能，每次故障都损失相同", "Yes, each breakdown costs the same"),
        say("不能，要看承担风险的意愿", "No, willingness to bear risk matters"), unsure
      ], answer:2,
      reveal:[
        line("Laura Martin", say("平均是 600 元，可真坏了就要一次掏 3000。试算里有位买家宁愿确定付 953 元来避开这笔风险。", "The average is 600, but a breakdown costs 3,000 at once. One modeled buyer would pay about 953 for certainty.")),
        line("Mark Turner", say("那我把 700 元的报价单留下，等你核实记录。", "I’ll leave the quote while you check the records."))
      ],
      logic:say("风险中性者只愿为这笔损失付 600 元。风险厌恶者的确定性等价损失可能更高，因此同一保费会带来不同选择。", "A risk-neutral buyer would pay up to 600. Risk aversion can raise the certainty equivalent of the loss and reverse the decision.")
    },
    {
      title:say("如果维修一定发生", "A certain repair"), lab:storyCase("risk", 3),
      opening:[line("Noah", say("如果检测确认那块零件一定得换，还要为不确定性额外留钱吗？", "If the inspection says the part must be replaced, is there still a premium for uncertainty?"))],
      context:say("对照试算把故障概率调到 100%，维修费恒为 3000 元，其他风险不计。", "In this comparison the repair is certain and always costs 3,000. Ignore all other risks."),
      question:say("只看这笔支出，风险溢价怎样变？", "What happens to the risk premium for this bill?"),
      options:[
        say("维修费最高，风险溢价最高", "Highest bill, highest risk premium"),
        say("损失确定，风险溢价为零", "Certain loss, zero risk premium"),
        say("等于保险报价 700 元", "It equals the quoted 700"), unsure
      ], answer:1,
      reveal:[
        line("Laura Martin", say("每种情况下都是 3000 元，平均支出和确定性等价损失重合了。", "Every outcome costs 3,000. The mean and certainty equivalent coincide.")),
        line("Noah", say("那我会留足维修款，但这笔钱里没有为波动多留的部分。", "I’ll budget for the repair, with nothing extra for variation."))
      ],
      logic:say("风险溢价是确定性等价损失超过期望损失的部分。一定发生的损失可以很大，却没有波动。", "The risk premium is the excess of certainty-equivalent loss over expected loss. A large certain bill has no dispersion.")
    },
    {
      title:say("谁愿意接受统一报价？", "Who accepts a pooled price?"), lab:storyCase("risk", 0),
      opening:[line("Mark Turner", say("好机器的卖家嫌统一报价太低，把设备撤回了。要重新估计故障率吗？", "Owners of good machines pulled out over the pooled offer. Should we update the failure rate?"))],
      context:say("只有卖家知道使用历史。好设备故障率较低，差设备较高。每次维修费用相同。同一报价下，好设备先退出，差设备仍在出售。", "Only sellers know the history. Better machines fail less often. At a common price the better ones leave while poorer ones stay."),
      question:say("继续套用原来混合样本的故障率，会怎样估计剩余机器的平均损失？", "If repair costs per failure are equal, how would the old pooled rate estimate remaining losses?"),
      options:[
        say("低估", "Underestimate"),
        say("高估", "Overestimate"),
        say("不变，单台质量没变", "Unchanged, each machine is unchanged"), unsure
      ], answer:0,
      reveal:[
        line("Laura Martin", say("机器没老一岁，挂出来卖的却换了一批。我会把试算的故障率往上调。", "The machines haven’t aged, but the mix has changed. I’ll raise the trial failure rate.")),
        line("Mark Turner", say("我找找能单独验明质量的维修记录。", "I’ll look for service records that can distinguish quality."))
      ],
      logic:say("签约前的隐蔽信息会引起逆向选择。工作台可提高故障概率检验后果，不能据此反推真实比例。", "Hidden quality before contracting can cause adverse selection. Raise the trial probability to test its consequences. The graph cannot estimate the actual mix.")
    },
    {
      title:say("保修以后谁来保养？", "Who maintains a covered machine?"), lab:storyCase("care", 1),
      opening:[line("Noah", say("保费已经锁定。换滤芯要 100 元，保险公司也看不到我们换没换。", "The premium is fixed. A filter costs 100 and the insurer cannot observe replacement."))],
      context:say("维护把故障率从 20% 降到 5%，每次损失 3000 元。只看平均支出，忽略停工。比较全保和自付一半。", "Maintenance cuts failure risk from 20% to 5%. Each failure costs 3,000. Compare expected expenses under full cover and half coverage. Ignore downtime."),
      question:say("哪种合同下，买家自己能从维护中严格获益？", "When does maintenance strictly benefit the buyer?"),
      options:[
        say("两种都能", "Under both"),
        say("只有全保", "Only full cover"),
        say("只有自付一半", "Only with half coverage"), unsure
      ], answer:2,
      reveal:[
        line("Laura Martin", say("全保时维修费都由对方出。自付一半，我能省下预期维修费 225 元，超过滤芯钱。", "With full cover they pay every repair. With half coverage I save 225 in expected expenses, more than the filter costs.")),
        line("Noah", say("设备总共少损失 450 元。我想把维护验收也写进合同。", "Total expected loss falls by 450. I’d add a maintenance check to the contract."))
      ],
      logic:say("签约后行动难以观察，承担损失的比例改变私人激励。这是道德风险，与签约前的质量筛选不同。", "Hidden actions after signing can create moral hazard. The share of loss borne affects care incentives. Screening quality occurs before signing.")
    }
  ]
}
