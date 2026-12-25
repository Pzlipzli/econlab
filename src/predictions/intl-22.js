import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("替 Anna 做一轮外债压力测试。先看贬值打到谁的净值，再比较续借中断后救助与展期留下的义务。", "Run an external debt stress test with Anna. Trace currency losses, then compare obligations after rescue lending and deferral."),
  scenes:[
  {
    title:say("机器没少，净值会变吗？", "Same machines, different net worth?"), lab:internationalCase('intl-22', 0, 1),
    opening:[line("Noah", say("工坊的机器一台没少，贷款合同也没改。银行为什么还要我重做资产表？", "Our machines are still here and the loan contract hasn’t changed. Why does the bank want a new balance sheet?"))],
    context:say("独立企业持有 100,000 本币元资产，欠 40,000 外币元，无外币资产。E 从 1.2 升至 1.8 本币元/外币元。", "A firm has 100,000 in home assets and owes 40,000 foreign units with no foreign assets. E rises from 1.2 to 1.8 home units per foreign unit."),
    question:say("只考虑折算，哪个项目会改变？", "Considering translation alone, what changes?"),
    options:[
      say("外币本金增加，净值不动", "Foreign principal rises, net worth unchanged"),
      say("外币本金不变，净值上升", "Foreign principal unchanged, net worth rises"),
      say("外币本金不变，净值下降", "Foreign principal unchanged, net worth falls"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("同一笔外债折成本币从 48,000 涨到 72,000。机器估值没变，净值却少了 24,000。", "The same debt rises from 48,000 to 72,000 in home units. Machines keep their value but net worth falls by 24,000."))],
    logic:say("本币贬值提高外币净负债的本币价值。企业即使没有新增借款也可能受损。", "Depreciation raises the domestic value of net foreign-currency liabilities. A firm can lose net worth without borrowing more.")
  },
  {
    title:say("还没签的出口合同", "An unsigned export order"), lab:internationalCase('intl-22', 0, 3),
    opening:[line("Olivia Green", say("我也欠 40,000 外币元。有一笔同样大的出口订单正在谈，银行说还不能算完全匹配。", "I also owe 40,000 foreign units. I’m negotiating an export of the same size. The bank won’t count it as a full match yet."))],
    context:say("比较两家企业，外债相同。甲已持有同币种存款 40,000，乙只有未签订单。E 从 1.2 升至 1.8，其余资产不变。", "Both owe the same debt. A already holds 40,000 in matching deposits. B has only an unsigned order. E rises from 1.2 to 1.8. Other assets stay fixed."),
    question:say("谁能抵消这次直接的净值折算损失？", "Who offsets this direct translation loss?"),
    options:[
      say("只有甲", "Only A"),
      say("两家都能", "Both firms"),
      say("两家都不能", "Neither firm"), unsure
    ], answer:0,
    reveal:[line("Anna Taylor", say("甲的存款和债务折算后都多了 24,000。乙还没有可以重估的那笔资产。", "A’s deposit and debt both gain 24,000 in home value. B has no such asset to revalue."))],
    logic:say("比较同一企业前后的净值变化。等额同币种资产能抵消折算风险，未来订单仍有成交和收款风险。", "Compare each firm’s change in net worth. Matched assets offset translation risk. A prospective order still faces execution and collection risk.")
  },
  {
    title:say("续借窗口关闭了", "The rollover window closes"), lab:internationalCase('intl-22', 1, 1),
    opening:[line("Emily Davis", say("现在看全镇的到期日历。债主突然不续借了，可我们出口一直多于进口。", "Now check the town’s payment calendar. Lenders stopped rolling debt over even though exports exceed imports."))],
    context:say("单位为万外币元。出口收款 40、必要进口 20、可用储备 20、本期到期外债 60。原续借额度 30 现降至零，无其他来源。", "In units of 10,000 foreign currency, exports yield 40, essential imports cost 20, reserves are 20 and debt due is 60. The rollover line falls from 30 to zero. No other funds."),
    question:say("为何贸易顺差仍可能伴随支付困难？", "Why can a trade surplus coexist with payment trouble?"),
    options:[
      say("出口收入可以同时付进口和全额外债", "Gross exports can pay both imports and all debt"),
      say("净出口加可用储备仍小于到期额", "Net exports plus reserves fall short of maturities"),
      say("撤回额度让到期本金增加了 30", "Withdrawal adds 30 to principal due"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("进口付完后还剩 20，加储备只有 40。到期仍是 60，少的是可用资金。", "After imports, 20 remains. With reserves that makes 40. The bill is still 60. Available funding fell."))],
    logic:say("续借骤停切断融资来源，短期到期额可以超过当期净外汇收入与储备之和。", "A sudden stop cuts refinancing. Short maturities can exceed current net foreign receipts plus reserves.")
  },
  {
    title:say("两份救急方案", "Two emergency proposals"), lab:internationalCase('intl-22', 1, 2),
    opening:[line("David Carter", say("有一份方案借新钱，另一份请原债主晚点收。两张表底下都写着缺口清零。", "One offer lends us new money. The other asks existing lenders to wait. Both show a zero gap."))],
    context:say("可用 40，到期 60。甲新增救助贷款 20，乙将本金 20 推迟一期，不减免，均忽略利息。", "Resources are 40 against 60 due. A provides a new rescue loan of 20. B defers 20 of principal by one period without forgiveness. Ignore interest."),
    question:say("本期结束后，两案的剩余义务有何不同？", "How do the remaining obligations differ?"),
    options:[
      say("甲和乙都免去 20 本金", "Both forgive 20 of principal"),
      say("甲留旧债，乙留新债", "A leaves old debt and B new debt"),
      say("甲留新债，乙留延期的旧债", "A leaves new debt and B deferred old debt"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("甲偿清原来的 60，要还新借的 20。乙今天只付 40，另外 20 还在旧合同里。", "A pays the original 60 but owes 20 on a new loan. B pays 40 today and leaves 20 on the old contract."))],
    logic:say("新增融资增加可用资金，展期降低本期待付额。两者都能解燃眉之急，也都留下未来义务。", "New lending adds resources. Deferral lowers current maturities. Both solve a timing problem and leave future obligations.")
  },
  {
    title:say("能撤下风险提示了吗？", "Can we remove the warning?"), lab:internationalCase('intl-22', 1, 3),
    opening:[line("Robert Taylor", say("同意展期后，这期一笔都不欠了。报告里能写外债已经可持续吗？", "After deferral there are no arrears this period. Can we call the debt sustainable?"))],
    context:say("本期的 20 已展期，下期还会有其他到期款。未来出口和融资条件尚未确认。", "The deferred 20 joins other future maturities. Future export receipts and credit terms are unknown."),
    question:say("哪项检查最能支持下一步判断？", "Which check best supports the next judgment?"),
    options:[
      say("按期比较可得外汇和全部偿付，并测试出口下降", "Compare FX resources and all payments by date under export stress"),
      say("只确认本期缺口是否为零", "Check only whether today’s gap is zero"),
      say("把展期本金从未来义务中删除", "Remove deferred principal from future obligations"), unsure
    ], answer:0,
    reveal:[line("Anna Taylor", say("我把 20 移到下期，又做了一张出口下滑的表。那笔钱还得找来源。", "I moved 20 into next period and added a weaker export scenario. We still need a source of payment."))],
    logic:say("短期流动性改善无法单独证明长期可持续性。单期工作台只能核算当期缺口和留给未来的义务。", "Short-term liquidity relief cannot establish sustainability. A one-period model tracks today’s gap and obligations carried forward.")
  }
  ]
}
