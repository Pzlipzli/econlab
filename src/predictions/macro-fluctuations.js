import {macroCase} from '../macroCases.js'
import {line,say,unsure} from './guidedText.js'

export const fluctuations={
  goal:say("帮 Maya 找出订单减少和成本上涨的区别，再判断恢复排班需要哪些条件。", "Help Maya distinguish a loss of orders from rising costs and decide when to restore shifts."),
  scenes:[
  {
    title:say("少了二十份订单，明天还烤多少？", "Twenty orders canceled. What should we bake?"), lab:macroCase("fluctuations", 0, 1),
    opening:[line("Henry Walker", say("会议取消了二十份。明天是拆掉一台烤箱，还是只调排班？", "The conference cut twenty meals. Should we remove an oven or change tomorrow’s shift?"))],
    context:say("订单从 100 份降至 80 份，售价已定，早餐不能储存，设备和人员都在。", "Orders fall from 100 to 80. Prices are fixed, meals cannot be stored, and equipment and staff are available."),
    question:say("哪份计划能同时解释生产和闲置？", "Which plan explains both production and idle resources?"),
    options:[
      say("生产与产能都降到 80", "Both output and capacity fall to 80"),
      say("按 80 份生产，保留原有产能", "Produce 80 and retain existing capacity"),
      say("保持生产 100，降价处理剩货", "Produce 100 and discount leftovers"), unsure
    ], answer:1,
    reveal:[
      line("Maya", say("我取消了加做的那一盘。要是客户改口，烤箱还接得下。", "I dropped the extra tray. The oven can still handle it if the client calls back."))
    ],
    logic:say("需求减少可以让实际产出暂时低于潜在产出。工作台的固定价格试算用全镇支出指数模拟这一渠道。", "Lower demand can temporarily put output below potential. The lab tests this channel with fixed prices and a town spending index.")
  },
  {
    title:say("工资照发，工时还会少吗？", "Same pay, fewer hours?"), lab:macroCase("fluctuations", 0, 2),
    opening:[line("Eric", say("订单少了，我的排班和这周工资是不是一起减？", "With fewer orders, will my shifts and pay both fall?"))],
    context:say("本周正常工资已约定，额外班次尚未承诺。生产可在正常工时内完成。", "Regular weekly pay is contracted. Extra shifts are unconfirmed. Regular hours can cover all orders."),
    question:say("什么变化最可能先出现在记录里？", "What is likely to appear in the records first?"),
    options:[
      say("额外工时减少，正常工资照付", "Fewer extra hours with regular pay intact"),
      say("正常工资按订单跌幅同比下调", "Regular pay falls in proportion to orders"),
      say("工资没变，实际产出也不能变", "Flat pay means flat output"), unsure
    ], answer:0,
    reveal:[
      line("Maya", say("我照付实发 800 元，代扣 200 元。周末的加班先取消。", "I’ll pay $800 net and withhold $200 as agreed. We can drop weekend overtime."))
    ],
    logic:say("合同让某些价格或工资短期内难调整。企业可能先调工时和产量。工作台只展示支出到产出的渠道。", "Contracts slow some wage or price changes. Hours and production can adjust first. The lab isolates the spending and output channel.")
  },
  {
    title:say("另一张利润变薄的账单", "A second squeeze on margins"), lab:macroCase("fluctuations", 1, 1),
    opening:[line("Alice Lee", say("另一个方案里订单没少，原料每份却贵了 1.5 元。也该去找新顾客吗？", "In the other plan orders held up but inputs cost $1.50 more per meal. Should we look for new customers too?"))],
    context:say("旧合同锁定售价和交付量。对照全镇时，假设成本上升会推高短期报价，名义支出不变。", "Existing contracts fix price and quantity. For the town comparison, assume higher costs raise short-run prices at fixed nominal spending."),
    question:say("店内旧单和全镇试算分别有什么变化？", "What happens to existing orders and to modeled town output?"),
    options:[
      say("每份利润不变，全镇产出增加", "Unit margins stay flat and town output rises"),
      say("旧单自动提价，全镇产出不变", "Contracts reprice and town output stays flat"),
      say("每份利润下降，全镇实际产出下降", "Unit margins narrow and real town output falls"), unsure
    ], answer:2,
    reveal:[
      line("Maya", say("旧单我得自己承担多出的成本。新单若都提价，同一笔预算就买不了原来的数量。", "I absorb the cost on old orders. If everyone raises new prices, the same budget buys less."))
    ],
    logic:say("固定售价下先损失利润。全镇模型允许短期价格上移，支出不变时实际需求量下降。两者的定价假设不同。", "Fixed contracts compress margins. In the town model the short-run price rises, reducing quantity demanded at the same spending. The pricing assumptions differ.")
  },
  {
    title:say("能把价格和产量一起拉回来吗？", "Can both price and output recover?"), lab:macroCase("fluctuations", 1, 2),
    opening:[line("Henry Walker", say("会议订单回来，烤箱就能恢复满负荷。要是原料还贵，镇上的采购计划也能照旧吗？", "The conference is back and the oven can run at capacity. Can the town keep its old buying plan if inputs remain expensive?"))],
    context:say("试算中潜在产出 100，短期价格由 1 升至 1.1。政府希望增加总支出，维持 100 的实际产出。", "Potential output is 100 and the short-run price rises from 1 to 1.1. Policymakers want spending to sustain output at 100."),
    question:say("哪项是这次稳定产出的代价？", "What comes with stabilizing output this way?"),
    options:[
      say("总支出不变也足够", "No spending change is needed"),
      say("名义支出要增加，物价仍高于原来", "Nominal spending must rise and prices remain higher"),
      say("总支出增加能让价格回到 1", "Higher spending returns the price to 1"), unsure
    ], answer:1,
    reveal:[
      line("Maya", say("原来 100 元能买到的东西，现在要花 110 元。多花这十元只把数量补了回来。", "What cost $100 now takes $110. That extra ten restores the quantity."))
    ],
    logic:say("在水平短期供给曲线下，支出扩张可以填补产出缺口，却不能直接消除成本冲击。", "With horizontal short-run supply, higher spending can close the output gap while leaving the cost shock in place.")
  },
  {
    title:say("产出在涨，为什么还难找工作？", "Output is growing. Why are jobs scarce?"), lab:macroCase("fluctuations", 2, 1),
    opening:[line("Emily Davis", say("简报说产出增长 1%。有人想据此写上「失业率下降」。", "Output grew 1%. Someone wants the headline to say unemployment fell."))],
    context:say("采用本章经验关系。趋势增长 3%，增长每低于趋势 2 个百分点，失业率上升 1 个百分点。起点为 5%。", "Use the chapter’s illustrative relation. Trend growth is 3%. Every two points below trend raises unemployment one point. It starts at 5%."),
    question:say("按这个关系，应当怎样判断？", "Which reading follows from this relationship?"),
    options:[
      say("失业率升至 6%，增长仍低于趋势", "It rises to 6% because growth trails trend"),
      say("失业率降到 4%，因为产出增加", "It falls to 4% because output grew"),
      say("只要没有负增长就维持 5%", "It stays at 5% until growth turns negative"), unsure
    ], answer:0,
    reveal:[
      line("Maya", say("我也在多做一点，可还用不着把加班排回来。", "I’m producing a little more and still don’t need to bring back overtime."))
    ],
    logic:say("奥肯关系比较实际增长与趋势增长。这里的系数是示例，不能由一家店的排班反推全镇失业率。", "Okun’s relationship compares growth with trend. The coefficient is illustrative. One shop’s hours cannot identify the town unemployment rate.")
  }
  ]
}
