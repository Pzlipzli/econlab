import {investmentExperiments,initialInvestment,solveInvestment} from './investmentModels.js'
import {say} from './predictions/guidedText.js'

// The on-screen comparison and the tutor share one question and one solver.
const questions={
  claims:['项目现金不足时，偿付顺序如何影响各方的回款？','How does priority allocate a cash shortfall across claimholders?'],
  transfer:['发行和转让中，买方的钱分别流向谁？','Who receives the buyer’s money in an issue and in a resale?'],
  orders:['成交价格和成交数量如何随订单约束而变？','How do order restrictions affect execution price and quantity?'],
  nav:['怎样从基金净值核对成交价、折溢价和费用？','How do price, premium or discount, and fees relate to net asset value?'],
  moments:['平均回报能否反映波动与复合增长？','What does an average return miss about volatility and compounding?'],
  portfolio:['给定权重，相关性怎样改变组合风险？','At fixed weights, how does correlation affect portfolio risk?'],
  allocation:['改变风险资产占比怎样影响总组合的收益与波动？','How does the risky share affect portfolio return and volatility?'],
  capm:['哪种风险会改变 CAPM 的要求回报？','Which risk changes the required return under CAPM?'],
  factors:['因子暴露和风险价格怎样共同决定要求回报？','How do exposures and factor prices jointly affect required return?'],
  information:['检验市场有效性需要限定哪些可用信息？','Which information set is available in this efficiency test?'],
  costs:['交易成本会抵消多少账面优势？','How much of the apparent advantage survives trading costs?'],
  event:['在消息公开之后才交易，哪些收益才有可能实现？','Which returns are feasible for a trade made after the announcement?'],
  reference:['最终财富相同，改变参考点为什么会影响评价？','Why could a different reference point change how identical final wealth is perceived?'],
  arbitrage:['融资约束如何影响套利者等待价格收敛的能力？','How do funding limits affect the ability to wait for convergence?'],
  joint:['更换风险基准后，异常回报是否仍然存在？','Does the abnormal return survive a change in risk benchmark?'],
  search:['反复筛选样本后，怎样检验结果能否重复？','After repeated searches, how could the apparent result be replicated?'],
  bond:['折现率变化如何影响各期现金流的现值？','How do yield changes affect the present value of dated cash flows?'],
  duration:['利率变化多大时需要留意久期近似的误差？','How does the size of the rate change affect the accuracy of a duration approximation?'],
  matching:['未来付款日能否获得足够的现金？','Will enough cash be available when the liability falls due?'],
  term:['隐含远期利率如何联系不同期限的即期利率？','How does an implied forward rate connect spot rates across maturities?'],
  ddm:['股利增长率接近折现率时，稳定增长估值还有哪些限制？','What limits constant-growth valuation as growth approaches the discount rate?'],
  multiple:['盈利口径发生变化后，估值倍数还能直接比较吗？','Can valuation multiples be compared after changing the earnings basis?'],
  cashflow:['利润中有多少能转化为可分配现金？','How much profit can be converted to distributable cash?']
}

const plan=(zh,en,patch)=>({label:say(zh,en),patch})
const alternatives={
 claims:[plan('现金不足','Shortfall',{cash:1800}),plan('刚好偿清','Just enough',{cash:2100}),plan('提高承诺','Larger claim',{promised:2800})],
 transfer:[plan('换成新发','New issue',{primary:1}),plan('大额转手','Larger resale',{amount:4000}),plan('大额新发','Larger issue',{amount:4000,primary:1})],
 orders:[plan('限价买入','Limit order',{type:1}),plan('卖盘不足','Thin book',{quantity:60}),plan('限价小单','Small limit order',{quantity:10,type:1})],
 nav:[plan('按净值买','At NAV',{quote:10}),plan('折价买入','Discount',{quote:9.8}),plan('费用提高','Higher fee',{fee:2})],
 moments:[plan('对称涨跌','Equal up and down',{bad:-20}),plan('好年更常见','Good year likelier',{prob:80}),plan('回报固定','Certain return',{good:0,bad:0})],
 portfolio:[plan('不相关','Uncorrelated',{rho:0}),plan('完全负相关','Opposite moves',{rho:-1}),plan('偏重低风险资产','More A',{rho:0,weight:80})],
 allocation:[plan('全部安全','All safe',{risky:0}),plan('全部风险','All risky',{risky:100}),plan('安全利率上升','Higher safe rate',{safe:5})],
 capm:[plan('特有风险升高','More specific risk',{unique:20}),plan('市场暴露上升','Higher beta',{beta:1.6}),plan('市场溢价缩小','Lower premium',{market:6})],
 factors:[plan('交易受限','Constrained',{friction:1}),plan('负暴露','Negative exposure',{beta2:-.5}),plan('因子无溢价','No factor premium',{premium2:0})],
 information:[plan('公开消息与半强式','Public, semi-strong',{info:1,claim:1}),plan('公开消息与弱式','Public, weak',{info:1}),plan('私有消息与半强式','Private, semi-strong',{info:2,claim:1})],
 costs:[plan('低成本','Lower costs',{cost:.2}),plan('收支持平','Break even',{cost:.5}),plan('优势提高','Larger edge',{gross:1.1})],
 event:[plan('逐步反映','Gradual',{reaction:1}),plan('晚四期买入','Wait four periods',{reaction:1,buy:4}),plan('跳涨后回落','Overshoot',{reaction:2})],
 reference:[plan('终值下降','Lower wealth',{wealth:80}),plan('参考点上调','Higher reference',{reference:120}),plan('参考点下调','Lower reference',{reference:80})],
 arbitrage:[plan('价格续跌','Further fall',{price:50}),plan('降低维持要求','Lower margin',{price:50,margin:10}),plan('融资成本升高','Costlier funding',{interest:6,price:55})],
 joint:[plan('加入因子','Add factor',{model:1}),plan('恰好解释','Zero residual',{model:1,exposure:1.5}),plan('暴露更大','Larger loading',{model:1,exposure:2})],
 search:[plan('另取样本','Fresh sample',{sample:1}),plan('删除退出者','Omit exits',{sample:2}),plan('只做一次','One test',{tests:1})],
 bond:[plan('平价发行','At par',{yield:5}),plan('要求收益下降','Lower yield',{yield:4}),plan('期限更长','Longer maturity',{years:10})],
 duration:[plan('小幅上行','Small rise',{shift:.5}),plan('大幅上行','Large rise',{shift:4}),plan('同幅下行','Equal fall',{shift:-1})],
 matching:[plan('提前到期','Early maturity',{maturity:1}),plan('延后到期','Late maturity',{maturity:3}),plan('金额不足','Too little',{face:900})],
 term:[plan('平坦曲线','Flat curve',{two:4}),plan('倒挂曲线','Inverted curve',{two:3}),plan('短端下调','Lower short rate',{one:2})],
 ddm:[plan('增长超过回报','Growth above return',{growth:9}),plan('恰在边界','At the boundary',{growth:8}),plan('接近边界','Near boundary',{growth:7.5})],
 multiple:[plan('剔除一次性盈利','Recurring EPS',{earnings:3}),plan('换参考组','New peers',{peer:10}),plan('同时调整','Adjust both',{earnings:3,peer:10})],
 cashflow:[plan('释放营运资本','Release cash',{working:-10}),plan('扩建支出','Expansion',{capex:100}),plan('利润更高仍缺现金','Higher profit, cash gap',{income:120,working:70,capex:100})]
}

export const investmentCases=Object.fromEntries(Object.entries(investmentExperiments).map(([id,tabs])=>[id,
 tabs.map(({kind,name},step)=>{
  const question=id==='invest-behavior'&&kind==='costs'
    ? say('多做交易后，表现更好能否证明预测更准？先扣掉哪项成本？','Does more trading demonstrate better forecasts? Which costs must be deducted?')
    : say(...questions[kind])
  const plans=[plan('起点','Start',{}),...alternatives[kind]].map(({label,patch})=>({
   label,params:{...initialInvestment(id,step),...patch}
  }))
  return {kind,tab:name,question,step,plans}
 })
]))
export function investmentCase(id,step,i=0){
 const {tab,plans}=investmentCases[id][step]
 return {kind:id,step,tab,params:{...plans[i].params}}
}
const copy=[
 ['久期估价误差','Duration price error'],['加入凸性后的误差','Error with convexity'],['原持有人收到','Previous holder receives'],
 ['所选信息是否涵盖','Information covered?'],['涵盖','Included'],['超出范围','Outside scope'],['能否仅据此证明有效','Enough to prove efficiency?'],['证据不足','Insufficient evidence'],
 ['套利条件','Arbitrage conditions'],['需核实约束','Check constraints'],['理想条件','Ideal conditions'],
 ['维持要求','Maintenance test'],['满足','Met'],['需补资或减仓','Add funds or reduce position'],
 ['验证方式','Validation'],['原样本筛选','In-sample search'],['独立检验','Independent test'],['忽略退出者','Survivors only'],
 ['支出覆盖','Payment match'],['精确匹配','Exact match'],['再投资风险','Reinvestment risk'],['需提前卖出','Early sale needed'],['金额不同','Amount differs']
]
copy.forEach(pair=>say(...pair))
export function investmentResults(kind,p){
 const {metrics,cards}=solveInvestment(kind,p)
 const add=(label,value)=>metrics.push({label,value})
 switch(kind){
  case 'information':
   add('所选信息是否涵盖',cards[0].status==='good'?'涵盖':'超出范围')
   add('能否仅据此证明有效','证据不足')
   break
  case 'factors':add('套利条件',p.friction?'需核实约束':'理想条件');break
  case 'arbitrage':add('维持要求',cards[0].status==='good'?'满足':'需补资或减仓');break
  case 'search':add('验证方式',['原样本筛选','独立检验','忽略退出者'][p.sample]);break
  case 'matching':add('支出覆盖',cards[0].status==='good'?'精确匹配':p.maturity===1?'再投资风险':p.maturity===3?'需提前卖出':'金额不同');break
 }
 return {metrics}
}
