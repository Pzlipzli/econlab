import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Emily 审查一份汇率承诺，追查不同制度下谁承担调整成本，再把贸易伙伴的反应写进就业方案。", "Audit a currency pledge with Emily. Trace who adjusts under different systems and bring the trading partner’s response into a jobs plan."),
  scenes:[
  {
    title:say("三条承诺能同时兑现吗？", "Can we keep all three promises?"), lab:internationalCase('intl-19', 0, 1),
    opening:[line("Emma Carter", say("店主想要汇价稳定，投资者想自由汇款，镇里还想单独降息保就业。", "Shopkeepers want stable quotes, investors want free transfers and the town wants its own rate cut for jobs."))],
    context:say("承诺严格固定汇率、资本自由流动和独立定息。国内外资产完全替代，可信平价下无预期贬值，国外利率不变。", "Assume a strict credible peg, free capital flows and independent rates. Assets are perfect substitutes with no expected depreciation. The foreign rate holds steady."),
    question:say("本地要持续维持较低利率，哪项判断成立？", "If local rates are kept lower, what follows?"),
    options:[
      say("可信固定汇率可以消除利差诱因", "A credible peg removes the incentive to chase yield"),
      say("只要储备较多就能永久维持三项", "Large reserves sustain all three indefinitely"),
      say("资本外流压力迫使至少一项让步", "Outflow pressure forces at least one concession"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("同样的兑回价格，国外利息更高。每轮外流都要有人拿外汇来守价。", "At the same conversion price, foreign interest pays more. Each round of outflows needs FX to defend parity."))],
    logic:say("不可能三角约束的是三项严格目标的持续兼容性。储备可以延缓调整，无法消除持续套利动机。", "The trilemma concerns sustained compatibility of three strict goals. Reserves can buy time while the incentive to move funds remains.")
  },
  {
    title:say("哪一栏可以签字？", "Which pledge can we sign?"), lab:internationalCase('intl-19', 0, 2),
    opening:[line("Sarah Brown", say("商户坚持要固定汇价，工坊坚持资本进出自由。国外加息时，我们还能只看本地就业吗？", "Merchants insist on a peg and workshops on free transfers. If foreign rates rise, can we set rates on jobs alone?"))],
    context:say("继续假定资产完全替代、平价可信且风险溢价为零。前两项承诺都不撤回。", "Keep perfect substitutes, a credible peg and no risk premium. Both commitments stand."),
    question:say("要维持这个组合，哪项调整符合约束？", "Which adjustment is consistent with these commitments?"),
    options:[
      say("本地利率跟随外部利率", "Local rates follow external rates"),
      say("按就业目标独立降息", "Cut rates independently for jobs"),
      say("暂停资本流出但仍称完全开放", "Block outflows while claiming full openness"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("我把利率一栏改成跟随国外。如果想独立降息，就得重新谈另外两个承诺。", "I’ve tied the rate to the external one. An independent cut requires revisiting the other commitments."))],
    logic:say("守住平价并开放资本往来会约束政策利率。允许浮动或限制资本流动能改变这个条件。", "A credible peg with free capital constrains policy rates. Floating or limiting mobility changes that condition.")
  },
  {
    title:say("旧档案里的黄金", "Gold in the archives"), lab:internationalCase('intl-19', 1, 1),
    opening:[line("Michael Brown", say("这份旧协议写着美元和黄金，另一页却只谈各国对美元的平价。我该怎么画结算图？", "One archive page mentions dollars and gold. Another lists national parities against the dollar. How should I draw the links?"))],
    context:say("历史档案来自布雷顿森林体系，包含储备中心、可调整平价与资本管制安排。", "The archive concerns Bretton Woods, with a reserve center, adjustable parities and capital controls."),
    question:say("哪种关系最符合当时的制度？", "Which arrangement fits the historical system?"),
    options:[
      say("各国纸币都由居民直接向美国兑金", "Residents redeemed every currency directly for US gold"),
      say("美元联系黄金，其他货币主要联系美元", "The dollar linked to gold, most others to the dollar"),
      say("所有汇价自由浮动，黄金只用于贸易", "All rates floated and gold served only trade"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("我把美元放在中间。维持对美元的平价和履行官方黄金兑换责任落在不同主体身上。", "I placed the dollar at the center. Maintaining dollar parities and official gold convertibility were different responsibilities."))],
    logic:say("储备中心的角色区别于传统金本位。资本管制和可调整平价为国内政策留出一定空间。", "The reserve center distinguished this system from classical gold parity. Controls and adjustable pegs left some domestic policy room.")
  },
  {
    title:say("进口少了就算好消息吗？", "Are fewer imports good news?"), lab:internationalCase('intl-19', 2, 0),
    opening:[line("Noah", say("外部融资难，议会想一起压缩开支。我这边已经有工人没班上了。", "Funding abroad is scarce. The council wants broad cuts, but some workers already have no shifts."))],
    context:say("本地需求不足，支出既买进口品也买本地产品。假设没有其他需求补上。", "Local demand is weak. Spending buys both imports and local goods. No other demand fills the gap."),
    question:say("全面削减开支最可能带来什么冲突？", "What conflict could broad spending cuts create?"),
    options:[
      say("进口下降，但本地就业也承压", "Imports fall while local jobs come under pressure"),
      say("进口下降必然使本地订单等额增加", "Lower imports guarantee equal new local orders"),
      say("削减开支只影响外部融资成本", "Cuts affect only foreign funding costs"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("进口清单短了，工坊的排班表也短了。两张表得一起交。", "The import list shrank and so did the shift roster. I’ll submit both."))],
    logic:say("减少总支出可能缓解外部压力并加重内部失业。改变支出的商品构成是另一条有条件的渠道。", "Expenditure reduction may ease external pressure and worsen unemployment. Switching the composition of spending offers another conditional channel.")
  },
  {
    title:say("邻镇也打算省钱", "The partner plans cuts too"), lab:internationalCase('intl-19', 2, 1),
    opening:[line("David Carter", say("我们打算靠出口缓一缓，可对方发来一份几乎一样的紧缩方案。", "We hoped exports would cushion the cuts. Our partner sent almost the same austerity plan."))],
    context:say("两地只彼此贸易，都有失业，双方均计划靠减少进口改善双边余额。", "The two economies trade only with each other. Both have unemployment and expect import cuts to improve their bilateral balances."),
    question:say("合并审查两份计划，哪一点最重要？", "What matters most in a joint review?"),
    options:[
      say("两地可以同时增加双边顺差", "Both bilateral surpluses can rise together"),
      say("对方削减进口与本地需求无关", "Their import cuts leave our demand unaffected"),
      say("对方少买就是本地少出口，要核对需求反馈", "Their import cuts reduce our exports. Check feedback"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("我把对方减少的进口填进我们的出口栏，原先指望的那部分订单就没了。", "I entered their import cuts as our export losses. The orders we were counting on vanished."))],
    logic:say("双边余额互为镜像。同时压缩需求可能相互放大失业，协调时应核对需求转移、融资与伙伴反应。", "Bilateral balances mirror each other. Simultaneous cuts can amplify unemployment. Coordination must consider demand switching, finance and partner responses.")
  }
  ]
}
