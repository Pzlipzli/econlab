import {macroCase} from '../macroCases.js'
import {line,say,unsure} from './guidedText.js'

export const inflation={
  goal:say("替 Maya 判断合同里谁承担意外成本，再看全镇压低通胀的就业代价。", "Help Maya trace unexpected costs through a contract and compare the employment costs of disinflation."),
  scenes:[
  {
    title:say("报下季的价，该信哪张单？", "Which quote should guide next season?"), lab:macroCase("inflation", 0, 1),
    opening:[line("Alice Lee", say("本周原料锁在 4.5 元。按现有消息我估计下季 4.8 元，还没收到正式报价。", "Inputs are locked at $4.50 this week. I expect $4.80 next season, but there is no confirmed quote."))],
    context:say("Maya 今天要报下季的固定售价，材料届时采购。", "Maya must quote a fixed selling price today and purchase materials next season."),
    question:say("交付时判断有没有意外成本，应比较什么？", "At delivery, which comparison identifies a surprise cost?"),
    options:[
      say("实际成本和本周的 4.5 元", "Actual cost versus this week’s $4.50"),
      say("下季售价和本周成本", "Next season’s selling price versus today’s cost"),
      say("实际成本和签约时预期的 4.8 元", "Actual cost versus the $4.80 expected when signing"), unsure
    ], answer:2,
    reveal:[
      line("Maya", say("那我把 4.8 写在预算栏，旁边留一格等发票。", "I’ll put $4.80 in the budget and leave room for the invoice."))
    ],
    logic:say("意外是实现值相对事前预期的偏差。工作台把同一比较用于总体物价，商店的原料价不代表全镇物价。", "Surprises are deviations from prior expectations. The lab applies that comparison to the aggregate price level, separate from one input price.")
  },
  {
    title:say("合同里能提前消化涨价吗？", "Can prices adjust in advance?"), lab:macroCase("inflation", 0, 2),
    opening:[line("Nina Scott", say("每周 80 份，每份 12 元，签下后就按这个价交付。其他店也都知道物价要涨吗？", "Eighty meals a week at $12 each, fixed on signing. Did other shops anticipate higher prices too?"))],
    context:say("订单今天签约，以后交货。全镇试算中实际物价从 1 升到 1.2，所有店签约时已准确预期到 1.2，潜在产出固定。", "The order is signed today for future delivery. In the town model prices rise from 1 to 1.2, exactly as firms expected when signing. Potential output is fixed."),
    question:say("本章供给模型预测怎样的产出缺口？", "What output gap does the supply model predict?"),
    options:[
      say("零，报价时已计入物价变化", "Zero because pricing already reflects the change"),
      say("正缺口，物价上涨就会增产", "Positive because any price rise prompts expansion"),
      say("负缺口，预期提高必然压低产出", "Negative because higher expectations always reduce output"), unsure
    ], answer:0,
    reveal:[
      line("Maya", say("我按预期报了价，今天只记合同，不把下季的货款算进来。", "My quote already allows for expected costs. Today I record a contract, with no payment yet."))
    ],
    logic:say("短期供给方程看实际与预期物价之差。即使物价水平提高，二者相等时产出仍在潜在水平。", "Short-run supply depends on the gap between actual and expected prices. When they match, output stays at potential even at a higher price level.")
  },
  {
    title:say("临时换供应商", "A last-minute supplier change"), lab:macroCase("inflation", 1, 1),
    opening:[line("Henry Walker", say("原供应商停产了，替代原料要 6 元一份。那 80 份都签好了。", "Our supplier closed. Replacement inputs cost $6 per meal and all 80 meals are under contract."))],
    context:say("原预算 4.8 元，合同价固定为 12 元，其他成本不变。若类似意外普遍发生，试算时把它当成不利供给冲击。", "Budgeted cost was $4.80. The contract fixes price at $12 and other costs are unchanged. Model a widespread version as an adverse supply shock."),
    question:say("哪种解释与合同和全镇试算都相容？", "Which account fits both the contract and the town scenario?"),
    options:[
      say("旧单可自动提价，通胀只能来自需求", "Old orders reprice automatically and only demand causes inflation"),
      say("旧单利润收窄，失业率不变时通胀也可能上升", "Margins narrow and inflation can rise even at unchanged unemployment"),
      say("利润必然不变，通胀上升证明失业下降", "Margins stay flat and inflation proves unemployment fell"), unsure
    ], answer:1,
    reveal:[
      line("Maya", say("每份比预算多花 1.2 元，旧单先由我们承担。新单得重新报价。", "Each meal costs $1.20 more than planned. We absorb it on old orders and revisit new quotes."))
    ],
    logic:say("合同限制即时转嫁。若成本冲击广泛存在，它会抬高给定失业率下的通胀。", "Contracts limit immediate pass-through. A widespread cost shock can raise inflation at a given unemployment rate.")
  },
  {
    title:say("物价回落了吗？", "Have prices come down?"), lab:macroCase("inflation", 2, 0),
    opening:[line("Emily Davis", say("有人说通胀从 10% 降到 5%，同样的钱应该能买回原来的东西了。", "Inflation fell from 10% to 5%. Someone thinks the old shopping budget should be enough again."))],
    context:say("同一篮子起初值 100 元，第一年涨 10%，第二年涨 5%。", "The same basket starts at $100. Prices rise 10% in year one and 5% in year two."),
    question:say("第二年与第一年相比怎样？", "What happens in year two compared with year one?"),
    options:[
      say("价格下降 5%", "Prices fall by 5%"),
      say("价格保持在 110", "Prices stay at 110"),
      say("价格继续涨到 115.5，涨得更慢", "Prices rise more slowly to 115.5"), unsure
    ], answer:2,
    reveal:[
      line("Maya", say("第二年的 5% 是在 110 元上再涨。我得继续给采购留钱。", "The second rise is on top of $110. I still need a bigger purchasing budget."))
    ],
    logic:say("反通胀是通胀率下降。只要通胀率仍为正，价格水平继续上升。工作台改用从 6% 降到 2% 的路径。", "Disinflation means slower inflation. Prices keep rising while inflation stays positive. The lab uses a path from 6% to 2%.")
  },
  {
    title:say("同一个 6%，能看出原因吗？", "What explains 6% inflation?"), lab:macroCase("inflation", 1, 3),
    opening:[line("Emily Davis", say("全镇通胀 6%。有人说一定是招工太难。我们的成本单能排除这种解释吗？", "Town inflation is 6%. Some blame tight hiring. Can our invoices settle this?"))],
    context:say("预期通胀 4%，自然失业率 5%。失业率每低 1 个百分点，通胀高 1 个百分点。成本冲击另加。", "Expected inflation is 4% and natural unemployment is 5%. Each point below that adds one point to inflation. Cost shocks add separately."),
    question:say("哪些情形能解释观察值？", "Which cases can explain the observation?"),
    options:[
      say("失业率 3% 无冲击，或失业率 5% 加两点冲击", "Either 3% unemployment without a shock or 5% plus a two-point shock"),
      say("只能是失业率 3%", "Only 3% unemployment"),
      say("只能是两点成本冲击", "Only a two-point cost shock"), unsure
    ], answer:0,
    reveal:[
      line("Maya", say("一张成本单不能替全镇作证。我还得查招聘和预期调查。", "One invoice cannot settle it. We need hiring data and expectations surveys too."))
    ],
    logic:say("菲利普斯曲线把预期、失业缺口与冲击分开。单看通胀结果不能唯一识别三者。", "The Phillips curve separates expectations, labor slack and shocks. Inflation alone cannot identify all three.")
  },
  {
    title:say("相同的降温计划", "The same disinflation plan"), lab:macroCase("inflation", 2, 1),
    opening:[line("Eric", say("两份计划都在四年里把通胀从 6% 降到 2%。我的工作风险会一样吗？", "Both plans bring inflation from 6% to 2% over four years. Are the employment risks the same?"))],
    context:say("没有新增供给冲击。甲按去年通胀签约，乙从一开始就准确预期每年的计划。两者实际通胀路径相同。", "No new supply shocks occur. A uses last year’s inflation in contracts. B anticipates the path exactly. Realized inflation is identical."),
    question:say("按本章模型，哪项正确？", "Which result follows in this model?"),
    options:[
      say("两者的失业路径必然一样", "Unemployment paths must coincide"),
      say("乙的额外失业更少，物价路径相同", "B has less excess unemployment and the same price path"),
      say("乙的物价回到起点，甲的物价上涨", "Prices return to their starting level in B only"), unsure
    ], answer:1,
    reveal:[
      line("Maya", say("两份计划的价签一样。按旧涨幅签的合同却要经历更大的落差。", "Both price paths match. Contracts based on old inflation face larger surprises."))
    ],
    logic:say("给定实际通胀，较高的旧预期对应更大失业缺口。准确预见是对照假设，一句公告未必能改变预期。", "At fixed inflation, higher inherited expectations imply more unemployment. Perfect anticipation is a comparison case. An announcement alone may not secure it.")
  }
  ]
}
