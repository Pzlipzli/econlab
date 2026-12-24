import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const market = {
  goal:say("替杂货店查清涨价的原因，再决定该怎样估算销售收入。", "Investigate the tomato price rise before forecasting store revenue."),
  scenes:[
    {
      title:say("番茄为什么涨价？", "Why did tomato prices rise?"), lab:storyCase("market", 0),
      opening:[line("George Lee", say("明早要不要多订一车？我只看到批发市场的价格涨了。", "Should we order another truck for tomorrow? All I have is a higher wholesale price."))],
      context:say("这个市场的需求向下、供给向上。只可能发生了一种变化，顾客想买更多，或者农场供货成本上升。", "Demand slopes down and supply slopes up. Either buyers want more or farm costs rose. Only one changed."),
      question:say("再查哪条记录，最能区分这两个解释？", "Which record would best distinguish the two explanations?"),
      options:[
        say("同一批番茄的新单价", "The new unit price again"),
        say("全市场成交量的变化方向", "The change in total market volume"),
        say("一家店当天的销售额", "One shop’s daily revenue"), unsure
      ], answer:1,
      reveal:[
        line("Alice Lee", say("我试了两次，起点都是每公斤 9.33 元。多来顾客后涨到 12 元，成交 40 公斤。", "I ran two trials from 9.33 per kilo. With more buyers the price hit 12 and 40 kilos traded.")),
        line("George Lee", say("供货变贵也涨到 12 元，却只成交 20 公斤。我得再问问农场。", "Higher farm costs also gave 12, but only 20 kilos traded. I’ll check with the farm."))
      ],
      logic:say("起点约 26.67 公斤。两种冲击都推高价格，需求增加使量上升，供给收缩使量下降。", "Starting from 26.67 kilos, both shocks raise price. Demand growth raises volume and a supply contraction lowers it.")
    },
    {
      title:say("低温后的报价单", "After the cold snap"), lab:storyCase("market", 2),
      opening:[line("Olivia Green", say("降温后只能交 20 公斤了。这批报价从每公斤 4 元涨到 6 元。", "After the cold snap we can deliver only 20 kilos. Our quote went from 4 to 6 per kilo."))],
      context:say("全镇多家农场同时减产。假定各价格下顾客愿买的数量没变，市场重新出清。", "Several farms lost crops. Buyers still want the same amount at each price. The market clears again."),
      question:say("顾客最后买得更少，需求曲线怎么变？", "Buyers take home less. What happened to demand?"),
      options:[
        say("曲线不动，沿线移到较高价格", "Same curve, higher point on it"),
        say("需求曲线向左移", "Demand shifted left"),
        say("需求曲线向右移", "Demand shifted right"), unsure
      ], answer:0,
      reveal:[
        line("Alice Lee", say("我翻了预订簿，同一价格下，大家想订的量没变。新报价下有人少买了。", "At the same price, orders were unchanged. Some customers cut back at the new price.")),
        line("Olivia Green", say("那我把低温记在供货记录上，另记顾客对新价的反应。", "I’ll record the crop loss on the supply side and the response to the price separately."))
      ],
      logic:say("减产移动供给曲线。需求量沿原需求曲线下降。单份合同的报价和公斤数不代表全市场均衡。", "The crop loss shifts supply. Quantity demanded falls along demand. A single contract need not match the market equilibrium.")
    },
    {
      title:say("两家店都涨到十元", "Two shops raise the price to ten"), lab:storyCase("elasticity", 1),
      opening:[line("George Lee", say("隔壁店说涨价能保住营业收入。我们的顾客和他们一样容易换店吗？", "The other shop says a price rise protects revenue. Can our customers switch as easily as theirs?"))],
      context:say("两店起初每公斤 8 元，各卖 20 公斤。都涨到 10 元，甲店销量为 18 公斤，乙店为 12 公斤。其他条件不变。", "Both shops sold 20 kilos at 8. At 10, shop A sells 18 kilos and B sells 12. Nothing else changes."),
      question:say("哪家店的营业收入提高了？", "Whose revenue increased?"),
      options:[
        say("两家都提高", "Both shops"),
        say("只有乙店", "Only shop B"),
        say("只有甲店", "Only shop A"), unsure
      ], answer:2,
      reveal:[
        line("Alice Lee", say("原来各收 160 元。甲店现在收 180 元，乙店只收 120 元。", "Each took in 160 before. A now takes in 180 and B takes in just 120.")),
        line("George Lee", say("我得先试试顾客会流失多少。工作台可以换不同的需求弹性。", "I need to see how many buyers we could lose. We can try different elasticities in the lab."))
      ],
      logic:say("涨到 10 元后，卖 16 公斤才保住原收入。工作台用平滑需求曲线比较反应强弱，未拟合这两家店。", "At 10 the break-even volume for revenue is 16 kilos. The lab compares hypothetical elasticities rather than fitting the two stores.")
    },
    {
      title:say("货到之后怎么算？", "After delivery"), lab:storyCase("elasticity", 2),
      opening:[line("Sam Evans", say("这批 20 公斤验收好了，按每公斤 6 元结算。下周的报价还没定。", "We accepted 20 kilos at 6 each. Next week’s quote is still open."))],
      context:say("今天只结清 120 元货款。另做下周的试算，零售价从 8 元涨至 10 元，沿单位弹性需求销售，进货成本未知。", "Today’s bill is 120. In a separate plan for next week, retail price rises from 8 to 10 along unit-elastic demand. Procurement costs are unknown."),
      question:say("下周的营业收入和利润能怎样判断？", "What follows for next week’s revenue and profit?"),
      options:[
        say("收入和利润都不变", "Both stay constant"),
        say("收入不变，利润方向未知", "Revenue unchanged, profit uncertain"),
        say("收入提高，利润也提高", "Both rise"), unsure
      ], answer:1,
      reveal:[
        line("Alice Lee", say("按这条曲线，20 公斤变成 16 公斤，两次收入都是 160 元。", "On that curve 20 kilos become 16. Both bring in 160.")),
        line("Sam Evans", say("我先把今天的货款结清。下周还要看进货价和损耗。", "I’ll settle today’s delivery. Next week’s costs and spoilage are still open."))
      ],
      logic:say("单位弹性让价格与销量的变化恰好抵消。判断利润还需要总成本的变化。", "With unit elasticity price and volume offset exactly. Profit also depends on how total costs change.")
    }
  ]
}
