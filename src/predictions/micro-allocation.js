import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const allocation = {
  goal:say("替两户人家核实换房的好处，追踪维修市场的回应，再比较两份收费单。", "Assess a housing swap, trace the response in the repair market and compare two quotes."),
  scenes:[
    {
      title:say("房子没变多，能双赢吗？", "Can both gain without more homes?"), lab:storyCase("allocation", 3),
      opening:[line("Eric", say("我想住近面包房，另一户想离学校近。换房没增加一间屋，真能让两家都更好吗？", "I’d like to live near the bakery. They want to live near school. Can swapping help both without adding rooms?"))],
      context:say("双方自愿，租金和搬家费用不变，无第三方损失。用两种可分资源模拟调换，总量各 10，效用为各自两种数量乘积的平方根。", "Both agree. Rent and moving expenses stay fixed. Nobody else loses. Model two divisible resources with ten of each. Utility is the square root of the product held."),
      question:say("A 从 (8,2) 换成 (7,3)，B 得到余量。哪种判断成立？", "A moves from (8,2) to (7,3). B gets the rest. What follows?"),
      options:[
        say("总量不变，所以无人获益", "Fixed totals prevent gains"),
        say("A 获益必定使 B 受损", "A can gain only at B’s expense"),
        say("双方都获益，还可能继续改善", "Both gain and further gains are possible"), unsure
      ], answer:2,
      reveal:[
        line("Megan Collins", say("两人各自的乘积都从 16 到 21。如果各拿五份和五份，乘积还能到 25。", "Each product rises from 16 to 21. With five of each both could reach 25.")),
        line("Eric", say("原来先把手里富余的换给对方就能有好处。", "So each can trade away some of what they have in abundance."))
      ],
      logic:say("双方各自效用提高构成帕累托改进。能改善一次，不代表已用尽所有互利机会。", "Improving both utilities is a Pareto improvement. One improvement need not exhaust all possible gains.")
    },
    {
      title:say("维修市场会回应吗？", "Will the other market respond?"), lab:storyCase("feedback", 2),
      opening:[line("Noah", say("换房后有人想换门，有人改成修门。换新需求上升，维修报价还能照旧算吗？", "Some tenants replace doors and others repair them. If replacement demand rises, can we keep the repair quote fixed?"))],
      context:say("换新与维修互为替代品。两个市场供给都向上倾斜。只有换新的需求首先增加，随后两边价格都能调整。", "Replacement and repair are substitutes. Both supplies slope up. Replacement demand rises first. Both prices can adjust."),
      question:say("换新变贵后，第二轮会发生什么？", "Once replacement gets dearer, what feedback follows?"),
      options:[
        say("维修需求上升，反过来又推高换新价格", "More repairs demanded, further lifting replacement prices"),
        say("维修需求下降，换新价格回落", "Less repair demand, lowering replacement prices"),
        say("维修价格必定不变", "Repair prices must stay fixed"), unsure
      ], answer:0,
      reveal:[
        line("Megan Collins", say("换新变贵，有些人转向维修。维修报价跟着涨，又有顾客重新考虑换新。", "Some turn to repairs as replacement gets dearer. Higher repair prices send some back.")),
        line("Noah", say("我把两个报价一起更新，再和只算换新时比较。", "I’ll update both quotes and compare with holding repairs fixed."))
      ],
      logic:say("替代品价格上涨会增加本品需求。工作台把联动强度设为零时，固定另一价格与联立求解才会在这次冲击下相同。", "A higher substitute price raises demand. With the link set to zero, holding the other price fixed and solving jointly agree for this shock.")
    },
    {
      title:say("两张价签差多少？", "How different are the quotes?"), lab:storyCase("framing", 0),
      opening:[line("Eric", say("首页写着 100 元，另一家写 120 元。我该马上选第一家吗？", "One headline says 100, the other 120. Should I choose the first now?"))],
      context:say("第一家另收必付服务费 20 元，第二家已含全部费用。服务、时间和风险相同。", "The first adds a mandatory fee of 20. The second includes all fees. Service, timing and risk match."),
      question:say("从选择第一家这件事能推出什么？", "What can we infer if someone chooses the first offer?"),
      options:[
        say("确实节省了 20 元", "They save 20"),
        say("总价相同，动机仍不确定", "Same total, motive uncertain"),
        say("已经证明出现认知偏误", "Cognitive bias is proven"), unsure
      ], answer:1,
      reveal:[
        line("Megan Collins", say("两份合同最后都是 120 元。我把必付项目放到同一行。", "Both contracts end at 120. I’ll put mandatory charges side by side.")),
        line("Eric", say("我也可能只是习惯找第一家。只看这一笔，猜不出我看没看到小字。", "I might simply know the first shop. One choice can’t tell you whether I read the fine print."))
      ],
      logic:say("总价一致时可研究呈现效应。要判断因果，还需控制其他差异并比较不同呈现下的选择。", "Equal totals let us study framing. To identify its effect, hold other factors fixed and compare choices across presentations.")
    },
    {
      title:say("有效的方案人人赞成吗？", "Would everyone accept an efficient plan?"), lab:storyCase("allocation", 2),
      opening:[line("Sophie White", say("有人建议把两种资源都按七三分，说这样就不会再有人想换。两家都愿意吗？", "Someone suggests splitting both goods seven to three because it leaves no further mutual gains. Would both households agree?"))],
      context:say("原来 A 有 (8,2)，B 有 (2,8)，各自效用 4。新方案 A 有 (7,7)，B 有 (3,3)，位于契约曲线上。", "Originally A holds (8,2) and B (2,8), giving each utility 4. A new point on the contract curve gives A (7,7) and B (3,3)."),
      question:say("这个有效配置相对原配置是帕累托改进吗？", "Is this efficient allocation a Pareto improvement over the original?"),
      options:[
        say("是，有效就必定改善", "Yes, efficiency guarantees improvement"),
        say("不是，B 的处境变差", "No, B loses"),
        say("是，A 增加的更多", "Yes, A gains more than B loses"), unsure
      ], answer:1,
      reveal:[
        line("Megan Collins", say("新方案下 A 的效用是 7，B 只有 3。B 可以拒绝。", "A reaches 7 but B gets just 3. B could refuse.")),
        line("Sophie White", say("那我们只确认双方同意的换房方案。维修也等验收后再付。", "We’ll confirm only the swap both want. Repairs will be paid after acceptance."))
      ],
      logic:say("效率描述还能不能在无人受损时改善。是否比原方案好要逐人比较，不能用一方的效用增量抵消另一方的损失。", "Efficiency asks whether another gain is possible without harm. Compare people individually with the starting point to test an improvement.")
    }
  ]
}
