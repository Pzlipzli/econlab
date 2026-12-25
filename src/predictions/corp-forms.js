import {corporateCase} from '../corporateCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 Noah 给校舍维修项目选合作方式。先看合同能追索谁，再决定新股东怎样加入、经理怎样花钱。", "Help Noah set up a school repair venture. Trace who can be pursued, how owners can change and who can authorize spending."),
  scenes:[
  {
    title:say("维修合同该由谁签？", "Who should sign the repair contract?"), lab:corporateCase('corp-forms', 0, 0),
    opening:[line("Laura Martin", say("学校愿意把一整年的活交给我们。我可以出资，但家里的应急钱也要押进去吗？", "The school offered a year of work. I can invest, but is my emergency fund on the line too?"))],
    context:say("拟议项目借款 30,000 元，若清算只剩 20,000 元。比较两份合同。独资业主承担剩余义务，公司普通股东享有限责任且没有另签担保。个人另有 15,000 元。", "Suppose a venture owing 30,000 has 20,000 left at liquidation. A sole owner covers unpaid debts. Ordinary shareholders have limited liability and give no separate guarantee. Personal assets are 15,000."),
    question:say("在这两种安排下，个人出资之外的财产会怎样？", "Which arrangement exposes personal assets beyond the investment?"),
    options:[
      say("两种都要补足差额", "Both require a personal top-up"),
      say("只有独资业主需要额外付款", "Only the sole owner pays extra"),
      say("两种都只损失原投入", "Both losses stop at the original stake"), unsure
    ], answer:1,
    reveal:[line("Noah", say("同样一套工具卖了 20,000。独资合同还得找我要 10,000，公司合同下债主就少收这笔钱。", "The same tools fetch 20,000. As sole owner I owe another 10,000. Under the corporate terms the lender absorbs that shortfall."))],
    logic:say("先分配项目资产，再看谁承诺补足缺口。有限责任限制额外追索，已经投进公司的本金仍可能全部损失。", "Allocate project assets first, then check who covers any gap. Limited liability restricts further claims. The original investment can still be lost.")
  },
  {
    title:say("申请表最后一页", "The last page of the application"), lab:corporateCase('corp-forms', 0, 1),
    opening:[line("Alice", say("公司做借款人没变。银行请你在最后一页再签一次，这回写的是你自己的名字。", "The company remains the borrower. The last page asks you to sign again, this time in your own name."))],
    context:say("沿用 30,000 元欠款和 20,000 元项目资产。新增个人担保覆盖全部未偿部分，个人有 15,000 元可供追索。忽略清算费用。", "Keep debt of 30,000 and project assets of 20,000. A personal guarantee now covers the entire unpaid balance, with 15,000 available personally. Ignore liquidation costs."),
    question:say("只改变这页合同，哪项会改变？", "What changes solely because of that signature?"),
    options:[
      say("项目本身的清算价值增加", "The venture gains liquidation value"),
      say("股东原有股份恢复价值", "The shareholder’s original stake regains value"),
      say("债权人可以从个人处收回差额", "The lender can recover the shortfall personally"), unsure
    ], answer:2,
    reveal:[line("Noah", say("项目仍只能还 20,000。签了这页，我还要另付 10,000，手里的股份还是没有剩余价值。", "The venture still pays only 20,000. Signing makes me pay another 10,000, with nothing left for my shares."))],
    logic:say("担保增加偿债来源，不改变项目本身的资产。若个人财产不足，即使承诺全额担保也可能出现未收回款。", "A guarantee adds a source of repayment without changing project assets. Even a full promise may leave a loss if personal resources run out.")
  },
  {
    title:say("股东退出，工具跟谁走？", "If an owner leaves, who keeps the tools?"), lab:corporateCase('corp-forms', 1, 0),
    opening:[line("Lucy Miller", say("你们想再找人出资。我得知道，老股东退出时，是卖股份还是让店里拿钱赎回？", "You want another investor. Will an outgoing owner sell shares to the newcomer or ask the shop to buy them back?"))],
    context:say("公司持有全部维修工具。按拟议规则，新投资者直接向退出股东付款购买其股份，公司不发行新股，也不回购。", "The company owns the tools. Under the proposed terms a newcomer pays an outgoing shareholder directly for existing shares. The company neither issues nor buys shares."),
    question:say("签完转让协议，哪项直接改变？", "What changes directly after the transfer?"),
    options:[
      say("持股人改变，公司可用资金不变", "Ownership changes, company cash stays the same"),
      say("公司获得一笔新增投资款", "The company raises new cash"),
      say("公司必须交出等值维修工具", "The company must surrender tools of equal value"), unsure
    ], answer:0,
    reveal:[line("Noah", say("收款的是原股东。工具明天还能照常带去学校，但我们还得另外筹开工的钱。", "The departing owner gets the money. We can still take the tools to school tomorrow, but we still need start-up funds."))],
    logic:say("份额可以转手，企业继续持有资产。要为公司筹资，还得区分股东之间的交易和公司发行新股。", "Shares can change hands while the company keeps its assets. Raising funds requires distinguishing a resale from a new issue.")
  },
  {
    title:say("两张六千元的采购单", "Two orders for 6,000"), lab:corporateCase('corp-forms', 1, 1),
    opening:[line("Laura Martin", say("采购经理按件拿奖金。他把同一批机器拆成两张单，打算自己验收。", "Our buyer earns a bonus per item. He split one equipment order into two and wants to sign off on delivery himself."))],
    context:say("同一采购项目总额超过 10,000 元须事前审批并由使用者验收。两张单各 6,000 元，同一供应商。还没付款。", "Purchases above 10,000 per project require prior approval and acceptance by the users. Both 6,000 orders are with one supplier. No payment has been made."),
    question:say("怎样同时处理审批要求和奖励带来的偏差？", "Which response addresses both approval and incentive problems?"),
    options:[
      say("按单分别批准，仍由采购经理验收", "Approve separately and let the buyer inspect"),
      say("合并报批，让使用者核对数量和质量", "Submit together and have users check quantity and quality"),
      say("只取消奖金，两单直接付款", "Cancel the bonus and pay both orders immediately"), unsure
    ], answer:1,
    reveal:[line("Noah", say("我先把单据合起来。采购人想多买几台，最后用机器的人却得看它能不能修好东西。", "I’ll submit them together. The buyer benefits from more units. The workers need machines that actually do the job."))],
    logic:say("代理问题来自决策人和出资人的利益差异。按项目审批限制拆单，独立验收补充质量证据，两者各管一环。", "Agency problems arise when decision makers and owners have different incentives. Project approval addresses splitting and independent inspection supplies quality evidence.")
  }
  ]
}
