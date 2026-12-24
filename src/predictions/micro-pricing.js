import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const pricing = {
  goal:say("给工坊拟一份巡检报价，分别检查工坊利润和不同客户的年度账单。", "Price the workshop’s inspections. Check profit and the yearly bills of different customers."),
  scenes:[
    {
      title:say("少接几单会更赚钱吗？", "Earn more by taking fewer jobs?"), lab:storyCase("monopoly", 1),
      opening:[line("Laura Martin", say("预约排得满满的。把单价从 100 提到 120，少跑几趟能多赚吗？", "Our schedule is full. Could we earn more with fewer visits at 120 instead of 100?"))],
      context:say("两套可行报价分别是每次 100 元接 12 单，或每次 120 元接 8 单。每次成本固定 40 元，空出的时间没有其他收入。", "At 100 we get 12 jobs. At 120 we get 8. Each visit costs 40. Freed time earns nothing elsewhere."),
      question:say("调高价格后，单笔贡献与总利润怎样变？", "After the price increase, what happens to margin and profit?"),
      options:[
        say("两者都提高", "Both rise"),
        say("单笔提高，总利润下降", "Margin rises, profit falls"),
        say("单笔下降，总利润提高", "Margin falls, profit rises"), unsure
      ], answer:1,
      reveal:[
        line("Noah", say("每次多留 20 元，可少了四单。总共从 720 变成 640。", "We keep 20 more per visit but lose four jobs. Profit drops from 720 to 640.")),
        line("Laura Martin", say("我得同时看能接到多少单和每单能留下多少。", "I need the number of bookings as well as the margin."))
      ],
      logic:say("抬价会沿需求曲线减少销量。利润取决于每单贡献乘以成交量，再减固定成本。", "Raising price reduces bookings along demand. Profit is the margin times volume less fixed costs.")
    },
    {
      title:say("面包房要办会员吗？", "A bakery membership?"), lab:storyCase("tariff", 0),
      opening:[line("Maya", say("每季都要检查烤箱，工坊的会员费能省回来吗？", "We inspect the oven every quarter. Will the membership pay for itself?"))],
      context:say("同一服务，按次 100 元。会员先交 120 元，每次另付 60 元。一年原计划 4 次，也可能取消最后一次。", "Identical service costs 100 per visit or 120 upfront plus 60 per visit. Four visits are planned. The last may be canceled."),
      question:say("如果从四次减到三次，会员相对按次怎样变？", "How does membership compare if visits fall from four to three?"),
      options:[
        say("从省钱变为打平", "From cheaper to a tie"),
        say("两种频率都更便宜", "Cheaper at both counts"),
        say("从打平变为更贵", "From a tie to more expensive"), unsure
      ], answer:0,
      reveal:[
        line("Noah", say("每次省 40 元，三次刚好抵掉年费。第四次才真省了钱。", "Each visit saves 40. Three cover the fee. The fourth creates a saving.")),
        line("Maya", say("那我会先看看明年能不能排满四次。", "I’ll check whether I can schedule a fourth visit."))
      ],
      logic:say("先比较共同服务下的全年总价。固定年费提高了低频客户的平均成本。", "Compare annual bills for the same service. The fixed fee raises average cost for light users.")
    },
    {
      title:say("已经交了年费呢？", "What if the fee is already paid?"), lab:storyCase("tariff", 1),
      opening:[line("George Lee", say("我只来两次，办会员亏了。现在还要不要临时加做一次检查？", "I came twice and lost money on membership. Should I get one more inspection?"))],
      context:say("年费已付且不退。额外一次检查的价值为 80 元，会员价 60 元，按次价 100 元。", "The fee is paid and nonrefundable. Another visit is worth 80. Members pay 60 and others 100."),
      question:say("现在最有利的做法是什么？", "Which choice is best now?"),
      options:[
        say("不做，按次价格高于价值", "Skip it because 100 exceeds its value"),
        say("等明年再交年费后做", "Wait and pay another annual fee"),
        say("按会员价多做一次", "Use one more member visit"), unsure
      ], answer:2,
      reveal:[
        line("Noah", say("无论来不来，年费都退不了。现在多花 60 元能换回 80 元的服务。", "The fee is gone either way. Another 60 buys a service worth 80.")),
        line("George Lee", say("下次续约我再看全年次数，这次只看多做一单。", "I’ll use annual visits for renewal and the extra visit for today."))
      ],
      logic:say("签约前看总账单，签约后看增量。把工作台的两次调成三次，会员总价只增加 60 元。", "Use the annual bill before signing and incremental cost afterward. Moving from two to three visits adds only 60 to the member bill.")
    },
    {
      title:say("零件涨价之后", "Costlier parts"), lab:storyCase("monopoly", 3),
      opening:[line("Laura Martin", say("每单的零件和工时成本翻倍了。我能把原单价也直接翻倍吗？", "Parts and labor per job doubled. Can we just double our price too?"))],
      context:say("需求不变，每多接一单，统一报价要低 5 元。零单时截距为 160 元。每单成本从 40 元升至 80 元。", "The uniform price starts at 160 for zero bookings and falls by 5 per extra job. Unit cost rises from 40 to 80."),
      question:say("在这条需求下，利润最高的报价和服务量怎样变？", "How do the profit-maximizing price and bookings change?"),
      options:[
        say("原样提价 40 元，服务量不变", "Pass on 40 with unchanged bookings"),
        say("提价 20 元，服务量下降", "Raise price by 20 and serve fewer"),
        say("单价不变，主动减少接单", "Keep price and serve fewer"), unsure
      ], answer:1,
      reveal:[
        line("Noah", say("边际收益从 160 起，每多一单降 10。等于 80 时，正好 8 单。", "Marginal revenue starts at 160 and falls by 10 per job. It meets 80 at eight jobs.")),
        line("Laura Martin", say("八单能报 120。原来十二单报 100，只涨了二十。报价单先留着，没人签约。", "Eight jobs sell at 120 versus twelve at 100. That’s a rise of 20. No contract yet."))
      ],
      logic:say("先用边际收益等于边际成本找数量，再从需求曲线读报价。转嫁一半依赖这里的线性需求和常数边际成本。", "Find quantity where marginal revenue meets marginal cost, then read price on demand. Half pass-through depends on this linear demand and constant marginal cost.")
    }
  ]
}
