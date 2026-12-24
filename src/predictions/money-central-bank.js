import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("陪 Emily 为三类请求分流，再判断一家央行能否同时拥有工具选择权并接受公众问责。", "Route three requests with Emily and test whether instrument discretion can coexist with public accountability."),
  scenes:[
  {
    title:say("两笔求助，送同一个窗口吗？", "Two requests for funds. One office?"), lab:moneyCase("money-central-bank", 0, 1),
    opening:[line("Michael Brown", say("有居民想借钱买房。另一家银行缺结算资金，两份申请都送到了货币局。", "A resident needs a mortgage and a bank needs settlement funds. Both requests arrived at the monetary authority."))],
    context:say("小镇中，商业银行经营居民信贷，货币局维护银行间结算账户，并负责货币发行业务。", "In this town commercial banks provide retail credit. The monetary authority operates settlement accounts and issues currency."),
    question:say("货币局收到两份申请后，应直接核查哪项业务？", "Which request should the monetary authority examine directly?"),
    options:[
      say("房屋按揭，金额大就属于货币发行", "The mortgage because large loans count as currency issuance"),
      say("银行间结算，先核对准备金和付款指令", "Interbank settlement, checking reserves and instructions"),
      say("两者都核准，因为都缺资金", "Approve both because both need funds"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("我把按揭申请转给了商业银行。另一份指令要核对的是付款行的准备金账户和收款行。", "I referred the mortgage to a commercial bank. The other request concerns the paying bank’s reserves and receiving bank."))],
    logic:say("先确认是哪两方的债权债务。居民贷款的信用审核与银行间最终结算需要不同权限和凭证。", "Identify the parties and the claims. Retail underwriting and final interbank settlement require different authority and records.")
  },
  {
    title:say("能替政府付款，就能批工程吗？", "Does processing payment authorize the project?"), lab:moneyCase("money-central-bank", 0, 2),
    opening:[line("David Carter", say("镇里想修桥。工程预算还在讨论，政府在你们这里有账户，能先把施工款划走吗？", "The town wants a bridge. Its budget is pending. Can you transfer payment now since you hold the government account?"))],
    context:say("小镇规定议事程序批准支出，货币局依授权办理结算。新融资需另行批准。", "The town council authorizes spending. The authority settles authorized instructions. New financing needs separate approval."),
    question:say("在没有预算授权时，账户关系能说明什么？", "What does the account relationship establish without budget approval?"),
    options:[
      say("开户已经授权任意工程支出", "The account authorizes any project spending"),
      say("货币局可以自行补足项目资金", "The authority may fund the shortfall on its own"),
      say("有结算渠道，仍须核验支出授权和资金来源", "A settlement channel exists. Authority and funding must still be verified"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("我在申请单上找到了账户号，却没找到议事会的批准记录，先把它退回预算窗口。", "I found an account number but no council approval. I returned the request to the budget office."))],
    logic:say("管理账户是执行职能。预算权决定可以支出什么，融资决定资金从何而来，三者不能互相替代。", "Account services execute payments. Budget authority specifies authorized spending. Financing identifies the funds. Each requires separate evidence.")
  },
  {
    title:say("目标由公众决定，还能自主操作吗？", "Can public goals coexist with discretion?"), lab:moneyCase("money-central-bank", 1, 0),
    opening:[line("Sarah Brown", say("议事会已定好物价目标。有人担心这样一来，我们连选择操作方式的余地都没有了。", "The council has set a price objective. Some colleagues worry that leaves us no room to choose operations."))],
    context:say("公共程序确定目标，政策团队可在授权范围内选择工具，定期公布理由和执行结果。", "Public procedures set the goal. The policy team selects authorized instruments and regularly reports reasons and results."),
    question:say("哪项描述最准确？", "Which description is most accurate?"),
    options:[
      say("目标受约束，工具选择有自主权，也承担问责", "The goal is fixed, tools are discretionary and decisions accountable"),
      say("公开报告意味着每次操作都由外部决定", "Reporting means outsiders choose every operation"),
      say("能自主选工具就能改写目标", "Choosing instruments allows rewriting the goal"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("文件里写明了目标和报告日期。工具清单里有几种可选操作，没有要求每次都等外部指定。", "The charter specifies the goal and reporting dates. The team may choose among instruments without waiting for outside instructions each time."))],
    logic:say("目标设定权、工具选择权和问责是不同维度。需要分别检查授权文件和实际决策流程。", "Goal setting, instrument choice and accountability are separate dimensions. Inspect the mandate and actual decisions for each.")
  },
  {
    title:say("只公布决定，能复核吗？", "Can a decision alone be reviewed?"), lab:moneyCase("money-central-bank", 1, 1),
    opening:[line("Robert Taylor", say("我收到的公告只有一句“维持当前操作”。贷款客户想知道，哪些情况会让下次判断改变？", "The notice just says operations are unchanged. Borrowers want to know what could change the next decision."))],
    context:say("目标期限和工具权限已知，公告没有说明数据依据、风险或下次评估时间。", "The target horizon and authority are known. The notice gives no supporting data, risks or review date."),
    question:say("哪项改动最能改善问责，同时保留工具自主权？", "What best improves accountability while retaining instrument discretion?"),
    options:[
      say("由每家申请贷款的企业表决利率", "Give loan applicants a vote on each rate"),
      say("公布关键证据、风险和复核安排", "Publish evidence, risks and the review schedule"),
      say("保证所有企业明天都能借到钱", "Promise every firm a loan tomorrow"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("我补上了这次依据的指标、可能偏离目标的风险和下次会议日期。客户可以拿下一份报告和它对照。", "I added the indicators behind the decision, risks to the target and the next meeting date. Readers can compare the next report."))],
    logic:say("公开依据使公众能核查行动与目标的关系。问责不要求转让日常操作权，也不能保证具体经济结果。", "Published reasons allow comparison of actions with goals. Oversight can preserve operational discretion without guaranteeing outcomes.")
  }
  ]
}
