import {corporateCase} from '../corporateCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 Maya 审查扩债方案。比较添置烤箱和接下冒险订单时，企业、股东和债权人的得失。", "Review more borrowing with Maya. Compare what an oven investment and a risky order mean for the firm, its owners and its lenders."),
  scenes:[
  {
    title:say("再借两万，还划算吗？", "Is another 20,000 worth borrowing?"), lab:corporateCase('corp-16', 0, 0),
    opening:[line("Henry Walker", say("多借一笔能少交税，可供货商说周转不稳就得预付。停工和流失订单也要算进去吧？", "More borrowing saves tax, but suppliers may demand prepayment. Do we account for shutdowns and lost orders?"))],
    context:say("债务从 20,000 提到 40,000。独立估算中，税盾现值从 5,000 增至 10,000，预期停工等真实损失现值从 2,000 增至 8,000，其他条件相同。", "Debt rises from 20,000 to 40,000. Estimated tax shield value rises from 5,000 to 10,000 and expected disruption costs from 2,000 to 8,000 in present value. Other conditions hold."),
    question:say("现有税盾仍大于损失，这次加债是否提高企业价值？", "Benefits still exceed losses in total. Does this extra borrowing raise firm value?"),
    options:[
      say("提高，新方案仍有正的净收益", "Yes, the new plan has a positive net benefit"),
      say("降低，新增损失超过新增节税", "No, extra losses exceed extra tax savings"),
      say("不变，损失都只是股东和债主之间的转移", "No change, losses only redistribute claims"), unsure
    ], answer:1,
    reveal:[line("Maya", say("原方案净增值 3,000，新方案只剩 2,000。若停工损失减半，这笔增债又会变得有利。", "The original gain is 3,000 against 2,000 now. Halve disruption costs and the same increase in debt becomes attractive."))],
    logic:say("比较新旧方案的增量收益和增量成本。失去订单会减少可分配现金，债股之间单纯的回收变化则未必造成真实损失。", "Compare incremental benefits and costs. Lost orders consume real value. A shift in recovery between claims need not do so.")
  },
  {
    title:say("赚钱的烤箱为什么没人投？", "Why won’t anyone fund a profitable oven?"), lab:corporateCase('corp-16', 1, 0),
    opening:[line("Anna Taylor", say("新烤箱能多收回 1,500，只需股东今天出 1,000。银行愿意保留原合同，股东却不肯签。", "The oven adds 1,500 for an owner outlay of 1,000 today. The bank will keep the old terms. The owners hesitate."))],
    context:say("另一家店期末有现金 8,000，须先还旧债 10,000。若股东今天再出 1,000 买烤箱，期末多收 1,500。偿付顺序不变，无税、零贴现。", "A shop expects 8,000 at maturity against senior debt of 10,000. Owners can invest 1,000 in an oven today to add 1,500 at maturity. Priority is unchanged. Ignore taxes and discounting."),
    question:say("为什么企业净现值为正，股东仍可能拒绝？", "Why might shareholders reject a positive-NPV project?"),
    options:[
      say("旧债让烤箱产生的经营现金减少", "The old debt reduces cash produced by the oven"),
      say("项目产生的价值必须按出资比例平分", "Project gains are split by original contributions"),
      say("新增现金先补旧债，出资者拿不回成本", "Extra cash goes to old creditors, leaving owners out of pocket"), unsure
    ], answer:2,
    reveal:[line("Maya", say("总现金从 8,000 到 9,500，还是不够还旧债。债主多收 1,500，股东却得自己掏 1,000。", "Cash rises from 8,000 to 9,500, still below the debt. Creditors gain 1,500 while shareholders pay 1,000."))],
    logic:say("这叫债务悬置导致的投资不足。企业净增 500，股东净减 1,000。降低旧债可改变激励，即便烤箱性能没变。", "Debt overhang can cause underinvestment. Firm NPV is 500 but shareholders lose 1,000. Lower old debt can alter incentives without changing the oven.")
  },
  {
    title:say("换成冒险订单呢？", "What about a risky order?"), lab:corporateCase('corp-16', 2, 0),
    opening:[line("Noah", say("还有两个客户等我们回话，一个按固定价结算，另一个要看销量。银行和股东会看中同一份订单吗？", "One buyer offers a fixed payment. The other pays based on sales. Would the bank and the owners choose the same order?"))],
    context:say("独立项目旧债 8,000 优先。稳健订单必收 10,000，冒险订单一半概率收 18,000、一半为零。初始投入相同，股东有限责任，只比较期望现金。", "Senior debt is 8,000 in a separate case. The safe order pays 10,000. The gamble pays 18,000 or zero with equal probability. Same outlay, limited liability. Compare expected cash only."),
    question:say("换成冒险订单后，谁的期望回款上升？", "Whose expected payoff rises under the gamble?"),
    options:[
      say("只有股东", "Shareholders alone"),
      say("股东和债权人都上升", "Both shareholders and creditors"),
      say("只有债权人", "Creditors alone"), unsure
    ], answer:0,
    reveal:[line("Maya", say("稳单给股东 2,000。冒险时好年景拿 10,000，差年景拿零，平均 5,000。债主的平均回收却从 8,000 掉到 4,000。", "Owners get 2,000 safely. Gambling gives them 10,000 or zero, averaging 5,000. Lenders fall from 8,000 to 4,000 on average."))],
    logic:say("先在每个状态分配，再按概率加权。有限责任限制股东下行损失，风险转移可能令股东偏好总期望现金更低的项目。", "Allocate each outcome before averaging. Limited liability caps the downside to equity. Risk shifting can make a lower-total-payoff project attractive to shareholders.")
  },
  {
    title:say("合同该管到哪一步？", "How far should the contract reach?"), lab:corporateCase('corp-16', 3, 0),
    opening:[line("Anna Taylor", say("我们想约定设备用途、按季看账，还要留最低现金。你担心这些条款以后会卡住好订单。", "We want equipment-use limits, quarterly reports and a cash floor. You worry they may block good orders later."))],
    context:say("用途和经营记录可以核查。新条款限制贷款挪用，不改变旧债优先权，也不承诺补贴新投资。", "Use of funds and operating records can be checked. New terms restrict diversion, leave old debt priority intact and provide no investment subsidy."),
    question:say("这些条款对刚才两种冲突能起什么作用？", "How do these terms affect the two earlier conflicts?"),
    options:[
      say("自动让股东接受所有正净现值项目", "Owners automatically accept every positive-NPV project"),
      say("能限制换成冒险用途，旧债分走增量的问题仍在", "Can curb risk shifting while debt overhang remains"),
      say("只要定期披露，未来经营风险就由银行承担", "Reporting alone transfers future operating risk to the bank"), unsure
    ], answer:1,
    reveal:[line("Maya", say("你们可以查我把钱用在哪儿。但那台烤箱多赚的钱先还给谁，合同里一字没改。", "You can check where the money goes. The oven’s extra cash still goes to exactly the same creditors first."))],
    logic:say("债务契约能约束某些行为，也可能牺牲灵活性。若要改变投资不足的激励，还得讨论旧债重组和增量收益分配。", "Covenants can constrain behavior and reduce flexibility. Underinvestment may require renegotiating old claims and how new gains are shared.")
  }
  ]
}
