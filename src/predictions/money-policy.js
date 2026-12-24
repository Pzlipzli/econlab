import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("与 Emily 跟踪一次降息，从公告走到企业的报价和投资决定，判断要用什么证据评估政策效果。", "Follow a rate cut with Emily from announcement to company quotes and investment. Identify evidence needed to assess the policy."),
  scenes:[
  {
    title:say("公告写了降息，能写投资增加吗？", "Does a rate cut mean investment has risen?"), lab:moneyCase("money-policy", 2, 0),
    opening:[line("Sarah Brown", say("镇报等着我写标题。今天的隔夜利率下调了一点，能顺便写成“企业投资回升”吗？", "The paper wants a headline. Overnight rates fell a point today. Can I say business investment has recovered?"))],
    context:say("公告只确认政策工具利率下降 1 个百分点，通胀目标不变，尚无企业报价、贷款或订单数据。", "The announcement confirms a one-point policy rate cut with the inflation target unchanged. No business quotes, loans or orders are available."),
    question:say("哪条标题最符合现有证据？", "Which headline fits the evidence?"),
    options:[
      say("通胀目标下调，物价已经回落", "Inflation target falls and prices have declined"),
      say("企业贷款成本全面下降，投资回升", "Borrowing costs fall for every firm and investment recovers"),
      say("政策利率下调，企业反应仍待观察", "Policy rate cut, firm responses yet to be observed"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("我在第一栏填上新的政策决定，目标栏维持原值，把贷款报价和设备订单留给下一轮追踪。", "I entered the new decision and kept the target unchanged. Quotes and equipment orders await follow-up."))],
    logic:say("政策工具、最终目标与实现的结果是三个不同环节。公告只记录决策，传导需要后续证据。", "An instrument, its objective and the realized outcome are separate. An announcement records a decision. Transmission needs subsequent evidence.")
  },
  {
    title:say("同一次降息，谁拿到新报价？", "One rate cut, two loan quotes"), lab:moneyCase("money-policy", 1, 2),
    opening:[line("Robert Taylor", say("参考利率降了，银行却给两家客户报了不同利率。你能帮我看是哪项条件在变吗？", "The benchmark fell, but the bank quoted two different rates. Which condition changed?"))],
    context:say("两家新贷款原来都是参考 5% 加 2 点。参考降到 4%，甲的附加不变，乙的附加升到 3 点。", "Both new loans started at a 5% benchmark plus two points. The benchmark falls to 4%. A’s spread holds and B’s rises to three."),
    question:say("哪家相对原来承担更低的合同利率？", "Whose quoted borrowing rate falls from its original level?"),
    options:[
      say("两家都低一个百分点", "Both fall one point"),
      say("只有甲，乙的附加抵消了降幅", "Only A. B’s wider spread offsets the cut"),
      say("只有乙，附加越高越受益", "Only B because a larger spread helps"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("我在报价单上分开写了两栏。甲从 7% 降到 6%，乙仍为 7%。", "I split the quote into its components. A drops from 7% to 6%. B stays at 7%."))],
    logic:say("贷款报价还包括融资附加。要观察降息怎样传到企业，应核对参考利率、附加和重定价条款。", "Quotes include a spread. Trace policy through the benchmark, the spread and the contract’s repricing date.")
  },
  {
    title:say("利息能付，设备就能买吗？", "Does covering interest secure the equipment?"), lab:moneyCase("money-policy", 1, 3),
    opening:[line("Noah", say("报价降到 6%，一年能多留一百元。银行还要我补担保，设备商今天就等我签字。", "The quote fell to 6%, saving 100 a year. The bank still needs collateral. The supplier wants a signature today."))],
    context:say("试算借款 10,000，其他成本后有 650 可付利息。原报价 7%，新报价 6%，贷款额度尚未获批，本金回收另行评估。", "A proposed 10,000 loan has 650 available for interest after other costs. The quote falls from 7% to 6%. Credit is pending and principal recovery is a separate question."),
    question:say("哪一项已经能确认？", "What is already established?"),
    options:[
      say("利息余量转正，但仍可能拿不到贷款", "The interest margin turns positive but funding may be unavailable"),
      say("项目已实现 50 元净利润", "The project has earned 50 in net profit"),
      say("额度未批说明降息对付息压力没有影响", "Pending approval means the cut has no effect on interest capacity"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("账面试算从差五十变成多五十。可银行的额度栏还是空的，设备订单也没签。", "The projection changes from 50 short to 50 spare. The credit line is blank and the order remains unsigned."))],
    logic:say("支付利息的能力改善与资金实际可得是不同条件。还需确认担保、额度和本金能否收回。", "Improved interest coverage and access to funds are separate conditions. Check collateral, approval and recovery of principal.")
  },
  {
    title:say("同样的通胀，规则会建议同一利率吗？", "Same inflation, same suggested rate?"), lab:moneyCase("money-policy", 0, 1),
    opening:[line("Sarah Brown", say("两个季度的通胀都是 3%。有个同事说规则利率也应该完全相同，我想再核对产出情况。", "Inflation was 3% in both quarters. A colleague expects the same rule rate. I want to check output."))],
    context:say("参考规则为 i=2+π+0.5(π−2)+0.5x，数值按百分点代入。产出缺口 x 从 −2 变为 +2，其他条件不变。", "The reference rule is i=2+π+0.5(π−2)+0.5x, in percentage points. The output gap x moves from −2 to +2. Other inputs hold."),
    question:say("规则建议怎样变化？", "How does the prescription change?"),
    options:[
      say("仍为 4.5%，通胀没变", "Stays at 4.5% because inflation is unchanged"),
      say("从 4.5% 升到 6.5%，实际决定还需核对", "Rises from 4.5% to 6.5%. The actual decision needs checking"),
      say("从 4.5% 升到 8.5%，实际利率必然跟随", "Rises from 4.5% to 8.5% with guaranteed implementation"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("产出缺口那一项从减一变成加一。两张参考单相差两个百分点，我另附了真正的会议决定。", "The output contribution changed from minus one to plus one. The worksheets differ by two points. I attached the actual decision separately."))],
    logic:say("规则把两个目标偏差按系数组合。算出的建议值是比较基准，不能当作实际决策或因果效果。", "The rule weights deviations from objectives. Its suggestion is a benchmark. Observed decisions and causal effects require separate evidence.")
  },
  {
    title:say("支付习惯变了，还能照旧盯货币量吗？", "Do new payments change the case for money targeting?"), lab:moneyCase("money-policy", 3, 1),
    opening:[line("Sarah Brown", say("越来越多人用即时支付，持有同样余额能周转更多次。明年的政策说明还能照抄旧关系吗？", "Instant payments let balances turn over more often. Can next year’s policy statement keep the old relationship?"))],
    context:say("原计划用货币增速预测名义支出，依赖流速稳定。近期流速明显变化。另一个方案是公布通胀目标与预测。", "The previous plan used money growth to forecast nominal spending under stable velocity. Velocity has changed sharply. An alternative announces inflation targets and forecasts."),
    question:say("哪项建议有依据？", "Which recommendation is justified?"),
    options:[
      say("只要货币增速相同，支出增速一定相同", "The same money growth guarantees the same spending growth"),
      say("改用通胀目标就能消除所有政策时滞", "Inflation targeting eliminates all policy lags"),
      say("重估货币和支出的关系，再核对通胀目标所需的预测与问责条件", "Reassess the spending link and examine forecasts and accountability for inflation targeting"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("我把旧流速代回去试了一次，推算支出与新数据对不上。换成通胀目标，也还得交代预期、风险和复核日期。", "The old velocity assumption missed spending in the new data. An inflation target also requires forecasts, risks and a review date."))],
    logic:say("流速变化削弱原数量关系的预测力。评价两种政策框架要检查各自依赖的条件，不能只比较承诺名称。", "Changing velocity weakens the old forecast. Evaluate each framework by the conditions it relies on and the evidence for them.")
  }
  ]
}
