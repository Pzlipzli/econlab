import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Emily 评估共同货币提案。先算商户能省什么，再替失业居民查清哪些调整渠道真的可用。", "Review a currency union with Emily. Identify merchant savings and investigate which adjustment channels unemployed residents could use."),
  scenes:[
  {
    title:say("一张换汇费清单", "A pile of exchange fees"), lab:internationalCase('intl-20', 0, 1),
    opening:[line("Alice Lee", say("我这家小店每周向邻地订货。百货公司每月换汇次数更多，财务说他们一定省得多。", "My shop orders across the border every week. The department store exchanges money more often, so its accountant expects larger savings."))],
    context:say("每次换汇收相同固定费用。本店每月 4 笔都在拟议货币区内。百货公司每月 12 笔中有 10 笔来自区外。两家不改变采购。", "Every conversion costs the same fixed fee. All four monthly payments by the shop are within the proposed union. Ten of the department store’s twelve are outside it. Neither changes suppliers."),
    question:say("只看换汇费，加入共同货币后谁省得更多？", "Who saves more in conversion fees after the union forms?"),
    options:[
      say("百货公司，原来换汇更多", "The department store, with more total conversions"),
      say("本店，区内交易更多", "Our shop, with more conversions inside the union"),
      say("一样，双方采用同一种货币", "Equal savings since both adopt the same currency"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("你每月少付四次手续费，他们只省两次。区外那十笔还要换汇。", "You avoid four fees a month. They save only two. Their ten purchases outside the union still require conversion."))],
    logic:say("区内交易越密切，免去兑换费用的收益通常越大。这一项还没有衡量放弃独立政策的成本。", "More trade within the union generally raises conversion savings. That leaves the cost of losing independent policy to assess.")
  },
  {
    title:say("两张方向相反的排班表", "Opposite shift schedules"), lab:internationalCase('intl-20', 0, 0),
    opening:[line("Noah", say("我们在停班，邻地却招不够工。若只有一个央行，利率该往哪边调？", "We are cancelling shifts while our neighbor cannot hire enough workers. Which way should a shared rate move?"))],
    context:say("两地共用利率。本地需求不足，邻地需求过热。降息在两地都刺激支出，区内无法单独贬值。", "A shared rate covers weak local demand and overheating next door. A cut stimulates both regions. Neither can devalue against the other."),
    question:say("哪项最能体现这次冲击的政策成本？", "What captures the policy cost of this shock?"),
    options:[
      say("一次降息能同时消除两地失衡", "One cut eliminates both imbalances"),
      say("交易越多，两地就越需要反向利率", "More trade necessarily creates opposite rate needs"),
      say("帮助本地的降息可能加剧邻地过热", "A cut helping us may worsen overheating next door"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("同一笔降息给两边都加订单。我们急着要的，恰好是邻地想缓下来的。", "A single cut adds orders on both sides. Our need for demand clashes with their need to slow it."))],
    logic:say("非对称冲击使共同政策难兼顾两地。若两地都需求不足，利率方向的冲突就会减轻。", "Asymmetric shocks make a common policy harder to fit. Simultaneous demand slumps reduce that conflict.")
  },
  {
    title:say("隔壁的空岗能用吗？", "Can workers take those vacancies?"), lab:internationalCase('intl-20', 0, 3),
    opening:[line("David Carter", say("我拿到了邻地的招聘表，可这边工人的证书过了桥就不认了。", "I have vacancies from across the bridge, but our workers’ certificates stop being valid there."))],
    context:say("邻地确有匹配空岗，两地共用货币。暂无共同财政支持，对照方案只改变证书互认和通勤条件。", "Matching jobs exist next door. The regions share a currency without fiscal transfers. Only credential recognition and commuting change."),
    question:say("若互认证书且通勤可行，哪个机制最直接？", "If credentials transfer and commuting becomes feasible, what changes directly?"),
    options:[
      say("失业者能去有空岗的地区就业", "Displaced workers gain access to vacancies"),
      say("本地重新获得独立降息权", "The home region regains its own rate"),
      say("跨区就业自动带来财政拨款", "Commuting automatically triggers fiscal grants"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("同一批岗位终于有人能去面试了。还有几户得先解决照护和通勤费用。", "Workers can finally interview for those jobs. Some families still face care and travel costs."))],
    logic:say("劳动力流动可缓冲地区性失业，效果取决于岗位匹配和迁移障碍。", "Labor mobility can cushion regional unemployment, depending on matching and moving costs.")
  },
  {
    title:say("把哪笔支持列入预算？", "Which support can we budget?"), lab:internationalCase('intl-20', 0, 4),
    opening:[line("Sarah Brown", say("互认证书那份提案先搁置了。现在桌上有两份共同救助方案，我能把钱算进去吗？", "Credential reform is on hold. We have two relief proposals. Can we budget either one?"))],
    context:say("回到迁移困难的情形。甲只有意向书，乙已落实共同筹资和触发规则，本地符合领取条件。", "Return to high mobility barriers. A is a letter of intent. B has funding and binding rules, and our region qualifies."),
    question:say("评估当前冲击时可以怎样处理？", "How should the review treat current shock absorption?"),
    options:[
      say("两份都当作本地已经收到的现金", "Book both as cash already received"),
      say("只把乙列为可用缓冲，仍评估筹资代价", "Count B as available support and assess its funding cost"),
      say("两份都能恢复本地汇率工具", "Both restore local exchange-rate policy"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("乙可以进入可用方案表。实际到账还得另核对，出资地区也有成本。", "B belongs in the list of available responses. We still need payment records and the costs to contributors."))],
    logic:say("财政分担可支持受冲击地区。交易收益、冲击差异和缓冲渠道都要考虑，不能靠条件计数决定是否加入。", "Fiscal sharing can support affected regions. Weigh trade gains, shock asymmetry and available buffers. A count of criteria cannot decide membership.")
  }
  ]
}
