import {corporateExperiments,initialCorporate,solveCorporate} from './corporateModels.js'
import {say} from './predictions/guidedText.js'

const plan=(zh,en,patch)=>({label:say(zh,en),patch})
const compare=(zh,en,...plans)=>({question:say(zh,en),plans:[plan('起点','Start',{}),...plans]})
const designs={
 liability:compare('同一笔欠款，换组织形式或另签担保，谁承担剩余损失？','Who absorbs an unpaid balance when ownership or a personal guarantee changes?',
  plan('股东担保','Guarantee',{guarantee:1}),plan('个人独资','Sole owner',{form:0}),plan('普通合伙','Partners',{form:1}),plan('担保不足','Limited assets',{assets:5000,guarantee:1})),
 governance:compare('份额转让和采购审批各需要核查什么？改变奖励后谁负责把关？','What should be verified for share transfers and purchase approvals? Who checks quality under each incentive?',
  plan('采购审批','Check order',{case:1}),plan('只奖数量','Volume bonus',{case:1,rule:1}),plan('扩股弱监督','Weak oversight',{rule:1})),
 statements:compare('哪一笔改变企业净资产？从每张凭证前后找证据。','Which transaction changes book equity? Compare the balances around each receipt.',
  plan('贷款到账','Borrow',{stage:1}),plan('购入设备','Buy mixer',{stage:2}),plan('销售收款','Sell bread',{stage:3})),
 cashbridge:compare('利润、经营现金流和现金净变动为什么是三个数？','Why do profit, operating cash flow and the change in cash differ?',
  plan('回到期初','Opening',{stage:0}),plan('仅贷款','Loan only',{stage:1}),plan('购机后','After purchase',{stage:2})),
 project:compare('项目预期收入不变，风险升到哪里会改变接单决定？','At fixed expected cash flow, when does risk reverse the investment decision?',
  plan('高联动','Higher beta',{beta:1.6}),plan('临界风险','Break-even beta',{beta:1.4}),plan('提高回款','Higher cash flow',{beta:1.6,cash:11300})),
 wacc:compare('融资比例不变，债息上涨和失去抵扣能否产生同一个资本成本？','At fixed weights, can higher interest and the loss of deductibility produce the same cost?',
  plan('债息 8%','Debt at 8%',{debtRate:8}),plan('无抵扣','No deduction',{tax:0}),plan('权益更贵','Costlier equity',{equityRate:10})),
 real:compare('同一笔实际现金，配错折现率会把项目价值算低多少？','For the same real cash flow, how far can a mismatched rate understate value?',
  plan('零通胀','Zero inflation',{inflation:0}),plan('通胀 4%','Inflation 4%',{inflation:4}),plan('判断反转','Near the margin',{nominal:12,inflation:4})),
 mm:compare('先固定税率再加债。股东要求回报、总价值和税盾各怎样变？','Hold the tax rate fixed before adding debt. What happens to equity returns, total value and tax savings?',
  plan('无税无债','No tax or debt',{debt:0}),plan('无税增债','More debt',{debt:40000}),plan('有税无债','Tax, no debt',{tax:25,debt:0}),plan('有税有债','Tax and debt',{tax:25})),
 taxcapacity:compare('合同利息相同，哪部分抵扣能在今年变成少缴的税？','With interest fixed, how much of the deduction can reduce this year’s tax?',
  plan('利润充足','High profit',{ebit:2000}),plan('刚好覆盖','Just covered',{ebit:1000}),plan('零利润','No profit',{ebit:0})),
 tradeoff:compare('相同的扩债计划，停工损失更大时还能提高企业价值吗？','Does the same increase in debt still add value when disruptions become more costly?',
  plan('加债至 4 万','Debt 40k',{debt:40000}),plan('耗损减半','Half costs',{loss:.5}),plan('低耗损加债','Low cost, 40k',{loss:.5,debt:40000})),
 overhang:compare('新项目为企业创造的价值，在股东和旧债权人之间怎么分？','Who captures the value of a new project, shareholders or existing creditors?',
  plan('旧债较低','Lower debt',{debt:6000}),plan('部分分流','Shared gains',{debt:8500}),plan('增量较小','Smaller gain',{increment:500})),
 riskshift:compare('总期望现金减少时，股东在什么债务水平下仍偏好冒险？','When might shareholders prefer a gamble with lower total expected cash?',
  plan('没有旧债','No debt',{debt:0}),plan('旧债 2 千','Debt 2k',{debt:2000}),plan('旧债 1.2 万','Debt 12k',{debt:12000})),
 contracts:compare('信息不足时，贷款条款能管住什么，还要核实什么？','With limited information, what can a covenant control and what still needs checking?',
  plan('资料不足','Missing data',{information:1}),plan('不限用途','Unrestricted',{policy:1,information:1}),plan('内部融资','Internal funds',{policy:2,information:1})),
 valuation:compare('扣掉各自对应的投入后，三种方法算出的净现值一样吗？','Do all three NPVs agree after subtracting the matching outlay?',
  plan('全权益','All equity',{debt:0}),plan('提高报价','Higher cost',{investment:82000}),plan('追加债务','More debt',{debt:30000}),plan('无税融资','Zero tax',{tax:0})),
 valuationPolicy:compare('把固定债务改为按比例再平衡，哪些数字还能直接使用？','Which inputs survive a switch from fixed debt to a target leverage ratio?',
  plan('改为比例','Target ratio',{policy:1}),plan('待建多期模型','New model needed',{policy:1,info:1})),
 budget:compare('相同的现金余量意味着相同的投资价值吗？有好项目就一定有钱吗？','Does the same cash cushion imply equal project value? Can a good project still need funding?',
  plan('回报转负','Negative NPV',{npv:-1000}),plan('资金紧张','Tight cash',{reserve:30000}),plan('取消采购','No purchase',{capex:0,npv:0})),
 distribution:compare('同一位业主多取一笔现金，企业权益和她的总财富如何变化？','When the owner draws more cash, how do her business stake and total wealth change?',
  plan('不提款','No draw',{amount:0}),plan('分配三千','Draw 3k',{amount:3000}),plan('用完余量','Draw 7k',{amount:7000})),
 payout:compare('分红、参与回购和不卖股票，现金、持股比例和总财富各怎样变？','Compare cash, ownership and total wealth when receiving dividends, selling pro rata or keeping every share.',
  plan('按比例卖','Sell pro rata',{method:1}),plan('一股不卖','Keep all',{method:2}),plan('不分配','Retain cash',{amount:0})),
 signal:compare('同样宣布分红，资金来源不同，下一步该核对什么？','Same dividend announcement, different funding. What evidence should we check next?',
  plan('借款分红','Debt funded',{reason:1}),plan('低效扩张','Weak projects',{reason:2}))
}

export const corporateCases=Object.fromEntries(Object.entries(corporateExperiments).map(([id,tabs])=>[id,
 tabs.map(({kind,name},step)=>{
  const d=designs[kind]
  return {kind,tab:name,step,question:d.question,plans:d.plans.map(({label,patch})=>({
   label:kind==='payout'&&label==='起点'?'现金分红':label,params:{...initialCorporate(id,step),...patch}
  }))}
 })
]))
export function corporateCase(id,step,i=0){
 const {tab,plans}=corporateCases[id][step]
 return {kind:id,step,tab,params:{...plans[i].params}}
}

// Register both languages before the display dictionary is assembled.
const vocabulary=[
 ['核对事项','Review'],['份额转让','Share transfer'],['采购流程','Purchase process'],['监督依据','Oversight'],
 ['独立验收','Independent checks'],['仅按数量','Volume alone'],['待核条件','Still to check'],['转让与税费','Transfer and taxes'],['整单审批','Order approval'],
 ['经营现金流','Operating cash flow'],['投资现金流','Investing cash flow'],['融资现金流','Financing cash flow'],
 ['截至所选时点，先核对已发生的借款和设备采购。尚未交货的销售不能计入本期利润或现金流。','Check the loan and purchases completed to date. No bread has been delivered or paid for yet.'],
 ['正确配对的现值','PV with matched units'],['实际现金配名义率的现值','PV with mismatched units'],['错配后的净现值','Mismatched NPV'],
 ['每年实际节税','Annual tax saving'],['股东回收变化','Change in equity payoff'],
 ['融资约束','Funding constraint'],['有用途条款','Use covenant'],['缺少用途限制','No use restriction'],['受留存额限制','Limited to retained funds'],
 ['外部信息','Outside evidence'],['需要补证','More evidence needed'],['资料可核对','Verifiable records'],
 ['调整现值 APV','Adjusted present value'],['WACC 法净现值','NPV via WACC'],['股权现金流法净现值','NPV via FTE'],
 ['股东实际投入','Equity outlay'],['税盾能否按固定债务计算','Fixed-debt shield formula'],['原假设下适用','Valid here'],['需要重估','Revalue'],
 ['还缺什么','Missing inputs'],['原方案可核对','Baseline complete'],['时点与风险','Dates and risk'],['各期债务路径','Debt paths'],
 ['回购，按比例卖出','Repurchase, sell pro rata'],['回购，保留全部持股','Repurchase, keep all shares'],
 ['独立公司初始权益价值100,000元、1,000股、公平价100元；其中可分配现金10,000元。既定投资政策、无税费与信息效应，现金可用于分配。示例居民持100股；回购时可按比例卖出或一股不卖，其余股份由其他股东出售。','A separate firm has 1,000 shares worth 100 each, including 10,000 in distributable cash. Hold investment fixed and ignore taxes, costs and signals. An investor owns 100 shares and may tender proportionally or keep all shares. Other shareholders supply the balance.'],
 ['其他股东按公平价格卖出。居民保留原有股数，未收到现金，持股比例取决于回购后流通股数。','Other holders sell at fair value. This investor receives no cash and keeps all shares. Ownership depends on the remaining shares outstanding.'],
 ['初始权益100,000元、1,000股、公平价100元；method=0分红、1按比例参加回购、2不参加回购。无税费、无信息效应，投资政策固定。','Equity starts at 100,000 with 1,000 shares at 100 each. Mode 0 pays dividends, 1 sells pro rata, 2 keeps all shares. No taxes, costs or signaling. Investment is fixed.'],
 ['居民持股比例','Investor ownership'],['居民收到现金','Investor cash received'],['居民剩余股票价值','Investor stock value'],['居民股票与现金合计','Investor wealth'],
 ['优先检查','Check first'],['现金持续性','Cash durability'],['未来偿付','Future payments'],['投资机会','Investment opportunities'],
 ['公告能否单独定价','Price from announcement alone'],['证据不充分','Insufficient evidence']
]
vocabulary.forEach(([zh,en])=>say(zh,en))

export function corporateResults(kind,p){
 const {metrics,audit,cards}=solveCorporate(kind,p)
 const row=(label,value,unit='')=>metrics.push({label,value,unit})
 // Keep the decision measures together at the top of the comparison.
 function showFirst(...labels){
  const rank=({label})=>labels.includes(label)?labels.indexOf(label):labels.length
  metrics.sort((a,b)=>rank(a)-rank(b))
 }
 switch(kind){
  case 'governance':
   row('核对事项',p.case?'采购流程':'份额转让')
   row('监督依据',cards[1].status==='good'?'独立验收':'仅按数量')
   row('待核条件',p.case?'整单审批':'转让与税费')
   break
  case 'real':
   row('正确配对的现值',audit.pvReal,'元')
   row('实际现金配名义率的现值',audit.wrong,'元')
   row('错配后的净现值',audit.wrong-10000,'元')
   break
  case 'mm':row('每年实际节税',audit.annualShield,'元');break
  case 'riskshift':row('股东回收变化',audit.riskE-audit.safeE,'元');break
  case 'contracts':
   row('融资约束',['有用途条款','缺少用途限制','受留存额限制'][p.policy])
   row('外部信息',p.information?'需要补证':'资料可核对')
   break
  case 'valuation':
   row('股东实际投入',p.investment-p.debt,'元')
   showFirst('调整现值 APV','WACC 法净现值','股权现金流法净现值','股东实际投入')
   break
  case 'valuationPolicy':
   row('税盾能否按固定债务计算',p.policy?'需要重估':'原假设下适用')
   row('还缺什么',p.policy?(p.info?'各期债务路径':'时点与风险'):'原方案可核对')
   break
  case 'payout':
   row('居民股票与现金合计',audit.residentCash+audit.residentStock,'元')
   showFirst('居民持股比例','居民收到现金','居民剩余股票价值','居民股票与现金合计')
   break
  case 'signal':
   row('优先检查',['现金持续性','未来偿付','投资机会'][p.reason])
   row('公告能否单独定价','证据不充分')
   break
 }
 return {metrics}
}
