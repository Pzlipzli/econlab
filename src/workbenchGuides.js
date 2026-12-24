import {corporateUnits} from './corporateUnits.js'
import {investmentUnits} from './investmentUnits.js'
import {internationalUnits} from './internationalUnits.js'
import {moneyUnits} from './moneyUnits.js'
import {microUnits} from './microUnits.js'
const topics={
 islm:{chart:['观察 IS、LM 与交点。改变条件后，比较当前曲线和初始对照，分别读出收入与利率。','Watch IS, LM and their intersection. Compare current curves with the baseline and read income and interest separately.'],controls:['先只改政府购买、税收、货币或投资中的一项，判断哪条曲线移动，再检查均衡结果。','Change just one of government purchases, taxes, money or investment. Predict which curve moves, then check equilibrium.']},
 data:{chart:['这里用生产记录、价格与数量对照、就业分类展示统计结果。先核对各项的单位和统计对象，再读总数或比率。','Read production records, price–quantity comparisons and employment categories. Check units and coverage before reading totals or rates.'],controls:['先改变学校收货份数，比较政府购买与库存；切到价格实验后，分别改变价格和产量；就业页则比较找到工作与停止求职。','Change school deliveries to compare government purchases and inventories. In the price experiment, vary price and quantity separately; in employment, compare finding work with leaving the labor force.']},
 income:{chart:['比较产出与分配、资金流向或储蓄投资。注意图中哪些量保持不变，哪些量由当前条件决定。','Compare production and distribution, funds or saving and investment. Notice what stays fixed and what changes with the conditions.'],controls:['一次只改变一个资源或支出条件，先预测产出、要素报酬或储蓄投资怎样变化，再与基准比较。','Change one resource or spending condition. Predict output, factor payments or saving and investment before comparing with the baseline.']},
 labor:{chart:['就业与失业之间的流动决定人数变化。把当前失业率、转移过程和长期状态分开观察。','Flows between employment and unemployment change the counts. Distinguish the current rate, transitions and the long-run state.'],controls:['改变找工作或离职的条件，再用播放或单步观察人数如何逐期变化。先比较流入与流出。','Change job-finding or separation conditions, then play or step through time. Compare inflows and outflows first.']},
 solow:{chart:['先读人均产出，再切到增长率。把同一年的读数和稳态分开，最后用投资与折旧的差距解释变化。','Compare output per worker and its growth rate in the same year. Check the steady state separately. Use the gap between investment and wear to explain the path.'],controls:['先看提高储蓄率，再分别试一次损失设备与每年折旧率上升。哪条路径会回到原来的产出水平？','Try higher saving, a one-time capital loss and higher annual depreciation. Which path returns to the old output level?']},
 technology:{chart:['观察人口、技术与研发条件下的增长路径；增长证据页还可核对增长来源与证据。注意每位劳动者和每有效劳动者的区别。','Explore growth under population, technology and research changes. The evidence experiment compares growth sources. Distinguish per-worker from per-effective-worker quantities.'],controls:['只改一项增长或研发条件，再逐年比较路径；切换实验时使用该实验自己的基准。','Change one growth or research condition and compare paths year by year. Each experiment uses its own baseline.']},
 fluctuations:{chart:['在总需求、总供给和经济波动的证据之间切换。比较产出与物价，并区分短期和长期。','Explore aggregate demand and supply and evidence on fluctuations. Compare output and prices, distinguishing the short and long run.'],controls:['选定需求或供给冲击，一次只改变一个条件，再观察短期结果与后续调整。','Choose a demand or supply shock, change one condition and compare the short-run result with subsequent adjustment.']},
 inflation:{chart:['分别观察供给关系、通胀与失业，以及预期带来的调整。读结果前先确认当前实验保持哪些条件不变。','Explore supply, inflation and unemployment, and adjustment through expectations. Check which conditions the experiment holds fixed.'],controls:['比较冲击或预期变化；需要观察过程时，使用播放、单步或时间滑条。不要把短期权衡当作永久关系。','Compare shocks or expectations. Use playback, stepping or the time slider for transitions. Do not treat a short-run trade-off as permanent.']},
 dynamics:{chart:['这里显示同一次冲击后多期产出、通胀和利率的路径。先选要观察的指标，再比较基准与当前方案。','Read multi-period paths of output, inflation and interest after a shock. Select a metric and compare the baseline with the current scenario.'],controls:['调整冲击或政策规则，再用播放、暂停、单步和期数滑条追踪变化。不同预设从各自注明的共同基准出发。','Adjust a shock or policy rule, then play, pause, step or use the period slider. Presets use their stated common baseline.']},
 consumption:{chart:['用表格比较收入、消费、储蓄和借贷。暂时收入、持续收入与借贷约束要分别比较，注意各期口径。','Compare income, consumption, saving and borrowing in the table. Separate temporary income, persistent income and borrowing constraints, checking each period.'],controls:['一次改变一个收入或借贷条件，比较当期与以后消费；再切换实验观察家庭行为怎样汇总为宏观结果。','Change one income or borrowing condition and compare consumption across periods. Other experiments aggregate household behavior into macro outcomes.']},
 investment:{chart:['比较资本成本与投资、融资约束、住房或库存。每个实验的金额、实物数量和存量流量口径都需要分开读。','Compare capital costs and investment, financing, housing or inventories. Keep money, physical units, stocks and flows distinct.'],controls:['改变一项成本、融资或销售预期，再看计划投资是否改变，以及资源或融资限制是否约束了它。','Change a cost, financing condition or sales expectation. Check both desired investment and any binding resource or financing limit.']},
 stabilization:{chart:['用时间线看冲击、决策、实施和生效的先后。后面的证据与承诺实验需要判断条件，不能只凭一个数值选政策。','Use the timeline to distinguish shocks, decisions, implementation and effects. Evidence and commitment experiments require judging conditions, not just one number.'],controls:['调整时滞并比较政策何时生效；证据页选择判断依据，再核对预测与制度条件是否支持结论。','Adjust lags and compare when policy takes effect. In the evidence experiment, select reasons and check whether forecasts and institutions support the conclusion.']}
}
for(const u of [...microUnits,...moneyUnits,...internationalUnits,...investmentUnits,...corporateUnits])topics[u.id]={chart:[u.bridge,u.bridge],controls:['改变一项参数，对照当前与初始状态。点击实验标签可切换图形与条件；基准与边界预设独立重置。','Change one parameter and compare the baseline. Each experiment has independent presets.']}
for(const u of microUnits){
 topics[u.id].controls=['点一个情形，在图中查看结果。用「并排比较」核对改变的条件，选一列返回图表继续试。','Choose a case and inspect the graph. Open Compare cases to check the inputs and select a column to keep exploring.']
}
topics['micro-strategy']={
 chart:['横轴是 Maya，纵轴是 George。点一家店的单独改量按钮，再看另一家是否也想改。两条最佳反应线的交点意味着什么？','Maya is on the horizontal axis and George on the vertical. Change one order alone. Does the other shop now want to move? What happens at the intersection?'],
 controls:['比较合计利润最高和互为最佳反应。换到发券后，试试费用从 0 变到 70，哪些格子仍能维持？','Compare max joint profit and mutual best replies. For coupons, raise the fee from 0 to 70. Which cells remain stable?']
}
export const guidedWorkbenchIds=Object.keys(topics)
export function workbenchGuideSteps(id,language='zh'){
 const pick=pair=>pair[language==='zh'?0:1],topic=topics[id]||topics.islm
 return [
  {selector:'.lab-steps nav',title:pick(['先选一个实验','Choose an experiment']),body:pick(['这里列出本章的实验。按顺序体验，或直接切换到想验证的问题；每个实验的条件与观察指标会随之更新。','These tabs list the chapter’s experiments. Follow them in order or choose a question; conditions and observations update with the experiment.'])},
  {selector:'.workbench-chart-region',title:pick(['先看结果区的口径','Read the results carefully']),body:pick(topic.chart)},
  {selector:'.workbench-parameter-region',title:pick(['改变一个条件，再做对照','Change one condition and compare']),body:pick(topic.controls)},
  {selector:'.workbench-right-tabs',title:pick(['解读与资料','Interpretation and references']),body:pick(['调节参数后，到「解读」核对结果。','Use Interpretation to check the results after adjusting a parameter.'])},
  {selector:'.workbench-right-scroll',title:pick(['从一般公式到当前数字','Connect the model to the numbers']),body:pick(['“解读”先显示一般公式，再把当前参数代入框内；下方说明求解思路。“理论推导”打开完整步骤，窗口内可以上下滚动。右侧还可以查看参考资料。','Interpretation shows the general model, the current numerical substitution and a short solution. Open Theory derivation for full scrollable steps; the other tab contains References.'])},
  {selector:'.module-tool-stack',title:pick(['随时切换阶段，随时重看引导','Switch stages or revisit the guide']),body:pick(['“阶段跳转”可以回故事或进入练习。以后打开右上方“设置”菜单，选择“引导”即可重看；完成或跳过后，本章工作台不会再自动弹出引导。','Use Stage navigation to revisit the story or try the exercises. Reopen this guide from Tutorials in the Settings menu. Completing or skipping it stops automatic prompts for this workbench.'])}
 ]
}
