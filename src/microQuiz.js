import {practice,strategyQuiz} from './transferQuestions.js'
import {storyCase} from './microComparisons.js'
import {microUnits} from './microUnits.js'

// Keep each diagnosis beside the option it addresses. IDs remain stable for review.
const sets={'micro-strategy':strategyQuiz}
const conclusions={}

const marketSource=["第 2 章 · 情境应用题","Chapter 2 · Application"]
conclusions['micro-market']={"zh":"价格和数量要一起看。只有一条曲线平移时可以辨别冲击，同时移动时还要找别的证据。","en":"Read price and quantity together. A single shift is easier to identify. Multiple shifts need more evidence."}
sets['micro-market']=[
  practice('micro-market-q0', marketSource,
    ["收成减少、顾客偏好与收入不变，竞争市场通常怎样变化？","A harvest falls while customer preferences and income are unchanged. What typically happens in a competitive market?"], [
      ["价格与数量都增加","Both price and quantity rise.","把供给减少误当成需求增加。","This mistakes a supply decrease for a demand increase."],
      ["价格升、数量降","Price rises and quantity falls."],
      ["价格降、数量升","Price falls and quantity rises.","把供给左移的价格、数量方向都写反了。","Both the price and quantity effects of a leftward supply shift are reversed."],
      ["两者不变","Both stay unchanged.","忽略减产造成的供给变化。","This ignores the supply change caused by lower production."],
    ], 1, ["供给左移。沿不变的需求曲线成交量下降。","Supply shifts left, and traded quantity falls along the unchanged demand curve."]),
  practice('micro-market-q1', marketSource,
    ["居民收入增加使正常品需求上升、供给不变，怎样变化？","Higher household income raises demand for a normal good while supply is unchanged. What happens?"], [
      ["价格降数量升","Price falls and quantity rises.","需求增加且供给向上倾斜时，价格不会因此下降。","With higher demand and upward-sloping supply, price does not fall as a result."],
      ["价格升数量降","Price rises and quantity falls.","把需求增加误当成供给减少。","This mistakes a demand increase for a supply decrease."],
      ["价格数量都升","Both price and quantity rise."],
      ["只有需求量沿原曲线移动","Only quantity demanded moves along the original curve.","把收入引起的曲线移动混同自身价格引起的沿线移动。","This confuses an income-induced curve shift with movement along the curve due to the good's own price."],
    ], 2, ["在每个价格下购买意愿提高是需求右移，不是自身价格引起的沿线移动。","Greater willingness to buy at every price is a rightward demand shift, not a movement along the curve caused by the good's own price."]),
  practice('micro-market-q2', marketSource,
    ["渡轮把票价上调 25%，客流减少 20%。若只看这次变化，能得出什么结论？","A ferry raises fares by 25% and ridership falls by 20%. What follows from this change alone?"], [
      ["票款增加 5%","Receipts rise 5%","两个百分比的基数不同，不能直接相减。","The percentage changes must be compounded."],
      ["票款减少 5%","Receipts fall 5%","降幅作用在调价后的票款上。","The volume reduction applies to the higher fare."],
      ["票款不变，利润变化未知","Receipts stay fixed, profit is unknown"],
      ["利润也必定不变","Profit must stay fixed too","乘客人数可能影响运营成本。","Passenger volume may affect operating costs."],
    ], 2, ["新票款是原来的 1.25 × 0.8 = 1 倍。没有成本记录无法判断利润。","Receipts scale by 1.25 × 0.8 = 1. Costs are unknown, so profit may change."]),
  practice('micro-market-q3', marketSource,
    ["Q=20(P/8)^(-2)，价格从8升至16，数量是多少？","Q = 20(P/8)^(-2). If price rises from 8 to 16, what is quantity?"], [
      ["40","40","把负指数误作正比例。","This treats a negative exponent as direct proportionality."],
      ["20","20","忽略价格已经翻倍，仍沿用原销量。","This retains the original sales quantity despite the price doubling."],
      ["10","10","只除以2，遗漏弹性指数2。","This divides by only 2, omitting the elasticity exponent of 2."],
      ["5","5"],
    ], 3, ["数量为20×2^(-2)=5。这是给定函数下的反事实，不是观察识别。","Quantity is 20 × 2^(-2) = 5. This is a counterfactual under the specified function, not a relationship identified from observation."]),
  practice('micro-market-q4', marketSource,
    ["旅游旺季带来更多买家，同时渔获减少。需求向下、供给向上，两条曲线都平移。均衡怎样变？","Tourists arrive as the catch falls. Downward demand shifts right and upward supply shifts left. How does equilibrium change?"], [
      ["价格和数量都上升","Price and quantity rise","忽略供给收缩压低成交量的作用。","A smaller catch pulls volume down."],
      ["价格上升，数量方向不定","Price rises, volume is ambiguous"],
      ["价格方向不定，数量下降","Price ambiguous, volume falls","两种冲击都推高价格。","Both shocks raise price."],
      ["价格上升，数量必定不变","Price rises, volume is fixed","数量抵消需要特定的冲击幅度。","Exact cancellation requires particular shifts."],
    ], 1, ["换到两者同变，再只改需求截距。两股力量对价格同向，对成交量反向。","Try both shifts and then vary demand alone. They reinforce on price but oppose on quantity."]),
]

const choiceSource=["第 3–4 章 · 情境应用题","Chapters 3–4 · Application"]
conclusions['micro-choice']={"zh":"预算决定哪些选择可行，偏好决定选哪一个。补足旧组合的差价并没有恢复相对价格。","en":"Budgets determine feasible baskets. Preferences guide the choice. Compensation leaves relative prices changed."}
sets['micro-choice']=[
  practice('micro-choice-q0', choiceSource,
    ["月票占用部分交通预算，剩下的钱买地铁和公交单程票。若月票降价而两种单程票价格不变，预算线怎样变？","After a monthly pass, a fixed travel budget covers metro and bus rides. The pass gets cheaper. Single fares stay fixed. How does the rides budget line move?"], [
      ["平行外移","Parallel shift outward"],
      ["只绕地铁轴截距旋转","Pivots around the metro intercept","两种票可支配的总额都增加了。","Extra funds can be spent on either mode."],
      ["斜率变陡","It gets steeper","斜率取决于两种单程票的比价。","The slope depends on relative single fares."],
      ["保持不动","No change","月票占用的预算减少了。","Less money goes to the pass."],
    ], 0, ["可用预算增加，最多可买的两种票数按相同比例提高。","More disposable funds raise both intercepts proportionally."]),
  practice('micro-choice-q1', choiceSource,
    ["只有X涨价，预算与Y价格不变，预算线怎样？","Only X becomes more expensive, while the budget and Y's price are unchanged. What happens to the budget line?"], [
      ["平行外移","It shifts outward in parallel.","价格变化改变斜率，收入变化才可能使两截距同比移动。","A price change changes the slope. an income change can move both intercepts proportionally."],
      ["两截距都不变","Both intercepts are unchanged.","X最大可买数量随其价格上升而减少。","The maximum affordable quantity of X falls as its price rises."],
      ["X截距下降，Y截距不变","The X-intercept falls and the Y-intercept stays unchanged."],
      ["Y截距下降","The Y-intercept falls.","Y价格和预算未变，Y截距不变。","Y's price and the budget are unchanged, so the Y-intercept is unchanged."],
    ], 2, ["I/Px变小，I/Py不变。预算线旋转。","I/Px falls while I/Py is unchanged, so the budget line rotates."]),
  practice('micro-choice-q2', choiceSource,
    ["补足涨价后原组合所需费用，能推出什么？","If income is increased to cover the original bundle after a price rise, what follows?"], [
      ["价格比恢复","The original price ratio is restored.","补钱不改变两种商品的价格比。","Adding income does not change the price ratio of the two goods."],
      ["必然仍选原组合","The original bundle must still be chosen.","能买回原组合不等于仍会选择它。","Being able to afford the original bundle does not mean it will still be chosen."],
      ["效用一定不变","Utility must be unchanged.","把购买力补偿混同保持效用的补偿。","This confuses purchasing-power compensation with compensation that preserves utility."],
      ["原组合再次可负担","The original bundle becomes affordable again."],
    ], 3, ["这是Slutsky购买力补偿。偏好最优组合仍可能改变，不能混同Hicks效用补偿。","This is Slutsky purchasing-power compensation. The preferred bundle may still change. it differs from Hicksian utility compensation."]),
  practice('micro-choice-q3', choiceSource,
    ["读者总把一半预算用于书籍。原预算 80 元，每本 10 元。书价涨至 15 元，补足原书篮的差额，其他价格不变。书可按份买。补偿后的选择如何？","A reader spends half of 80 on books costing 10 each. Price rises to 15. A grant covers the old basket’s extra cost. Other prices stay fixed. Allow fractional books. What is chosen?"], [
      ["仍买 4 本","Still 4 books","补足差额保证能买，未保证愿意照买。","Affordability does not imply choice."],
      ["买 2.67 本","2.67 books","只用了原预算，忽略了补偿。","This omits the grant."],
      ["买 6.67 本","6.67 books","把补偿后全部预算都拿来买书了。","This uses the whole new budget for books."],
      ["买约 3.33 本","About 3.33 books"],
    ], 3, ["原来买 4 本，差额 20 元。补偿后把 100 元的一半花在书上，50 除以 15 约为 3.33。","The original four books cost 20 extra. Half the new 100 buys 50 / 15, about 3.33 books."]),
  practice('micro-choice-q4', choiceSource,
    ["同样预算和价格，两个人购买组合不同，是否必有一人算错？","Two people with the same budget and prices choose different bundles. Must one have calculated incorrectly?"], [
      ["是，所有偏好相同","Yes, because all preferences are identical.","相同价格与预算并不意味着相同偏好。","Identical prices and budgets do not imply identical preferences."],
      ["是，便宜商品必须多买","Yes, because more of the cheaper good must be bought.","便宜本身不决定最优数量，仍需考虑偏好。","Cheapness alone does not determine optimal quantity. preferences still matter."],
      ["不一定，偏好与其他约束可能不同","Not necessarily: preferences and other constraints may differ."],
      ["不一定，因为预算不约束选择","Not necessarily, because budgets do not constrain choices.","预算仍约束两人，只是不单独决定唯一组合。","The budget constrains both people but does not alone determine a unique bundle."],
    ], 2, ["最优选择取决于偏好与约束。预算可行不代表只有一种合理选择。","Optimal choices depend on preferences and constraints. Budget feasibility does not imply a single reasonable choice."]),
]

const productionSource=["第 6–7 章 · 情境应用题","Chapters 6–7 · Application"]
conclusions['micro-production']={"zh":"固定设备看劳动的增量，固定目标看投入如何替换。改变全部投入才能讨论规模报酬。","en":"Hold equipment fixed to study marginal product and output fixed to study substitution. Scale requires varying every input."}
sets['micro-production']=[
  practice('micro-production-q0', productionSource,
    ["同样的机器，车间用两人做 50 件，三人做 72 件，四人做 90 件。第四人加入后，哪项成立？","With fixed machines, two workers make 50 units, three make 72 and four make 90. What happens with worker four?"], [
      ["边际产量为负","Marginal product is negative","总量增加说明边际产量为正。","Output increased, so the increment is positive."],
      ["人均产量上升","Average output rises","新增的 18 件低于原人均 24 件。","The extra 18 is below the previous average of 24."],
      ["总产量上升，人均产量下降","Total rises and average falls"],
      ["平均与边际产量相同","Average equals marginal product","四人平均是 22.5 件，第四人只增加 18 件。","The new average is 22.5 while the increment is 18."],
    ], 2, ["从 72 到 90 是总量上升。每人产量从 24 降至 22.5。","Output rises from 72 to 90 but output per worker falls from 24 to 22.5."]),
  practice('micro-production-q1', productionSource,
    ["设备固定而不断加人，边际产量递减意味着什么？","With equipment fixed and more workers added, what does diminishing marginal product mean?"], [
      ["总产量一定下降","Total output must fall.","增量变小不等于增量为负。","A smaller increment is not necessarily a negative increment."],
      ["每个新增人带来的产量增量减少","Each additional worker adds less output than the previous one."],
      ["设备增加无效","Adding equipment is ineffective.","比较时设备固定，不能推论增加设备无效。","Equipment is fixed in this comparison. it does not establish that adding equipment would be ineffective."],
      ["工人越来越懒","Workers become lazier.","技术与设备约束不等于个人工作态度。","Technological and equipment constraints are not a judgment about individual work attitudes."],
    ], 1, ["增量递减仍可为正，因此总量可能继续上升。","The declining increment can remain positive, so total output may keep rising."]),
  practice('micro-production-q2', productionSource,
    ["不可退的历史装修费，对是否接受新订单怎样处理？","How should a nonrefundable past renovation expense affect a decision to accept a new order?"], [
      ["全部算作新增成本","Count it entirely as an additional cost.","已付不可退的钱不会因新订单再发生。","An expense already paid and nonrefundable does not recur because of the new order."],
      ["已付就不存在长期成本","Once paid, it means there are no long-run costs.","沉没不等于未来没有任何长期成本。","Being sunk does not imply the absence of all future long-run costs."],
      ["把它变成额外收入","Turn it into extra revenue.","既不能退回，也不会变成新收入。","It can neither be refunded nor become new revenue."],
      ["不因接单改变，不能作为增量成本","It does not change with the order and should not count as an incremental cost."],
    ], 3, ["沉没成本不可收回。机会成本和未来可避免支出仍重要。","Sunk costs cannot be recovered. opportunity costs and future avoidable expenditures still matter."]),
  practice('micro-production-q3', productionSource,
    ["诊所必须完成 60 次检查。技术为 Q = 10√(LK)，L 是工时，K 是设备时。两种时价相同，以下可行组合哪个最省钱？","A clinic needs 60 tests with Q = 10√(LK), where labor and machine hours have the same positive price. Which feasible combination costs least?"], [
      ["L = 4, K = 9","L = 4, K = 9","总时间为 13，比均衡搭配多一小时。","This takes 13 hours, one above the minimum."],
      ["L = 6, K = 6","L = 6, K = 6"],
      ["L = 12, K = 3","L = 12, K = 3","产量合格，但多用了三小时。","This meets the target but takes three extra hours."],
      ["L = 2, K = 18","L = 2, K = 18","只节约人工可能增加总成本。","Saving labor alone can increase total cost."],
    ], 1, ["四种组合的乘积都为 36。价格相同，比较总时数，6 加 6 最低。","All products equal 36. With equal prices, minimize total hours. Six plus six is least."]),
  practice('micro-production-q4', productionSource,
    ["诊所目标服务量不变，劳动相对设备变贵，且允许替代，通常怎样？","The clinic's target service volume is unchanged, labor becomes more expensive relative to equipment, and substitution is feasible. What typically happens?"], [
      ["必须更多用劳动","More labor must be used.","相对变贵通常使替代方向远离劳动。","A relative increase in labor costs generally encourages substitution away from labor."],
      ["不需重算成本","Costs need not be recalculated.","价格比改变后应重新比较可行组合成本。","After the price ratio changes, compare the costs of feasible input combinations again."],
      ["向相对便宜设备替代","Substitute toward relatively cheaper equipment."],
      ["产量必然自动翻倍","Output automatically doubles.","题目要求产量保持不变。","The question requires output to remain unchanged."],
    ], 2, ["沿同一等产量线重新选择成本最低组合。实际能否替代取决于技术。","Choose a new cost-minimizing combination on the same isoquant. Feasible substitution depends on technology."]),
]

const competitionSource=["第 8–9 章 · 情境应用题","Chapters 8–9 · Application"]
conclusions['micro-competition']={"zh":"短期停产比较可避免成本。分析政策时分别看成交量、买方支付和卖方净得。","en":"Use avoidable costs for shutdown. For policy, check actual trades, buyer prices and net seller receipts."}
sets['micro-competition']=[
  practice('micro-competition-q0', competitionSource,
    ["收入900、可避免成本700、不可避免费用400，生产与停产损益？","Revenue is 900, avoidable costs 700, and unavoidable costs 400. What are profit or loss under production and shutdown?"], [
      ["200与0","200 and 0","遗漏两种选择都须支付的400元。","The 400 dollars payable under either choice is missing."],
      ["−200与−400","−200 and −400"],
      ["−1100与−700","−1,100 and −700","把收入当成了支出。","Revenue has been treated as an expense."],
      ["−400与−200","−400 and −200","两种决策损益写反了。","The profit or loss figures for the two decisions are reversed."],
    ], 1, ["生产900−700−400=−200。停产仍承担400。","Production gives 900 − 700 − 400 = −200. shutdown still incurs 400."]),
  practice('micro-competition-q1', competitionSource,
    ["短期继续生产但亏损，能证明什么？","What can continued short-run production at a loss establish?"], [
      ["永远不该退出","The firm should never exit.","短期继续不保证下一期也值得经营。","Continuing in the short run does not guarantee that operating next period is worthwhile."],
      ["长期利润为正","Long-run profit is positive.","当前有亏损不能推出长期盈利。","A current loss does not establish long-run profitability."],
      ["收入可能覆盖可避免成本，减少损失","Revenue may cover avoidable costs and reduce the loss."],
      ["固定成本无须支付","Fixed costs need not be paid.","不可避免费用仍会发生。","Unavoidable costs will still be incurred."],
    ], 2, ["短期继续与长期可持续是不同判断。","Continuing in the short run and being sustainable in the long run are different judgments."]),
  practice('micro-competition-q2', competitionSource,
    ["冷库市场原来每吨 50 元。政府规定最低价 45 元，随后每吨再向卖家征税 6 元。税后无底价时买家付 53 元。哪项成立？","Cold storage used to cost 50 per ton. A buyer price floor of 45 is followed by a seller tax of 6. Without the floor buyers would now pay 53. What happens?"], [
      ["买家只付 45 元","Buyers pay 45","底价是下限，不能把更高的价格压低。","A floor cannot push a higher price down."],
      ["卖家净得 53 元","Sellers keep 53","忘了扣除每吨的税费。","The seller must remit the tax."],
      ["卖家净得 39 元","Sellers keep 39","先把不生效的底价当成实际成交价了。","This uses the nonbinding floor as the price."],
      ["底价不生效，卖家净得 47 元","Floor slack, sellers keep 47"],
    ], 3, ["先看含税买价是否低于底价。53 高于 45，扣除 6 后卖家得 47。","Check the tax-inclusive price against the floor. Since 53 exceeds 45, sellers keep 53 minus 6."]),
  practice('micro-competition-q3', competitionSource,
    ["Pd=20−0.1Q，Ps=4+0.1Q，每单位税4。均衡Q、买方价、卖方净价？","Pd = 20 − 0.1Q and Ps = 4 + 0.1Q, with a unit tax of 4. What are equilibrium Q, the buyer price, and the seller's net price?"], [
      ["60，14，10","60，14，10"],
      ["80，12，8","80，12，8","遗漏税费引起的数量调整。","The quantity adjustment caused by the tax is missing."],
      ["60，10，14","60，10，14","买方含税价应比卖方净价高4。","The buyer's tax-inclusive price should exceed the seller's net price by 4."],
      ["100，10，6","100，10，6","该数量不满足含税供需相等。","That quantity does not satisfy equality of tax-adjusted supply and demand."],
    ], 0, ["20−0.1Q=4+0.1Q+4，Q=60，买方14、卖方10。","20 − 0.1Q = 4 + 0.1Q + 4, giving Q = 60, buyer price 14, and seller price 10."]),
  practice('micro-competition-q4', competitionSource,
    ["影院卖票可带来 700 元收入，放映成本 500 元，租金 400 元。停业可退回其中 250 元，其余无法收回。今晚应如何选？","A cinema can earn 700 from tickets and pay 500 to screen a film. Rent is 400. Closing recovers 250 of rent. The rest is unavoidable. What should it do tonight?"], [
      ["开业，多得 200 元","Open, gain 200","开业要放弃能退的 250 元。","Opening forfeits a refund of 250."],
      ["停业，少亏 50 元","Close, lose 50 less"],
      ["停业，少亏 200 元","Close, lose 200 less","停业仍损失不能退的 150 元。","Closing still costs the nonrefundable 150."],
      ["两者一样","Indifferent","可退租金高于营业新增贡献。","The refund exceeds the operating contribution."],
    ], 1, ["开业亏 200，停业亏 150。可避免的租金改变了短期决策。","Opening loses 200 and closing loses 150. Refundable rent changes the short-run choice."]),
]

const pricingSource=["第 10–11 章 · 情境应用题","Chapters 10–11 · Application"]
conclusions['micro-pricing']={"zh":"企业要看多卖一单位怎样影响总利润。顾客签约前比全年成本，签约后再看一次服务的增量。","en":"Firms compare incremental profit. Customers compare full bills before signing and incremental costs afterward."}
sets['micro-pricing']=[
  practice('micro-pricing-q0', pricingSource,
    ["垄断企业先用哪个条件找内部利润最优产量？","Which condition does a monopolist first use to find an interior profit-maximizing quantity?"], [
      ["P=0","P=0","价格为零不是利润最大化条件。","A zero price is not a profit-maximization condition."],
      ["MR=MC","MR=MC"],
      ["总收入最大","Maximum total revenue","收入最大化忽略生产成本。","Revenue maximization ignores production costs."],
      ["平均成本最高","Maximum average cost","平均成本最高不是利润目标。","Maximizing average cost is not the profit objective."],
    ], 1, ["先用边际收益等于边际成本找量，再由需求读价，并核对边界。","First find quantity where marginal revenue equals marginal cost, then read price from demand and check the boundaries."]),
  practice('micro-pricing-q1', pricingSource,
    ["价格提高是否一定提高利润？","Does a price increase necessarily raise profit?"], [
      ["一定","Always","单价提高可能损失足够多销量。","A higher unit price may lose enough sales to reduce profit."],
      ["只要本地仅一家就一定","Always, as long as there is only one local firm","本地唯一不消除顾客放弃或寻找替代的选择。","Being the only local firm does not remove customers' options to abstain or find substitutes."],
      ["不一定，销量和成本也会变化","Not necessarily: sales and costs can also change."],
      ["利润与价格无关","Profit is unrelated to price.","利润通过销售收入与价格相关。","Profit is linked to price through sales revenue."],
    ], 2, ["需求约束使收入和利润不随单价机械上升。","The demand constraint means revenue and profit do not rise mechanically with unit price."]),
  practice('micro-pricing-q2', pricingSource,
    ["音乐平台按次收费 8 元，会员月费 30 元再加每次 3 元。每月多少次开始严格省钱？","A music service charges 8 per use or 30 per month plus 3 per use. At what whole number of uses does membership first save money?"], [
      ["4 次","4","只比较了月费和普通总价，遗漏使用费。","This ignores the member usage fee."],
      ["6 次","6","六次只能打平，还没有节省。","Six uses give a tie, not a saving."],
      ["7 次","7"],
      ["10 次","10","十次能省钱，但更早已越过门槛。","Ten saves money but is not the first such count."],
    ], 2, ["每次少付 5 元。要严格超过月费 30 元，使用次数必须大于 6。","Each use saves 5. Covering more than the fee requires more than six uses."]),
  practice('micro-pricing-q3', pricingSource,
    ["P=160−5Q，MC=40，MR=160−10Q，最优Q与P？","P = 160 − 5Q, MC = 40, and MR = 160 − 10Q. What are optimal Q and P?"], [
      ["24，40","24，40","错误地用P=MC代替MR=MC。","This incorrectly uses P = MC instead of MR = MC."],
      ["16，80","16，80","该数量下MR=0，低于MC40。","At that quantity MR = 0, below MC of 40."],
      ["12，40","12，40","40是边际成本，不是需求曲线上的售价。","40 is marginal cost, not the selling price on the demand curve."],
      ["12，100","12，100"],
    ], 3, ["MR=MC得Q=12。代入需求P=100。","MR = MC gives Q = 12. substituting into demand gives P = 100."]),
  practice('micro-pricing-q4', pricingSource,
    ["某展馆统一收费。原售 40 张，每张 30 元。降到 29 元可售 42 张，每位新增参观者成本 10 元。其他成本不变。应降价吗？","A gallery sells 40 tickets at 30. At a uniform price of 29 it could sell 42. Each extra visitor costs 10. Other costs stay fixed. Should it cut price to raise profit?"], [
      ["应该，新增收入 58 元","Yes, extra revenue is 58","原有四十张每张也少收一元。","The original 40 also pay one less."],
      ["不应，利润减少 2 元","No, profit falls by 2"],
      ["应该，利润增加 18 元","Yes, profit rises by 18","收入增加 18，还要扣新增成本。","The 18 is extra revenue before costs."],
      ["不应，利润减少 40 元","No, profit falls by 40","遗漏两张新增票带来的贡献。","This ignores the extra tickets’ contribution."],
    ], 1, ["票款从 1200 到 1218，增加 18，成本多 20。统一降价影响所有旧票。","Revenue rises from 1,200 to 1,218. Extra costs are 20. The lower price applies to all buyers."]),
]

const workSource=["第 14 章 · 情境应用题","Chapter 14 · Application"]
conclusions['micro-work']={"zh":"工资影响每个新增工时的净贡献。实际工时还受自愿供给限制，市场工资需要结合就业量来解释。","en":"Compare each hour’s contribution with pay, then check availability. Read market wages alongside employment."}
sets['micro-work']=[
  practice('micro-work-q0', workSource,
    ["花店最后一小时多卖 120 元，花材多用 55 元，工资 60 元。另有不随营业时间变化的日租 30 元。应怎样判断？","An extra hour brings a florist 120 in sales, uses 55 in flowers and costs 60 in wages. Daily rent of 30 is unchanged. What follows?"], [
      ["开店，多赚 60 元","Open, earn 60 more","只扣了工资，遗漏花材。","This omits the extra flowers."],
      ["关店，少亏 25 元","Close, avoid a loss of 25","日租不会因关门省下。","Closing does not save daily rent."],
      ["开店，多赚 5 元","Open, earn 5 more"],
      ["无差别，因为租金固定","Indifferent because rent is fixed","租金相同仍要比较其余差额。","Other differences remain even if rent cancels."],
    ], 2, ["新增贡献为 65 元，足够支付 60 元工资。只计这次决定改变的收支。","The contribution of 65 covers the wage of 60. Include only flows changed by the decision."]),
  practice('micro-work-q1', workSource,
    ["球场每小时新增贡献依次为 80、60、40、20 元，时薪 40 元。若只统计严格增加利润的小时，会安排多久？","An arena earns successive hourly contributions of 80, 60, 40 and 20 before wages. Pay is 40 per hour. How many hours strictly raise profit?"], [
      ["一小时","One","第二小时仍有正净收益。","The second still earns a positive margin."],
      ["三小时","Three","第三小时恰好打平，没有严格获益。","The third breaks even and adds no profit."],
      ["四小时","Four","最后一小时会减少总利润。","The final hour cuts total profit."],
      ["两小时","Two"],
    ], 3, ["净贡献依次为 40、20、0、负 20。第三小时可做可不做，题目只计严格改善。","Net returns are 40, 20, zero and minus 20. The firm is indifferent about hour three."]),
  practice('micro-work-q2', workSource,
    ["第四小时贡献20、工资40，是否有严格新增利润激励？","The fourth hour contributes 20 and costs a wage of 40. Is there a strict incentive to add it for profit?"], [
      ["没有，该小时净收益−20","No. That hour's net gain is −20."],
      ["有，仍有收入","Yes. It still generates revenue.","有销售收入不保证覆盖新增工资。","Sales revenue does not guarantee coverage of the additional wage."],
      ["有，工资越高收益越高","Yes. A higher wage means a higher gain.","其他条件不变，提高工资会降低雇主净收益。","All else equal, a higher wage reduces the employer's net gain."],
      ["与成本无关","Costs are irrelevant.","新增成本是判断接单的必要部分。","Additional cost is an essential part of deciding whether to accept the order."],
    ], 0, ["比较该小时的边际贡献与工资，不能用前几小时平均盈利掩盖。","Compare that hour's marginal contribution with its wage. average profits from earlier hours cannot conceal the loss."]),
  practice('micro-work-q3', workSource,
    ["一个竞争市场工资从 50 升到 60，总就业从 80 降到 70。需求向下，供给向上，仅一条曲线平移。哪项最吻合？","Competitive pay rises from 50 to 60 as employment falls from 80 to 70. Demand slopes down and supply up. Only one curve shifts. Which shift fits?"], [
      ["劳动需求增加","Higher labor demand","需求增加时就业也会上升。","Higher demand would also raise employment."],
      ["劳动供给减少","Lower labor supply"],
      ["劳动供给增加","Higher labor supply","供给增加会压低工资。","Greater supply would lower pay."],
      ["劳动需求减少","Lower labor demand","需求减少会同时压低工资和就业。","Demand contraction lowers both pay and jobs."],
    ], 1, ["供给向左移，沿原需求曲线到达工资更高、雇用更少的位置。","A leftward supply shift moves along demand to higher pay and lower employment."]),
  practice('micro-work-q4', workSource,
    ["配送站前三小时各贡献 50 元，第四小时贡献 30 元，时薪 40 元。新设备使各小时贡献都翻倍，但工人最多愿做两小时。哪个量变化？","A courier earns contributions of 50 for each of three hours and 30 for the fourth. Pay is 40. Equipment doubles every contribution. The worker offers two hours at most. What changes?"], [
      ["需求与实际工时都增加","Demand and hours both rise","设备无法延长工人的可用时间。","Equipment does not relax the time limit."],
      ["两者都不变","Neither changes","第四小时贡献从低于变成高于工资。","Hour four now covers the wage."],
      ["需求增加，实际工时不变","Demand rises, actual hours stay fixed"],
      ["需求不变，实际工时增加","Demand unchanged, hours rise","忽略第四小时变化和工时上限。","This misses both the fourth hour and the cap."],
    ], 2, ["雇主想要的工时从三到四，工人仍只供给两小时。比较工作台的需求与自愿上限。","Desired hours rise from three to four. The worker still supplies only two. Compare demand with availability."]),
]

const riskSource=["第 5、17 章 · 情境应用题","Chapters 5 and 17 · Application"]
conclusions['micro-risk']={"zh":"先看风险由谁承担，再看签约前谁有信息、签约后谁能选择行动。","en":"Identify who bears risk, who knows quality before signing and who controls care afterward."}
sets['micro-risk']=[
  practice('micro-risk-q0', riskSource,
    ["两种保修方案中，甲必付 300 元，乙有 10% 概率付 3000 元，否则付零。服务相同。哪项必然成立？","Plan A costs 300 for sure. B costs 3,000 with probability 10% and zero otherwise. Service is identical. What must hold?"], [
      ["平均支出与波动都相同","Same mean and variability","甲没有支出波动，乙有。","A is certain and B is risky."],
      ["平均支出相同，风险不同","Same mean, different risk"],
      ["乙平均更便宜","B costs less on average","不能只看最常见的零支出。","The most frequent outcome omits the costly state."],
      ["所有人选甲","Everyone chooses A","风险中性者对两者无差异。","Risk-neutral buyers are indifferent."],
    ], 1, ["乙的期望支出是 300 元，但实际支出在两种状态间变化。","B has expected cost 300 but its realized expense varies."]),
  practice('micro-risk-q1', riskSource,
    ["风险厌恶者是否可能接受高于期望损失的完全保障费？","Might a risk-averse person accept a full-insurance premium above expected loss?"], [
      ["不可能","Impossible","忽略风险厌恶者对减少波动的价值。","This ignores the value a risk-averse person places on reduced variability."],
      ["只有算错才会","Only through a calculation mistake","支付风险溢价可能符合其偏好。","Paying a risk premium can be consistent with the person's preferences."],
      ["可能，为减少风险支付风险溢价","Yes. They may pay a risk premium to reduce uncertainty."],
      ["任何保障费都愿付","They would pay any premium.","风险溢价有边界，不是接受任意价格。","The willingness to pay a risk premium is limited, not acceptance of any price."],
    ], 2, ["须结合效用、保障条款与可支付能力，不能仅看平均损失。","Utility, coverage terms, and affordability matter. average loss alone is insufficient."]),
  practice('micro-risk-q2', riskSource,
    ["交易前难区分质量，优质卖方退出，更接近什么？","Quality is difficult to distinguish before trade, and high-quality sellers withdraw. What does this most closely describe?"], [
      ["道德风险","Moral hazard","道德风险指交易后的隐藏行为。","Moral hazard concerns hidden actions after a transaction."],
      ["边际成本递增","Increasing marginal cost","此处没有新增产量成本的信息。","No information about the cost of additional output is provided here."],
      ["规模经济","Economies of scale","信息筛选不能被替换为规模经济。","Information-based selection cannot be replaced by economies of scale."],
      ["逆向选择","Adverse selection"],
    ], 3, ["隐藏类型影响交易参与是逆向选择。交易后隐藏行为属于另一问题。","Hidden types affecting participation create adverse selection. hidden actions after contracting are a different issue."]),
  practice('micro-risk-q3', riskSource,
    ["防盗锁花 120 元，使损失 4000 元的概率从 10% 降到 5%。保险赔 60%，保费固定。若只比较平均支出，装锁对谁划算？","A lock costs 120 and cuts the chance of a 4,000 loss from 10% to 5%. Insurance covers 60% at a fixed premium. Based on expected costs, who benefits?"], [
      ["总资源有净收益，车主自己没有","Positive overall, negative for the owner"],
      ["两者都获益","Both benefit","车主只能保留减少损失的四成。","The owner retains just 40% of the avoided loss."],
      ["两者都不获益","Both lose","总损失减少 200，超过锁的成本。","Total avoided loss of 200 exceeds the cost."],
      ["车主无差异，总体获益","Owner indifferent, positive overall","把保险赔付比例当成自付比例了。","Coverage is not the share paid by the owner."],
    ], 0, ["总收益 200 元，车主收益 80 元。各自扣去 120 元，净收益一正一负。","Overall savings are 200 and private savings 80. Deduct 120 from each to see opposite signs."]),
  practice('micro-risk-q4', riskSource,
    ["出租相机时，哪种安排最直接改善签约后用户疏于保管的问题？","Which rental contract most directly encourages a camera user to take care after signing?"], [
      ["出租前核实相机型号","Verify the model before rental","设备身份信息不能改变用户保管的后果。","Identifying the camera leaves care incentives unchanged."],
      ["任何损坏都免费换新","Replace all damage free","损坏成本全由出租方承担。","The owner bears all damage costs."],
      ["所有客户预付相同且不退的费用","Charge everyone the same nonrefundable fee","固定费用不会随保管行为变化。","The fixed payment does not depend on care."],
      ["用户承担一部分损坏费用","Make users pay part of damage"],
    ], 3, ["分担损失能提高小心保管的私人收益，同时减少风险保障。","Sharing losses increases the private return to care while reducing protection."]),
]

const publicSource=["第 18 章 · 情境应用题","Chapter 18 · Application"]
conclusions['micro-public']={"zh":"区分外部损害、收费和资源成本。服务是否值得提供和能否自愿筹足经费是两个问题。","en":"Separate harm, charges and resource costs. Social value and voluntary funding can differ."}
sets['micro-public']=[
  practice('micro-public-q0', publicSource,
    ["企业未承担的噪声损害属于什么？","Noise damage that a firm does not bear is what?"], [
      ["企业现金支出","A cash expense of the firm","题目明确企业未支付该项损害。","The question explicitly states that the firm does not pay for this harm."],
      ["正外部性","A positive externality","损害他人是负面影响，不是外部收益。","Harm to others is a negative effect, not an external benefit."],
      ["负外部性","A negative externality"],
      ["政府收入","Government revenue","损害不是给政府的付款。","The harm is not a payment to the government."],
    ], 2, ["影响未参与交易的居民且未计入企业决策的代价。","It harms residents outside the transaction, and the cost is not included in the firm's decision."]),
  practice('micro-public-q1', publicSource,
    ["路灯近似公共品的理由？","Why is street lighting approximately a public good?"], [
      ["政府采购","The government purchases it.","政府也会采购私人品，供给者不能决定消费属性。","Governments also buy private goods. the provider does not determine consumption properties."],
      ["没有成本","It has no cost.","公共品也需资源生产和维护。","Public goods also require resources to produce and maintain."],
      ["所有人都喜欢","Everyone likes it.","喜好一致不是公共品定义。","Identical preferences are not the definition of a public good."],
      ["难排除且通常非竞争","Exclusion is difficult and consumption is generally nonrival."],
    ], 3, ["按消费属性分类，政府提供不是充分条件。","Classification depends on consumption properties. government provision alone is insufficient."]),
  practice('micro-public-q2', publicSource,
    ["开放水池容量有限，与照明相比有什么不同？","An open water reservoir has limited capacity. How does it differ from lighting?"], [
      ["取走水减少他人可用量","Water taken by one person reduces the amount available to others."],
      ["水永远无竞争","Water is always nonrival.","有限存量使取水具有竞争性。","A limited stock makes water withdrawal rival."],
      ["免费所以不稀缺","Being free means it is not scarce.","零收费不等于资源不稀缺。","A zero charge does not make a resource nonscarce."],
      ["水是无限公共品","Water is an unlimited public good.","把难排除误当成没有竞争性。","This confuses difficulty of exclusion with absence of rivalry."],
    ], 0, ["公共资源可难排除但具有竞争性。","A common resource can be difficult to exclude people from while remaining rival."]),
  practice('micro-public-q3', publicSource,
    ["每批染料的外部损害是 12 元，现有排放费 7 元。无其他扭曲且产量为正。要对齐边际成本，应怎样调整？","Damage is 12 per batch. An existing charge is 7 per batch. With no other distortions and positive production, how should costs be aligned?"], [
      ["再加 12 元","Raise the fee by 12","已有收费也进入企业成本。","The existing charge already affects private costs."],
      ["再加 5 元","Raise the fee by 5"],
      ["把收费降到 5 元","Reduce the fee to 5","差额是增量，不是目标水平。","The gap is an increase, not the target."],
      ["保持 7 元，另收固定年费","Keep 7 plus a yearly lump sum","固定年费不改变多做一批的成本。","A fixed fee does not change marginal cost."],
    ], 1, ["收费总额要等于每批损害 12 元。已有 7 元，还需 5 元。","The total charge should equal marginal damage of 12. Adding 5 to 7 closes the gap."]),
  practice('micro-public-q4', publicSource,
    ["社区防洪警报让 50 户各受益 30 元，成本 1200 元。只有 20 户愿各出 30 元，未付款者也能听到。哪项判断成立？","A flood alarm benefits each of 50 households by 30 and costs 1,200. Just 20 pledge 30 each. Nonpayers hear it too. What follows?"], [
      ["缺口 600 元证明不值得建","The 600 gap proves a social loss","承诺出资低于全部受益。","Pledges exclude benefits to nonpayers."],
      ["承诺出资就是全部社会收益","Pledges measure all benefits","未付款家庭也享受服务。","Nonpayers also benefit from the service."],
      ["净收益 300 元，仍缺 600 元","Net benefit 300, funding gap 600"],
      ["净收益可自动填补资金缺口","Net benefit automatically pays the bill","受益并不自动变成可用资金。","Benefits do not automatically become cash."],
    ], 2, ["总受益 1500 元，承诺仅 600 元。价值与可筹资金回答不同的问题。","Benefits total 1,500. Pledges total 600. Valuation and finance answer different questions."]),
]

const allocationSource=["第 16、19 章 · 情境应用题","Chapters 16 and 19 · Application"]
conclusions['micro-allocation']={"zh":"逐人比较得失，再判断是否仍有改善空间。市场会相互影响，报价的呈现也可能影响判断。","en":"Check individual gains before asking about efficiency. Markets can feed back into each other and presentation can affect choices."}
sets['micro-allocation']=[
  practice('micro-allocation-q0', allocationSource,
    ["双方自愿交换，各改善且无第三方损害，属于什么？","Two parties voluntarily trade, both improve, and no third party is harmed. What is this?"], [
      ["已证明公平","Proof of fairness","效率改进不能单独证明分配公平。","An efficiency improvement alone does not establish distributive fairness."],
      ["帕累托改进","A Pareto improvement"],
      ["全部市场均衡","Equilibrium in all markets","一次交换不证明全部市场清算。","One exchange does not establish that all markets clear."],
      ["一定增加实物总量","A necessary increase in total physical resources","既有资源重新分配也能使双方更满意。","Reallocating existing resources can make both parties better off."],
    ], 1, ["改进不要求增加资源，但不证明整个配置已有效或公平。","An improvement need not increase resources, but it does not prove the entire allocation efficient or fair."]),
  practice('micro-allocation-q1', allocationSource,
    ["两户交换车位后都更满意，但堵住了邻居的通道且未补偿。能认定此次变动是帕累托改进吗？","Two households prefer their swapped parking spots, but the swap blocks a neighbor’s access without compensation. Is this a Pareto improvement?"], [
      ["是，交易双方自愿","Yes, both parties agree","遗漏了第三人的损失。","The neighbor’s loss matters."],
      ["是，获益人数更多","Yes, more people gain","人数多数不能替代无人受损。","A majority gain does not rule out harm."],
      ["不是，邻居受损","No, the neighbor loses"],
      ["无法判断，必须先把效用相加","Unknown until utilities are added","帕累托准则不需要加总不同人的效用。","This criterion does not sum utilities across people."],
    ], 2, ["检查每位受影响者。即使双方都获益，只要有第三人受损就不满足条件。","Check everyone affected. A loss to a third party rules out a Pareto improvement."]),
  practice('micro-allocation-q2', allocationSource,
    ["两种资源各有 12 份，效用均为 √(xy)。起初 A 得 (9,3)，B 得 (3,9)。后来 A 得 (8,8)，B 得 (4,4)。哪项正确？","Each good totals 12. Both utilities equal √(xy). Holdings move from (9,3) and (3,9) to (8,8) and (4,4). What follows?"], [
      ["新配置有效，但 B 变差","Efficient now, but B loses"],
      ["两人都改善","Both gain","B 的效用从约 5.2 降到 4。","B falls from about 5.2 to 4."],
      ["分配不平均，所以无效率","Unequal, hence inefficient","两人都有相同的边际替代率。","Their marginal rates of substitution coincide."],
      ["资源约束不再满足","Resource feasibility fails","每种资源仍然合计为 12。","Each good still totals 12."],
    ], 0, ["两人现在各自的两种数量相等，位于契约曲线上。B 的效用仍低于原来。","Both now have equal quantities of the two goods and lie on the contract curve. B is worse off than before."]),
  practice('micro-allocation-q3', allocationSource,
    ["两替代品市场联动为0时，单市场与联立冲击计算怎样？","When cross-market links between two substitutes are zero, how do single-market and simultaneous shock calculations compare?"], [
      ["必然相反","They must be opposite.","联动为零不产生反方向的跨市场作用。","Zero linkage creates no opposite-direction cross-market effect."],
      ["永不相同","They can never match.","两个方法在没有反馈时可以相同。","Without feedback, the two methods can give the same result."],
      ["其他市场仍必变化","The other market must still change.","没有联动且其他条件不变，另一市场不会因此变。","With no linkage and all else unchanged, the other market does not change as a result."],
      ["在此模型中相同","They are the same in this model."],
    ], 3, ["没有跨市场需求反馈，联立不会额外改变受冲击市场结果。","Without cross-market demand feedback, solving jointly does not further change the shocked market's outcome."]),
  practice('micro-allocation-q4', allocationSource,
    ["机票需求增加后票价上涨，更多旅客改坐火车。铁路供给向上。若火车票也涨价，固定火车票价的模型会遗漏什么？","An increase in flight demand raises fares and sends travelers to rail. Rail supply slopes up. If rail fares rise too, what does holding rail fares fixed miss?"], [
      ["火车票变贵会进一步降低机票需求","Higher rail fares further cut air demand","两种交通工具在这里互相替代。","The two modes are substitutes."],
      ["火车票变贵会让部分旅客转回航空","Some travelers switch back to flights"],
      ["两边票价都必须回到起点","Both fares must return to baseline","最初需求变化仍然存在。","The original demand shift persists."],
      ["旅客会同时完全放弃两种交通","Travelers abandon both modes","题设没有给出这种极端反应。","The scenario gives no such extreme response."],
    ], 1, ["替代品涨价会反馈到原市场。把工作台的联动调到零，再比较两种求解。","Higher substitute prices feed back into air demand. Turn the cross-market link off and compare the two solutions."]),
]

// Reopen the matching mechanism with the lesson's units, not the quiz numbers.
const reviewExperiments={
  'micro-market':['market','market','elasticity','elasticity','market'],
  'micro-choice':['choice','choice','compensation','compensation','choice'],
  'micro-production':['production','production','inputs','inputs','inputs'],
  'micro-competition':['shutdown','shutdown','policy','policy','shutdown'],
  'micro-pricing':['monopoly','monopoly','tariff','monopoly','monopoly'],
  'micro-work':['work','work','work','laborMarket','work'],
  'micro-risk':['risk','risk','risk','care','care'],
  'micro-public':['externality','commons','commons','externality','commons'],
  'micro-allocation':['allocation','allocation','allocation','feedback','feedback']
}
for(const [id,kinds] of Object.entries(reviewExperiments)){
  sets[id].forEach((q,index)=>{ q.reviewLab=storyCase(kinds[index]) })
}
export const microModules=Object.fromEntries(microUnits.map(u=>[u.id,{
  title:{zh:u.title,en:u.title},story:[],
  takeaway:conclusions[u.id]??{zh:u.bridge+' '+u.limit,en:u.bridge+' '+u.limit},
  quiz:sets[u.id]
}]))
