import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Emily 给镇议会做两套政策试算。把同一笔采购和同一次货币扩张分别放到浮动与固定汇率下。", "Help Emily brief the council. Try the same spending increase and monetary expansion under both floating and fixed exchange rates."),
  scenes:[
  {
    title:say("预算案少了哪一栏？", "What’s missing from the budget?"), lab:internationalCase('mf', 0, 0),
    opening:[line("David Carter", say("镇里想加采购，工坊等着排班。有人已经把新增订单全算成新增产出了。", "The council plans new purchases. Workshops are scheduling shifts and counting every order as new output."))],
    context:say("小型开放经济，短期价格固定、有闲置产能。资本自由流动，无风险溢价，汇率预期静态。世界利率 5%，原产出 100。", "Small open economy, sticky prices and spare capacity. Capital moves freely, with no risk premium and static exchange expectations. The world rate is 5% and output starts at 100."),
    question:say("要判断增购能否带动总产出，还要先确认什么？", "What else must we know to predict aggregate output?"),
    options:[
      say("各工坊怎样分摊订单", "How workshops divide the order"),
      say("央行要不要维持固定汇率", "Whether the central bank defends a peg"),
      say("政府采购涉及几家供应商", "How many suppliers win contracts"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("我把预算表分成两栏。左边让汇价动，右边由央行守住报价。", "I split the brief into a floating quote and a quote defended by the central bank."))],
    logic:say("严格蒙代尔–弗莱明模型中，国内利率受世界利率约束。汇率制度决定货币余额能否独立设定。", "In this strict Mundell–Fleming model the world rate pins down local interest. The regime determines whether money balances can be set independently.")
  },
  {
    title:say("订单满了，全镇也更忙吗？", "More orders, more town output?"), lab:internationalCase('mf', 0, 1),
    opening:[line("Noah", say("镇里的采购指数加了 10。我能排满班，但给海外卖货的同行也能吗？", "Town purchases rise by 10 index points. My shifts are full. What about the exporters?"))],
    context:say("浮动汇率，实际货币余额固定。世界利率不变，货币需求随产出上升。本币升值会压低净出口，E 为本币/外币。", "Under a float, real money and the world rate stay fixed. Money demand rises with output. Home appreciation reduces net exports. E is home currency per foreign unit."),
    question:say("在利率等于世界利率的均衡中，采购增加如何被吸收？", "At the world interest rate, how is extra spending absorbed?"),
    options:[
      say("产出增加，E 不变", "Output rises, E stays fixed"),
      say("产出增加，E 上升", "Output and E both rise"),
      say("产出不变，E 下降挤出净出口", "Output holds, E falls and displaces net exports"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("汇价从 1 降到 0.75，净出口少了 10。工坊多做的订单没有变成全镇的净增量。", "E falls from 1 to 0.75. Net exports lose 10, offsetting the workshop’s extra business."))],
    logic:say("给定利率和实际货币余额，货币市场把产出钉在 100。升值使净出口减少，正好抵消新增采购。", "With interest and real money fixed, the money market pins output at 100. Appreciation cuts net exports enough to offset spending.")
  },
  {
    title:say("换成增加货币会怎样？", "What if we expand money instead?"), lab:internationalCase('mf', 0, 2),
    opening:[line("Sarah Brown", say("先撤回采购案。我想单看货币余额提高到 120，会不会也只是换一批人接单？", "Set the spending proposal aside. If real balances rise to 120, will orders simply change hands again?"))],
    context:say("从产出和货币余额均为 100、E=1 重来。仍浮动，世界利率固定，货币需求随收入增加，本币贬值提高净出口。", "Restart from output and real balances of 100 and E = 1. Under a float the world rate is fixed, money demand rises with income and depreciation lifts net exports."),
    question:say("新增余额怎样在两个市场同时被吸收？", "How can both markets absorb the extra balances?"),
    options:[
      say("E 上升拉动净出口，收入增加带动货币需求", "E rises, exports net of imports grow and income lifts money demand"),
      say("E 下降压低净出口，收入随之下降", "E falls, reducing net exports and income"),
      say("国内利率长期低于世界利率，产出不动", "Local rates stay below world rates with output fixed"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("试算里 E 到 1.5，产出到 120。贸易订单多了，交易需要的钱也多了。", "E reaches 1.5 and output 120. More trade orders raise transaction needs."))],
    logic:say("完全资本流动限制持续利差。浮动汇率下，货币扩张通过本币贬值推动净出口和产出。", "Perfect capital mobility limits persistent interest gaps. Under a float expansion works through depreciation, net exports and output.")
  },
  {
    title:say("把汇价钉在 1", "Holding the quote at one"), lab:internationalCase('mf', 0, 4),
    opening:[line("Michael Brown", say("如果必须守住 1，我能把货币余额一直留在 120 吗？财政那张单又会怎样？", "If I must defend one, can I keep money at 120? What happens to the spending proposal?"))],
    context:say("两案独立，均从 100 起步。固定 E=1，储备充足，利率跟随国外。货币市场要求余额等于产出，商品市场产出等于 100 加新增采购。", "Each plan starts at 100. E is pegged at one with ample reserves and rates tied abroad. Money balances must equal output. At the peg, output equals 100 plus new purchases."),
    question:say("只计划增币到 120 和只增购 10，最终余额分别怎样？", "What balances survive a planned rise to 120 alone versus spending 10 more alone?"),
    options:[
      say("120 和 100，按原计划不变", "120 and 100, both as planned"),
      say("100 和 110，随守汇干预调整", "100 and 110 after intervention"),
      say("120 和 110，两案都能扩张", "120 and 110, both expansionary"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("单独增币后，卖汇回收了多放的钱。只增购时恰好相反，要买汇补足交易需求。", "After money expansion, FX sales withdraw the excess. With extra purchases we buy FX to accommodate transaction demand."))],
    logic:say("守住平价需要货币供给配合。在这些假设下，财政扩张能增产，独立货币扩张会被干预抵消。", "Defending parity makes money endogenous. Under these assumptions fiscal expansion raises output and intervention offsets independent monetary expansion.")
  },
  {
    title:say("能照搬到隔壁吗？", "Can our neighbor use the same forecast?"), lab:internationalCase('mf', 1, 1),
    opening:[line("David Carter", say("隔壁也打算增购，可他们跨境转钱要审批，借款还得另付风险补偿。", "Our neighbor also plans purchases, but transfers need approval and lenders demand a risk premium."))],
    context:say("邻地仍有闲置产能且价格短期固定。跨境资金受限，风险溢价大小未知。", "The neighboring economy has spare capacity and sticky prices. Capital flows are restricted and the risk premium is unknown."),
    question:say("哪一步首先需要重新论证？", "Which step needs fresh justification first?"),
    options:[
      say("政府购买会进入商品需求", "Public purchases enter demand"),
      say("闲置产能允许增加生产", "Spare capacity allows production to rise"),
      say("直接用世界利率替代本地利率", "Substituting the world rate for the local rate"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("我会把利差和资本流动补进模型，再决定原来的挤出幅度还能不能用。", "I’ll model the interest spread and capital flows before reusing our estimate of crowding out."))],
    logic:say("资本限制或风险溢价会削弱利率相等的依据。无法沿用原推导也不意味着结论必然反转。", "Controls or a risk premium weaken the case for equal rates. Losing that assumption does not establish the opposite result.")
  }
  ]
}
