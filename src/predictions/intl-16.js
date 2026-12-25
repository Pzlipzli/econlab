import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("陪 Laura 比较工具、整篮商品和理发的报价，判断哪些价差值得跨境采购，哪些会被成本抵消。", "Compare tools, baskets and haircuts with Laura. Which gaps offer a trading opportunity and which disappear once costs are included?"),
  scenes:[
  {
    title:say("两张工具价签", "Two price tags"), lab:internationalCase('intl-16', 0, 0),
    opening:[line("Noah", say("这把扳手国外标 100，我卖 120。客户说我的标价贵了两成。", "The same wrench is listed at 100 abroad and 120 here. A buyer says I charge 20% more."))],
    context:say("E=1.2 本币元/外币元。同款、同品质，无运费和税。", "E is 1.2 home units per foreign unit. The tools are identical with no freight or taxes."),
    question:say("换成同一种货币后，哪边有转售空间？", "After conversion, which resale route offers a gain?"),
    options:[
      say("两边都没有", "Neither route"),
      say("海外买、本地卖", "Buy abroad and sell here"),
      say("本地买、海外卖", "Buy here and sell abroad"), unsure
    ], answer:0,
    reveal:[line("Laura Martin", say("买国外那把得先拿 120 元换外币，刚好用完本地售价。", "Buying abroad takes 120 in home currency, exactly the local sale price."))],
    logic:say("一价律先统一币种，再比较可交易的同质商品。单件同价不能证明整篮商品都同价。", "The law of one price compares identical tradable goods in one currency. Equal wrench prices tell us little about the entire basket.")
  },
  {
    title:say("两边的物价都涨了", "Prices rise in both towns"), lab:internationalCase('intl-16', 0, 1),
    opening:[line("Alice Lee", say("上季一篮子本地卖 120，国外卖 100。这季我只拿到本地的 150，就能改换算表了吗？", "Last season a basket cost 120 here and 100 abroad. I have the new local price of 150. Can I update the conversion table?"))],
    context:say("同篮子起初按 1.2 等价。比较外国价格仍为 100 或也上涨 25% 至 125 的两种情形。", "Identical baskets initially cost the same at 1.2. Compare a foreign price of 100 with a 25% rise to 125."),
    question:say("哪种情况下，购买力平价对应的 E 仍为 1.2？", "When does the purchasing power parity rate stay at 1.2?"),
    options:[
      say("只在外国价格不变时", "Only if foreign prices stay flat"),
      say("两种都保持不变", "In both cases"),
      say("只在两地价格同比上涨时", "Only if both prices rise proportionally"), unsure
    ], answer:2,
    reveal:[line("Laura Martin", say("外国仍卖 100 时要按 1.5 换算。若涨到 125，按 1.2 就够了。", "At 100 abroad the matching rate is 1.5. At 125 the old 1.2 still works."))],
    logic:say("同篮子平价取决于两地价格之比。这是比较基准，不能直接当成明天的市场报价。", "The PPP benchmark is the ratio of basket prices. It does not predict tomorrow’s spot quote.")
  },
  {
    title:say("贬值后好接单了吗？", "Will depreciation win orders?"), lab:internationalCase('intl-16', 1, 2),
    opening:[line("Noah", say("本币便宜了，海外客户却说咱们的工具相对价格没动。我该信谁？", "Our currency weakened but the customer reports unchanged relative prices. Who is right?"))],
    context:say("E 从 1.2 升到 1.5，本地一篮子从 120 涨至 150，外国仍卖 100。实际汇率比较外国篮子折成本币后与本地篮子的价格。", "E rises from 1.2 to 1.5. The home basket rises from 120 to 150. The foreign basket stays at 100. Compare its converted cost with the home price."),
    question:say("本地商品相对便宜了吗？", "Have home goods become relatively cheaper?"),
    options:[
      say("便宜了，E 上升就代表实际贬值", "Yes, a higher E implies real depreciation"),
      say("相对价格没变，两种变化抵消", "Relative prices are unchanged as the changes offset"),
      say("变贵了，只需看本地价格", "They cost more based on home prices alone"), unsure
    ], answer:1,
    reveal:[line("Laura Martin", say("外国篮子折算后也从 120 变成 150。相对价格两次都是一比一。", "The converted foreign basket also went from 120 to 150. The ratio stayed one to one."))],
    logic:say("实际汇率 q=EP*/P。名义贬值可被本地涨价抵消，即便实际贬值，销量还取决于需求。", "The real exchange rate is q = EP*/P. Home inflation can offset nominal depreciation. Sales also depend on demand.")
  },
  {
    title:say("能把理发也运过来吗？", "Can we ship a haircut?"), lab:internationalCase('intl-16', 2, 3),
    opening:[line("George Lee", say("邻镇理发便宜一半。有人拿这张价目表说外币一定被低估了。", "Haircuts cost half as much across the border. Someone takes that as proof their currency is undervalued."))],
    context:say("理发须到店。两地工具可贸易，本地工具生产率提高，理发效率不变。尚不清楚两行业的工资如何联动。", "Haircuts require a visit. Local productivity rises in traded tools but stays flat in haircuts. Wage links across sectors are unknown."),
    question:say("要检验本地理发涨价的另一种解释，应查什么？", "What evidence would help explain rising local haircut prices?"),
    options:[
      say("工具业提薪是否也推高理发师工资", "Whether higher tool wages spread to barbers"),
      say("工具的出口数量是否等于理发次数", "Whether tool exports equal the number of haircuts"),
      say("能否用理发价直接确定均衡汇率", "Whether haircut prices directly set equilibrium E"), unsure
    ], answer:0,
    reveal:[line("Laura Martin", say("工坊在加薪。我会去问理发店，要留住员工是不是也得跟着涨工资。", "The workshop is raising wages. I’ll ask whether salons also have to pay more to retain workers."))],
    logic:say("可贸易部门生产率提升可能通过工资推高本地服务价格。非贸易品的价差难靠转售消除，仍须核实工资传导。", "Productivity gains in tradables can raise service costs through wages. Resale cannot readily close a local service gap. Check the wage link.")
  }
  ]
}
