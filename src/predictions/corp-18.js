import {corporateCase} from '../corporateCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Maya 安排面包店的现金用途，再比较分红和回购。最后查清一份分红公告能说明多少经营情况。", "Plan the bakery’s cash uses with Maya. Compare dividends with buybacks, then investigate what a dividend announcement reveals."),
  scenes:[
  {
    title:say("账上有钱就能分吗？", "How much cash is really available?"), lab:corporateCase('corp-18', 0, 0),
    opening:[line("Eric", say("你想从店里取一万。下周要付原料款，新烤箱的报价也快到期了。", "You want to draw 10,000. Supplies are due next week and the oven quote is about to expire."))],
    context:say("本章从面包店期初存款 35,000 另起。运营须留 20,000，设备要付 8,000，预计净现值为正 1,000。没有新融资。", "Restart at the opening deposit of 35,000. Operations need 20,000, the oven costs 8,000 and its expected NPV is positive 1,000. No new funding."),
    question:say("若要维持运营并买下设备，Maya 今天能提走 10,000 元吗？", "Can Maya withdraw 10,000 today while covering operations and the oven purchase?"),
    options:[
      say("可以，设备有正净现值，等于已有现金", "Yes, positive NPV is already available cash"),
      say("可以，只要余额高于设备价格", "Yes, the balance exceeds the equipment price"),
      say("需要缩减提款，否则当期资金不够", "Reduce the draw or face a current shortfall"), unsure
    ], answer:2,
    reveal:[line("Maya", say("留完两笔只有 7,000。真取一万就会短 3,000，烤箱以后赚的钱今天还用不了。", "Only 7,000 remains after both commitments. Taking 10,000 leaves a 3,000 gap. Future oven gains cannot pay today’s bills."))],
    logic:say("项目净现值衡量增值，资金预算核对付款时点。现金余量给出这里的预算约束，实际分配还取决于其他承诺。", "NPV measures value creation. A cash budget checks payment dates. The residual is a funding constraint subject to other commitments.")
  },
  {
    title:say("一千元到了谁的账上？", "Where did the 1,000 go?"), lab:corporateCase('corp-18', 1, 0),
    opening:[line("Alice", say("你确定这次只从店里取 1,000？我得注明这是业主分配，还是店里付给你的工资。", "Are you drawing just 1,000? I need to distinguish an owner distribution from wages."))],
    context:say("面包店把 1,000 元作为业主分配转给唯一业主 Maya，无税费。她的个人账也记录所持店铺的全部账面权益。设备采购仍是计划。", "The bakery transfers 1,000 to its sole owner Maya as a distribution, without fees or tax. Her accounts include the shop’s full book equity. Equipment is still planned."),
    question:say("把店铺权益和私人存款一起看，这笔分配如何影响她的账面财富？", "Considering both the business stake and personal deposits, what happens to her book wealth?"),
    options:[
      say("增加，店里利润不受影响", "It rises since profit is unchanged"),
      say("不变，存款增加与所持权益减少相抵", "It holds as deposits rise and the business stake falls"),
      say("减少，因为分配是经营费用", "It falls because distribution is an expense"), unsure
    ], answer:1,
    reveal:[line("Maya", say("我个人多了 1,000 存款，店里权益从 80,000 到 79,000。两本账合起来没有多出钱。", "I gain 1,000 in deposits while the shop’s equity falls from 80,000 to 79,000. My combined wealth is unchanged."))],
    logic:say("业主分配减少企业现金和权益。只看收款账户会漏掉企业权益持有额的下降。", "An owner distribution reduces company cash and equity. Looking only at the recipient’s deposit misses the decline in the ownership claim.")
  },
  {
    title:say("回购时我一股不卖呢？", "What if I keep every share?"), lab:corporateCase('corp-18', 2, 2),
    opening:[line("David Carter", say("换个有许多股东的例子。朋友说回购后他持股比例会上升，所以财富也会增加。", "Consider a firm with many owners. A friend says a buyback will raise his ownership percentage and therefore his wealth."))],
    context:say("独立公司股权价值 100,000，流通 1,000 股，按公平价每股 100 用 10,000 现金回购。居民持有 100 股且不卖，其他股东足额出售。投资固定，无税费和信号效应。", "A separate firm worth 100,000 has 1,000 shares. It spends 10,000 buying at fair value of 100 per share. An investor keeps all 100 shares and others supply the sale. Fixed investment, no costs, taxes or signals."),
    question:say("对这位不卖的股东，哪项会发生？", "What happens to the investor who keeps every share?"),
    options:[
      say("持股比例提高，股票总值不变", "Ownership rises, portfolio value holds"),
      say("持股比例不变，另外收到现金", "Ownership holds and cash arrives"),
      say("持股比例提高，股票总值同比增加", "Ownership and portfolio value rise proportionally"), unsure
    ], answer:0,
    reveal:[line("Maya", say("回购后只剩 900 股，公司也只剩 90,000 的权益价值。他持有约 11.11%，手里股票仍值 10,000。", "There are 900 shares left and equity is worth 90,000. He owns about 11.11% and his shares still total 10,000."))],
    logic:say("公平回购同时减少股数与企业现金。判断个人财富要把剩余持股和所得现金相加，持股比例本身不能回答这个问题。", "A fair buyback reduces both shares outstanding and company cash. Add the investor’s remaining stock and cash receipts to measure wealth. Ownership percentage alone is insufficient.")
  },
  {
    title:say("分红上调是好消息吗？", "Is a dividend increase good news?"), lab:corporateCase('corp-18', 3, 1),
    opening:[line("Eric", say("两家同行都宣布多分红。一家说经常有余钱，另一家刚签了一笔短贷。我能把它们都当作生意变好吗？", "Two peers raise dividends. One reports recurring spare cash. The other just signed a short loan. Are both doing better?"))],
    context:say("甲经营现金持续增长，设备更新已有资金。乙经营现金未变，靠短期借款支付新增分红，流动性紧张。没有未来股价信息。", "A has growing operating cash and funded replacements. B uses short debt for the increase with flat operations and tight liquidity. Future share prices are unknown."),
    question:say("哪项后续核查最有助于判断分红能否持续？", "Which follow-up best tests payout sustainability?"),
    options:[
      say("只比较两家公司这次的分红增幅", "Compare only the percentage increases"),
      say("只看两家公司分红当天的股价", "Look only at announcement-day prices"),
      say("比较投资后现金、债务到期和续借条件", "Compare cash after investment, maturities and refinancing"), unsure
    ], answer:2,
    reveal:[line("Maya", say("我会追着那笔短贷看它什么时候到期。两张公告都写多分红，能连续支付的依据并不相同。", "I’ll check when the short loan falls due. The announcements look alike but the evidence for repeating the payments differs."))],
    logic:say("公告可能传达经营信息，也可能体现融资和治理选择。需要核查现金来源、投资机会与未来承诺，无法由单次分红锁定股价反应。", "Announcements may convey operating news or financing and governance choices. Check funding, investment needs and commitments. One payout cannot determine the price response.")
  }
  ]
}
