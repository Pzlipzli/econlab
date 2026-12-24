import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 James 审一笔农场贷款。比较核验成本，判断签约前和到账后各需要什么证据。", "Review a farm loan with James. Compare verification costs and choose evidence before and after lending."),
  scenes:[
  {
    title:say("维修计划足够换来贷款吗？", "Is a repair plan enough for a loan?"), lab:moneyCase("money-intermediation", 1, 1),
    opening:[line("Olivia Green", say("温室水管又漏了。我能说明六千元花在哪儿，还没拿到维修报价，银行最想再确认什么？", "The greenhouse pipes leak again. I can explain the 6,000 request but have no repair quote. What else does the bank need?"))],
    context:say("申请尚未批准。几个申请人都愿意接受相同利率，银行看不到各家的真实还款能力。", "No loan has been approved. Several applicants accept the same rate. The bank cannot observe their true repayment capacity."),
    question:say("哪项行动最有助于识别签约前的风险？", "Which action best distinguishes risks before contracting?"),
    options:[
      say("按愿付利率最高者优先", "Favor the highest offered rate"),
      say("交叉核对报价、回款和现有负债", "Cross-check quotes, receipts and existing debts"),
      say("等钱用完再查看维修发票", "Wait for spending and check the invoice afterward"), unsure
    ], answer:1,
    reveal:[line("James Anderson", say("我把维修预算和未来几个月的回款排在一起，还要扣掉已有借款的还款额。", "I set repair costs against projected receipts and allowed for debt already due."))],
    logic:say("签约前，申请人比银行更了解自身风险。核验可减少逆向选择，愿意付高息本身不能证明稳健。", "Before signing, applicants know more about their risk. Screening helps reduce adverse selection. Willingness to pay high rates is weak evidence of safety.")
  },
  {
    title:say("几个人合查一份账才合算？", "How many people should share a review?"), lab:moneyCase("money-intermediation", 0, 2),
    opening:[line("Olivia Green", say("十位邻居想各查一次农场账本。如果只剩五六位愿意出资，还值得请人统一核验吗？", "Ten neighbors want to inspect the same books. If only five or six stay, should they still hire a shared reviewer?"))],
    context:say("核验质量相同。每人独立检查花 200，统一检查固定花 800，另收每人 50。", "Quality is identical. Separate checks cost 200 each. A common review costs 800 plus 50 per person."),
    question:say("哪种判断正确？", "Which comparison is correct?"),
    options:[
      say("五人时各查较省，六人时统一查较省", "Separate checks cost less at five, shared review at six"),
      say("两组都应该统一查，因为只做一次", "Both should share because it is done once"),
      say("人数越多，统一检查的人均成本越高", "Shared cost per person rises with the group"), unsure
    ], answer:0,
    reveal:[line("James Anderson", say("五人时统一查要 1,050，比各查多 50。六人时统一查要 1,100，比各查少 100。", "At five, shared review costs 1,050, or 50 extra. At six it costs 1,100, saving 100."))],
    logic:say("每增加一人，共享核验少花 150。人数足以覆盖固定开支后，规模经济才带来净节约。", "Each participant saves 150 before fixed costs. Economies of scale pay off only once savings cover the setup cost.")
  },
  {
    title:say("获批后，谁还承担风险？", "Who bears risk after approval?"), lab:moneyCase("money-intermediation", 1, 2),
    opening:[line("Anna Taylor", say("报价、销售合同和欠款都查过了。我批准给农场放款，能把贷后检查也一起签完吗？", "The quote, sales contracts and debts checked out. I approved the loan. Can we sign off the follow-up too?"))],
    context:say("银行向农场本行账户发放 6,000 元贷款。维修尚未开始，没有其他转账。", "The bank credits the farm’s account with a 6,000 loan. Work has not begun and there are no other transfers."),
    question:say("放款时可以确认什么？", "What is established at disbursement?"),
    options:[
      say("已经形成 6,000 的维修收入", "The repair firm earned 6,000"),
      say("银行已经赚到 6,000，风险结清", "The bank earned 6,000 and cleared the risk"),
      say("银行增加贷款资产与存款负债，实际用途仍待核实", "The bank adds a loan and a deposit liability. Actual use remains open"), unsure
    ], answer:2,
    reveal:[line("James Anderson", say("贷款和存款两栏各多了 6,000。维修商还没开工，我把用途复核留到了明天。", "Loans and deposits both rose 6,000. The contractor has not started, so I scheduled a follow-up tomorrow."))],
    logic:say("放款形成银行债权。事前筛选不消除放款后的隐藏行动，银行仍需监督合同执行。", "The bank now holds a claim. Screening does not remove hidden actions after disbursement. Contract performance still needs monitoring.")
  },
  {
    title:say("贷款明细能证明修好了吗？", "Does a loan statement prove the repair?"), lab:moneyCase("money-intermediation", 1, 3),
    opening:[line("Olivia Green", say("钱已到账，师傅还没来。隔壁有批种子打折，我能先用维修款垫一下吗？", "The money arrived but the plumber has not. Seeds are on sale next door. Could I use the repair loan for now?"))],
    context:say("合同限定资金用于维修。银行担心资金改投其他用途，但现在没有挪用证据。", "The contract restricts funds to repairs. The bank worries about diversion but has no evidence of it."),
    question:say("哪项核查最能回答这次担忧？", "Which check best addresses this concern?"),
    options:[
      say("重新查看去年的收入证明", "Recheck last year’s income"),
      say("完工后比对付款凭证、维修发票和现场设备", "Match payments, invoices and installed parts after the work"),
      say("只要还没开工，就记为违约", "Treat the wait for work as proof of default"), unsure
    ], answer:1,
    reveal:[line("James Anderson", say("我先把这次回访记为待核验。等维修完成，再把现场的零件和发票逐一核对。", "I marked the visit as pending. Once repairs are complete, I’ll match the parts to the invoice."))],
    logic:say("贷后监督针对实际行为。签约前的收入证明无法确认钱最后用到哪里，存在道德风险也不等于已经违规。", "Monitoring targets actual behavior. Old income records cannot establish use of funds. Misconduct still requires evidence.")
  }
  ]
}
