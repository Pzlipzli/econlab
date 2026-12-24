import {moneyExperiments,initialMoney,solveMoney} from './moneyModels.js'
import {say} from './predictions/guidedText.js'

// Each column is a fresh scenario, independent of the live town accounts.
const plan=(zh,en,patch)=>({label:say(zh,en),patch})
const compare=(zh,en,...plans)=>({question:say(zh,en),plans:[plan('起点','Start',{}),...plans]})
const designs={
 payment:compare('付款金额变了，谁的余额会变？两户合计呢？','Whose balance changes with a larger payment? What about the total?',
  plan('未支付','No transfer',{amount:0}),plan('买 100','Pay 100',{amount:100}),plan('用完余额','Spend all',{amount:1000})),
 contracts:compare('融资金额相同，农场违约时谁直接向它追偿？','For the same funding, who has a direct claim if the farm defaults?',
  plan('银行转贷','Via bank',{route:1}),plan('直接 1 万','Direct 10k',{amount:10000}),plan('转贷 1 万','Bank 10k',{route:1,amount:10000})),
 discount:compare('多等两年和提高贴现率，会改变哪一笔金额？','Which amount changes with a longer wait or a higher discount rate?',
  plan('等三年','3 years',{years:3}),plan('零利率','Zero rate',{years:3,rate:0}),plan('贴现 8%','Rate 8%',{rate:8})),
 bond:compare('票息相同，升息后哪种期限更容易出现持有期亏损？','Same coupon. Which maturity is more likely to lose money if yields rise?',
  plan('升至 8%','Yield 8%',{yield:8}),plan('短债升息','Short, 8%',{yield:8,years:2}),plan('降至 2%','Yield 2%',{yield:2})),
 real:compare('账户都增加 5%，能买到的东西也变多了吗？','Balances rise 5%. Can the saver buy more?',
  plan('物价涨 6%','Prices +6%',{inflation:6}),plan('物价涨 5%','Prices +5%',{inflation:5}),plan('物价降 2%','Prices −2%',{inflation:-2})),
 'bond-market':compare('增发和买方退场都让价格下降，成交量也同向吗？','More issues and fewer buyers both cut prices. What happens to volume?',
  plan('增发','New issues',{supply:60}),plan('买方减少','Fewer buyers',{demand:100}),plan('买方增加','More buyers',{demand:120})),
 spreads:compare('相同的借款报价能否对应不同风险？再看税后回报。','Can identical quotes reflect different risks? Compare after-tax returns too.',
  plan('信用改善','Safer firm',{credit:1}),plan('流动性好','More liquid',{liquidity:0}),plan('参考升息','Base rises',{reference:5,liquidity:0})),
 term:compare('同样的三年期收益率，未来短率预期相同吗？','Do equal three-year yields imply identical short-rate expectations?',
  plan('仅短率升','Rising rates',{trend:1,premium:0}),plan('无溢价','No premium',{premium:0}),plan('短率下降','Falling rates',{trend:-1})),
 'term-theories':compare('长债买家突然增加，需要哪些假设才能判断短债的反应？','Long-bond demand surges. Which assumptions matter for short bonds?',
  plan('期限偏好','Preference',{theory:1}),plan('短端分割','Short only',{theory:2}),plan('长端分割','Long only',{theory:2,demand:1})),
 screening:compare('集中核验从多少人开始省钱？固定成本如何改变临界点？','When does shared screening save money? Vary the fixed cost.',
  plan('五人','Five',{people:5}),plan('六人','Six',{people:6}),plan('成本升高','High cost',{fixed:1600})),
 information:compare('同一组材料，签约前和放款后能回答同一个问题吗？','Will the same records answer the question before and after lending?',
  plan('核收入','Income',{evidence:1}),plan('贷后看旧账','Old records',{stage:1,evidence:1}),plan('验用途','Inspect use',{stage:1,evidence:2})),
 liquidity:compare('借入资金能补上支付缺口，也能弥补贷款损失吗？','Does borrowing to meet a payment also repair loan losses?',
  plan('大额流出','Outflow 40',{outflow:40}),plan('借入补缺','Borrow 10',{outflow:40,funding:10}),plan('另有坏账','With loss',{outflow:40,funding:10,loss:12})),
 gap:compare('同样加息，哪些合同先改价决定了什么？','For the same rate rise, why does the repricing order matter?',
  plan('同步重定','Matched',{assets:70}),plan('资产更快','Assets first',{assets:70,liabilities:40}),plan('利率下降','Rates fall',{shock:-1})),
 duration:compare('资产负债规模不同，久期年数相同就能保护净值吗？','With unequal amounts, do equal durations protect equity?',
  plan('同年数','Same years',{da:1}),plan('金额匹配','Weighted',{da:0.9}),plan('收益率降','Yields fall',{shock:-1})),
 capital:compare('提高权重、确认损失、补充股本分别改变比率的哪一边？','Which side of the ratio changes with weights, losses and new equity?',
  plan('权重升高','Weight up',{weight:150}),plan('确认损失','Loss 5',{loss:5}),plan('股东注资','New equity',{loss:5,injection:3})),
 insurance:compare('提高保障限额和加强检查分别改变了什么？','How do higher limits and stronger oversight differ?',
  plan('提高限额','Limit up',{limit:10}),plan('仅有保障','Cover only',{oversight:0}),plan('没有保障','No cover',{limit:0})),
 'cash-plan':compare('备用金多留一点，支付安全和放弃的利息如何变化？','How does a larger buffer change payment capacity and forgone interest?',
  plan('无缓冲','No buffer',{buffer:0}),plan('利差升高','Yield up',{yield:6}),plan('全留活期','Keep all',{buffer:500})),
 'money-demand':compare('余额需求变化来自利率移动，还是整条曲线移动？','Is the balance change a move along the curve or a shift?',
  plan('利率升高','Rate up',{rate:6}),plan('收入增加','Income up',{income:1400}),plan('支付改变','New system',{convenience:0.5})),
 quantity:compare('货币量都翻倍，哪种条件下价格水平仍然不变？','Money doubles. Under which conditions can prices stay unchanged?',
  plan('仅货币增','Money ×2',{money:200}),plan('流速减半','Half velocity',{money:200,velocity:2}),plan('产量翻倍','Output ×2',{money:200,output:400})),
 responsibility:compare('谁有权作决定？哪个部门只是执行付款？','Who decides and who simply processes a payment?',
  plan('行间结算','Settlement',{request:1}),plan('工程预算','Budget',{request:2}),plan('发行货币','Issue money',{request:4})),
 mandate:compare('谁确定目标、谁选择工具、公众能核查什么？','Who sets the objective, who selects tools and what can the public verify?',
  plan('只有结论','No rationale',{report:1}),plan('外部指令','Direct orders',{tools:1}),plan('目标不明','No goal',{mandate:1})),
 settlement:compare('收款人换一家银行，准备金和系统存款各怎样变化？','If the payee changes banks, what happens to reserves and total deposits?',
  plan('同行支付','Same bank',{stage:2,sameBank:1}),plan('跨行支付','Interbank',{stage:2}),plan('同行还本','Repay at A',{stage:3,sameBank:1})),
 'central-operations':compare('准备金同样增加一万，客户存款和银行债务都会增加吗？','Reserves rise by 10,000. Do deposits and bank debt always rise?',
  plan('公众卖债','Public sells',{operation:1}),plan('银行借款','Bank borrows',{operation:2}),plan('借款两万','Borrow 20k',{operation:2,amount:2})),
 multiplier:compare('基础货币相同，居民取现和银行留存准备金怎样改变结果？','Hold the base fixed. What changes when households hold cash or banks hold more reserves?',
  plan('公众持现','More cash',{cash:20}),plan('多留准备','More reserves',{reserve:20}),plan('两者同增','Both rise',{cash:20,reserve:20})),
 corridor:compare('有相同的利率上沿，所有银行都能按它借款吗？','Can every bank borrow at the stated upper rate?',
  plan('资金充裕','Abundant',{scarcity:10}),plan('资金紧张','Scarce',{scarcity:90}),plan('准入受限','No access',{scarcity:90,access:1})),
 taylor:compare('通胀高于目标，为什么规则仍可能给出较低的参考利率？','Why might the rule suggest a lower rate even with above-target inflation?',
  plan('产出偏高','Positive gap',{gap:2}),plan('低迷加深','Deep slump',{gap:-6}),plan('低通胀','Low inflation',{gap:-6,inflation:0})),
 transmission:compare('基准下调，什么会阻断企业从降息中获益？','When the benchmark falls, what can keep a firm from benefiting?',
  plan('降息前','Before cut',{policy:5}),plan('附加上升','Spread up',{spread:3}),plan('受限','Credit limit',{credit:1})),
 channels:compare('从政策到投资，中间哪一环需要另找证据？','Which link between policy and investment needs separate evidence?',
  plan('抵押渠道','Collateral',{channel:1}),plan('银行受限','Bank limits',{channel:2,constraint:1}),plan('合同固定','Fixed rate',{channel:3,constraint:1})),
 strategy:compare('支付习惯变化后，两种政策承诺各需要核查什么？','After payment habits change, what must each policy strategy verify?',
  plan('流速变动','New velocity',{stable:1}),plan('通胀目标','Inflation goal',{strategy:1}),plan('目标与变化','Goal + shift',{strategy:1,stable:1}))
}

export const moneyCases=Object.fromEntries(Object.entries(moneyExperiments).map(([id,tabs])=>[id,
 tabs.map(({kind,name},step)=>{
  const d=designs[kind]
  return {kind,tab:name,step,question:d.question,plans:d.plans.map(({label,patch})=>({
   label,params:{...initialMoney(id,step),...patch}
  }))}
 })
]))
export function moneyCase(id,step,i=0){
 const {tab,plans}=moneyCases[id][step]
 return {kind:id,step,tab,params:{...plans[i].params}}
}
// Match the rows by meaning, including when the corridor quote is unavailable.
// Qualitative experiments report evidence and institutional roles, never a score.
const vocabulary=[
 ['直接债权人','Farm creditor'],['合同数量','Contracts'],['可替代性','Substitution'],['还需核对','Also check'],
 ['完全','Perfect'],['有限','Limited'],['不替代','None'],['预期短率','Expected short rates'],
 ['短率与溢价','Short rates and premium'],['长端供需','Long market'],['短端供需','Short market'],
 ['要判断的风险','Risk under review'],['材料匹配','Evidence fits'],['事前类型','Borrower type'],['事后行为','Subsequent action'],
 ['处理窗口','Responsible office'],['所需凭证','Records needed'],['可评价目标','Target verifiable'],['自主选工具','Tool discretion'],['可核查依据','Rationale visible'],
 ['中间环节','Intermediate link'],['观察结果','Outcome to check'],['当前条件','Condition'],['需核实','Verify'],['环节受限','Constrained'],
 ['承诺对象','Target variable'],['旧关系','Old relationship'],['货币增速','Money growth'],['通胀率目标','Inflation rate'],
 ['可作参考','Informative'],['重新估计','Reassess'],['不能推算','Undetermined'],
 ['可用准备金','Reserves left'],['监督安排','Oversight'],['配套监管','Additional checks'],['未设配套','No extra checks'],
 ['A 行准备金','A reserves'],['B 行准备金','B reserves'],['跨行实付','Settled transfer'],
 ['银行新增借款','New bank debt'],['额度状态','Credit access'],['可用额度','Available'],['额度受限','Restricted'],
 ['计划支付后余额','Balance after payments'],['利率 4% 时需求','Demand at 4%'],
 ['是','Yes'],['否','No'],['银行中介','Bank intermediary'],['居民本人','Resident']
]
for(const pair of vocabulary)say(...pair)
export function moneyResults(kind,p){
 const result=solveMoney(kind,p),{cards,flows,banks,metrics}=result
 const row=(label,value,unit='')=>metrics.push({label,value,unit})
 const yes=b=>b?'是':'否'
 switch(kind){
  case 'contracts':
   row('直接债权人',p.route?'银行中介':'居民本人')
   row('合同数量',flows.length)
   break
  case 'term-theories':
   row('可替代性',['完全','有限','不替代'][p.theory])
   row('还需核对',['预期短率','短率与溢价',p.demand?'长端供需':'短端供需'][p.theory])
   break
  case 'information':
   row('要判断的风险',p.stage?'事后行为':'事前类型')
   row('材料匹配',yes(cards[1].status==='good'))
   break
  case 'liquidity':row('可用准备金',banks[0].assets[0][1],'万元');break
  case 'insurance':row('监督安排',p.oversight?'配套监管':'未设配套');break
  case 'cash-plan':row('计划支付后余额',result.series[0].points.at(-1)[1],'元');break
  case 'money-demand':row('利率 4% 时需求',solveMoney(kind,{...p,rate:4}).metrics[0].value,'模型单位');break
  case 'responsibility':
   row('处理窗口',flows[0][2])
   row('所需凭证',cards[0].body)
   break
  case 'mandate':
   cards.forEach((c,i)=>row(['可评价目标','自主选工具','可核查依据'][i],yes(c.status==='good')))
   break
  case 'settlement':
   row('A 行准备金',banks[0].assets[0][1],'万元')
   row('B 行准备金',banks[1].assets[0][1],'万元')
   row('跨行实付',p.sameBank?0:result.audit.paid,'万元')
   break
  case 'central-operations':row('银行新增借款',banks[0].liabilities[1][1],'万元');break
  case 'corridor':if(p.access)row('区间内示意位置','不能推算','%');break
  case 'taylor':row('通胀偏差反应',result.rows[2][1],'百分点');row('产出缺口反应',result.rows[3][1],'百分点');break
  case 'transmission':row('额度状态',p.credit?'额度受限':'可用额度');break
  case 'channels':
   row('中间环节',flows[0][2])
   row('观察结果',flows[1][2])
   row('当前条件',p.constraint?'环节受限':'需核实')
   break
  case 'strategy':
   row('承诺对象',p.strategy?'通胀率目标':'货币增速')
   row('旧关系',p.stable?'重新估计':'可作参考')
   break
 }
 return {metrics}
}
