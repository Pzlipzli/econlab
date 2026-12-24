import {macroCase} from '../macroCases.js'
import {line,say,unsure} from './guidedText.js'

export const investment={
  goal:say("替 Laura 判断设备值得买、能买和已经形成资本分别需要什么证据。", "Help Laura separate desired investment, affordable purchases and additions to capital."),
  scenes:[
  {
    title:say("换台机器，产能一定扩大吗？", "Will a replacement expand capacity?"), lab:macroCase("investment", 0, 0),
    opening:[line("Ben Harris", say("诊断台又停机了。换一台能准时交单，可以写成扩建吗？", "The test bench failed again. A replacement would let us finish on time. Is this expansion?"))],
    context:say("旧台退出，新台的额定能力与旧台相同，故障更少。按同质设备台数核算。", "One old unit retires. Its replacement has the same rated capacity but breaks down less. Count comparable physical units."),
    question:say("哪项同时解释了设备记录和交单改善？", "Which statement fits both the equipment register and better delivery?"),
    options:[
      say("净增加一台，可靠性不影响实际产出", "The stock gains one unit and reliability is irrelevant"),
      say("有总投资，净台数不变，可用时间增加", "Gross investment occurs, net units stay flat and uptime improves"),
      say("没有净增加，所以没有发生投资", "There is no investment because net units stay flat"), unsure
    ], answer:1,
    reveal:[
      line("Laura Martin", say("我把报废和购入各记一行。停机时间另外跟踪。", "I’ll record the retirement and purchase separately and track downtime."))
    ],
    logic:say("总投资包括替换。工作台从总投资中扣除折旧得到净投资。可靠性效益另行评价。", "Gross investment includes replacement. Deduct depreciation for net investment. Evaluate reliability gains separately.")
  },
  {
    title:say("用自己的钱也有利息成本吗？", "Do own funds have an interest cost?"), lab:macroCase("investment", 0, 3),
    opening:[line("Alice Lee", say("报价 3,000 元。你用工坊存款买，利率变化还重要吗？", "The quote is $3,000. Do interest rates still matter if the workshop pays from savings?"))],
    context:say("试算中设备回报率 12%，折旧率 5%，可获得的实际利率从 5% 升到 8%。无风险差异，设备价格不变。", "In the model the return is 12%, depreciation is 5% and an alternative real rate rises from 5% to 8%. Risk is equal and equipment prices are fixed."),
    question:say("要保持原来的投资净激励，哪种变化足够？", "Which change preserves the original net incentive?"),
    options:[
      say("改用内部资金，回报不变", "Pay from savings at the same return"),
      say("只把回报提高到 13%", "Raise the return to 13%"),
      say("把回报提高到 15%", "Raise the return to 15%"), unsure
    ], answer:2,
    reveal:[
      line("Laura Martin", say("存款本来也能赚利息。放弃的收益多了三个百分点，新设备也得多赚三个点才打平这个变化。", "Deposits earn interest too. The extra three points forgone require three more points of return."))
    ],
    logic:say("比较边际回报与实际利率加折旧。自有资金也有机会成本。百分比是独立试算，不代表这份报价的真实回报。", "Compare marginal return with interest plus depreciation. Own funds carry an opportunity cost. The percentages are illustrative, separate from the quote.")
  },
  {
    title:say("没批贷款，还能下单吗？", "Can we order without a loan?"), lab:macroCase("investment", 1, 1),
    opening:[line("James Anderson", say("工坊存款 40,000，近期已安排 35,000。新贷款还没批。", "The workshop has $40,000 on deposit and $35,000 committed. The new loan is pending."))],
    context:say("设备已通过收益评估，需支付 3,000 元。另有一份 8,000 元的可选扩建计划。不能动用已安排资金。", "A worthwhile replacement costs $3,000. A separate optional expansion costs $8,000. Committed funds are unavailable."),
    question:say("单看付款能力，哪种说法成立？", "Considering payment capacity alone, what follows?"),
    options:[
      say("能买替换设备，扩建仍可能受限", "Replacement is feasible, expansion may be constrained"),
      say("没批贷款就不能投资", "No investment is feasible without a loan"),
      say("项目有收益就都能付款", "Both can be paid for because investment is profitable"), unsure
    ], answer:0,
    reveal:[
      line("Laura Martin", say("可用的 5,000 够这台机器。扩建我等融资确认，不把申请写进余额。", "The available $5,000 covers the machine. I won’t count an application as funds for expansion."))
    ],
    logic:say("可执行投资受资金和意愿中较小者限制。工作台放宽贷款上限，查看追加资金何时不再增加投资。", "Investment is capped by both desired purchases and available funds. Raise credit until further increases no longer change purchases.")
  },
  {
    title:say("库存多了，生意也更好吗？", "Does more inventory signal stronger business?"), lab:macroCase("investment", 3, 1),
    opening:[line("Ben Harris", say("新诊断台验收了。另一位客户却推迟检修，多留了 30 套配件。", "The new bench passed inspection. A customer postponed a repair, leaving 30 extra kits."))],
    context:say("支付设备款 3,000 元。配件已经生产，销售意外下降。目标库存与预期单价不变，企业下期想回到目标库存。", "Pay $3,000 for the bench. Parts are already produced when sales unexpectedly fall. Desired stock and expected prices are unchanged. The firm aims to restore target stock next period."),
    question:say("这批额外配件怎样影响本期和下期？", "What do the extra parts imply now and next period?"),
    options:[
      say("本期不算投资，下期必须增产", "No investment today and higher production next period"),
      say("本期存货投资增加，下期可能减产", "Inventory investment rises now and production may fall next period"),
      say("本期投资增加，证明企业主动扩张", "Higher investment proves deliberate expansion"), unsure
    ], answer:1,
    reveal:[
      line("Laura Martin", say("设备付完还剩 37,000 元。多出的配件先消化，我会调低下期备货计划。", "The equipment payment leaves $37,000. We’ll run down extra parts and cut planned production."))
    ],
    logic:say("存货投资包含非意愿积累。试算用另一组单位，比较生产、销售和目标库存如何决定下期计划。", "Inventory investment includes unintended accumulation. The lab uses separate quantities to link production, sales and next period’s plan.")
  },
  {
    title:say("成交的五套和在建的五套", "Five sold and five under construction"), lab:macroCase("investment", 2, 2),
    opening:[line("Lucy Miller", say("成交单有五套旧房，还有五套新房正在盖。你要按哪张单排安装？", "Five existing homes sold and five new ones are under construction. Which list should guide installation?"))],
    context:say("当前存量 100 套。旧房已过户，无拆除，新房下期才交付。住房需求今天上升。", "There are 100 homes. Resales have closed. No demolition occurs and new homes open next period. Demand rises today."),
    question:say("短期存量固定时，怎样理解价格和数量？", "With the short-run stock fixed, how can prices and quantities change?"),
    options:[
      say("转手让当前存量立即升到 105", "Resales immediately raise the stock to 105"),
      say("价格只能在新房交付后变动", "Prices cannot change before completion"),
      say("房价可先涨，交付后存量才升到 105", "Prices can rise first. Completion brings the stock to 105."), unsure
    ], answer:2,
    reveal:[
      line("Laura Martin", say("旧房换了主人。新增安装我按完工表排，不能用成交量代替新建量。", "The old homes changed owners. I’ll use completions to schedule new installations."))
    ],
    logic:say("先区分交易与建造。故事中五套在建已给定，工作台的新建计划随价格调整，下一期才形成存量。", "Separate turnover from construction. Five homes are already planned in the story. In the lab, prices affect planned construction, which adds to next period’s stock.")
  }
  ]
}
