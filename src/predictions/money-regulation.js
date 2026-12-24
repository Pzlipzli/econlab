import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 Anna 审查资本和存款保障，分辨测算口径、真实损失以及公众和银行各自承担的风险。", "Review capital and deposit protection with Anna. Separate measurement changes from actual losses and trace who remains exposed."),
  scenes:[
  {
    title:say("资本没少，为什么报告亮灯？", "Why a warning with unchanged capital?"), lab:moneyCase("money-regulation", 0, 1),
    opening:[line("Robert Taylor", say("总资产还是一百万，股东也没撤资。可按新权重重算，报告上的颜色变了。", "Assets still total a million. Shareholders withdrew nothing. The report changed color after reweighting."))],
    context:say("教学规则规定资本至少为风险加权资产的 10%。资本 10 万，贷款 80 万，准备金 20 万权重为零。只把贷款权重从 100% 提至 150%。", "The exercise requires 10% capital against weighted assets. Capital is 10, loans 80 and zero-weight reserves 20. Only the loan weight rises from 100% to 150%."),
    question:say("哪种解释成立？", "Which explanation fits?"),
    options:[
      say("权重变化使账面损失增加 40 万", "Reweighting creates a book loss of 40"),
      say("总资产未变，合规状态不会变", "Unchanged assets preserve compliance"),
      say("加权分母升到 120 万，缺 2 万资本", "Weighted assets become 120, leaving a capital gap of 2"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("我把两份账核对过了，资产和权益没动。新的门槛要十二万资本，账上只有十万。", "The balance sheet did not change. The revised requirement is 12 against capital of 10."))],
    logic:say("风险权重改变监管分母。提高权重可能造成资本缺口，却不等于已经出现同额的资产损失。", "Risk weights change the regulatory denominator. A higher weight can create a capital shortfall without a corresponding realized loss.")
  },
  {
    title:say("达标了，还查项目吗？", "If capital passes, why inspect the projects?"), lab:moneyCase("money-regulation", 0, 0),
    opening:[line("David Carter", say("银行交了达标报告。几家开发商的贷款指向同一片地，议事会还需要补材料吗？", "The bank passed its capital test. Several loans depend on one development site. Do we need more records?"))],
    context:say("两家银行总资本和加权资产相同，甲行贷款分散，乙行集中投向同一区域。现有报表未列借款人之间的关联。", "Two banks have equal capital and weighted assets. A lends broadly and B is concentrated in one area. The reports omit borrower links."),
    question:say("要判断同一冲击会不会造成集中损失，先补什么？", "What would help assess simultaneous losses from one shock?"),
    options:[
      say("项目现金流、关联关系和共同担保", "Project cash flows, affiliations and shared guarantees"),
      say("只核一次相同的资本率", "Recalculate the same capital ratio"),
      say("统计存款账户数量", "Count deposit accounts"), unsure
    ], answer:0,
    reveal:[line("Anna Taylor", say("我把几家开发商的还款来源画到一起，发现它们都依赖同一个项目的销售进度。", "I mapped the developers’ repayment sources. All depend on sales at the same project."))],
    logic:say("相同资本率可以掩盖不同的共同风险。集中度检查关注多笔贷款是否会在同一事件中一起受损。", "Equal ratios can conceal common exposure. Concentration analysis asks whether several loans fail under one event.")
  },
  {
    title:say("分成两本存折，保障会翻倍吗？", "Does splitting accounts double protection?"), lab:moneyCase("money-regulation", 1, 0),
    opening:[line("Eric", say("我替朋友问问。把一笔钱拆成两个账户，银行万一出问题，能多保一点吗？", "I’m asking for a friend. Would two accounts protect more money if this bank failed?"))],
    context:say("本课假设同一人在同一家银行的合格存款合并保障，限额 5 万。朋友的两个合格账户分别有 4 万和 3 万。", "The exercise pools one person’s eligible deposits at one bank under a limit of 5. The two accounts hold 4 and 3 in the same units."),
    question:say("朋友若把两个账户合并，保障额怎样变化？", "What happens to coverage if the accounts are merged?"),
    options:[
      say("从 7 万降到 5 万", "Falls from 7 to 5"),
      say("仍为 5 万，另有 2 万未覆盖", "Stays at 5 with 2 uncovered"),
      say("两种方式都只保最大账户的 4 万", "Only the larger account’s 4 is protected either way"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("我先按存款人和银行归在一起，再套限额。换一本存折，合并口径没有变。", "I grouped by depositor and bank before applying the limit. A new passbook does not change that grouping."))],
    logic:say("保障取合格存款合计和限额的较小值。未覆盖金额仍可能从清算中收回一部分，不能直接认定为最终损失。", "Coverage is the smaller of eligible balances and the limit. Uncovered claims may have recoveries in liquidation, so their final loss is unknown.")
  },
  {
    title:say("有了保障，还需要监督吗？", "Is oversight still useful with insurance?"), lab:moneyCase("money-regulation", 1, 2),
    opening:[line("Robert Taylor", say("如果储户不用担心限额内的钱，银行还要接受项目检查吗？", "If depositors worry less about covered funds, should we still have loan inspections?"))],
    context:say("两家银行保障限额相同。一家只提供保障，另一家还有资本检查和责任追究。尚无风险选择的实际数据。", "Both banks have the same insurance limit. One adds capital checks and accountability. Actual risk choices have not been observed."),
    question:say("哪项能写进风险简报？", "Which statement belongs in the risk report?"),
    options:[
      say("有保障就不会再有贷款损失", "Insurance prevents loan losses"),
      say("只提供保障的银行必然会冒险", "The bank with only insurance must take risks"),
      say("保障可能弱化储户监督，其他约束能影响银行激励", "Coverage may reduce monitoring. Other checks can affect incentives"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("同样是七万元存款，两张表都保障五万。改变检查方式没有改变赔付上限，却改变了谁会追问贷款风险。", "Both tables protect 5 of 7. Oversight leaves the limit unchanged but changes who scrutinizes lending risk."))],
    logic:say("安全网影响损失分担，也可能影响监督动机。判断实际风险变化还要看资本约束、执行和行为证据。", "A safety net changes loss allocation and monitoring incentives. Actual risk changes require evidence on capital, enforcement and behavior.")
  }
  ]
}
