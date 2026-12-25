import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("替 Emily 查明订单和汇率为何一起变，再向商店解释贬值当天的账单能否代表几个月后的贸易收支。", "Help Emily investigate orders and exchange rates. Can the first import bill after depreciation predict the later trade balance?"),
  scenes:[
  {
    title:say("海外订单被取消", "An overseas order falls through"), lab:internationalCase('intl-17', 0, 1),
    opening:[line("Noah", say("客人刚撤单，外汇报价就跳了。我担心镇上要少做整整 12 个单位。", "A buyer cancelled and the currency quote jumped. Will the town lose all 12 units of output?"))],
    context:say("短期价格固定，汇率浮动。自主需求少 12。收入下降减少货币需求并压低利率。外息与汇率预期固定，贬值有利净出口。", "Prices are sticky and E floats. Autonomous demand falls by 12. Lower income reduces money demand and interest. Foreign rates and expectations are fixed. Depreciation helps net exports."),
    question:say("商品市场 DD 和资产市场 AA 重新均衡后，哪种结果合理？", "What happens when goods (DD) and asset (AA) markets both clear?"),
    options:[
      say("本币升值，产出损失超过 12", "Appreciation amplifies the loss beyond 12"),
      say("本币贬值，产出损失小于 12", "Depreciation cushions the loss below 12"),
      say("本币贬值，产出完全恢复", "Depreciation fully restores output"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("汇价从 1 升到 1.05，净出口补回 2，产出从 100 降到 90。", "E rises from 1 to 1.05. Net exports recover 2 and output falls from 100 to 90."))],
    logic:say("订单减少使商品需求曲线 DD 左移。沿资产均衡曲线 AA，收入下降伴随本币贬值，部分抵消需求冲击。", "Lost orders shift goods demand DD left. Along asset equilibrium AA, lower income accompanies depreciation, partly offsetting the shock.")
  },
  {
    title:say("又一次贬值", "Another depreciation"), lab:internationalCase('intl-17', 0, 2),
    opening:[line("Alice", say("这次没丢订单。大家只是把未来外币的估价调高了，今天的汇价也可能涨吗？", "No orders were lost this time. Traders raised their forecast for foreign currency. Could today’s quote rise too?"))],
    context:say("回到初始状态，预期 E 从 1 升至 1.2，E 为本币/外币。货币与自主支出不变，短期贬值增加净出口。", "Restart at baseline. Expected E rises from 1 to 1.2 home units per foreign unit. Money and autonomous spending stay fixed. Depreciation boosts net exports."),
    question:say("新均衡相对起点如何变？", "How does equilibrium change?"),
    options:[
      say("当前 E 上升，产出下降", "Spot E rises and output falls"),
      say("只有未来汇价会变", "Only the future rate changes"),
      say("当前 E 上升，产出增加", "Spot E and output both rise"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("今天已经要多付本币了。出口商反而接到更多订单，产出约为 106.67。", "Foreign currency already costs more. Exporters win orders and output reaches about 106.67."))],
    logic:say("预期变化先移动 AA，再沿 DD 扩大生产。同样观察到贬值，产出方向取决于冲击来自哪个市场。", "Expectations shift AA and raise production along DD. The same depreciation sign can accompany opposite output changes depending on the source.")
  },
  {
    title:say("只买一季，还是年年买？", "One season or every year?"), lab:internationalCase('intl-17', 1, 3),
    opening:[line("David Carter", say("今年的采购都加 10。议会在争论，要不要承诺以后每年都买。", "This year’s order rises by 10 either way. The council is debating a lasting commitment."))],
    context:say("本章 DD–AA 允许国内利率变动。暂时增购保持预期 E=1，永久增购使预期 E 降至 0.75。升值会压低净出口。", "This DD–AA model allows local rates to move. Temporary purchases leave expected E at 1. Permanent purchases lower it to 0.75. Appreciation lowers net exports."),
    question:say("哪份承诺对当期产出的拉动更小？", "Which promise gives a smaller current output gain?"),
    options:[
      say("永久增购，预期升值更强", "Permanent, with stronger expected appreciation"),
      say("暂时增购，因为持续时间短", "Temporary because it expires sooner"),
      say("一样，当期采购量相同", "Equal because current spending matches"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("短单让产出到约 108.33，长单下却仍是 100。出口商今天就面对更强的本币。", "Output reaches about 108.33 with the short order but stays at 100 with the lasting one. Exporters face a stronger currency today."))],
    logic:say("预期升值会影响当前汇率。这里永久增购的净出口挤出恰好等于增购量，完全抵消取决于校准与假设。", "Expected appreciation affects spot now. In this calibration lost net exports exactly offset permanent purchases. The size of the offset depends on assumptions.")
  },
  {
    title:say("第一张进口账单", "The first import bill"), lab:internationalCase('intl-17', 2, 0),
    opening:[line("Alice Lee", say("进口货一件都没多订，账单已经贵了。说贬值能改善收支的人算错了吗？", "We ordered no extra imports but the bill jumped. Was the predicted trade improvement wrong?"))],
    context:say("起初进出口各 100。贬值 20%，出口本币价和进口外币价固定，最初数量锁定。全传递的一阶近似下，长期数量反应贡献约 30。", "Exports and imports start at 100 each. Depreciation is 20%. Home export prices and foreign import prices are fixed. Quantities are initially locked. Under full pass-through, later quantity adjustment contributes about 30."),
    question:say("按此近似，哪条路径符合合同和后续反应？", "Which path fits these contracts and the later response?"),
    options:[
      say("立即转为顺差，此后继续改善", "An immediate surplus, then further improvement"),
      say("先逆差，数量调整后转为顺差", "A deficit first, then a surplus as quantities adjust"),
      say("先逆差，数量调整后只能回到零", "A deficit first, then at most balance"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("第一期多花 20。订单慢慢改完后，数量反应盖过这笔成本，余额约为正 10。", "The initial bill rises by 20. Later adjustments more than cover it, leaving a balance around positive 10."))],
    logic:say("J 曲线来自价格和数量的时差。初始平衡、全传递的小变化近似下，弹性之和要大于 1 才有长期改善。", "A J-curve reflects different timing of price and quantity changes. From initial balance with full pass-through, the first-order long-run gain requires elasticities summing above one.")
  },
  {
    title:say("零售价只涨了一半", "The shelf price rose half as much"), lab:internationalCase('intl-17', 2, 3),
    opening:[line("George Lee", say("我把进货涨幅的一半传给顾客。这样全镇进口账单的涨幅也能减半吗？", "I pass half the cost increase to shoppers. Does that halve the rise in the town’s import bill?"))],
    context:say("进口合同和数量暂不变，边境本币成本涨 20%，零售传递率 50%。贸易图仍按边境全传递试算。", "Contracts and quantities are unchanged. Border costs rise 20% in home currency. Retail pass-through is 50%. The trade graph assumes full border pass-through."),
    question:say("这次调整直接改变什么？", "What changes directly?"),
    options:[
      say("边境账单和零售价都只涨 10%", "Both border costs and retail prices rise 10%"),
      say("贸易弹性之和自动减半", "Trade elasticities automatically halve"),
      say("零售价涨 10%，边境账单仍涨 20%", "Retail prices rise 10%, the border bill still rises 20%"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("收银条少涨的那部分由店里先扛着，银行那张付款单没改。", "The shop absorbs part of the increase. The bank’s payment order stays the same."))],
    logic:say("零售传递描述成本如何到达消费者。要推断后续贸易数量，还要建模需求和企业定价反应。", "Retail pass-through links costs to consumer prices. Inferring later trade volumes also requires demand and pricing responses.")
  }
  ]
}
