import {storyCase} from '../microComparisons.js'
import {line,say,unsure} from './microDialogue.js'

export const choice = {
  goal:say("替 Eric 安排餐食，区分能买到的组合和他愿意选择的组合。", "Plan Eric’s groceries. Distinguish what he can afford from what he would choose."),
  scenes:[
    {
      title:say("这周的餐费够吗？", "Will the meal budget stretch?"), lab:storyCase("choice", 1),
      opening:[line("Maya", say("我打来确认下周的餐单。即食餐可能涨价，你想先改哪一项？", "I’m calling about next week’s order. Meal prices may go up. What would you change first?"))],
      context:say("Eric 留了 120 元。即食餐从 10 元涨到 12 元，食材包仍是 5 元。两种都可以单独买。", "Eric has 120. Ready meals rise from 10 to 12 and kits still cost 5. Either can be bought alone."),
      question:say("预算线上，哪一个最多可买数量会变？", "Which maximum affordable quantity changes?"),
      options:[
        say("两种上限都降低", "Both fall"),
        say("只有食材包上限降低", "Only the kit limit falls"),
        say("只有即食餐上限降低", "Only the meal limit falls"), unsure
      ], answer:2,
      reveal:[
        line("Eric", say("全买即食餐只能买 10 份了。全买食材包还是 24 包。", "With meals alone I can now buy 10. With kits alone I can still buy 24.")),
        line("Maya", say("那我先保留食材包的报价，只改餐价。", "I’ll keep the kit quote and change only the meal price."))
      ],
      logic:say("单项涨价让预算线绕另一截距旋转。若直接削减餐费预算，两种上限才会一起下降。", "A one-good price rise pivots the line about the other intercept. Cutting the budget lowers both limits.")
    },
    {
      title:say("改价后的餐单", "A revised order"), lab:storyCase("choice", 1),
      opening:[line("Maya", say("上次你订了 6 份餐、12 包食材。要把少买餐的钱都用来加食材吗？", "You ordered 6 meals and 12 kits. Will you use the money saved on meals to buy more kits?"))],
      context:say("试算中两种食物都可分，Eric 偏好固定，最喜欢各花一半预算。预算 120 元，新单价分别是 12 元和 5 元。", "In this model both foods are divisible. Eric prefers spending half on each. His budget is 120 and the new prices are 12 and 5."),
      question:say("相对原组合，最优购买量会怎么变？", "How do optimal quantities change from the old basket?"),
      options:[
        say("餐减少，食材不变", "Fewer meals, same kits"),
        say("餐减少，食材增加", "Fewer meals, more kits"),
        say("两种都减少", "Less of both"), unsure
      ], answer:0,
      reveal:[
        line("Eric", say("餐费还是 60 元，新价格只够 5 份。另 60 元还能买 12 包。", "The same 60 now buys 5 meals. The other 60 still buys 12 kits.")),
        line("Maya", say("原来少买一份餐也可能一分钱都没省下。", "So buying one fewer meal need not free up any cash."))
      ],
      logic:say("这里固定的是支出份额。相对价格与实际购买力的变化对食材包数量恰好抵消，换种偏好未必如此。", "The spending shares are fixed here. Substitution and purchasing power offset for kits. Other preferences can give a different result.")
    },
    {
      title:say("补足差价以后", "A top-up for the price rise"), lab:storyCase("compensation", 0),
      opening:[line("Alice Lee", say("假如多给你 12 元，原餐单就能买回来了。你还会照原样订吗？", "An extra 12 would cover your old basket. Would you order it again?"))],
      context:say("仅作假设。新预算 132 元，餐价 12 元，食材包 5 元，原组合为 6 份和 12 包。可分且各花一半最合意。", "Hypothetical budget 132. Meals cost 12 and kits 5. The old basket was 6 and 12. Goods are divisible and equal spending is preferred."),
      question:say("补足差价后，最优组合会怎样？", "What is optimal after compensation?"),
      options:[
        say("恢复原组合", "Return to the original basket"),
        say("比原来少买餐，多买食材", "Fewer meals and more kits than before"),
        say("和无补偿时完全相同", "Same as without compensation"), unsure
      ], answer:1,
      reveal:[
        line("Eric", say("我试着各花 66 元，会买 5.5 份餐和 13.2 包食材。", "At 66 each I’d buy 5.5 meals and 13.2 kits.")),
        line("Alice Lee", say("那多给的钱只保证买得起原餐单。你还能重新搭配。", "The top-up makes the old basket affordable. You can still rearrange it."))
      ],
      logic:say("补偿没有恢复相对价格。即食餐从 6 到 5.5 是替代效应，再从 5.5 到 5 是撤去补偿的收入效应。", "The relative price stays changed. The fall from 6 to 5.5 is substitution. Removing the top-up takes meals from 5.5 to 5 through the income effect.")
    },
    {
      title:say("留下的十二元", "Twelve left over"), lab:storyCase("choice", 1),
      opening:[line("Alice Lee", say("今天只结四份餐和十二包食材？昨天试算还能再买一份。", "Just four meals and twelve kits today? Yesterday’s plan allowed another meal."))],
      context:say("实际预算仍为 120 元，两笔支出为 48 元和 60 元。Eric 可以把钱留到下周，工作台只考虑本周的两种食物。", "The actual budget is 120. The bills are 48 and 60. Eric can keep cash for next week. The lab only includes this week’s two foods."),
      question:say("这张收据足以说明 Eric 选错了吗？", "Does this receipt establish a mistake?"),
      options:[
        say("足够，余钱必定浪费", "Yes, leftover cash is wasted"),
        say("不够，留钱也是一种选择", "No, saving is another option"),
        say("足够，超出了预算", "Yes, he overspent"), unsure
      ], answer:1,
      reveal:[
        line("Eric", say("我下周有早班，想留 12 元到时候买餐。今天只付这两笔。", "I’ll keep 12 for an early shift next week. These are today’s two bills.")),
        line("Alice Lee", say("那我只按实际购买的份数结账。", "I’ll ring up only what you bought."))
      ],
      logic:say("单期模型中两种商品越多越好，所以最优点花完预算。允许跨期使用现金就改变了选择集合。", "In the one-period model more of each good is preferred, so the optimum exhausts the budget. Saving introduces a future use for cash.")
    }
  ]
}
