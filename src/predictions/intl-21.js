import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("和 Anna 查看农场的外资合同和银行的付款日历，判断谁承担项目损失，哪种资金能按时付给海外债主。", "Examine the farm’s foreign financing and the bank’s payment calendar with Anna. Who bears losses and which funds can pay creditors on time?"),
  scenes:[
  {
    title:say("谁拿走多出来的钱？", "Who gets the upside?"), lab:internationalCase('intl-21', 0, 0),
    opening:[line("Olivia Green", say("海外伙伴愿意出一半的钱。他可以当债主，也可以当股东。收成特别好时，我更想保留增收。", "An overseas partner will fund half as a lender or shareholder. I’d like to keep more of a bumper harvest."))],
    context:say("双方各投 10,000 元。债务到期付 10,600，股权各分一半。项目可分配 24,000，之后可能再多 2,000。", "Each side puts in 10,000. Debt promises 10,600, equity splits proceeds equally. Distributable cash is 24,000 and could rise another 2,000."),
    question:say("只看这额外的 2,000，哪份合同让农场留下更多？", "Which contract lets the farm keep more of the extra 2,000?"),
    options:[
      say("股权，投资者承担风险", "Equity, since investors bear risk"),
      say("债务，固定偿付已能覆盖", "Debt, since the fixed claim is covered"),
      say("两者相同，初始出资相同", "Equal, since contributions match"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("债务下多收的 2,000 都归农场，股权下只能多收 1,000。我还想看看歉收时的合同。", "The farm keeps the extra 2,000 under debt and 1,000 under equity. Let’s check a poor harvest too."))],
    logic:say("债务足额偿付后，剩余现金归本地股东。股权把额外收益也分给外部投资者。", "Once debt is paid, local owners keep the residual. Equity shares additional gains with the external investor.")
  },
  {
    title:say("歉收后的清算", "A poor harvest"), lab:internationalCase('intl-21', 0, 2),
    opening:[line("Olivia Green", say("如果只剩 8,000，债主说合同上明明写着 10,600，这钱从哪来？", "With only 8,000 left, the lender points to the promised 10,600. Where would it come from?"))],
    context:say("同一项目只靠清算所得偿付，债权优先，无其他担保或追索。另比较双方各半的股权合同。", "Only liquidation proceeds are available. Debt ranks first with no guarantees or other recourse. Compare equal equity stakes."),
    question:say("两种合同下，外部投资者分别实际收到多少？", "What does the external investor actually receive under each contract?"),
    options:[
      say("债务 10,600，股权 4,000", "Debt 10,600, equity 4,000"),
      say("债务 4,000，股权 4,000", "Debt 4,000, equity 4,000"),
      say("债务 8,000，股权 4,000", "Debt 8,000, equity 4,000"), unsure
    ], answer:2,
    reveal:[line("Anna Taylor", say("债权人拿走全部清算款仍短 2,600。改成股权，两边各拿 4,000。", "The lender takes all proceeds and still falls 2,600 short. Under equity each side receives 4,000."))],
    logic:say("债务固定的是承诺额，实际收款还受可用资产约束。股权分担好坏两种状态的结果。", "Debt fixes the promise. Recovery is limited by available assets. Equity shares both good and bad outcomes.")
  },
  {
    title:say("银行有钱却付不出去？", "A bank with assets but no payment?"), lab:internationalCase('intl-21', 1, 0),
    opening:[line("Robert Taylor", say("银行有一大笔本币贷款资产，可今下午到期的是外币。能按总资产填可用资金吗？", "The bank owns a large domestic loan book but owes foreign currency this afternoon. Can I use total assets as cash?"))],
    context:say("到期 100 万外币元，立即可用 30 万，已落实续借 60 万。本币贷款今天不能变现或换汇。", "One million foreign units are due. Cash covers 300,000 and confirmed rollover covers 600,000. Local loans cannot be sold or converted today."),
    question:say("这份材料直接支持哪项诊断？", "What does this evidence establish?"),
    options:[
      say("存在外币流动性缺口，净值仍未知", "An FX liquidity gap, net worth unknown"),
      say("资产必然少于全部负债", "Assets must fall short of total liabilities"),
      say("有本币贷款资产就能按时付清", "Domestic loan holdings ensure timely payment"), unsure
    ], answer:0,
    reveal:[line("Anna Taylor", say("我按币种和到期日重排了表，今天还少 10 万外币元。贷款能收回多少得另查。", "Sorting by currency and maturity leaves a 100,000 shortfall today. Loan recovery is a separate question."))],
    logic:say("流动性看付款日能交付的资金。偿付能力还需要评估资产价值及全部负债。", "Liquidity concerns funds deliverable on the due date. Solvency also requires valuing assets and all obligations.")
  },
  {
    title:say("批准了多少，实际借了多少？", "Approved versus borrowed"), lab:internationalCase('intl-21', 1, 3),
    opening:[line("Michael Brown", say("续借缩到 20 万。互换额度批了 60 万，报表上能把整笔算成新增资本吗？", "Rollover fell to 200,000. A 600,000 swap line was approved. Can the whole line count as new capital?"))],
    context:say("另做压力测试。仍到期 100 万、可用 30 万外币元。互换只按缺口提款，到期要反向交割，忽略费用和估值。", "Separate stress test. One million due and 300,000 liquid. Draw only the remaining shortfall under a reversible swap. Ignore fees and valuation effects."),
    question:say("如何登记这次互换的直接影响？", "How should the swap be recorded?"),
    options:[
      say("实际用 60 万，资本增加 60 万", "Draw 600,000 and raise capital by 600,000"),
      say("实际用 50 万，缺口补齐，资本不增加", "Draw 500,000, close the gap, capital unchanged"),
      say("实际用 50 万，原有坏账一并消失", "Draw 500,000 and eliminate existing bad loans"), unsure
    ], answer:1,
    reveal:[line("Anna Taylor", say("只动用 50 万，余下 10 万还是额度。我给反向交割也标了日期。", "Only 500,000 is drawn. Another 100,000 remains available. I marked the reversal date too."))],
    logic:say("互换补充所需币种的流动性，同时产生归还义务。未用额度和借入现金都不能直接算作新增净资本。", "A swap supplies the needed currency with a return obligation. Neither unused capacity nor borrowed cash directly creates net capital.")
  }
  ]
}
