import {macroCase} from '../macroCases.js'
import {line,say,unsure} from './guidedText.js'

export const dynamics={
  goal:say("帮 Emily 跟踪利率公告之后的订单、通胀与产出，判断什么已经发生，什么仍是预测。", "Track orders, inflation and output with Emily. Separate observed changes from forecasts."),
  scenes:[
  {
    title:say("利率公布，订单就少了吗？", "Did orders fall on announcement?"), lab:macroCase("dynamics", 0, 3),
    opening:[line("Sarah Brown", say("昨天宣布调整利率。今天有人把原来预测的订单降幅写进了实绩栏。", "We announced a rate change yesterday. Someone put the forecast drop in orders into the results column."))],
    context:say("目前只有利率公告和上周的订单预测。银行还没汇总新合同，企业也没报本周订单。", "We have the rate notice and last week’s forecast. Neither new contracts nor this week’s orders have been compiled."),
    question:say("要判断传导是否已经发生，先补什么？", "What evidence would show whether transmission has begun?"),
    options:[
      say("按日期核对新报价和已确认的订单变更", "Dated quotes and confirmed order revisions"),
      say("把利率升幅直接当成订单降幅", "Use the rate increase as the decline in orders"),
      say("按预测生成更多模拟订单作为实绩", "Count simulated orders as actual outcomes"), unsure
    ], answer:0,
    reveal:[
      line("Emily Davis", say("我把公告放进决定栏，订单留空。先去银行核实谁的报价变了。", "I’ll record the decision and leave orders blank. First I’ll check who received a new quote."))
    ],
    logic:say("公告、借款条件和实际支出是不同环节。工作台的负需求冲击演示一种可能路径，不能作为订单实绩。", "Announcements, borrowing terms and spending are distinct. The negative demand shock illustrates one possible path, not measured orders.")
  },
  {
    title:say("两份合同，两种时间", "Two contracts, two clocks"), lab:macroCase("dynamics", 0, 2),
    opening:[line("James Anderson", say("新贷款从 6% 报到 7%，旧客户还有半年固定期。两家原先都准备扩建。", "New offers went from 6% to 7%. One old loan is fixed for six more months. Both firms planned expansions."))],
    context:say("旧借款人不用追加贷款，新借款人必须按现价申请。只比较当期利息支出的直接变化。", "The existing borrower needs no new credit. The new borrower needs a loan at today’s quote. Compare direct interest expenses this period."),
    question:say("两家会同时面对同样的成本变化吗？", "Do both face the same immediate cost change?"),
    options:[
      say("会，所有旧合同也立即改成 7%", "Yes, every contract resets to 7%"),
      say("不会，新融资先面对更高报价", "No, new borrowing faces the higher quote first"),
      say("不会，旧借款人先多付利息", "No, the existing borrower pays more first"), unsure
    ], answer:1,
    reveal:[
      line("Emily Davis", say("我把合同按重定价日分开。即使新单今天就变，旧单的现金流也可能晚些才变。", "I’ll sort contracts by reset date. New offers change now, older cash flows may change later."))
    ],
    logic:say("合同会延迟部分传导。工作台用一期与多期支出变化比较持续性，没有把半年换算成固定模型期数。", "Contracts can delay transmission. Compare one-period and persistent spending changes in the lab. Model periods do not stand for a specific loan term.")
  },
  {
    title:say("被推迟的扩建", "A postponed expansion"), lab:macroCase("dynamics", 0, 1),
    opening:[line("Laura Martin", say("一个客户推迟了扩建，另一个还在询价。维修订单没变。", "One customer postponed expansion. A second is still asking about prices. Repair orders are unchanged."))],
    context:say("试算里有一笔只持续一期的新增订单。第二期外来订单冲击归零，但预期沿用上期通胀，利率规则继续生效。", "In a separate trial, an extra order lasts one period. In period two the demand shock ends. Expectations inherit inflation and the rate rule still operates."),
    question:say("冲击结束后，哪种情况可能出现？", "What can happen after the shock ends?"),
    options:[
      say("通胀和产出都必须立刻回到原值", "Both inflation and output must revert immediately"),
      say("产出永远停留在第一期高点", "Output stays at its peak forever"),
      say("通胀仍偏高，产出暂时低于潜在水平", "Inflation remains high and output temporarily falls below potential"), unsure
    ], answer:2,
    reveal:[
      line("Emily Davis", say("我只登记那张确认延期的订单。再看模型，第一期产出是 102，第二期却降到约 99.71。", "I’ll record only the confirmed delay. In the separate model, output goes from 102 to about 99.71."))
    ],
    logic:say("需求冲击消失后，前期通胀仍会影响预期和实际利率，支出因此继续调整。", "After the demand shock ends, inherited inflation still affects expectations and real rates, so spending keeps adjusting.")
  },
  {
    title:say("恢复速度由谁决定？", "What sets the speed of recovery?"), lab:macroCase("dynamics", 2, 3),
    opening:[line("Sarah Brown", say("有人把第一期通胀画成一条慢慢掉回目标的线。换个利率规则还会这样吗？", "Someone drew inflation gently returning to target. Would another rate rule do that too?"))],
    context:say("一次成本冲击后再无新冲击。预期沿用上期通胀。比较两种规则，通胀超标时一种提高实际利率，另一种反而降低它。", "After a one-time cost shock, expected inflation follows last period’s inflation. Above target, one rule raises the real rate and another lowers it."),
    question:say("哪种规则可能放大原来的通胀偏离？", "Which rule can amplify the inflation gap?"),
    options:[
      say("提高实际利率，抑制支出", "Raising the real rate to restrain spending"),
      say("降低实际利率，刺激支出", "Lowering the real rate to stimulate spending"),
      say("只要冲击结束，两种都必定收敛", "Both must converge after the shock"), unsure
    ], answer:1,
    reveal:[
      line("Emily Davis", say("换成负反应，实际借款成本下降，需求又把通胀推高。原来那条回落路径有前提。", "With a negative response, real borrowing costs fall and demand pushes inflation higher. The original recovery depended on the rule."))
    ],
    logic:say("在这套预期与政策方程里，稳定偏离需要适当的负反馈。把反应调到零，再比较通胀路径。", "These equations require stabilizing feedback. Try a zero response and compare the inflation paths.")
  },
  {
    title:say("只看通胀排名吗？", "Rank policies by inflation alone?"), lab:macroCase("dynamics", 1, 2),
    opening:[line("Sarah Brown", say("两份预测都遇到相同的成本冲击。反应强的那份通胀低一些，可以直接说它更好吗？", "Both forecasts face the same cost shock. The stronger response lowers inflation more. Is it automatically better?"))],
    context:say("冲击为 1.75 个百分点。只提高政策对通胀的反应系数，潜在产出 100。", "The shock is 1.75 percentage points. Only the inflation response coefficient rises. Potential output is 100."),
    question:say("在第一期应该同时报告什么？", "What else belongs in the first-period comparison?"),
    options:[
      say("更低通胀伴随更大负产出缺口", "Lower inflation with a larger output shortfall"),
      say("通胀下降且产出正好回到 100", "Lower inflation with output exactly at 100"),
      say("更强反应消除了成本冲击本身", "The stronger rule removes the cost shock"), unsure
    ], answer:0,
    reveal:[
      line("Emily Davis", say("反应加强时，通胀从 3.5% 降到约 3.17%，产出也从 99.5 降到了约 98.83。", "Under the stronger rule, inflation falls from 3.5% to about 3.17%, and output from 99.5 to about 98.83."))
    ],
    logic:say("较强的实际利率反应通过压低需求来缓解通胀。评价方案还要说明如何权衡就业、产出与物价。", "Higher real rates ease inflation by restraining demand. Ranking policies also requires weighing employment, output and prices.")
  },
  {
    title:say("报价贵了，实际借款也贵吗？", "A higher quote, a higher real cost?"), lab:macroCase("dynamics", 2, 1),
    opening:[line("Alice", say("客户只看名义报价。我把他们预期的物价涨幅也问了出来。", "Clients watch the posted rate. I asked what inflation they expect too."))],
    context:say("两笔同期限贷款。甲名义 6%、预期通胀 2%，乙名义 7%、预期通胀 4%。用近似费雪关系。", "Two equal-term loans. A quotes 6% with 2% expected inflation. B quotes 7% with 4% expected inflation. Use the Fisher approximation."),
    question:say("哪笔事前实际利率较低？", "Which has the lower expected real borrowing rate?"),
    options:[
      say("甲，因为名义利率低", "A because the posted rate is lower"),
      say("一样，名义利率和通胀预期都上涨", "Equal because both rates and expectations rise"),
      say("乙，因为预期通胀上升得更多", "B because expected inflation rises more"), unsure
    ], answer:2,
    reveal:[
      line("Emily Davis", say("甲约 4%，乙约 3%。以后我会把两个利率放在同一张表里。", "A is about 4% and B about 3%. I’ll report both rates together."))
    ],
    logic:say("事前实际利率约等于名义利率减去同期限预期通胀。模型里下一期预期等于当期通胀，可切换两种利率核对。", "Subtract expected inflation over the loan term from the nominal rate. In the lab, next period’s expectation equals current inflation. Switch between both rates.")
  }
  ]
}
