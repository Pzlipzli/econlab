import {internationalExperiments,initialInternational,solveInternational} from './internationalModels.js'
import {say} from './predictions/guidedText.js'

// Every change starts from the experiment's opening state, never a live account.
const plan=(zh,en,patch)=>({label:say(zh,en),patch})
const compare=(zh,en,...plans)=>({question:say(zh,en),plans:[plan('起点','Start',{}),...plans]})
const designs={
 bop:compare('一笔钱到账，怎样区分出口、汇款和借债？','What distinguishes an export receipt from a gift or a loan?',
  plan('进口入库','Import',{transaction:1}),plan('借款存境外','Loan abroad',{transaction:2,amount:10000}),plan('亲属汇款','Remittance',{transaction:3})),
 saving:compare('同样缩小逆差，增加储蓄和削减投资能从余额上区分吗？','Can the balance distinguish higher saving from lower investment?',
  plan('增储蓄','Save more',{saving:40}),plan('减投资','Invest less',{investment:30}),plan('同步增加','Both rise',{saving:40,investment:50})),
 invoice:compare('哪两份采购单的本币成本相同，外币用量却不同？','Which orders cost the same at home but require different amounts of foreign currency?',
  plan('报价升高','Higher E',{spot:1.5}),plan('缩减订单','Smaller order',{spot:1.5,foreign:800}),plan('报价回落','Lower E',{spot:.9})),
 uip:compare('外币利率更高时，什么预期会改变今天汇率的方向？','With a higher foreign rate, which expectation reverses the move in spot?',
  plan('外息升','Foreign rate up',{foreignRate:8}),plan('预期下降','Lower forecast',{foreignRate:8,expected:1.1}),plan('两地同升','Both rates up',{domestic:8,foreignRate:8})),
 cip:compare('分别改变到期市价和签约时的利差，什么会改变远期报价？','Change the realized spot rate or the initial interest spread. Which affects the forward quote?',
  plan('到期 0.9','Spot ends 0.9',{future:.9}),plan('到期 1.2','Spot ends 1.2',{future:1.2}),plan('本币利率高','Higher home rate',{domestic:8})),
 'monetary-link':compare('货币增加后，收入变动和外国降息各能抵消哪一步？','After money rises, what can higher income or a foreign rate cut offset?',
  plan('扩张','Expansion',{money:120}),plan('收入也升','Income up too',{money:120,income:120}),plan('国外降息','Foreign cut',{money:120,foreignRate:3})),
 overshoot:compare('同样的永久扩张，价格调整速度怎样影响汇率路径？','How does price flexibility change the exchange-rate path after the same permanent expansion?',
  plan('第 6 期','Period 6',{time:6}),plan('立刻调价','Flexible prices',{flexible:1}),plan('无冲击','No shock',{shock:0})),
 ppp:compare('两地物价都升，换算同一篮子所需的汇率会变吗？','If both price levels rise, must the rate equating basket costs change?',
  plan('本地涨价','Home prices up',{domestic:150}),plan('同步涨价','Equal inflation',{domestic:150,foreign:125}),plan('仅国外涨','Foreign only',{foreign:125})),
 'real-exchange':compare('同样的名义贬值，哪一次本地货品相对更便宜？','After the same nominal depreciation, when do local goods become relatively cheaper?',
  plan('只变汇率','Only E rises',{exchange:1.5}),plan('成本跟涨','Prices keep up',{exchange:1.5,domestic:150}),plan('涨得更多','Prices outpace E',{exchange:1.5,domestic:165})),
 'ppp-boundary':compare('价差能否变成利润？再找一条解释服务价格的线索。','Can a price gap yield a profit? Look for a second explanation of service prices.',
  plan('加入运费','Shipping',{barrier:1}),plan('本地服务','Haircut',{barrier:2}),plan('生产率变化','Productivity up',{barrier:2,productivity:1})),
 'mf-policy':compare('同一项刺激换一种汇率制度，产出、汇率和货币余额各怎么变？','Repeat each stimulus under a peg. What adjusts in output, the exchange rate and money balances?',
  plan('浮动增支','Float, G up',{g:10}),plan('浮动增币','Float, m up',{m:120}),plan('固定增支','Peg, G up',{regime:1,g:10}),plan('固定增币','Peg, m up',{regime:1,m:120})),
 'mf-boundary':compare('利率相等和需求带动生产各需要什么条件？','When can we assume equal rates or expect demand to lift output?',
  plan('资本受限','Capital limits',{capital:1}),plan('产能受限','Capacity limit',{capacity:1}),plan('两项受限','Both limits',{capital:1,capacity:1})),
 ddaa:compare('同样是本币贬值，订单和预期两种冲击会让产出同向变吗？','Can lost orders and revised expectations both weaken the currency yet move output in opposite directions?',
  plan('订单减少','Orders fall',{demand:-12}),plan('预期上升','Forecast rises',{expected:1.2}),plan('同时发生','Both shocks',{demand:-12,expected:1.2})),
 duration:compare('当期政策幅度相同，远期预期如何改变挤出程度？','For the same current policy, how do expectations change the offset through exports?',
  plan('永久增币','Lasting money',{permanent:1}),plan('暂时增支','Brief spending',{policy:1}),plan('永久增支','Lasting spending',{policy:1,permanent:1})),
 jcurve:compare('账单先变贵，贸易余额最终能否转正？零售价另看哪项条件？','A larger import bill today. Will the balance recover? What separately affects retail prices?',
  plan('反应偏弱','Low elasticity',{elasticity:.5}),plan('临界弹性','Unit sum',{elasticity:1}),plan('半数传递','Half passed on',{pass:50})),
 intervention:compare('同样买卖外汇，配套做一笔国内交易后，央行哪项余额仍会变？','Which balances still change when the central bank pairs an FX trade with a domestic operation?',
  plan('买汇冲销','Buy and offset',{sterilize:1}),plan('卖汇','Sell FX',{buy:-20}),plan('卖汇冲销','Sell and offset',{buy:-20,sterilize:1})),
 defend:compare('改变需求、储备或资产替代程度，哪项改变今天能兑出的金额？','Change demand, reserves or asset substitutability. What changes the amount paid today?',
  plan('需求激增','Demand surge',{outflow:120}),plan('补足储备','More reserves',{outflow:120,reserves:120}),plan('替代有限','Imperfect substitutes',{outflow:120,substitute:1})),
 trilemma:compare('想保留两项政策目标，需要让哪一项调整？','To preserve two policy goals, which third goal must give way?',
  plan('三项并行','All three',{fixed:1,open:1,independent:1}),plan('跟随外息','Follow rates',{fixed:1,open:1}),plan('允许浮动','Float freely',{open:1,independent:1}),plan('限制资本','Limit capital',{fixed:1,independent:1})),
 systems:compare('外部支付吃紧，各制度下哪一项先承担调整？','Under external pressure, where does adjustment begin in each system?',
  plan('布雷顿森林','Bretton Woods',{system:1}),plan('浮动制度','Floating',{system:2})),
 coordination:compare('融资紧张时，提高就业和减少进口会起冲突吗？','When funding is scarce, can protecting jobs conflict with reducing imports?',
  plan('调整需求结构','Switch demand',{response:1}),plan('就业正常','Normal jobs',{domestic:1}),plan('融资恢复','Credit returns',{external:1})),
 oca:compare('两地共用利率时，哪些条件降低换汇成本，哪些帮助失业者？','With a shared interest rate, what increases exchange savings and what helps displaced workers?',
  plan('贸易稀少','Little trade',{trade:0}),plan('同步冲击','Similar shocks',{shock:0}),plan('迁移便利','Easier moves',{mobility:1}),plan('共同财政','Fiscal support',{fiscal:1})),
 capital:compare('同一项目换合同，谁分享上行收益，谁先承受损失？','Change the contract on one project. Who gains on the upside and who bears the first loss?',
  plan('盈利分股','Equity, high',{mode:1}),plan('低收入债务','Debt, low',{proceeds:8000}),plan('低收入股权','Equity, low',{proceeds:8000,mode:1})),
 'bank-funding':compare('续借缩减后，互换额度、实际提款和资本有何区别？','After a rollover cut, how do a swap line, an actual draw and capital differ?',
  plan('续借收紧','Rollover cut',{rollover:20}),plan('有限互换','Small line',{rollover:20,swap:20}),plan('额度充足','Larger line',{rollover:20,swap:60})),
 mismatch:compare('比较两家企业各自贬值前后的净值变化，谁暴露于汇率风险？','Compare each firm with itself before and after depreciation. Who has currency exposure?',
  plan('敞口贬值','Exposed, E up',{exchange:1.8}),plan('匹配起点','Matched start',{hedge:40000}),plan('匹配贬值','Matched, E up',{exchange:1.8,hedge:40000})),
 'debt-crisis':compare('本期缺口同为零，下期留下的是新借款还是旧本金？','Two ways to close the gap. What is left in new loans or deferred principal?',
  plan('续借中断','Sudden stop',{rollover:0}),plan('新增救助','Rescue loan',{rollover:0,support:20}),plan('旧债展期','Deferral',{rollover:0,relief:20}))
}

export const internationalCases=Object.fromEntries(Object.entries(internationalExperiments).map(([id,tabs])=>[id,
 tabs.map(({kind,name},step)=>{
  const d=designs[kind]
  return {kind,tab:name,step,question:d.question,plans:d.plans.map(({label,patch})=>({
   label,params:{...initialInternational(id,step),...patch}
  }))}
 })
]))
export function internationalCase(id,step,i=0){
 const {tab,plans}=internationalCases[id][step]
 return {kind:id,step,tab,params:{...plans[i].params}}
}

// Register short, comparable evidence labels in both languages before first render.
const vocabulary=[
 ['已持有外币资产（外币元）','Existing FX assets (foreign units)'],
 ['自主支出变动','Autonomous spending change'],['汇率引起的净出口变动','Net exports due to E vs E = 1'],
 ['最终余额减计划余额','Final less planned balances'],
 ['对外资产变动','Change in external assets'],['对外负债变动','Change in external liabilities'],
 ['相对 E=1.2 的净值变化','Net worth change since E = 1.2'],
 ['没有货币冲击，价格和汇率保持在原基准。','Without a monetary shock both prices and the exchange rate remain at their initial levels.'],
 ['没有贬值冲击，价格效应与数量效应均为零。','With no depreciation both the price and quantity effects are zero.'],
 ['同价时本币成本','Home cost at parity'],['套利要核对','Check for arbitrage'],['同质同地','Same quality and place'],['运费税费','Trade costs'],['服务地点','Service location'],
 ['工资传导','Wage channel'],['缺少证据','No evidence yet'],['需查工资','Check wages'],
 ['利率可直接取世界利率','Set i equal to i*'],['新增需求可带动生产','Demand can raise output'],['假设支持','Supported'],['条件不足','Insufficient assumptions'],
 ['资产构成渠道','Portfolio channel'],['本例排除','Ruled out here'],['需估溢价','Estimate premium'],
 ['三项目标冲突','Trilemma conflict'],['存在冲突','Conflict'],['未触发','No conflict here'],['本地利率选择','Local rate choice'],['跟随外部','Follows anchor'],['有自主空间','Scope for autonomy'],['无法兼得','Inconsistent'],
 ['平价依据','Parity anchor'],['黄金含量','Gold content'],['美元中心','Dollar anchor'],['不守平价','No parity pledge'],
 ['调整渠道','Adjustment channel'],['黄金流动','Gold flows'],['储备与平价','Reserves and parity'],['汇价调整','Market exchange rate'],
 ['本地就业风险','Local job exposure'],['收缩加重失业','Cuts deepen slump'],['审查需求转向','Check demand switch'],['留意需求回落','Watch demand loss'],
 ['外部融资压力','External funding pressure'],['急需资金','Tight funding'],['融资正常','Normal funding'],
 ['换汇节省','Exchange savings'],['相对较大','Larger'],['相对较小','Smaller'],['统一利率','Common rate'],['两地冲突','Conflicting needs'],['较易协调','Easier alignment'],
 ['跨区求职','Cross-region hiring'],['障碍较多','High barriers'],['较顺畅','Easier access'],['财政分担','Fiscal sharing'],['规则已落实','Funded rules'],['尚无安排','No mechanism']
]
vocabulary.forEach(([zh,en])=>say(zh,en))

export function internationalResults(kind,p){
 const {metrics,cards,audit}=solveInternational(kind,p)
 const row=(label,value,unit='')=>metrics.push({label,value,unit})
 switch(kind){
  case 'mf-policy':
  case 'ddaa':
  case 'duration':
   row('自主支出变动',audit.demand,'指数')
   row('汇率引起的净出口变动',audit.tradeEffect,'指数')
   if(kind==='mf-policy')row('最终余额减计划余额',audit.accommodation,'指数')
   break
  case 'ppp':row('同价时本币成本',metrics[0].value*p.foreign,'指数');break
  case 'ppp-boundary':
   row('套利要核对',['同质同地','运费税费','服务地点'][p.barrier])
   row('工资传导',p.productivity?'需查工资':'缺少证据')
   break
  case 'mf-boundary':
   row('利率可直接取世界利率',cards[0].status==='good'?'假设支持':'条件不足')
   row('新增需求可带动生产',cards[1].status==='good'?'假设支持':'条件不足')
   break
  case 'defend':row('资产构成渠道',p.substitute?'需估溢价':'本例排除');break
  case 'trilemma':{
   const conflict=cards[1].status==='caution'
   row('三项目标冲突',conflict?'存在冲突':'未触发')
   row('本地利率选择',conflict?'无法兼得':p.independent?'有自主空间':'跟随外部')
   break
  }
  case 'systems':
   row('平价依据',['黄金含量','美元中心','不守平价'][p.system])
   row('调整渠道',['黄金流动','储备与平价','汇价调整'][p.system])
   break
  case 'coordination':
   row('本地就业风险',p.response?'审查需求转向':p.domestic?'留意需求回落':'收缩加重失业')
   row('外部融资压力',p.external?'融资正常':'急需资金')
   break
  case 'oca':
   row('换汇节省',p.trade?'相对较大':'相对较小')
   row('统一利率',p.shock?'两地冲突':'较易协调')
   row('跨区求职',p.mobility?'较顺畅':'障碍较多')
   row('财政分担',p.fiscal?'规则已落实':'尚无安排')
   break
 }
 return {metrics}
}
