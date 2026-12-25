import {internationalCase} from '../internationalCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 Emily 核对同一份货币公告，从短期利率追到进口报价，再判断第一次跳价能否当作长期预算。", "Trace a monetary announcement from short rates to import quotes with Emily. Should the first jump set a long-term budget?"),
  scenes:[
  {
    title:say("银行为什么改报价？", "Why change the bank quote?"), lab:internationalCase('intl-15', 0, 1),
    opening:[line("Sarah Brown", say("公告刚发，银行问我，要是大家手里可用的钱变多，原来的利率还能清掉市场吗？", "The bank wants to know if the old rate will clear the market once people have more real balances."))],
    context:say("短期物价、产出固定。实际货币余额从 100 增至 120。持有货币没有利息，债券有利息，原来市场均衡。", "Prices and output are fixed in the short run. Real balances rise from 100 to 120. Money pays no interest, bonds do. Markets initially clear."),
    question:say("居民试图调回原先想持有的现金量时，会发生什么？", "As households try to shed unwanted cash, what follows?"),
    options:[
      say("卖出债券，利率上升", "They sell bonds and rates rise"),
      say("一起把多余的钱转给别人，总余额下降", "Transfers alone reduce aggregate balances"),
      say("买入债券，债券价格升、利率降", "They buy bonds, raising prices and lowering rates"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("银行的新报价从 5% 降到了 3%。个人能用现金买债，现金却到了下一位手里。", "The new quote fell from 5% to 3%. Each saver can buy a bond, but someone else receives the cash."))],
    logic:say("总货币供给给定时，交易只能换持有人。利率下降降低持币机会成本，使大家愿意持有更多余额。", "Trades redistribute a given money stock. Lower interest reduces the cost of holding money, raising desired balances.")
  },
  {
    title:say("明年的预期没变", "The forecast hasn’t moved"), lab:internationalCase('intl-15', 0, 1),
    opening:[line("Alice", say("一年后的汇率预测还挂在原处，为什么进口商今天就来改报价？", "Next year’s forecast is unchanged. Why are importers revising prices today?"))],
    context:say("本币年利率从 5% 降至 3%，外币仍为 5%。一年后预期 E=1.2 本币元/外币元。两种存款要求相同的预期本币回报。", "The home rate falls from 5% to 3%. The foreign rate stays at 5%. Expected E in one year remains 1.2 home units per foreign unit. Expected returns in home currency must match."),
    question:say("今天买同样一批外币，成本会怎样？", "What happens to the cost of buying the same foreign currency today?"),
    options:[
      say("升高，抵消外币的利息优势", "Higher, offsetting the foreign yield advantage"),
      say("降低，使外币更值得持有", "Lower, increasing the attraction of foreign deposits"),
      say("不变，预期汇率就是现价", "Unchanged, the forecast is the spot rate"), unsure
    ], answer:0,
    reveal:[line("Emily Davis", say("现在每单位要约 1.2233。即便明年按 1.2 换回来，外币存款的预期本币回报也只剩 3%。", "Spot now costs about 1.2233. Conversion at the forecast 1.2 brings the expected home return down to 3%."))],
    logic:say("给定未来汇率与外息，本币利率下降使当前本币贬值。若国外也等幅降到 3%，这条利差渠道消失。", "With the forecast and foreign rate fixed, a domestic rate cut weakens the currency today. A matching foreign cut to 3% removes the spread.")
  },
  {
    title:say("第一张报价能用几年？", "How long will the first quote last?"), lab:internationalCase('intl-15', 1, 0),
    opening:[line("George Lee", say("店里想按公告后的第一张汇价订三年预算。供货商却说他们的价目表得慢慢改。", "We want a three-year budget based on the first quote. Suppliers say they need time to reprice."))],
    context:say("另设永久货币扩张 20%，起初物价和 E 指数均为 1，长期均为 1.2。商品价格缓慢上调，国内短率暂低于外息，预期回报相等。", "In a separate permanent 20% expansion both prices and E start at 1 and settle at 1.2. Goods prices rise slowly. Home rates are temporarily lower and expected returns equalize."),
    question:say("若汇率此后单调趋向长期值，最初报价应在哪里？", "If the exchange rate then converges monotonically, where should it jump initially?"),
    options:[
      say("低于 1.2，再继续贬值", "Below 1.2, then further depreciation"),
      say("高于 1.2，再部分升值", "Above 1.2, then partial appreciation"),
      say("恰为 1.2，之后保持不变", "Exactly 1.2 and then constant"), unsure
    ], answer:1,
    reveal:[line("Emily Davis", say("第一张约为 1.315。后来价目表逐步上调，换汇报价反而往 1.2 回落。", "The first quote is about 1.315. As price lists catch up, the currency quote recedes toward 1.2."))],
    logic:say("国内利息较低时，需要预期本币升值补偿。汇率先越过长期水平再回归，这就是超调。", "Lower home interest needs offsetting expected home appreciation. Jumping beyond the long-run level before returning is overshooting.")
  },
  {
    title:say("如果一夜之间全部改价", "What if prices reset overnight?"), lab:internationalCase('intl-15', 1, 2),
    opening:[line("Sarah Brown", say("我想知道，是扩张幅度决定了刚才那次冲高，还是供货商来不及改价？", "Was the jump beyond target due to the size of the expansion or the delay in repricing?"))],
    context:say("仍永久扩张 20%，产出和外国条件不变。这次所有本地商品价格立即同比上调，货币需求关系不变。", "Keep the permanent 20% expansion, output and foreign conditions. All local prices now rise immediately by the same percentage. Money demand is unchanged."),
    question:say("这条由价格滞后引起的超调路径会怎样？", "What happens to overshooting driven by sluggish prices?"),
    options:[
      say("幅度更大，实际货币更多", "Larger as real balances rise further"),
      say("维持不变，因为名义扩张一样", "Unchanged for the same nominal expansion"),
      say("消失，实际余额无需暂时增加", "It disappears as real balances need no temporary rise"), unsure
    ], answer:2,
    reveal:[line("Emily Davis", say("物价和汇率都直接到 1.2，银行也不用先降息再调回去。", "Prices and E move straight to 1.2. The bank need not cut rates and reverse course."))],
    logic:say("名义货币和物价同比上升使实际余额不变。没有短期利差，就少了这里推动超调的机制。", "Proportional increases in money and prices leave real balances unchanged. Without a temporary interest gap this overshooting channel vanishes.")
  }
  ]
}
