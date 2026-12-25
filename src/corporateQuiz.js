import {corporateChapters} from './predictions/corporateChapters.js'
import {say,guidedEnglish} from './predictions/guidedText.js'
import {corporateBook,corporateSources} from './corporateSources.js'
import {corporateCase} from './corporateCases.js'
import {practice} from './transferQuestions.js'
import {corporateExperiments} from './corporateModels.js'

// The review case shares the mechanism. Exercise assumptions and figures stand alone.
function chapter(id,[zh,en],[summary,summaryEn],sourceEn,labTitles,build){
 const topic={zh:say(zh,en),en}
 let index=0
 function question(step,plan,answer,stem,choices,why){
  const reviewLab=corporateCase(id,step,plan)
  const source=[
   `${corporateSources[id]} · 迁移练习 · 建议回看「${reviewLab.tab}」`,
   `${sourceEn} · Application · Review “${labTitles[step]}”`
  ]
  const number=index++
  const scenes=corporateChapters[id].scenes
  const beats=corporateExperiments[id][step].beats
  const beat=beats.find(i=>Object.entries(reviewLab.params).every(([k,v])=>scenes[i].lab.params[k]===v))??beats[0]
  return {...practice(id+'-q'+number,source,stem,choices,answer,why),
   topic,beat,level:number+1,book:corporateBook,reviewLab}
 }
 return {title:topic,story:corporateChapters[id].scenes.flatMap(s=>s.opening.map(l=>[l.speaker,{zh:l.text,en:guidedEnglish[l.text]}])),
  quiz:build(question),takeaway:{zh:say(summary,summaryEn),en:summaryEn}}
}

export const corporateModules={
 'corp-forms':chapter('corp-forms',["谁出资，谁负责","Who invests, and who is responsible?"],
  ["先认清签约主体和追索范围，再看谁出资、谁拿到钱、谁能批准交易。组织形式和个人担保要分别核实。","Trace the borrower and recourse, then identify who invests, who gets paid and who approves the deal. Check guarantees separately from ownership."],
  "Chapter 1, PDF pp. 14–33: business organization, financial objectives and agency relationships",
  ["Liability and recourse","Organization and authority checklist"],question=>[
   question(0,0,0,["在题设无个人担保的有限责任公司中，普通股东的有限责任意味着什么？","In a limited liability company with no personal guarantees, what does limited liability mean for ordinary shareholders?"],[
    ["个人不自动承担公司未偿债务，但原出资可能损失","Shareholders are not automatically liable for the company's unpaid debts, but they may lose their investment"],
    ["公司不必偿还任何债务","The company need not repay any debt","公司仍需用自身资产履约。","The company remains responsible for meeting its obligations with its own assets."],
    ["股东原始出资保证收回","Shareholders are guaranteed to recover their original investment","有限责任不保护投资本金。","Limited liability does not protect the amount invested."],
    ["政府补足所有缺口","The government covers every shortfall","题设没有政府保证。","The scenario provides no government guarantee."]
   ],["区分公司偿债义务与股东个人额外义务。","Distinguish the company's repayment obligation from additional personal obligations of its shareholders."]),
   question(0,1,2,["一家有限责任印刷公司没换股东或资产，银行却把预计回收额上调了。哪项新材料最直接支持这次调整？","A limited liability printer has unchanged owners and assets. What new evidence most directly supports the bank’s higher recovery estimate?"],[
    ["股东之间转售了旧股","Owners traded existing shares","交易款没有进入公司。","The firm receives no sale proceeds."],
    ["公司换了采购经理","The firm replaced its buyer","没有说明多出偿债来源。","No new repayment source is shown."],
    ["有足额个人资产的股东签了有效缺口担保","A shareholder with sufficient assets guaranteed the shortfall"],
    ["把同一欠款改名为长期欠款","The same debt was relabeled long term","名称没有提供额外担保。","Relabeling adds no security."]
   ],["项目回收额不变时，额外担保可以扩大追索范围，回收还取决于担保人的可用财产。","With project recovery unchanged, a guarantee extends recourse subject to available personal assets."]),
   question(1,0,1,["制造商急需新现金。甲提议向原股东购买旧股，乙提议按同价认购公司新股，两者都用现金支付。谁直接给公司带来资金？","A manufacturer needs new cash. A offers to buy existing stock from an owner and B offers to subscribe to newly issued shares at the same price. Both pay cash. Who funds the company?"],[
    ["只有甲","A only","甲的付款对象是旧股东。","A pays the departing holder."],
    ["只有乙","B only"],
    ["两人都能","Both","股权换手不一定让公司收款。","A transfer need not pay the company."],
    ["都不能","Neither","发行新股的收款方是公司。","The issuer receives B’s cash."]
   ],["收款主体决定企业现金是否改变。认购新股直接向公司注资，转售旧股只改变持有人。","Follow the recipient. Subscribing to a new issue funds the issuer. Reselling existing stock changes the holder."]),
   question(0,4,3,["一家独立承包商欠 48,000，项目清算得 31,000。唯一担保人最多承诺 12,000，但可执行财产只有 9,000，无其他来源。债权人最终少收多少？","A contractor owes 48,000 and liquidation yields 31,000. The sole guarantee is capped at 12,000 but only 9,000 of personal assets are collectible. No other recovery. How much remains unpaid?"],[
    ["5,000","5,000","用了承诺上限，忽略实际财产。","That uses the promise despite limited assets."],
    ["17,000","17,000","尚未计入担保追索。","This is before personal recovery."],
    ["9,000","9,000","这是个人付款金额。","That is the guarantor’s payment."],
    ["8,000","8,000"]
   ],["项目缺口 17,000。个人支付取缺口、承诺上限和可执行资产的最小值 9,000，仍短 8,000。","The initial gap is 17,000. Recovery is capped by the gap, the promise and available assets. Collecting 9,000 leaves 8,000."]),
   question(1,2,0,["实验室主任按设备采购额拿奖金，能替亲属的供应商下单并独自验收。哪项安排同时针对利益冲突与质量核查？","A lab head earns a purchasing bonus, can order from a relative and alone certifies delivery. Which arrangement addresses both conflicts and quality checks?"],[
    ["披露关联关系，独立审批并由使用者验收","Require disclosure, independent approval and user inspection"],
    ["提高预算上限，按时报送总金额","Raise the ceiling and report total spending","汇总金额没有核查质量或关联关系。","A spending total verifies neither quality nor ties."],
    ["只取消奖金，主任继续独立签字","Remove the bonus and leave sole approval intact","关联关系和自我验收都还在。","Related dealing and self-inspection remain."],
    ["只让供应商证明产品合格","Rely on the vendor’s quality certificate","供应商也从销售中获益。","The vendor benefits from the sale."]
   ],["关联披露让审批者看到利益关系，职责分离使验收证据独立。仍需权衡监督成本。","Disclosure makes incentives visible. Separating roles gives independent acceptance evidence. Monitoring still has costs."])
  ]),
 'corp-statements':chapter('corp-statements',["钱到账就是赚到了吗","Does money received mean money earned?"],
  ["先看交易改变了哪些资产与负债，再按经营、投资和融资核对现金。收款、利润与净资产变动要分别解释。","Trace changes in assets and obligations, then reconcile cash by activity. Explain receipts, earnings and equity changes separately."],
  "Chapter 2, PDF pp. 34–55: balance sheets, income statements and cash flow",
  ["Post each transaction record","The bridge from profit to cash"],question=>[
   question(0,0,1,["哪一组分别属于时点存量和期间流量？","Which pair consists of a stock measured at a point in time followed by a flow measured over a period?"],[
    ["本期利润；期末设备","Profit for the period; equipment at period-end","顺序颠倒。","The order is reversed."],
    ["期末银行存款；本期销售收入","Bank deposits at period-end; sales revenue for the period"],
    ["本期现金流入；本期利润","Cash inflows for the period; profit for the period","两者都是期间流量。","Both are flows over a period."],
    ["期末贷款；期末权益","Loans at period-end; equity at period-end","两者都是时点存量。","Both are stocks at a point in time."]
   ],["资产负债表在时点拍快照，利润和现金流衡量期间活动。","The balance sheet is a snapshot at a point in time; profit and cash flow measure activity over a period."]),
   question(0,1,3,["诊所今天收到 8,000，存款增加 8,000，贷款负债也增加 8,000。没有其他业务，哪项解释一致？","A clinic’s deposits and loan liabilities each rise 8,000 today with no other transactions. Which account fits?"],[
    ["提供服务取得收入","It earned service revenue","服务收入不能解释新增借款。","Service revenue cannot explain loan growth."],
    ["业主投入现金","The owner contributed cash","出资增加权益。","Contributions raise equity."],
    ["卖出账面等值设备","Equipment was sold at book value","出售会减少设备而非增加贷款。","A sale reduces equipment without adding a loan."],
    ["取得融资，利润未变","Financing arrived with no profit change"]
   ],["同额资产与负债增加不改变权益。本例现金来自融资活动。","Equal increases in assets and debt leave equity unchanged. Cash comes from financing."]),
   question(0,2,0,["摄影室付现购买长期相机，成本 6,000，期间不计折旧。会计误把这笔钱全部列成经营费用和经营现金流出。如何纠正？","A studio pays 6,000 for a long-lived camera. Ignore depreciation. The accountant expensed it and recorded an operating outflow. What correction is needed?"],[
    ["利润上调 6,000，流出改列投资活动","Raise profit by 6,000 and reclassify the outflow as investing"],
    ["利润不变，只改现金流分类","Only reclassify cash flows","还须撤销错误费用。","The mistaken expense must be reversed."],
    ["利润上调 6,000，现金也增加 6,000","Raise both profit and cash by 6,000","交易实际已经付款。","The payment still occurred."],
    ["利润下降 6,000，改列融资活动","Lower profit by 6,000 and classify as financing","采购取得长期资产。","The purchase acquired a long-lived asset."]
   ],["纠错把费用转回设备资产。现金总变动不受分类影响，经营现金流和利润都会比错表高 6,000。","Capitalize the camera. Total cash change is unaffected. Both operating cash flow and profit rise 6,000 relative to the erroneous statement."]),
   question(1,0,0,["现金销售3,000元、结转期初库存成本1,800元，本片段无其他成本。利润与经营现金流分别是多少？","Cash sales are 3,000 dollars and the cost of opening inventory sold is 1,800. With no other costs, what are profit and operating cash flow respectively?"],[
    ["1,200元与3,000元","1,200 dollars and 3,000 dollars"],
    ["3,000元与3,000元","3,000 dollars and 3,000 dollars","利润应扣存货成本。","Profit must deduct the cost of inventory sold."],
    ["1,200元与1,200元","1,200 dollars and 1,200 dollars","本期没有再付库存款，现金流入为3,000。","No inventory payment is made again this period, so cash inflow is 3,000."],
    ["4,800元与3,000元","4,800 dollars and 3,000 dollars","成本应减去而非相加。","Costs should be subtracted, not added."]
   ],["期初存货成本进入利润，但本期没有为它再次付款。","The cost of opening inventory enters profit, but it is not paid for again this period."]),
   question(1,0,2,["两家书店都收现 9,000，卖掉成本 6,000 的图书。甲卖期初库存，乙本期现购现卖。均无其他活动。两家利润与经营现金流有何不同？","Two booksellers collect 9,000 each on books costing 6,000. A sells opening stock. B buys for cash this period before selling. No other activity. Compare profit and operating cash flow."],[
    ["甲的利润高 6,000，经营现金流相同","A earns 6,000 more with equal operating cash","期初库存也要结转销售成本。","Opening stock is also expensed when sold."],
    ["利润和经营现金流均相同","Both earnings and operating cash match","乙本期另付了货款。","B paid the supplier this period."],
    ["利润相同，甲经营现金流多 6,000","Equal profit, A has 6,000 more operating cash"],
    ["利润相同，乙经营现金流多 6,000","Equal profit, B has 6,000 more operating cash","采购付款使乙本期流入净额更小。","The cash purchase reduces B’s net inflow."]
   ],["两店利润均为 3,000。甲本期只收 9,000，乙还要付 6,000，区别在于付款发生在哪一期。","Both earn 3,000. A collects 9,000 without a current purchase. B also pays 6,000. Timing drives the cash difference."])
  ]),
 'corp-12':chapter('corp-12',["项目该用什么资本成本","Which cost of capital fits the project?"],
  ["项目风险决定合适的机会成本。用市场权重计算融资成本，折现前检查现金流与利率是否都按名义或实际口径表达。","Match the hurdle to project risk. Use market weights and pair nominal or real cash flows with rates in the same units."],
  "Chapter 12, PDF pp. 318–347: risk, cost of capital and capital budgeting",
  ["Project risk and NPV","Market-value weights and WACC","Matching nominal and real measures"],question=>[
   question(0,0,2,["资本成本首先衡量什么？","What does the cost of capital primarily measure?"],[
    ["已经支付的会计费用总额","Total accounting expenses already paid","这是费用口径，不是要求回报。","That measures expenses, not a required return."],
    ["公司自己希望赚多少","How much the company itself hopes to earn","愿望不等于市场机会成本。","An aspiration is not the market opportunity cost."],
    ["投资者承担同类风险的机会成本","Investors' opportunity cost of bearing comparable risk"],
    ["贷款票息，无需考虑权益","The loan coupon rate, with no need to consider equity","权益也有机会成本。","Equity also has an opportunity cost."]
   ],["投资决策要匹配现金流风险和相应要求回报。","An investment decision must match cash-flow risk with the corresponding required return."]),
   question(0,1,1,["全权益电力公司评估一项更依赖市场景气的广告业务。广告可比项目 β 高于电力业务，市场溢价为正。沿用原 β 会怎样？","An all-equity utility evaluates an advertising venture with higher beta than its core business. The market premium is positive. What if it uses the old beta for positive future receipts?"],[
    ["折现率偏高，净现值偏低","Too high a rate and too low an NPV","较低 β 给出的门槛较低。","Lower beta implies a lower hurdle."],
    ["折现率偏低，净现值偏高","Too low a rate and too high an NPV"],
    ["风险相同，因为股东相同","Same owners imply identical risk","不同业务对市场的暴露不同。","Business exposures differ."],
    ["只影响利润表，不影响现值","Only reported profit changes","折现率直接改变现值。","Discounting affects present value directly."]
   ],["低估系统性风险会低估要求回报，进而高估未来正现金的现值。","Understating systematic risk depresses the required return and inflates the present value of positive cash flows."]),
   question(1,0,0,["市场价值D25,000、E75,000，rD4%、rE10%、公司税25%且税盾可用，WACC是多少？","Debt and equity have market values of 25,000 and 75,000, rD = 4%, rE = 10%, and corporate tax is 25%. With usable tax shields, what is WACC?"],[
    ["8.25%","8.25%"],
    ["4%","4%","只计债务成本。","Only the cost of debt has been included."],
    ["8.5%","8.5%","遗漏债务税盾。","The debt tax shield has been omitted."],
    ["6.5%","6.5%","并非债股等权。","Debt and equity do not have equal weights."]
   ],["0.75×10%+0.25×4%×0.75=8.25%。","0.75×10%+0.25×4%×0.75=8.25%。"]),
   question(0,2,3,["一台自动售货机今天花 20,000，一年后预期净收 21,800，无残值。无风险利率 3%，市场溢价 5%。按 CAPM，哪个 β 使净现值恰好为零？","A vending machine costs 20,000 and yields an expected 21,800 in a year with no salvage. The risk-free rate is 3% and market premium 5%. Which CAPM beta gives zero NPV?"],[
    ["1.8","1.8","把全部 9% 当风险溢价。","This assigns all 9% to risk."],
    ["0.6","0.6","只用了无风险利率除以溢价。","This divides the safe rate by the premium."],
    ["0.9","0.9","此时门槛为 7.5%，仍有正净现值。","The hurdle is 7.5%, leaving a positive NPV."],
    ["1.2","1.2"]
   ],["收支平衡时要求回报等于 9%。扣掉无风险 3%，剩余 6% 除以 5% 得 1.2。","At break-even the hurdle is 9%. Remove the safe 3% and divide the remaining 6% by 5% to obtain 1.2."]),
   question(2,3,0,["剧院投入 100，预计一年后收入按今天购买力为 108。预期通胀 5%，名义要求回报 12%。经理用 108 除以 1.12 后拒绝项目。复核结论是什么？","A theater invests 100 for expected receipts of 108 in today’s purchasing power in one year. Expected inflation is 5% and the nominal hurdle is 12%. A manager rejects it using 108 divided by 1.12. What should a review find?"],[
    ["改用名义回款 113.4，净现值转正","Use nominal receipts of 113.4. NPV becomes positive"],
    ["原算法正确，净现值为负","The manager is correct. NPV is negative","实际现金配了名义率。","Real receipts were paired with a nominal rate."],
    ["应把实际回款再除以 1.05","Divide real receipts by 1.05 again","折回今天购买力的操作已经完成。","Receipts already use today’s purchasing power."],
    ["应把通胀再加进 12%","Add inflation to the 12% hurdle","12% 已是名义利率。","The 12% is already nominal."]
   ],["先把实际回款乘 1.05，折现得到 101.25。正确净现值为正 1.25。","Multiply real receipts by 1.05 before discounting. Present value is 101.25 and NPV is positive 1.25."])
  ]),
 'corp-15':chapter('corp-15',["借钱能把同一家店变贵吗","Can borrowing make the same shop worth more?"],
  ["固定经营政策和税率后再比较杠杆。无税时风险重新分配，有税时区分当期可用抵扣和未来节税的现值。","Hold operations and tax rates fixed when comparing leverage. Trace risk without taxes and distinguish current deductions from the value of future tax savings."],
  "Chapter 15, PDF pp. 401–432: capital structure fundamentals and MM propositions",
  ["MM value allocation and capital costs","Can this year's tax shield be used?"],question=>[
   question(0,1,3,["无税无摩擦MM、经营资产与投资政策不变，增加债务主要改变什么？","Under MM with no taxes or frictions, holding operating assets and investment policy fixed, what does increasing debt primarily change?"],[
    ["企业总价值必然上升","Total firm value necessarily rises","融资替代本身不创造经营现金流。","Replacing one source of financing with another does not itself create operating cash flow."],
    ["企业总价值必然下降","Total firm value necessarily falls","基准中没有困境等损失。","The benchmark excludes losses such as financial distress costs."],
    ["企业经营收入一定提高","Operating revenue must increase","经营计划固定。","The operating plan is fixed."],
    ["债股之间的风险与收益分配","The allocation of risk and return between debt and equity"]
   ],["无税MM基准总价值不随融资比例变化。","In the no-tax MM benchmark, total value does not vary with the financing mix."]),
   question(0,2,2,["同一家无税企业用更多债务回购股票，经营风险不变。债务利率固定且低于资产要求回报，市场无摩擦。剩余股东要求的回报如何变化？","A tax-free firm repurchases shares with more debt. Operating risk is unchanged. The debt rate stays below the asset return in frictionless markets. What happens to the required equity return?"],[
    ["下降，因为贷款比股票便宜","Falls because debt costs less","这忽略了剩余股本承担的风险。","This overlooks the risk borne by remaining equity."],
    ["不变，因为经营资产相同","Unchanged because operations are identical","资产风险和股权风险不同。","Asset and equity risks differ."],
    ["上升，因为固定索取权放大剩余回报波动","Rises as fixed claims amplify residual returns"],
    ["必定等于债务利率","It must equal the debt rate","两种索取权的优先级不同。","Priority differs across claims."]
   ],["无税 MM 下权益回报的风险补偿随债务权益比增加，整体平均成本保持不变。","Under no-tax MM, the equity premium over the asset return increases with debt relative to equity. Overall cost holds."]),
   question(1,0,0,["两家企业利息均为 900，税率 30%。甲息税前利润 400，乙 1,500。无退税或结转，甲比乙少获得多少当期节税？","Two firms each owe interest of 900 at a 30% tax rate. Operating profits are 400 for A and 1,500 for B. No refunds or carryforwards. How much less tax does A save than B?"],[
    ["150","150"],
    ["0","0","甲没有足够应税利润用完抵扣。","A has insufficient taxable profit."],
    ["270","270","这是乙的节税，没有扣掉甲的。","This is B’s saving before deducting A’s."],
    ["120","120","这是甲的节税额。","This is A’s own tax saving."]
   ],["甲最多少交 400×30%=120。乙能用足抵扣，少交 270，两者相差 150。","A can save only 30% of 400, or 120. B saves 270 on the full deduction. The difference is 150."]),
   question(0,4,1,["固定永久债务40,000、利率5%、税率25%，税盾充分可用且按债息率贴现。年度税盾及现值分别是多少？","Permanent fixed debt is 40,000, the interest rate is 5%, and tax is 25%. Tax shields are fully usable and discounted at the debt rate. What are the annual tax shield and its present value?"],[
    ["10,000与500元","10,000 and 500 dollars","存量与流量颠倒。","The stock and flow have been reversed."],
    ["500与10,000元","500 and 10,000 dollars"],
    ["2,000与40,000元","2,000 and 40,000 dollars","这是利息与本金，不是税盾。","Those are interest and principal, not the tax shield."],
    ["500与500元","500 and 500 dollars","永久流量现值不等于一年流量。","The present value of a perpetual flow is not the same as one year's flow."]
   ],["当年40,000×5%×25%=500；现值500/5%=10,000。","Annual shield: 40,000 × 5% × 25% = 500; present value: 500/5% = 10,000."]),
   question(0,3,1,["公司税率从零变为 20%。原无税经营价值 150,000，税后经营现金等比例下降，经营折现率不变。固定永久债务 50,000，税盾充分可用且按债息率折现。新价值是多少？","Corporate tax rises from zero to 20%. Pretax business value was 150,000. Operating cash falls proportionally and its discount rate holds. Permanent debt is 50,000 with full shields discounted at the debt rate. What is the new firm value?"],[
    ["160,000","160,000","把税盾加到了无税基准上。","This adds tax savings to the tax-free base."],
    ["130,000","130,000"],
    ["120,000","120,000","遗漏融资节税。","This omits the tax shield."],
    ["170,000","170,000","把借款本金作为价值增量。","This treats borrowing itself as added value."]
   ],["同税率无债价值为 150,000×0.8=120,000。再加 10,000 税盾，得到 130,000。","Unlevered value under the new tax is 150,000 times 0.8, or 120,000. Add the 10,000 shield to obtain 130,000."])
  ]),
 'corp-16':chapter('corp-16',["贷款为什么不能越多越好","Why more borrowing is not always better"],
  ["比较加债带来的额外节税和真实耗损，按状态分配现金后再判断股东动机。契约的效果取决于它约束了哪项行为。","Compare incremental tax savings with real costs. Allocate cash state by state before judging incentives. Covenants work through the actions they constrain."],
  "Chapter 16, PDF pp. 433–478: limits to debt, distress and agency costs",
  ["Tax shields versus distress costs","Existing debt and underinvestment","Limited liability and risk shifting","Covenants and financing order"],question=>[
   question(0,0,0,["哪项属于财务困境造成的真实资源损失，而非仅债股之间的回款转移？","Which is a real resource loss caused by financial distress rather than merely a transfer of recoveries between debt and equity?"],[
    ["清算管理费用和停工丢失订单","Liquidation administration costs and orders lost during a shutdown"],
    ["一方少收而另一方等额多收","One party receives less and another receives exactly that much more","纯转移不等于总资源耗损。","A pure transfer is not a loss of total resources."],
    ["债务合同面值本身","The face value of the debt contract itself","面值不是耗损。","Face value is not a resource loss."],
    ["股东持股比例变化本身","A change in shareholders' ownership percentages alone","比例变化未必损失资源。","Changing ownership percentages need not destroy resources."]
   ],["区分直接/间接耗损与利益重新分配。","Distinguish direct and indirect resource costs from redistribution between claimants."]),
   question(0,1,3,["债务方案 A 节税现值 12，预计停产损失现值 4。方案 B 两项分别为 18 和 12。经营基准一样，只计这两项。哪项正确？","Plan A offers tax savings of 12 and disruption losses of 4 in present value. B offers 18 and 12. With identical operations and no other effects, which is correct?"],[
    ["B 价值高 6","B is worth 6 more","只算了节税变化。","That counts tax savings alone."],
    ["A 价值高 8","A is worth 8 more","8 是 A 相对无债基准的增量。","Eight is A’s gain over the unlevered base."],
    ["B 价值高 2","B is worth 2 more","新增损失超过新增节税。","Additional costs exceed added savings."],
    ["A 价值高 2","A is worth 2 more"]
   ],["两案净增值分别为 8 和 6。B 仍优于无债基准，却落后于 A。","Net gains are 8 and 6. B still beats the unlevered base but trails A."]),
   question(1,2,1,["物流公司期末有现金 70，旧债优先应付 80。股东今天出 12 可让期末现金增加 18。零贴现、无税。企业与股东各自的增量净现值是多少？","A carrier expects cash of 70 against senior debt of 80. Owners can invest 12 now to add 18 at maturity. No tax or discounting. What are the incremental firm and shareholder NPVs?"],[
    ["企业 +6，股东 +6","Firm +6, owners +6","新增现金先填旧债缺口。","The old debt captures the first part of the gain."],
    ["企业 +6，股东 −4","Firm +6, owners −4"],
    ["企业 +18，股东 +8","Firm +18, owners +8","两项都没扣新增投入。","Both omit the investment."],
    ["企业 −4，股东 −4","Firm −4, owners −4","债权人多收的 10 也属于企业增量收益。","Creditors also gain 10 of firm cash."]
   ],["项目净增 6。债权人多收 10，股东多得 8 却付出 12，股东净减 4。","The project adds 6 net. Creditors recover 10 more. Owners receive 8 extra for 12 invested, losing 4."]),
   question(2,2,2,["两项投资成本相同，稳健方案必收 120，冒险方案等概率收 200 或 0，债务优先应付 40，股东有限责任。只比较期望回款，哪项正确？","Two equal-cost projects pay a certain 120 or a 50–50 chance of 200 or zero. Senior debt is 40 with limited liability. Compare expected receipts only. Which is correct?"],[
    ["企业和股东都偏好稳健","Both firm and owners prefer safety","风险方案坏状态下股东最低收零。","Owners have a zero payoff floor in the bad state."],
    ["企业和股东都偏好冒险","Both prefer the gamble","冒险方案总期望只有 100。","The gamble yields just 100 in total expectation."],
    ["企业期望回款较低，股东对两案无差异","The gamble pays less overall, owners are indifferent"],
    ["股东偏好冒险，因为好状态拿到 160","Owners prefer risk because the upside pays 160","还须按概率加权。","Weight that outcome by probability."]
   ],["稳健股东拿 80，冒险期望为 0.5×160=80。企业总期望却从 120 降到 100。","Equity receives 80 safely and half of 160 in expectation under risk. Total expected cash falls from 120 to 100."]),
   question(3,1,0,["医院扩建设备靠股东追加出资，新增收入大多先还旧债。银行只新增用途检查和季度报告。哪项仍应单独讨论？","A hospital expansion needs fresh equity but most new cash goes to old debt. The bank adds only spending checks and quarterly reports. What still needs separate negotiation?"],[
    ["能否重组旧债，让出资者分享新增价值","Restructure debt so new investors share the gain"],
    ["把报告频率提高就能自动分给股东","More frequent reports automatically pay owners","报告不会改变索取权顺序。","Reports do not reorder claims."],
    ["禁止所有新增投资以保障企业价值","Ban every investment to preserve firm value","有些项目本可增加总价值。","Some projects can add total value."],
    ["只要内部资金充足，放弃投资就没有代价","With internal cash, rejecting projects costs nothing","放弃正净现值项目仍有机会成本。","Forgone positive NPV remains costly."]
   ],["监督能限制改用资金，却未必解决旧债分走增量的问题。重新安排索取权可能改善投资激励。","Oversight limits diversion while existing debt may still absorb the gains. Changing claims can improve investment incentives."])
  ]),
 'corp-17':chapter('corp-17',["三种方法核对同一项目","Check one project using three methods"],
  ["先确认现金流归谁、由谁出资，再核对融资政策和税盾。","Match cash flows to claimholders and outlays, then check the debt policy and tax shield."],
  "Chapter 17, PDF pp. 479–505: valuation and capital budgeting for levered firms",
  ["Reconcile three valuations","Financing policy and method assumptions"],question=>[
   question(0,1,1,["APV的基本结构是什么？","What is the basic structure of APV?"],[
    ["把经营现金与股权现金一起折现相加","Discount operating cash flow and equity cash flow and add them together","会重复计算同一现金流。","This counts the same cash flow twice."],
    ["全权益经营NPV，加融资副作用现值","All-equity operating NPV plus the present value of financing side effects"],
    ["借款本金加年度利润","Loan principal plus annual profit","时点与价值口径不一致。","The timing and valuation measures are inconsistent."],
    ["选三法最高值","Choose the highest of the three methods' results","估值不是挑最大结果。","Valuation is not a matter of choosing the largest number."]
   ],["经营与融资分开核对，避免重复计税盾。","Check operations and financing separately to avoid double-counting tax shields."]),
   question(0,0,2,["物流站将借款利息的节税额加进无杠杆自由现金流，再用已含该税收利益的 WACC 折现。只有这一处可疑，怎样修正？","A freight depot adds the interest tax saving to unlevered free cash flow, then discounts at a WACC that already includes the tax benefit. Which single change fixes the error?"],[
    ["把借款本金也计入经营流入","Add the loan proceeds to operating inflows","借款带有偿付义务，不是经营收入。","Borrowing creates a repayment obligation, not operating income."],
    ["改用股权成本折现现有现金流","Discount the current flows at the cost of equity","这些现金流还没有扣除债权人的索取额。","These flows still include the lenders’ claims."],
    ["去掉另加的节税额，保留该 WACC","Remove the extra tax saving and keep that WACC"],
    ["用该 WACC 折现后再加税盾现值","Add the shield’s present value after discounting at that WACC","换到折现之后加，依然重复。","Adding the shield later still duplicates the benefit."]
   ],["税后债务成本已将这笔利益计入折现率。分子用未扣利息、也未另加税盾的项目现金流。","The after-tax cost of debt captures this benefit in the discount rate. Use project cash flows before interest with no separate shield added."]),
   question(0,3,3,["码头改造需 110 万元，新债按公允价筹得 30 万元。扣完债务偿付后，股东未来现金流现值为 90 万元。股东净现值是多少？","A dock renovation costs 1.1 million. Fairly priced new borrowing raises 300,000. Future equity cash flows after debt service are worth 900,000 today. What is the equity NPV?"],[
    ["负 20 万元","−200,000","把项目全额当成股东出资了。","This charges the entire project cost to equity."],
    ["40 万元","400,000","若已从出资中扣了借款，就不能再把借款加进收益。","Once borrowing reduces the outlay, adding the proceeds again double counts them."],
    ["90 万元","900,000","这是股权现值，尚未扣除出资。","This is equity value before deducting the investment."],
    ["10 万元","100,000"]
   ],["股东投入 110 − 30 = 80 万元，用 90 万元的股权现值扣掉 80 万元，净得 10 万元。","The owners put up 1,100,000 − 300,000 = 800,000. Subtract this from 900,000 to get 100,000."]),
   question(0,2,1,["一座冷库的全权益经营价值为 64 万元，融资净收益现值为 4 万元。报价从 66 万涨到 70 万，现金流和融资条款均未变。新报价下应如何决策？","A cold store is worth 640,000 without debt. Financing adds a net 40,000 in present value. The price rises from 660,000 to 700,000 with cash flows and financing unchanged. What now?"],[
    ["接受，净现值仍为 2 万元","Accept at an NPV of 20,000","这是原报价对应的净现值。","That NPV uses the old price."],
    ["拒绝，净现值变为负 2 万元","Reject at an NPV of −20,000"],
    ["拒绝，净现值变为负 6 万元","Reject at an NPV of −60,000","漏掉了已核实的融资净收益。","This excludes the verified financing gain."],
    ["接受，净现值为 4 万元","Accept at an NPV of 40,000","融资收益还要弥补经营价值与报价的差额。","Financing gains must first cover the gap between operating value and cost."]
   ],["含融资的价值仍为 68 万元。报价上升 4 万元，净现值从正 2 万元变为负 2 万元。","Value including financing stays at 680,000. The price rise of 40,000 turns a gain of 20,000 into a loss of 20,000."]),
   question(1,1,0,["酒店将固定永久债务改为每年按市值调整借款。今天的债务额和税率都没变。原估值用税率乘今天债务额计算税盾现值，应怎样复核？","A hotel replaces fixed perpetual debt with borrowing reset annually to a share of market value. Today’s debt and tax rate stay the same. How should we review the old shield estimate of tax rate times current debt?"],[
    ["按新规则推演未来利息、可用扣除和税盾风险","Model future interest, usable deductions and shield risk under the new rule"],
    ["沿用原数，今天的两个乘数都不变","Keep the estimate because both inputs today are unchanged","未来债务余额会随市值变动。","Future debt balances will move with market value."],
    ["删除税盾，因为债务不再固定","Remove the shield since debt is no longer fixed","调整借款不代表利息失去抵税资格。","Resetting borrowing does not eliminate interest deductibility."],
    ["只把今天的债务额改成股权市值","Substitute today’s equity value for debt","扣除取决于利息，股权市值不能直接替代计息债务。","Deductions depend on interest. Equity value cannot stand in for interest-bearing debt."]
   ],["固定债务假设失效后，未来可抵扣利息的金额和风险都可能改变。今天余额相同不足以确定税盾现值。","Future deductible interest and its risk may change when debt resets. Equal opening balances do not establish equal shield values."])
  ]),
 'corp-18':chapter('corp-18',["利润留在店里，还是分出去","Retain the profit or distribute it?"],
  ["先检查项目价值和现金预算。判断分配效果时，把个人现金与剩余持股一起算。","Check project value and the cash budget. Evaluate a payout by adding personal cash and the remaining stake."],
  "Chapter 18, PDF pp. 506–543: dividends and other distributions",
  ["Operating, investment, and distribution budgets","Both sides of an owner's distribution","Cash dividends and fair-price repurchases","Distribution changes and evidence"],question=>[
   question(1,0,0,["独资企业向业主转2,000元，无税费，企业权益持有额同步更新，业主总账面财富如何变？","A sole proprietorship transfers 2,000 dollars to its owner with no tax or fees, and the owner's business-equity holding is updated. How does the owner's total book wealth change?"],[
    ["不变，现金增2,000与企业权益减2,000抵消","It is unchanged: 2,000 more cash offsets 2,000 less business equity"],
    ["增加2,000元","It increases by 2,000 dollars","只看现金而漏看企业权益。","This counts cash but omits business equity."],
    ["减少2,000元","It decreases by 2,000 dollars","漏看个人到账。","This omits the cash received personally."],
    ["增加4,000元","It increases by 4,000 dollars","双重计算现金与权益。","Cash and equity have been double-counted."]
   ],["区分支付位置变化与价值创造。","Distinguish a change in where money is held from the creation of value."]),
   question(0,1,0,["印刷店预留周转金后还有 9 万元，两个互斥项目各需 6 万元，净现值分别为正 1 万和负 1 万。其他条件相同，怎样安排既增值又不动用周转金？","A printer has 90,000 after keeping its operating reserve. Two mutually exclusive projects cost 60,000 each, with NPVs of +10,000 and −10,000. Which plan adds value and protects the reserve?"],[
    ["选正净现值项目，最多分配 3 万元","Choose the positive-NPV project and pay out at most 30,000"],
    ["任选一项，最多分配 3 万元","Choose either project and pay out at most 30,000","占用现金一样，未来现金流的现值不同。","Equal spending can buy future cash flows of different values."],
    ["选正净现值项目，最多分配 4 万元","Choose the positive-NPV project and pay out at most 40,000","净现值没有在今天变成可分配的现金。","NPV is not cash available for immediate payout."],
    ["放弃两项，分配 9 万元以增加 9 万元财富","Skip both and pay out 90,000 to create 90,000 of wealth","分配转移现有现金，还会错过好项目。","A payout moves existing cash and here sacrifices a good project."]
   ],["资金余量是 9 − 6 = 3 万元，项目是否值得做要另看未来收益能否覆盖成本。","The cash left is 90,000 − 60,000 = 30,000. The project must also generate benefits worth more than its cost."]),
   question(2,1,2,["一家公司有 2,000 股，每股 50 元。它可派发 1 万元股息，也可按公平价回购同额股票。你持有 200 股并按比例参加回购。投资不变，无税费和信息效应。两种方案有何异同？","A firm has 2,000 shares at 50 each. It can pay 10,000 in dividends or buy back shares at fair value for the same sum. You own 200 shares and tender pro rata. Investment is fixed, with no taxes, costs or signals. How do the outcomes compare?"],[
    ["只有分红能收到现金","Only the dividend pays you cash","你也会收到卖出股票的价款。","Tendering shares also brings in cash."],
    ["回购后仍有 200 股，持股比例上升","The buyback leaves you with 200 shares and a higher stake","这描述的是不参加回购的人。","This describes someone who does not sell."],
    ["两者都收到 1,000 元，持股比例仍为 10%，剩余股数不同","Both pay you 1,000 and leave a 10% stake, with different share counts"],
    ["回购后每股价格更高，因此总财富更多","A higher post-buyback price makes you wealthier","按比例卖出后剩余股数也更少。","You hold fewer shares after selling pro rata."]
   ],["分红后持有 200 股，每股 45 元。回购时卖掉 20 股，剩 180 股，每股 50 元。两种方案都还持有价值 9,000 元的股票。","After a dividend you hold 200 shares at 45. In the buyback you sell 20 and keep 180 at 50. Each remaining stake is worth 9,000."]),
   question(2,2,1,["另一家公司有 500 股，公平价每股 100 元。公司花 5,000 元向其他人回购并注销股份。你保留全部 50 股，忽略税费和信息效应，投资不变。你现在持有多少，财富怎么变？","Another firm has 500 shares worth 100 each. It spends 5,000 buying back and retiring shares from others. You keep all 50 shares. Ignore taxes, costs and signals and hold investment fixed. What happens to your stake and wealth?"],[
    ["持股 10%，总财富仍为 5,000 元","10% ownership and unchanged wealth of 5,000","流通股数已减少，不能沿用原分母。","Fewer shares remain outstanding. Update the denominator."],
    ["持股约 11.11%，总财富仍为 5,000 元","About 11.11% ownership and unchanged wealth of 5,000"],
    ["持股约 11.11%，总财富增至约 5,556 元","About 11.11% ownership and wealth up to about 5,556","你用回购后的比例乘了回购前的公司价值。","You applied the new fraction to the old equity value."],
    ["持股 10%，另收到现金 500 元","10% ownership plus 500 in cash","只有卖出股份的人才收到回购款。","Only sellers receive the buyback proceeds."]
   ],["剩下 450 股，总权益价值降为 45,000 元。你持有 50/450，没有卖股收入，股票仍值 5,000 元。","450 shares remain and equity falls to 45,000. You own 50/450, receive no cash and still hold 5,000 in stock."]),
   question(3,1,3,["两家旅馆同时提高股息。甲店有多年稳定的经营现金流，乙店靠新借的短期贷款派息。仅凭这些资料，评估乙店能否持续派息最该补查什么？","Two hotels raise their dividends. One has years of steady operating cash flow. The other funds this payout with new short-term debt. What evidence matters most for judging whether the second hotel can sustain it?"],[
    ["本次股息是否已经到账","Whether this dividend has arrived","到账能证明本次付款，不能证明未来的资金来源。","Receipt verifies this payment, not future funding."],
    ["两家旅馆流通股数是否相同","Whether both hotels have the same share count","股数影响每股分摊，不能说明偿债能力。","Share counts affect the split per share, not debt service capacity."],
    ["乙店本期账面利润是否为正","Whether the second hotel reported a profit","正利润仍可能伴随回款困难或集中到期的债务。","Positive profit can coexist with slow collections or large maturities."],
    ["未来经营回款能否覆盖必要投资、到期本息和股息","Whether future operating cash can cover needed investment, debt service and dividends"]
   ],["借款能支付本期股息，也增加未来偿付。把现金流的时点与投资和债务到期日对齐，才能判断分配能否延续。","Borrowing funds this payout and adds future payments. Match cash generation to required investment and debt maturities to assess sustainability."])
  ])
}
