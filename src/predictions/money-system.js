import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 Alice 核对同一笔购物的两边，再判断农场借款时，居民究竟可以向谁追偿。", "Help Alice reconcile both sides of a sale and identify whom residents can claim against when a farm borrows."),
  scenes:[
  {
    title:say("一张新卡，能多买一份吗？", "Does a second card buy another basket?"), lab:moneyCase("money-system", 0, 1),
    opening:[line("Eric", say("我把这张卡又绑到了手机上。两处都显示一千，买菜时能分开花吗？", "My card and phone each show 1,000. Can I spend the two balances separately?"))],
    context:say("Eric 没带现金。借记卡和手机都连接同一个存款账户，没有信用额度，商店两种方式都收。", "Eric has no cash. Both devices access one deposit account with no overdraft. The shop accepts both."),
    question:say("冻结实体卡，但保留手机支付权限，哪项判断成立？", "The physical card is frozen but mobile access stays active. What changes?"),
    options:[
      say("仍能用手机支取同一笔存款", "The same deposit remains available by phone"),
      say("可用余额减少一半", "Half the balance remains available"),
      say("账户还在，但已无法向商店付款", "The account remains but payment is impossible"), unsure
    ], answer:0,
    reveal:[line("Alice", say("我停用了卡片，手机上的可用余额仍是 1,000。两边的流水也指向同一个账户。", "I disabled the card. The phone still shows 1,000 available and both histories point to one account."))],
    logic:say("存款是用于付款的资产。多一条支付途径可以使交易更方便，却不会创造第二笔存款。", "The deposit is the asset used for payment. Another access method adds convenience without creating another deposit.")
  },
  {
    title:say("商店收钱，银行多了钱吗？", "Does a sale increase bank deposits?"), lab:moneyCase("money-system", 0, 0),
    opening:[line("George Lee", say("食品已经装好了。收款通知里只有我这一边，银行那边要怎么核对？", "The groceries are packed. My notification shows only the shop’s side. How will the bank reconcile it?"))],
    context:say("食品售价 20 元，商店存货成本 14 元。双方在同一家银行转账，无贷款或手续费。", "Groceries sell for 20 and cost the shop 14. Both parties use the same bank. There is no loan or fee."),
    question:say("这笔交易对银行存款总额和商店毛利各有什么影响？", "How do the bank’s total deposits and the shop’s gross profit change?"),
    options:[
      say("存款增加 20，毛利增加 6", "Deposits rise 20, gross profit rises 6"),
      say("存款不变，毛利增加 6", "Deposits are unchanged, gross profit rises 6"),
      say("存款不变，毛利增加 20", "Deposits are unchanged, gross profit rises 20"), unsure
    ], answer:1,
    reveal:[line("Alice", say("两张回单一减一加，都是 20。商店另有一条出库记录，成本 14。", "Both slips show 20, one out and one in. The store also recorded inventory costing 14 leaving its shelves."))],
    logic:say("同一银行内，存款只换了持有人。商店要用收入扣除商品成本，不能把收到的款项全当作毛利。", "Within one bank the deposit changes hands. The shop deducts cost of goods sold from revenue to find gross profit.")
  },
  {
    title:say("温室欠谁的钱？", "Who has a claim on the greenhouse?"), lab:moneyCase("money-system", 1, 1),
    opening:[line("Olivia Green", say("温室要筹六千元。邻居说，只要钱经银行转过来，他就得找银行收本息。", "We need 6,000 for the greenhouse. A neighbor thinks any payment through a bank makes the bank responsible for repayment."))],
    context:say("甲方案由居民持有农场借据，银行代办转账。乙方案由居民存款，银行另与农场签贷款合同。都还在洽谈。", "In A the resident holds the farm’s note and the bank processes payment. In B the resident deposits money and the bank signs a separate farm loan. Neither has closed."),
    question:say("假如收成不好导致违约，谁直接持有对农场的债权？", "If the harvest fails and the farm defaults, who holds the direct claim on it?"),
    options:[
      say("两个方案都是居民", "The resident in both"),
      say("两个方案都是银行", "The bank in both"),
      say("甲是居民，乙是银行", "The resident in A and the bank in B"), unsure
    ], answer:2,
    reveal:[line("Alice", say("我把合同上的债权人圈出来。第一份写的是邻居，第二份的贷款人写的是银行。", "I circled the creditor on each note. The neighbor appears on the first and the bank on the second."))],
    logic:say("判断直接融资与间接融资要看谁签下了对借款人的债权。代办付款与承担贷款风险是两种不同的业务。", "Identify the holder of the borrower’s obligation. Processing payment and bearing loan risk are separate roles.")
  },
  {
    title:say("存款多，收入就高吗？", "Do higher deposits mean higher income?"), lab:moneyCase("money-system", 0, 2),
    opening:[line("Eric", say("今天没领工资。我账户里有 980，朋友也有 980，能说我们昨天赚得一样多吗？", "No wages arrived today. My friend and I each have 980. Did we earn the same yesterday?"))],
    context:say("Eric 原有 1,000，昨天只购物 20。朋友原有 280，昨天领工资后支付房租 300，无其他收支。", "Eric started with 1,000 and only spent 20. His friend started with 280, received wages and paid 300 in rent. No other transactions occurred."),
    question:say("相同的期末存款能说明什么？", "What does the matching closing balance establish?"),
    options:[
      say("两人持有相同存款，但昨天工资不同", "Equal deposits but different wages yesterday"),
      say("两人昨天都有 980 的收入", "Both earned 980 yesterday"),
      say("两人的净财富一定相等", "Both must have equal net wealth"), unsure
    ], answer:0,
    reveal:[line("Alice", say("按期初和期末倒查，朋友收到了 1,000 工资。Eric 昨天没有工资入账，还有一笔养老金权益没列在存款里。", "The friend’s statement implies wages of 1,000. Eric received no wages and his pension claim is outside the deposit account."))],
    logic:say("存款是某一时点的存量。工资是期间流量，净财富还要计入其他资产和负债。", "Deposits are a stock at one moment. Wages are a flow over time. Net wealth also includes other assets and liabilities.")
  }
  ]
}
