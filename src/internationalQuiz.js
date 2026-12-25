import {internationalChapters} from './predictions/internationalChapters.js'
import {say,guidedEnglish} from './predictions/guidedText.js'
import {internationalBook,internationalSources} from './internationalSources.js'
import {internationalCase} from './internationalCases.js'
import {practice} from './transferQuestions.js'
import {internationalExperiments} from './internationalModels.js'

// The review case shares the mechanism. Exercise assumptions and figures stand alone.
function chapter(id,[zh,en],[summary,summaryEn],sourceEn,labTitles,build){
 const topic={zh:say(zh,en),en}
 let index=0
 function question(step,plan,answer,stem,choices,why){
  const reviewLab=internationalCase(id,step,plan)
  const source=[
   `${internationalSources[id]} · 迁移练习 · 建议回看「${reviewLab.tab}」`,
   `${sourceEn} · Application · Review “${labTitles[step]}”`
  ]
  const number=index++
  const scenes=internationalChapters[id].scenes
  const beats=internationalExperiments[id][step].beats
  const beat=beats.find(i=>Object.entries(reviewLab.params).every(([k,v])=>scenes[i].lab.params[k]===v))??beats[0]
  return {...practice(id+'-q'+number,source,stem,choices,answer,why),
   topic,beat,level:number+1,book:internationalBook,reviewLab}
 }
 return {title:topic,story:internationalChapters[id].scenes.flatMap(s=>s.opening.map(l=>[l.speaker,{zh:l.text,en:guidedEnglish[l.text]}])),
  quiz:build(question),takeaway:{zh:say(summary,summaryEn),en:summaryEn}}
}

export const internationalModules={
 'intl-13':chapter('intl-13',["国民收入核算与国际收支","National Income Accounting and the Balance of Payments"],
  ["识别交易双方的居民身份，再看资金来源。经常账户反映储蓄投资差额，不能单独衡量融资质量。","Identify residency and funding. The current account measures the saving–investment gap and says little on its own about financing quality."],
  "Chapter 13, pp. 293–316, especially 300–312",
  ["Balance-of-payments entries","Saving, investment, and the current account"],question=>[
   question(0,3,3,["收到海外亲属无偿寄来的生活费并留在境外账户，属于什么？","A household receives an unrequited living allowance from relatives abroad and leaves it in an overseas account. How is it classified?"],[
    ["外债收入","Foreign borrowing proceeds","没有偿还义务。","There is no repayment obligation."],
    ["商品出口","Goods exports","没有交付商品。","No goods were delivered."],
    ["一律进入资本账户","Always enter the capital account","经常生活转移不是资本转移。","Recurring living allowances are current transfers, not capital transfers."],
    ["经常转移与对外资产增加","A current transfer and an increase in external assets"]
   ],["经常转移增加CA，境外存款增加FA。","The current transfer raises CA, while the overseas deposit raises FA."]),
   question(0,0,2,["本地设计师向海外公司提供服务。对方从本地银行已有存款付费。按资产增加减负债增加计算 FA，哪项正确？","A foreign firm pays a resident designer from its local deposit. FA measures asset growth minus liability growth. Which entry fits?"],[
    ["只有 FA 增加","Only FA rises","跨境服务也是出口。","Cross-border services count as exports."],
    ["CA 增加，FA 减少","CA rises, FA falls","外国存款减少使本地对外负债下降。","The foreign deposit draw reduces external liabilities."],
    ["CA 和 FA 都增加","Both CA and FA rise"],
    ["只有 CA 增加","Only CA rises","本地结算也改变对外负债。","Local settlement changes external liabilities too."]
   ],["服务出口增加 CA，银行对境外公司的负债下降使 FA 增加。","A service export raises CA. Lower liabilities to the foreign firm raise FA."]),
   question(0,1,0,["进口商花 80 买入海外零件，在国内加工后以 110 卖给家庭。无其他投入。对本国 GDP 的贡献是多少？","Imported parts cost 80. A resident firm processes them and sells to households for 110 with no other inputs. What enters domestic GDP?"],[
    ["30，国内增加值","30, domestic value added"],
    ["110，最终销售额","110, final sales","还须扣除进口。","Subtract the import content."],
    ["80，零件成本","80, cost of parts","零件产自国外。","Those parts were produced abroad."],
    ["190，采购加销售","190, purchases plus sales","中间投入已在售价内。","Sales already include the input."]
   ],["家庭支出 110 减进口 80，留下本地加工创造的 30。","Household spending of 110 less imports of 80 leaves 30 created locally."]),
   question(1,3,3,["私人储蓄增加 8，政府储蓄减少 5，国内投资增加 6。同一期间 CA 如何变化？","Private saving rises 8, public saving falls 5 and domestic investment rises 6. How does CA change?"],[
    ["增加 2","Up 2","遗漏政府储蓄。","Public saving is missing."],
    ["增加 3","Up 3","这是国民储蓄变化。","That is the national saving change."],
    ["增加 9","Up 9","投资使用储蓄，不能相加。","Investment uses saving."],
    ["减少 3","Down 3"]
   ],["国民储蓄净增 3，投资增 6，CA 变化为 3−6。","National saving rises 3 against investment growth of 6, so CA changes by 3−6."]),
   question(1,1,1,["两地原来储蓄 60、投资 70。甲增储 10，乙减投资 10。仅凭结果能判断什么？","Both regions start with saving of 60 and investment of 70. A saves 10 more and B invests 10 less. What follows from those changes alone?"],[
    ["甲的 CA 改善更多","A improves CA more","乙少投资也释放 10。","B also releases 10 through lower investment."],
    ["两地 CA 都平衡，福利排序未知","Both reach balance, welfare ranking unknown"],
    ["乙的 CA 仍为逆差","B still has a deficit","乙投资降至 60。","B now invests 60."],
    ["乙一定过得更好","B must be better off","还要看放弃项目的回报。","The forgone project’s return matters."]
   ],["两条路径都消除储蓄投资缺口，消费代价与投资收益却可能不同。","Both close the gap. Consumption sacrifices and returns forgone may differ."])
  ]),
 'intl-14':chapter('intl-14',["汇率与外汇市场","Exchange Rates and the Foreign Exchange Market"],
  ["先统一币种和期限。存款按预期汇率比较，远期按合同履约，两者都要看利差。","Use a common currency and horizon. Deposit comparisons use expectations and forwards use binding prices. Interest spreads matter for both."],
  "Chapter 14, pp. 320–351, including the forward-rate and CIP appendix",
  ["Import orders and quotes","Deposit returns and exchange-rate expectations","Locking in payment with a forward"],question=>[
   question(0,0,1,["E从2升到2.5本币元/外币元，表示什么？","What does an increase in E from 2 to 2.5 domestic dollars per foreign dollar mean?"],[
    ["本币升值","Domestic currency appreciation","购买一单位外币需要更多本币。","Buying one unit of foreign currency requires more domestic currency."],
    ["本币贬值","Domestic currency depreciation"],
    ["两币购买力必完全相同","The two currencies must have identical purchasing power.","名义报价不能推出PPP。","A nominal exchange rate does not establish PPP."],
    ["外币金额自动减少20%","The foreign currency amount automatically falls by 20%.","报价不改合同外币本金。","The exchange rate does not change the foreign currency principal in a contract."]
   ],["E的单位决定升贬值方向。","The units of E determine which direction is appreciation or depreciation."]),
   question(0,1,1,["海外门票外币价降 20%，每单位外币的本币价格涨 25%。无费用，本币票价怎样变？","A ticket loses 20% of its foreign price while each foreign unit costs 25% more at home. No fees. What happens to the home price?"],[
    ["涨 5%","Up 5%","百分比要连乘。","Apply changes multiplicatively."],
    ["不变","Unchanged"],
    ["跌 20%","Down 20%","漏算汇率。","Include the exchange rate."],
    ["涨 25%","Up 25%","漏算外币折扣。","Include the ticket discount."]
   ],["外币价格乘 0.8，汇率乘 1.25，两者乘积为 1。","The price factor 0.8 times the exchange factor 1.25 equals one."]),
   question(1,2,3,["本外币年利率原本相等。本币利率不变，外息提高时，未来 E 的预期也下调。无溢价的利率平价下，当前 E 必然怎样变？","Initially rates match. The home rate stays fixed. Foreign interest rises while forecast E falls. Under uncovered parity without a premium, what must happen to spot E?"],[
    ["一定上升","It must rise","预期下调可能更强。","A forecast cut can dominate."],
    ["一定下降","It must fall","外息上升可能更强。","The foreign rate rise can dominate."],
    ["两者必然抵消","Exact cancellation","方向相反不保证幅度相等。","Opposing effects need not cancel."],
    ["需比较两项变化的幅度","Compare the sizes of both changes"]
   ],["保持本币利率不变，当前 E 与预期 E 和外币本息因子的乘积成正比。","At a fixed home rate, spot E is proportional to expected E times the foreign gross return."]),
   question(2,3,2,["即期每外币 1.5 本币，本币年息 5%，外币年息为零。无摩擦下，一年远期购入 2,000 外币的到期本币成本？","Spot is 1.5 home per foreign unit. Home interest is 5%, foreign interest zero. With covered parity, what does a one-year forward for 2,000 foreign units cost at delivery?"],[
    ["3,000","3,000","只用即期汇率。","This uses spot alone."],
    ["约 2,857","About 2,857","本币利息因子应在分子。","The home factor belongs on top."],
    ["3,150","3,150"],
    ["2,100","2,100","尚未按即期换算本金。","First convert the principal at spot."]
   ],["今天买外币需 3,000 本币，融资一年还 3,150。无套利远期复制这笔成本。","Buying today costs 3,000 at home. Financing it requires 3,150 in a year. No-arbitrage forward pricing replicates that cost."]),
   question(2,1,0,["出版社锁定买入 10,000 外币，远期价 1.2。实际只需 8,000，剩余外币按到期市价 1 卖出，无费用。净成本和未对冲相比如何？","A publisher commits to buy 10,000 foreign units at 1.2 but needs only 8,000. It sells the excess at maturity spot of 1 without fees. Compare net cost with remaining unhedged."],[
    ["净付 10,000，多付 2,000","Net 10,000, extra 2,000"],
    ["净付 9,600，多付 1,600","Net 9,600, extra 1,600","不能把远期自动缩量。","The forward cannot shrink automatically."],
    ["净付 12,000，多付 4,000","Net 12,000, extra 4,000","尚未扣除转售所得。","Deduct the resale receipts."],
    ["净付 8,000，完全相同","Net 8,000, identical","这忽略了合同交割。","This ignores delivery."]
   ],["交割付 12,000，转售收回 2,000。若按需现买只付 8,000。数量也会造成风险。","Pay 12,000 and recover 2,000. Spot purchases alone would cost 8,000. Volume matters for hedging too."])
  ]),
 'intl-15':chapter('intl-15',["货币、利率与汇率","Money, Interest Rates, and Exchange Rates"],
  ["区分实际余额、利差与价格调整速度。超调需要短期偏离长期水平的机制。","Separate real balances, interest spreads and price adjustment. Overshooting requires a reason to move beyond the long-run level."],
  "Chapter 15, pp. 354–381, especially 372–378",
  ["Linking money and foreign-exchange markets","Overshooting and convergence after a shock"],question=>[
   question(0,1,2,["短期物价、产出与汇率预期不变，货币供给增加通常先怎样影响本模型利率？","With short-run prices, output, and exchange rate expectations unchanged, how does an increase in the money supply initially affect the interest rate in this model?"],[
    ["上升","Increase","把供给增加当需求增加。","This confuses an increase in supply with an increase in demand."],
    ["不可能变化","It cannot change.","商品价格固定不等于利率固定。","Fixed goods prices do not imply a fixed interest rate."],
    ["下降","Decrease"],
    ["世界利率由本国等额提高","The domestic economy raises the world interest rate by the same amount.","小国不能这样决定外部利率。","A small economy cannot determine the foreign interest rate this way."]
   ],["实际余额增加，在给定货币需求下压低利率。","Higher real money balances lower the interest rate at a given money demand."]),
   question(0,2,1,["节日交易使货币需求增加，央行同步增加实际供给，恰好覆盖原利率下的新增需求。外息和预期不变，结果如何？","Holiday money demand rises. Real supply rises exactly enough to meet it at the old rate. Foreign rates and expectations hold. What follows?"],[
    ["利率降，本币贬值","Rates fall and home depreciates","只考虑了供给。","That considers supply alone."],
    ["利率和汇率均可不变","Rates and the exchange rate can both hold"],
    ["利率升，本币升值","Rates rise and home appreciates","忽略配套供给。","That overlooks accommodation."],
    ["利率不动，本币仍因利差贬值","Rates hold yet the spread causes depreciation","利差没有变化。","The spread is unchanged."]
   ],["原利率下货币市场仍出清，外汇预期收益比较未变。","Money still clears at the old rate and the return comparison is unchanged."]),
   question(0,3,3,["两国利率原为 6%，同时降至 4%。预期一年后 E 仍为 2。按无风险溢价的预期终值平价，今天 E 如何变？","Both rates fall together from 6% to 4%. Expected future E remains 2. Under parity of expected returns without a premium, how does spot E move?"],[
    ["升至 2.04","Up to 2.04","遗漏外息下降。","The foreign cut is missing."],
    ["降至 1.96","Down to 1.96","遗漏本币利率下降。","The home cut is missing."],
    ["降至约 1.33","Down to about 1.33","不能用新旧利率直接相除。","Do not divide new by old rates."],
    ["仍为 2","Still 2"]
   ],["两边的本息因子同为 1.04，利率之比按总回报计算仍为 1。","Both gross returns are 1.04, so their ratio remains one."]),
   question(1,0,0,["公告前 E=2，冲击后立即到 2.5，再回落到长期 2.2。相对原报价，E 的初始和长期涨幅分别是多少？","E starts at 2, jumps to 2.5 and settles at 2.2. Relative to the original quote, what are the initial and long-run percentage increases in E?"],[
    ["25% 和 10%","25% and 10%"],
    ["25% 和 15%","25% and 15%","15 个百分点是两者之差。","15 points is the difference."],
    ["20% 和 10%","20% and 10%","第一项应以 2 为基数。","Use the initial 2 for the first change."],
    ["10% 和 25%","10% and 25%","时点反了。","The dates are reversed."]
   ],["两次都以 2 为基准。最初的 25% 高于长期 10%，有超调。","Both use 2 as base. The initial 25% exceeds the lasting 10%, indicating overshooting."]),
   question(1,2,2,["两地永久增币幅度相同、产出固定。甲商品价立即等比例调整，乙价格缓慢调整。只通过暂时利差产生超调时，哪种路径合理？","Two economies permanently raise money by the same percentage at fixed output. A reprices proportionally at once and B slowly. Only temporary rate gaps can cause overshooting. Which path fits?"],[
    ["甲乙都超调，因为增币相同","Both overshoot given equal money growth","价格速度影响实际余额。","Price speed affects real balances."],
    ["只有甲超调","Only A overshoots","甲没有实际余额跳升。","A has no real balance surge."],
    ["仅乙可能先越过长期值","Only B may overshoot"],
    ["乙的长期价格一定更高","B must end with higher prices","调整速度不能决定终值高低。","Speed alone does not rank endpoints."]
   ],["乙的实际余额暂升，利率暂降。甲的即时调价切断这条渠道。","B has temporarily higher real balances and lower rates. Immediate repricing in A blocks that channel."])
  ]),
 'intl-16':chapter('intl-16',["长期价格水平与汇率","Long-Run Price Levels and Exchange Rates"],
  ["先把同质商品折成同一币种，再看相对价格、交易摩擦和数量反应。","Convert comparable goods into one currency, then examine relative prices, trade frictions and quantity responses."],
  "Chapter 16, pp. 384–418",
  ["Purchasing power parity and price differences","Real exchange rates and offsetting prices","Why PPP can fail"],question=>[
   question(0,0,0,["同篮子P=132、P*=110，绝对PPP基准E为？","The same basket has P = 132 and P* = 110. What is the absolute PPP benchmark for E?"],[
    ["1.2","1.2"],
    ["22","22","PPP用比值而非差额。","PPP uses a ratio, not a difference."],
    ["0.8333","0.8333","分子分母反了。","The numerator and denominator are reversed."],
    ["1.32","1.32","遗漏外国物价110。","This omits the foreign price level of 110."]
   ],["E=P/P*=132/110=1.2。","E=P/P*=132/110=1.2。"]),
   question(2,1,0,["海外相机折合 960 元，本地卖 1,000 元。每台跨境运输与税费共 60 元，无其他成本。单向进口转售是否有利？","A camera costs 960 abroad after conversion and sells locally for 1,000. Shipping and duties cost 60 per unit. Can importing for resale pay?"],[
    ["不能，每台亏 20","No, a loss of 20"],
    ["可以，每台赚 40","Yes, a gain of 40","漏计交易成本。","Trade costs are missing."],
    ["可以，每台赚 100","Yes, a gain of 100","运费会减少利润。","Freight reduces profit."],
    ["刚好保本","Exactly breaks even","成本超过了价差。","Costs exceed the gap."]
   ],["到岸成本 1,020 超过售价。可见价差不保证有套利利润。","Landed cost is 1,020, above the sale price. A visible gap need not be profitable."]),
   question(1,2,2,["某地 E 涨 10%，本地物价涨 20%，外国物价不变。实际汇率 q=EP*/P 怎么变？","E rises 10%, home prices rise 20% and foreign prices hold. What happens to q = EP*/P?"],[
    ["上升 10%","Up 10%","忽略了分母。","The denominator moved."],
    ["下降恰好 10%","Down exactly 10%","直接相减只是近似。","Subtraction is approximate."],
    ["下降约 8.3%","Down about 8.3%"],
    ["上升约 9.1%","Up about 9.1%","把相对价格取了倒数。","The price ratio was inverted."]
   ],["新旧之比为 1.1/1.2，本币名义贬值的同时实际升值。","The ratio is 1.1/1.2. Nominal depreciation coincides with real appreciation."]),
   question(2,3,3,["港口自动化后装卸工和餐馆都涨薪，餐馆效率不变，餐价上涨。哪项补充证据最支持跨行业工资传导？","Port automation is followed by higher dock and restaurant wages. Restaurant productivity stays flat and meal prices rise. What would best support a wage spillover?"],[
    ["进口食品变贵","Imported food costs rise","这是另一个成本渠道。","That is a separate cost channel."],
    ["港口出口额增长","Port exports rise","未显示劳动力竞争。","This misses labor competition."],
    ["餐馆租金同时上涨","Restaurant rents rise too","租金也会直接推高价格。","Rent can directly raise prices."],
    ["餐馆为留住转岗去港口的员工加薪","Restaurants raise pay to retain staff drawn to port jobs"]
   ],["跨部门争夺员工能把可贸易部门的工资冲击传给本地服务。","Competition for workers can transmit wage gains into local services."]),
   question(1,1,1,["一国 q 上升，出口厂已满负荷且没有库存。外国买家愿意加单，当季出口量能否据此增加？","A country’s q rises. Exporters run at capacity without inventories. Foreign buyers want more. Can shipments rise this quarter if capacity stays fixed?"],[
    ["能，q 上升等于销量增加","Yes, higher q measures sales growth","q 比较价格。","q compares prices."],
    ["不能，供给约束阻止增量交货","No, capacity binds deliveries"],
    ["能，只要出口报价更便宜","Yes, a cheaper quote suffices","订单不能替代产能。","Orders cannot supply capacity."],
    ["不能，因为 q 上升表示本地货更贵","No, higher q makes home goods dearer","本题的相对价格方向相反。","The price direction is reversed."]
   ],["实际贬值能提高需求，实际交付还需要可动用的供给。","Real depreciation can lift demand. Actual deliveries require available supply."])
  ]),
 'mf':chapter('mf',["蒙代尔—弗莱明模型","The Mundell–Fleming Model"],
  ["在严格小国模型里先确定资本条件和汇率制度，再判断由汇率还是货币余额完成调整。","Establish capital conditions and the exchange regime before deciding whether the rate or money balances adjust in this small economy."],
  "MF supplement: the open-economy framework from Mankiw Chapter 13, alongside policy comparisons in this book's Chapter 17, pp. 437–444, and Chapter 18, pp. 472–476. Model parameters are original teaching calibrations.",
  ["One policy, two exchange-rate regimes","Conditions behind the policy result"],question=>[
   question(1,0,0,["严格MF基准中的i=i*需要哪组条件？","Which assumptions support i = i* in the strict Mundell–Fleming benchmark?"],[
    ["小国、完全资本流动、无风险溢价及静态汇率预期","A small economy, perfect capital mobility, no risk premium, and static exchange rate expectations"],
    ["任何开放经济都成立","It holds in every open economy.","省略必要条件。","This omits necessary conditions."],
    ["固定价格就足够","Fixed prices alone are sufficient.","还需资本与预期条件。","Assumptions about capital mobility and expectations are also needed."],
    ["政府可决定世界利率","The government can determine the world interest rate.","与小国假设相反。","This contradicts the small-economy assumption."]
   ],["资本套利条件不能无条件简化为利率相等。","The capital arbitrage condition cannot always be reduced to equal interest rates."]),
   question(0,1,1,["严格MF浮动汇率基准，m固定，财政扩张通常怎样影响Y与E？","In the strict MF benchmark with a floating exchange rate and fixed m, how does fiscal expansion usually affect Y and E?"],[
    ["Y上升、E不变","Y rises and E is unchanged.","没有满足给定货币市场。","This does not satisfy the given money market equilibrium."],
    ["Y不变、E下降（本币升值）","Y is unchanged and E falls: the domestic currency appreciates."],
    ["Y不变、E上升","Y is unchanged and E rises.","升贬值方向反了。","The appreciation/depreciation direction is reversed."],
    ["每家企业收入都不变","Every firm's revenue is unchanged.","总量不变不等于分配不变。","An unchanged aggregate does not imply an unchanged distribution."]
   ],["汇率升值使净出口下降，抵消财政需求增加。","Appreciation reduces net exports, offsetting the increase in fiscal demand."]),
   question(0,4,2,["严格 MF 下固定平价，资本自由流动。央行单独买入国内债券扩张货币，出现贬值压力，储备充足。守价时怎么做？","Under strict MF with a peg and free capital, a domestic bond purchase creates depreciation pressure. Reserves are ample. How is parity defended?"],[
    ["买入外汇，进一步放款","Buy FX and inject more money","会加重贬值压力。","This amplifies downward pressure."],
    ["维持新余额，允许 E 上升","Keep new money and allow E to rise","这放弃了平价。","That abandons the peg."],
    ["卖出外汇，回收新增本币","Sell FX and withdraw the injection"],
    ["卖出外汇，再完全冲销","Sell FX and sterilize fully","这样会重建原先的货币过剩。","This restores the initial excess money."]
   ],["央行向市场提供外汇并收回本币，原扩张被抵消，资产组合发生变化。","The central bank supplies FX and absorbs home money. The injection unwinds and the asset mix changes."]),
   question(0,3,3,["世界利率固定。商品市场 Y=100+G+40(E−1)，货币市场 Y=m。G 从 0 增到 8。浮动时 m=100，固定时 E=1。两案的 E 与最终 m 分别是多少？","At a fixed world rate, Y = 100 + G + 40(E−1) and Y = m. G rises from 0 to 8. A float keeps m = 100, a peg keeps E = 1. Find (E, final m) in each."],[
    ["浮动 (1.2,100)，固定 (1,108)","Float (1.2,100), peg (1,108)","浮动时要升值挤出需求。","Appreciation must offset demand."],
    ["浮动 (0.8,100)，固定 (1,100)","Float (0.8,100), peg (1,100)","固定时交易需求增加。","Money demand rises under the peg."],
    ["浮动 (1,108)，固定 (0.8,100)","Float (1,108), peg (0.8,100)","调换了制度约束。","The two constraints were swapped."],
    ["浮动 (0.8,100)，固定 (1,108)","Float (0.8,100), peg (1,108)"]
   ],["浮动时汇率项要减少 8。固定时产出升至 108，货币余额随之增加。","Under floating the currency term falls by 8. Under a peg output and balances rise to 108."]),
   question(1,1,0,["浮动小国新增资本管制，国内利率可以偏离世界利率。研究者仍称增购必然完全挤出净出口。应怎样检验？","A floating small economy adds capital controls, allowing rates to diverge. A researcher still predicts complete fiscal crowding out. How should this be tested?"],[
    ["加入资本流动和利差关系后重求均衡","Model capital flows and spreads, then solve again"],
    ["继续设两地利率相等","Keep imposing equal rates","这预设了受质疑的条件。","That assumes the disputed step."],
    ["直接套固定汇率乘数","Use the peg multiplier","管制并不等于盯住。","Controls do not impose a peg."],
    ["改认定完全没有挤出","Assume zero crowding out","放松假设不决定具体幅度。","Relaxing the assumption gives no magnitude."]
   ],["国内利率能动时，货币市场未必锁定原产出，需补充金融条件。","If rates can move, money equilibrium need not pin output at its original level. Additional financial conditions matter."])
  ]),
 'intl-17':chapter('intl-17',["短期产出与汇率","Short-Run Output and the Exchange Rate"],
  ["识别冲击先进入商品市场还是资产市场。比较政策持续性、数量调整与零售传递时分别说明假设。","Identify whether shocks enter goods or asset markets first. State assumptions on persistence, quantity adjustment and retail pass-through separately."],
  "Chapter 17, pp. 421–462, especially 437–451 and 460–462",
  ["DD–AA and changing orders","Temporary and permanent policy","The J-curve and import-price pass-through"],question=>[
   question(0,1,1,["外国游客减少，货币供给与汇率预期不动。DD–AA 图上哪条曲线直接移动？","Foreign tourism falls while money and currency expectations hold. Which DD–AA curve shifts directly?"],[
    ["仅 AA 移，游客会换汇","AA only, tourists exchange money","这里变的是旅游服务需求。","Spending on travel services changed."],
    ["仅 DD 移，服务出口减少","DD only, service exports fall"],
    ["两条都移，收入和汇率都变","Both shift since income and E move","均衡点移动不等于两条曲线都移动。","A new intersection need not move both curves."],
    ["都不移，只改变进口","Neither, only imports change","境外游客购买本地服务算出口。","Visitors buy home exports."]
   ],["给定汇率时总需求下降，DD 左移，均衡沿原 AA 调整。","Demand falls at each E. DD shifts left along an unchanged AA."]),
   question(1,2,3,["本章DD–AA中，临时财政扩张且远期预期不变，哪项正确？","In this chapter's DD–AA model, which statement is correct for temporary fiscal expansion with unchanged long-run expectations?"],[
    ["必然完全挤出，产出不变","It must be fully crowded out, leaving output unchanged.","把严格MF结果机械移入DD–AA。","This mechanically imports the strict MF result into DD–AA."],
    ["汇率不可能变化","The exchange rate cannot change.","资产市场也调整。","The asset market adjusts too."],
    ["与永久政策预期完全相同","Its expectations effects are identical to those of permanent policy.","持续性影响预期。","Policy persistence affects expectations."],
    ["可使产出增加并使本币升值","It can increase output and appreciate the domestic currency."]
   ],["DD–AA允许临时财政扩张增加产出，不能混用模型。","DD–AA allows temporary fiscal expansion to increase output. Results from different models should not be mixed."]),
   question(0,2,2,["新均衡出现本币贬值且产出上升。只有两个候选冲击，自主需求下降或预期 E 上升。货币固定，贬值提高净出口。哪项更符合？","Currency depreciates and output rises. Candidates are weaker autonomous demand or higher expected E. Money is fixed and depreciation raises net exports. Which fits?"],[
    ["需求下降，沿 AA 增产","Demand falls, raising output along AA","沿 AA 贬值伴随产出降低。","Along AA depreciation goes with lower output."],
    ["两者都符合，因为都贬值","Either one since both weaken the currency","还要解释产出方向。","Output must fit too."],
    ["预期 E 上升，沿 DD 增产","Higher expected E raises output along DD"],
    ["两者都不符合，贬值必减产","Neither, depreciation always cuts output","给定假设下净出口增加。","Net exports rise under the stated assumption."]
   ],["AA 上移可同时推高当前 E 和产出。需求下降会使产出下降。","An upward AA shift can raise E and output together. A demand drop lowers output."]),
   question(2,1,0,["初始贸易平衡，两边均 100。全传递，贬值 10%，弹性和 0.7。数量起初固定，长期变化近似为 100×贬值率×(弹性和−1)。余额如何变？","Trade begins balanced at 100 each. Full pass-through, 10% depreciation and elasticities summing to 0.7. Quantities initially fixed. Long-run change ≈ 100 × depreciation × (sum − 1). What path follows?"],[
    ["先 −10，最终约 −3","Initially −10, later about −3"],
    ["先 −10，最终约 +7","Initially −10, later about +7","7 是数量贡献，仍要扣价格损失。","Seven is the volume gain before the price loss."],
    ["先 0，最终约 −3","Initially 0, later about −3","最初账单已经变贵。","The initial bill rises."],
    ["先 +10，最终约 +3","Initially +10, later about +3","把进口成本当成收入。","Import expense is not revenue."]
   ],["数量调整补回 7，未覆盖最初 10 的损失。回升可以停在零以下。","Volume gains recover 7 of the initial 10. A rebound may stop below zero."]),
   question(2,3,3,["两家超市同样面临 12% 的进口成本涨幅，零售传递率分别为 25% 和 75%。仅凭这些能判断什么？","Two supermarkets face a 12% rise in import costs and pass through 25% and 75%. What follows from this alone?"],[
    ["两家进口成本分别涨 3% 和 9%","Border costs rise 3% and 9%","两家进口成本都涨 12%。","Both border costs rise 12%."],
    ["第二家进口量下降三倍","The second loses three times the volume","未给需求反应。","Demand responses are unknown."],
    ["传递较低者贸易余额改善更多","Lower pass-through improves trade more","缺少销量和出口信息。","Sales and exports are missing."],
    ["零售价分别涨 3% 和 9%，销量变化待查","Shelf prices rise 3% and 9%, volumes unknown"]
   ],["传递率决定这里的直接零售涨幅，不能代替贸易需求弹性。","Pass-through gives the direct retail change. It cannot substitute for trade demand elasticity."])
  ]),
 'intl-18':chapter('intl-18',["固定汇率与外汇干预","Fixed Exchange Rates and Foreign Exchange Intervention"],
  ["先结清央行账，再检验替代条件和储备约束。守价的能力与汇率影响是两个问题。","Balance the central-bank accounts before checking substitutability and reserves. Ability to deliver and effects on the exchange rate are separate questions."],
  "Chapter 18, pp. 463–503, especially 465–483",
  ["Central-bank intervention and sterilization","Reserve constraints when defending a peg"],question=>[
   question(0,1,3,["央行先买外汇10，再等额卖国内资产10。哪项成立？","The central bank buys 10 units of foreign exchange and then sells 10 units of domestic assets. Which statement holds?"],[
    ["资产构成也回到原样","The asset composition also returns to its original state.","外汇增加、国内资产减少。","Foreign exchange assets rise while domestic assets fall."],
    ["基础货币增加20","The monetary base rises by 20.","操作方向不是同向相加。","The operations have opposite monetary effects, not additive effects."],
    ["央行净利润增加10","The central bank's net profit rises by 10.","资产交换不是利润。","An asset swap is not profit."],
    ["基础货币净变化为零，资产构成改变","The monetary base is unchanged overall, while asset composition changes."]
   ],["冲销抵消基础货币影响，而非撤销外汇持仓。","Sterilization offsets the monetary base effect; it does not reverse the foreign exchange position."]),
   question(0,2,1,["央行卖出 30 外汇，按同一单位收回准备金，不冲销且无估值变化。哪项成立？","The central bank sells 30 of FX against reserves without sterilization or valuation changes. Use common units. What follows?"],[
    ["外汇资产下降，基础货币上升","FX assets fall and base money rises","收回准备金会减少负债。","Draining reserves reduces liabilities."],
    ["外汇资产和基础货币都下降","Both FX assets and base money fall"],
    ["国内资产上升，基础货币不动","Domestic assets rise and base money holds","没有买入国内资产。","No domestic assets were bought."],
    ["只有商业银行资产变动","Only commercial bank assets change","央行交付了外汇。","The central bank delivers FX."]
   ],["央行资产减少 30，对银行的准备金负债也减少 30。","The central bank loses 30 in assets and 30 in reserve liabilities."]),
   question(1,3,0,["冲销后基础货币未变，市场开始要求额外风险补偿。要检验资产构成能否影响汇率，最需要补充什么？","Sterilization leaves base money fixed. Investors start demanding compensation for risk. What would best test a portfolio effect on exchange rates?"],[
    ["相对资产供给如何改变风险溢价","How relative asset supplies affect the premium"],
    ["仅核对基础货币净变化","Only check the net monetary change","这个数已经为零。","This is already zero."],
    ["假定国内外资产完全等价","Assume assets are perfect substitutes","该假设排除了待检验渠道。","That rules out the channel at issue."],
    ["只统计交易次数","Count trades only","次数不能刻画风险暴露。","Frequency does not measure exposure."]
   ],["资产不完全替代时，构成变化可能通过持有风险影响要求的回报。","With imperfect substitutes, relative supply can alter risk and required returns."]),
   question(0,3,2,["央行卖出等值 40 的外汇，再买回 25 的国内债券。按账面价，基础货币与外汇资产分别净变多少？","The central bank sells 40 of FX and purchases 25 of domestic bonds at book value. How do base money and FX assets change respectively?"],[
    ["−40，−15","−40, −15","冲销影响基础货币，未买回外汇。","The offset affects money without restoring FX."],
    ["0，−40","0, −40","只冲销了部分。","Only part was sterilized."],
    ["−15，−40","−15, −40"],
    ["−65，−40","−65, −40","买债会投放准备金。","Bond purchases inject reserves."]
   ],["两类资产净减 15，基础货币相应减少。外汇仍少 40。","Total assets and base money fall 15. FX assets alone fall 40."]),
   question(1,1,3,["央行今早有 90 可用外汇，先兑付 70，随即用本币买债完全冲销。下午又有 35 的外汇申请，无新增融资。结果如何？","A central bank starts with 90 of FX reserves, pays 70 and fully sterilizes with domestic bonds purchased in home currency. New requests total 35 without fresh FX funding. What happens?"],[
    ["全部兑付，剩余 55","Pay all, 55 left","冲销没有补回外汇。","Sterilization did not replace FX."],
    ["全部兑付，剩余 20","Pay all, 20 left","20 是下午付款前余额。","Twenty is the opening afternoon balance."],
    ["下午一笔都付不了","Nothing can be paid","还剩 20 可用。","Twenty remains available."],
    ["下午最多付 20，缺 15","Pay at most 20, short 15"]
   ],["国内操作恢复基础货币，外汇余额仍是 90−70。","Domestic operations restore the monetary base while FX reserves remain at 90−70."])
  ]),
 'intl-19':chapter('intl-19',["国际货币体系与政策协调","The International Monetary System and Policy Coordination"],
  ["用资本流动、汇率承诺和利率自主性识别制度约束，再核对伙伴反应及本地就业代价。","Identify constraints from capital flows, parity and rate autonomy. Then consider partners’ responses and employment costs."],
  "Chapter 19, pp. 504–556",
  ["Regime choice and the impossible trinity","Monetary-system settlement rules","Internal and external balance, and spillovers"],question=>[
   question(0,2,0,["小国维持可信固定汇率且资本自由流动。资产完全替代，风险溢价为零。国外升息后，哪项受到直接约束？","A small economy credibly pegs with free capital, perfect substitutes and no premium. Foreign rates rise. What is directly constrained?"],[
    ["独立选择本地政策利率","Choosing local policy rates independently"],
    ["调整政府购买规模","Changing public purchases","三角约束针对货币自主性。","The trilemma concerns monetary autonomy."],
    ["调整国内所得税率","Changing income tax rates","利率平价并不规定税率。","Parity does not set tax rates."],
    ["选择财政支出对象","Choosing public suppliers","跨境套利不决定采购对象。","Arbitrage does not pick suppliers."]
   ],["在这些条件下，持续利差会引发跨境资金流动。","A persistent gap induces cross-border flows under these conditions."]),
   question(1,1,1,["历史上的布雷顿森林体系中，哪项最能解释维持可调整平价时仍有一定国内政策空间？","Under Bretton Woods, what helped retain some domestic policy room alongside adjustable parities?"],[
    ["各国纸币直接等量兑金","Direct equal gold redemption everywhere","美元是储备中心货币。","The dollar was the central reserve currency."],
    ["限制资本流动并允许调整平价","Capital controls and adjustable parities"],
    ["完全自由的跨境套利","Unrestricted cross-border arbitrage","这会收紧利率约束。","This tightens the rate constraint."],
    ["货币间完全浮动","Fully floating rates","仍有平价安排。","Parities remained in place."]
   ],["资本管制限制部分套利，平价也有调整机制，两者给国内政策留下空间。","Controls limited some arbitrage while parities could be realigned. Both supplied policy room."]),
   question(0,3,3,["一个经济体决定保留完全资本流动和独立定息。按严格三角约束，必须接受什么？","An economy retains free capital and independent rate setting. Under the strict trilemma, what must it accept?"],[
    ["本地利率始终跟随国外","Always following foreign rates","这放弃了独立定息。","That relinquishes autonomy."],
    ["所有资本流出均审批","Approval for every outflow","这限制了资本流动。","That restricts mobility."],
    ["承诺永久固定并增持储备","Promise a permanent peg with more reserves","储备只能延缓压力。","Reserves only delay pressure."],
    ["允许汇率调整","Allow exchange adjustment"]
   ],["汇率可动，才可在资本开放下保留独立利率选择。","Exchange flexibility permits independent rates with free capital in this model."]),
   question(2,0,2,["失业地区为缓解外部融资压力削减采购 100。其中进口占 30%，其余在本地生产。忽略后续反馈，直接效果是什么？","A region with high unemployment cuts procurement by 100 to ease funding pressure. Imports represent 30% and the rest is local. Ignore later feedback. Which direct effects follow?"],[
    ["进口少 100，本地不变","Imports down 100, local orders unchanged","只有三成是进口。","Only 30% was imported."],
    ["进口少 70，本地少 30","Imports down 70, local down 30","份额颠倒。","The shares are reversed."],
    ["进口少 30，本地少 70","Imports down 30, local down 70"],
    ["进口少 30，本地多 30","Imports down 30, local up 30","没有转购本地商品。","No purchases were switched."]
   ],["削减总支出能减少进口，也直接削弱本地需求。","Total spending cuts reduce imports and weaken local demand."]),
   question(2,1,1,["甲乙只相互贸易。甲少进口 40，乙少进口 25，其他不变。哪种结果符合双边账目？","A and B trade only with each other. A cuts imports by 40 and B by 25. All else fixed, what happens to trade balances?"],[
    ["甲改善 40，乙改善 25","A gains 40, B gains 25","遗漏双方的出口损失。","Each also loses exports."],
    ["甲改善 15，乙恶化 15","A gains 15, B loses 15"],
    ["甲恶化 15，乙改善 15","A loses 15, B gains 15","甲少进口的金额更大。","A cuts imports by more."],
    ["两地均不变","Both unchanged","两地削减幅度不同。","The cuts differ."]
   ],["甲的出口少 25、进口少 40，余额改善 15。乙的变化恰好相反。","A loses 25 of exports and saves 40 of imports, gaining 15. B has the opposite change."])
  ]),
 'intl-20':chapter('intl-20',["最优货币区与欧洲经验","Optimum Currency Areas and the European Experience"],
  ["共同货币的交易收益取决于往来，地区冲击的代价取决于政策冲突和可用的调整渠道。","Trading links shape currency savings. Policy conflicts and available buffers determine the cost of regional shocks."],
  "Chapter 20, pp. 557–585, especially 566–580",
  ["Common-currency benefits and adjustment"],question=>[
   question(0,0,1,["两地共用货币后，哪项成本会最直接减少？","Which cost falls most directly when two regions share a currency?"],[
    ["货物运输费","Freight costs","运距未变。","Travel distance is unchanged."],
    ["区内货币兑换费","Internal currency conversion fees"],
    ["本地工人搬迁费","Worker relocation costs","共用货币没有提供住房。","A currency alone provides no housing."],
    ["企业违约损失","Business default losses","还款能力仍取决于收入。","Repayment still depends on income."]
   ],["区内不再需要两种货币之间的兑换，交易越频繁，潜在节省越大。","Internal conversion disappears. Frequent trading increases potential savings."]),
   question(0,2,2,["甲乙原来分别衰退和过热。改为同时衰退，降息都能刺激需求，其他条件不变。共同货币的哪项成本最可能下降？","A and B initially face a slump and overheating respectively. Now both slump and rate cuts stimulate both. Which currency-union cost is most likely to fall?"],[
    ["所有行业失业损失","Unemployment losses in every industry","共同衰退仍会造成失业。","A common slump still causes job losses."],
    ["跨区迁移费用","Relocation expenses","未改变迁移条件。","Mobility conditions have not changed."],
    ["统一利率方向不合适的代价","Cost of conflicting policy directions"],
    ["货币转换的一次性费用","One-time changeover expense","冲击方向不决定换币成本。","Shock direction does not set conversion costs."]
   ],["两个地区都需要宽松时，政策方向更容易一致，适当幅度仍可能不同。","Both need easing, so directions align even if desired magnitudes differ."]),
   question(0,3,0,["矿区失业，沿海缺人。岗位技能相同，但矿工资格证在沿海无效。哪个方案最直接改善这一调整渠道？","Miners are jobless while coastal employers need the same skills but reject mining-region certificates. What most directly opens this adjustment channel?"],[
    ["互认执业资格","Recognize credentials across regions"],
    ["统一政策利率","Adopt one policy rate","利率不能解除资格限制。","Rates cannot validate credentials."],
    ["降低商户换汇费用","Cut merchant conversion fees","这是商品交易渠道。","That targets trade costs."],
    ["提高共同财政储备但不拨款","Raise a common reserve without transfers","没有解除招聘限制。","The hiring barrier remains."]
   ],["资格互认使已有技能和空缺能够匹配，仍要核对迁移成本。","Recognition matches existing skills with vacancies. Moving costs still matter."]),
   question(0,4,3,["某地区因冲击损失收入 100。共同基金按规则补 40，该地区当期也须出资 15。忽略乘数，净收入损失多少？","A region loses 100 in income. A common fund pays 40 but requires a current contribution of 15 from this region. Ignore multipliers. What loss remains?"],[
    ["60","60","忽略本地出资。","Local contributions are missing."],
    ["45","45","出资被错算成收入。","Contributions were counted as receipts."],
    ["85","85","本地出资并非补偿。","A contribution is not relief."],
    ["75","75"]
   ],["可用净支持为 40−15=25，剩余损失为 75。财政分担需要核对资金来源。","Net support is 40−15 = 25, leaving 75 of the loss. Funding matters for fiscal sharing."]),
   question(0,0,1,["甲乙贸易密切但冲击不同步，丙丁贸易较少但冲击同步。两组都考虑共同货币。没有福利权重和损失估计，能判断什么？","A–B trade heavily with different shocks. C–D trade less with synchronized shocks. Both consider monetary union. Without welfare weights or loss estimates, what follows?"],[
    ["甲乙一定更合适","A–B must be better suited","遗漏非对称冲击代价。","This overlooks asymmetric shock costs."],
    ["收益和成本各有优势，净排序待定","Different advantages, net ranking unresolved"],
    ["丙丁一定更合适","C–D must be better suited","遗漏交易收益差距。","This omits different transaction gains."],
    ["两组净收益必然相等","Net gains must be equal","优势各一项不代表等值。","One advantage each need not mean equal value."]
   ],["甲乙换汇节省可能更多，丙丁的政策冲突可能更小。还需衡量规模和替代调整渠道。","A–B may save more on conversion and C–D may face fewer policy conflicts. Magnitudes and alternative adjustment channels matter."])
  ]),
 'intl-21':chapter('intl-21',["金融全球化：机遇与危机","Financial Globalization: Opportunities and Crises"],
  ["先看合同如何分配收益与损失，再按币种和期限查付款能力。流动性工具不能自动修复信用损失。","Trace payoffs across states and check funding by currency and date. Liquidity tools do not automatically repair credit losses."],
  "Chapter 21, pp. 586–618, especially 587–607",
  ["External finance: debt or equity?","A cross-border bank's foreign-currency funding gap"],question=>[
   question(0,1,2,["外部资金获得项目可分配收入的 40%，没有最低偿付承诺。哪项最接近这种安排？","An external investor receives 40% of distributable proceeds with no minimum payment. Which arrangement fits best?"],[
    ["固定利息借款","Fixed-interest loan","回款比例随项目现金分配。","Payment is a share of project cash."],
    ["必须全额返还的存款","Repayable deposit","没有固定本金承诺。","No fixed principal is promised."],
    ["按比例分红的股权","Proportional equity"],
    ["只有亏损时才付款的担保","Loss-only guarantee","投资者也分享盈利。","The investor participates in profits."]
   ],["股权按份额分配项目结果，实际收入随项目表现变动。","Equity shares project outcomes, so distributions track performance."]),
   question(0,0,0,["两种合同中外部债权固定应收 60 或股东分一半。项目可分配额从 100 升到 140。哪项描述本地所有者的增收？","An external lender is due 60 or an equity partner receives half. Project proceeds rise from 100 to 140. How much more do local owners get?"],[
    ["债务多 40，股权多 20","Debt 40, equity 20"],
    ["债务多 20，股权多 40","Debt 20, equity 40","两份合同的边际分配颠倒。","The marginal allocations are reversed."],
    ["两种都多 20","20 more in each","债权没有按比例分红。","Debt has no proportional dividend."],
    ["两种都多 40","40 more in each","股东分走一半增量。","The partner shares half the gain."]
   ],["两种收入下债务都能付足，新增现金全归本地。股权下本地只保留一半增量。","Debt is covered in both states, leaving all extra cash locally. Equity leaves half the increase locally."]),
   question(0,2,3,["外部债权应收 80，处置所得 65，债权优先且无其他担保。哪项正确区分损失与剩余？","Senior external debt promises 80. Assets yield 65 with no other guarantees. What are the shortfall and residual?"],[
    ["双方各得 32.5","Each receives 32.5","这是等额股权分配。","This applies equal equity shares."],
    ["债权缺口 0，本地剩余 −15","No shortfall, local residual −15","没有额外追索资金。","No additional recovery source exists."],
    ["债权缺口 15，本地剩余 15","Debt shortfall 15, local residual 15","缺口不是可分配余额。","A shortfall cannot be distributed."],
    ["债权缺口 15，本地剩余 0","Debt shortfall 15, local residual 0"]
   ],["优先偿付最多能交付 65，仍短 15，股东没有可分余额。","Priority gives the lender all 65. The remaining 15 is unpaid and equity gets zero."]),
   question(1,3,1,["外币到期 90，可用 20，续借 35，互换上限 50，按需提款。实际互换提款与未用额度分别多少？","FX due is 90, liquid funds 20, rollover 35 and swap ceiling 50. Draw only as needed. What are the draw and unused line?"],[
    ["50 和 0","50 and 0","不需提满。","The entire line is unnecessary."],
    ["35 和 15","35 and 15"],
    ["15 和 35","15 and 35","把未用额度当作提款。","Unused capacity was mistaken for the draw."],
    ["35 和 0","35 and 0","额度尚有剩余。","Some capacity remains."]
   ],["先用 20 和 35，还差 35。额度 50 中有 15 未用，不记作负债。","After 20 and 35 the gap is 35. The unused 15 creates no drawn debt."]),
   question(1,2,2,["跨境银行净资本为 8，确认贷款损失 12。互换又恰好补足今天的外币支付缺口。忽略利费，哪项成立？","A cross-border bank has capital of 8 and recognizes loan losses of 12. A swap exactly covers today’s FX gap. Ignore fees and interest. What follows?"],[
    ["能付款，净资本恢复到 8","Can pay, capital restored to 8","融资没有撤销损失。","Funding does not undo losses."],
    ["净资本为负就不能完成当日付款","Negative capital prevents today’s payment","题设已落实付款资金。","Today’s funding is secured."],
    ["能付款，净资本仍为 −4","Can pay, capital remains −4"],
    ["只要提款超过 4 就能恢复正资本","Drawing over 4 restores positive capital","提款有对应义务。","The draw has an offsetting obligation."]
   ],["信用损失减少权益，互换补充币种流动性。支付缺口消失仍可能需要资本处置。","Credit losses reduce equity. A swap fixes currency liquidity. Capital repair may still be needed."])
  ]),
 'intl-22':chapter('intl-22',["发展中国家：增长、危机与改革","Developing Countries: Growth, Crises, and Reform"],
  ["外币净敞口决定直接折算风险。把到期付款、融资提款和展期本金分开，才能看清缺口移到了哪一期。","Net currency exposure drives valuation effects. Separate payments, fresh draws and deferred principal to trace gaps across dates."],
  "Chapter 22, pp. 619–660, especially 626–650",
  ["Foreign-currency debt and depreciation","Sudden stops, external debt, and rescue lending"],question=>[
   question(0,1,3,["一家诊所只收本币，设备贷款以外币偿还，没有外币资产。本币贬值，哪项直接变化？","A clinic earns only home currency and owes a foreign equipment loan with no FX assets. What changes directly on home depreciation?"],[
    ["合同外币本金增加","Contract principal in foreign units rises","合同币种金额未改。","The foreign face amount is fixed."],
    ["外债本币价值下降","The home value of debt falls","每单位外币变贵了。","Each foreign unit costs more."],
    ["诊疗费自动等比例上涨","Clinic fees rise proportionally","收费没有自动联动条款。","There is no fee indexation."],
    ["还同样外币所需的本币增加","The same foreign payment needs more home currency"]
   ],["本币贬值提高每单位外币的本币成本，未对冲债务的本币价值上升。","Depreciation raises the home cost of each foreign unit and the domestic value of unhedged debt."]),
   question(0,3,1,["航空公司持有 30 万外币元存款，欠同币种债务 50 万。E 从 1.5 升至 1.8，其余不动。以本币万元计，净值如何变化？","An airline has 30 in FX deposits and 50 in matching-currency debt. E rises from 1.5 to 1.8. All else fixed. What is the change in home net worth in the same units?"],[
    ["减少 15","Down 15","没有计入外币存款增值。","Deposit gains are missing."],
    ["减少 6","Down 6"],
    ["增加 9","Up 9","没有计入债务重估。","Debt revaluation is missing."],
    ["减少 24","Down 24","资产负债方向相反。","Assets and debts have opposing signs."]
   ],["净外币负债为 20，每单位多折 0.3，净值减少 6。","Net foreign debt is 20. Each unit costs 0.3 more, reducing net worth by 6."]),
   question(0,2,0,["一家公司外币应收和债务同额，债务今天到期，应收下月到账且不能转卖。即使汇率折算影响抵消，仍可能面临什么？","A firm has equal same-currency receivables and debt. Debt is due today, receipts arrive next month and cannot be sold. Even if valuation effects offset, what risk remains?"],[
    ["期限错配导致今天缺外汇","Maturity mismatch leaves an FX shortage today"],
    ["外币净负债必因贬值增加","Depreciation necessarily increases net FX debt","等额头寸的折算影响抵消。","Matched positions offset in value."],
    ["已持有足额现金","Full cash coverage already exists","应收还未变成现金。","Receivables have yet to pay."],
    ["延迟收款等于债务获展期","Late receipts automatically defer the debt","债主没有改约。","Lenders have not amended terms."]
   ],["价值匹配解决直接估值风险，收付日期不同仍可能需要过桥融资。","Matching values offsets translation effects. Different dates can still require bridge funding."]),
   question(1,2,2,["外债到期 75，已签展期 15。出口 45，必要进口 20，可用储备 15，无续借。救助上限 30，按需提款。新增提款和展期本金各多少？","Debt due is 75 with 15 already deferred. Exports yield 45, essential imports cost 20, reserves are 15 and rollover is zero. Rescue credit up to 30 is drawn as needed. What is drawn and deferred?"],[
    ["提款 30，展期 15","Draw 30, defer 15","额度不等于实际缺口。","Capacity exceeds the gap."],
    ["提款 20，展期 0","Draw 20, defer 0","展期本金仍存在。","Deferred principal remains."],
    ["提款 20，展期 15","Draw 20, defer 15"],
    ["提款 35，展期 15","Draw 35, defer 15","尚未从本期到期额扣除展期。","First subtract deferred payments."]
   ],["本期需付 60，可用 25+15，需借 20。旧债 15 另留到未来。","Due now is 60 and resources total 25+15. Borrow 20 and carry 15 of old debt forward."]),
   question(1,3,0,["港口延期支付的本金 20 将在下期与其他债务 30 一起到期。下期净外汇收入预计 45，无储备和新融资。若收入再少 10，如何评价原展期？","A port defers 20 into a period with 30 of other maturities. Net FX receipts are forecast at 45 with no reserves or new funding. What if receipts fall another 10?"],[
    ["下期缺口从 5 扩大到 15","The next gap grows from 5 to 15"],
    ["下期仍无缺口，展期已免除本金","No gap since deferral forgave principal","延期没有免除债务。","Deferral preserves the claim."],
    ["下期只缺 10，即收入降幅","The gap is just the revenue loss of 10","起初就短 5。","There was already a gap of 5."],
    ["下期仍有 5 结余","A surplus of 5 remains","只计算了原有 30 到期额。","That counts only the original 30 due."]
   ],["到期合计 50，收入从 45 降至 35。展期缓解本期压力却把风险移到下一期。","Total due is 50 as receipts fall from 45 to 35. Deferral relieves present pressure while moving risk forward."])
  ])
}
