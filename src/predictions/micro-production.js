import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const production = {
  goal:say("替面包房评估加人和换设备的效果，再比较短期接单与长期扩产。", "Test staffing and equipment choices before deciding on tomorrow’s orders and future capacity."),
  scenes:[
    {
      title:say("再请一个人烤面包？", "Another baker for the morning?"), lab:storyCase("production", 2),
      opening:[line("Maya", say("早班已经有三个人。再请一位，明早能多接二十份吗？", "Three people are on the early shift. Can one more help us take twenty extra orders?"))],
      context:say("烤箱和四小时班次固定。两人能做 70 份，三人 90 份，四人 100 份。", "With the same oven and four-hour shift, two make 70, three make 90 and four make 100."),
      question:say("从第三人到第四人，产量和新增贡献怎么变？", "From the third to the fourth hire, what happens to output and the extra contribution?"),
      options:[
        say("总量下降，新增贡献下降", "Both fall"),
        say("总量上升，新增贡献上升", "Both rise"),
        say("总量上升，新增贡献下降", "Output rises, extra contribution falls"), unsure
      ], answer:2,
      reveal:[
        line("Henry Walker", say("第三人多做了 20 份，第四人只能再做 10 份，烤箱前排起队了。", "The third added 20. The fourth adds just 10. There’s a queue for the oven.")),
        line("Maya", say("多接十份还有把握，二十份就不能照前一人的速度估了。", "Ten more is feasible. I can’t promise twenty based on the last hire."))
      ],
      logic:say("固定设备时劳动边际产量递减，只要增量为正，总产量仍上升。", "With fixed equipment the marginal product of labor falls. Total output still rises while the increment is positive.")
    },
    {
      title:say("烤箱换大以后", "A bigger oven"), lab:storyCase("production", 3),
      opening:[line("Eric", say("换了大烤箱，三个人就能做 135 份。是不是新人越多，每人就越能干？", "With a bigger oven three of us could make 135. Does each new hire add more now?"))],
      context:say("原设备三人做 90 份。升级把每种人数的产量都乘以 1.5。", "The old oven gives 90 with three people. The upgrade multiplies output by 1.5 at every staffing level."),
      question:say("怎样检查升级后劳动边际产量是否仍递减？", "How can we test diminishing marginal product after the upgrade?"),
      options:[
        say("固定新设备，比较连续增员的增量", "Compare successive hires on the new oven"),
        say("旧设备两人与新设备四人比", "Compare two on the old oven with four on the new"),
        say("只看升级后总量是否更高", "Check only whether output rose"), unsure
      ], answer:0,
      reveal:[
        line("Henry Walker", say("新设备下，两人做 105 份，三人 135 份，四人 150 份。", "With the new oven, two make 105, three 135 and four 150.")),
        line("Eric", say("第三人多做 30 份，第四人多做 15 份。等烤箱的事还在。", "The third adds 30 and the fourth 15. We still wait for oven space."))
      ],
      logic:say("换设备提高了生产能力。判断劳动边际产量时必须固定设备，规模报酬则要同比改变所有投入。", "Better equipment raises capacity. Hold it fixed to measure marginal product. Returns to scale require varying all inputs proportionally.")
    },
    {
      title:say("下个月的设备租约", "Next month’s lease"), lab:storyCase("inputs", 1),
      opening:[line("Noah", say("可以把设备按时段租给你。夜班工价要翻倍，你想照旧排人吗？", "You can rent machine time. Night wages will double. Would you keep the same staffing mix?"))],
      context:say("长期要做 80 份。劳动和设备可替换，产量为两者乘积开方再乘 20。工价从 40 涨到 80，设备租金仍是 80。", "Long-run target 80. Output is 20 times the square root of (labor × equipment). Wages rise from 40 to 80. Rent stays at 80."),
      question:say("最低成本组合会怎么变？", "How does the least-cost mix change?"),
      options:[
        say("两种投入一起削减", "Cut both inputs"),
        say("减少劳动，增加设备", "Use less labor and more equipment"),
        say("只减少劳动，设备不动", "Cut labor alone"), unsure
      ], answer:1,
      reveal:[
        line("Henry Walker", say("原来大约用 5.66 单位劳动和 2.83 单位设备。现在各用 4 单位也能交货。", "We used about 5.66 labor units and 2.83 machine units. Four of each now meets the target.")),
        line("Noah", say("我先按四个设备时段报价，等你确认再签。", "I’ll quote four machine slots and wait for approval."))
      ],
      logic:say("目标产量固定意味着投入乘积固定。劳动相对变贵，替代劳动要同时补上设备。", "Fixed output fixes the product of inputs. More expensive labor can be replaced by adding equipment.")
    },
    {
      title:say("两张报价同时变了", "Two revised quotes"), lab:storyCase("inputs", 3),
      opening:[line("Maya", say("假如下个月租金也翻倍，用机器替人还划算吗？", "If rent doubles too, should we still replace people with machines?"))],
      context:say("都从工价 40、租金 80 的原计划出发，目标 80 份。新报价为 80 和 160。技术不变。", "Start from wages of 40 and rent of 80. The quotes become 80 and 160. Technology and the target of 80 are unchanged."),
      question:say("原来成本最低的投入组合会怎样？", "What happens to the original least-cost plan?"),
      options:[
        say("偏向设备，成本不变", "More equipment, same cost"),
        say("偏向劳动，成本翻倍", "More labor, double cost"),
        say("组合不变，成本翻倍", "Same mix, double cost"), unsure
      ], answer:2,
      reveal:[
        line("Henry Walker", say("不管选哪套能交货的方案，账单都是原来两倍，排序没变。", "Every feasible plan now costs twice as much. Their ranking stays the same.")),
        line("Maya", say("那明早仍排三个人。新租约先留在方案里。", "Three people tomorrow, then. We’ll keep the lease as a proposal."))
      ],
      logic:say("相对价格决定替换方向。两价同比变化不会改变最低成本组合，只会按比例改变成本。", "Substitution follows relative prices. Scaling both prices leaves the minimizing mix intact and scales its cost.")
    }
  ]
}
