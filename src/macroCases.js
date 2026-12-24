import {growthBase,growthModel,researchModel,growthAccounting} from './growthModels.js'
import {cycleBase,demandSupply,okunModel,supplyModel,phillipsModel,disinflation} from './cycleModels.js'
import {advancedDefaults,advancedRows,advancedResult} from './advancedLabContent.js'
import {configs,solveISLM} from './classicModels.js'
import {say} from './predictions/guidedText.js'

// All model inputs are set afresh for each column. Calendar controls are shared
// across columns. Story money is never converted to a macro index.
const year20Label=say('第 20 年劳动者人均产出','Output per worker in year 20')
const option=(zh,en,patch)=>({label:say(zh,en),patch})
const tab=(name,zh,en,...variants)=>({tab:name,question:say(zh,en),variants})
export const macroCases={
 technology:[
  tab('技术与口径','每单位有效劳动的产出不变，工人的产出也会停住吗？','With constant output per effective worker, does output per worker stop growing?',
   option('效率不变','No growth',{g:0}),option('效率增 4%','Growth 4%',{g:4}),option('多储蓄','Save more',{s:40})),
  tab('两镇对照','邻镇起点低。哪些条件能让两镇趋向同一水平？','The neighbor starts behind. When do both towns approach the same level?',
   option('本镇起点高','Higher start',{k0:9}),option('邻镇少储蓄','Lower saving',{__neighbor:20}),option('两镇同起点','Equal starts',{k0:1})),
  tab('研发权衡','把更多人调去研发，当年和二十年后分别怎样？','Move more staff into research. Compare now with year 20.',
   option('暂停研发','No R&D',{u:0}),option('研发占 20%','R&D 20%',{u:20}),option('研发无效','No gains',{u:20,beta:0})),
  tab('增长证据','同样的增长率，资本和劳动能解释多少？','With the same growth rate, how much can inputs explain?',
   option('投入加快','More inputs',{gy:6,gk:5,gl:2}),option('补记工时','Extra hours',{gl:3}),option('零增长','No growth',{gy:0}))
 ],
 fluctuations:[
  tab('需求与时间','支出回落会改变眼下的产出和长期产能吗？','Does a spending cut change current output or long-run capacity?',
   option('支出 80','Spend 80',{demand:80}),option('支出 90','Spend 90',{demand:90}),option('支出 110','Spend 110',{demand:110})),
  tab('成本冲击','成本和需求变动后，恢复产出是否也恢复了原价？','If output recovers after a cost shock, does the old price return?',
   option('成本 +10%','Cost +10%',{cost:10}),option('同时扩张','Offset',{cost:10,demand:110}),option('需求下滑','Weak sales',{demand:90})),
  tab('景气与就业','正增长就能让失业率下降吗？','Does positive growth ensure lower unemployment?',
   option('增长 1%','Growth 1%',{growth:1}),option('萎缩 1%','Fall 1%',{growth:-1}),option('增长 5%','Growth 5%',{growth:5}))
 ],
 inflation:[
  tab('价格与预期','价格相同，为什么产出反应不同？','Same price level, different output. What did firms expect?',
   option('意外涨价','Surprise',{P:1.2}),option('已预见','Expected',{P:1.2,Pe:1.2}),option('低于预期','Below forecast',{P:1.1,Pe:1.2})),
  tab('通胀与失业','哪些情形都能产生 6% 通胀？失业率也相同吗？','Which cases yield 6% inflation? Compare unemployment.',
   option('成本冲击','Cost shock',{shock:2}),option('预期上调','Expectations',{expected:6}),option('需求走强','Tight labor',{u:3})),
  tab('反通胀路径','同样降到 2%，预期怎样改变就业代价和物价路径？','For the same 2% target, how do expectations affect jobs and prices?',
   option('完全预见','Anticipated',{credibility:100}),option('首年冲击','Early shock',{firstShock:2}),option('两年达标','Two years',{years:2}))
 ],
 islm:[
  tab('IS 构建','等额增购与减税，哪一种带来的支出更多？','Compare equal increases in purchases and cuts in taxes.',
   option('增购 20','G +20',{g:80}),option('减税 20','Tax −20',{tax:30}),option('投资下滑','Lower plans',{investment:80})),
  tab('LM 构建','持币条件变化时，给定收入下的利率和均衡利率有何不同？','Compare the rate at fixed income with the joint equilibrium rate.',
   option('余额 145','Balances 145',{m:145}),option('余额 80','Balances 80',{m:80}),option('余额 120','Balances 120',{m:120})),
  tab('两市场均衡','哪些方案使产出增加？再看利率和私人投资。','Which policies raise output? Check the rate and private investment.',
   option('财政扩张','Fiscal expansion',{g:78}),option('货币扩张','Monetary expansion',{m:145}),option('两者同时','Both policies',{g:78,m:145}))
 ],
 dynamics:[
  tab('需求冲击的余波','订单恢复正常后，通胀和产出马上回到起点吗？','When orders normalize, do output and inflation return at once?',
   option('一期扩张','One period',{demand:3.5}),option('四期扩张','Four periods',{demand:3.5,duration:4}),option('一期收缩','Contraction',{demand:-3.5})),
  tab('供给冲击与权衡','应对同一成本冲击，压低通胀要付出什么代价？','For the same cost shock, what is the cost of restraining inflation?',
   option('成本上升','Cost shock',{supply:1.75}),option('更强反应','Stronger rule',{supply:1.75,thetaPi:1.5}),option('不响应通胀','No response',{supply:1.75,thetaPi:0})),
  tab('政策反应规则','改变对通胀的反应，观察偏离目标的幅度会不会收窄。','Does the inflation gap close under each interest rate rule?',
   option('强反应','Strong',{thetaPi:1.5}),option('零反应','Zero',{thetaPi:0}),option('负反应','Negative',{thetaPi:-.25}))
 ],
 consumption:[
  tab('收入的持续性','今天都多拿 20，明天是否还有这笔钱会改变什么？','Both receive 20 today. What if the payment repeats tomorrow?',
   option('一次增加','Once',{windfall:20}),option('两期增加','Both periods',{windfall:20,lasting:1}),option('一次双倍','Double once',{windfall:40})),
  tab('借贷约束','未来收入更高，今天就能多花吗？','Can higher future income finance spending today?',
   option('不能借款','No credit',{credit:0}),option('加薪禁借','Raise, no loan',{credit:0,y2:100}),option('加薪可借','Raise, credit',{y2:100})),
  tab('从家庭到总消费','同样一笔补贴，哪些家庭会立刻多消费？','Who spends more of a temporary payment right away?',
   option('一半受限','Half limited',{windfall:20}),option('全部受限','All limited',{windfall:20,share:100}),option('都能借','All can borrow',{windfall:20,share:0})),
  tab('生命周期','减少工作年限和增加初始财富，如何影响年消费？','Compare fewer working years with extra starting wealth.',
   option('财富 +100','Wealth +100',{wealth:100}),option('工作两年','Work 2 years',{work:2}),option('财富补足','Top up wealth',{work:2,wealth:180}))
 ],
 investment:[
  tab('资本使用成本','利率上升后，什么条件能维持原有投资意愿？','What could offset a rate rise and restore desired investment?',
   option('利率 8%','Rate 8%',{r:8}),option('回报 14%','Return 14%',{mpk:14}),option('回报也升','Both rise',{r:8,mpk:15})),
  tab('融资约束','贷款增加时，可执行投资是否同步增加？','Does an extra unit of credit always fund an extra unit of investment?',
   option('停贷','No credit',{loan:0}),option('放宽额度','More credit',{loan:30}),option('自有资金','Own funds',{cash:15,loan:0})),
  tab('住宅存量与新建','房价和新建计划相同，能判断是哪项条件改变了吗？','Can the same price and building plan have different causes?',
   option('利率 3%','Rate 3%',{r:3}),option('需求增强','More demand',{housingDemand:170}),option('需求减弱','Less demand',{housingDemand:130})),
  tab('非意愿存货','同样积压十件，是生产增加还是销售下滑？','Can different production and sales plans leave the same excess stock?',
   option('销量 80','Sales 80',{sales:80}),option('减产至 80','Produce 80',{production:80}),option('同步缩减','Both lower',{production:90,sales:80}))
 ],
 stabilization:[
  tab('实施与生效时序','政策开始起效时，原来的低迷还在吗？','Is the original slump still under way when the effect starts?',
   option('低迷延长','Long slump',{recovery:6}),option('免审批等待','Immediate vote',{inside:0}),option('加快执行','Faster action',{inside:0,outside:1})),
  tab('预测与预期证据','新数据和新制度分别要求核查什么？','What needs checking after new evidence or a change of rules?',
   option('制度改变','Rule change',{__evidence:'lucas'})),
  tab('承诺与应变','行动相同，事前预期不同，结果会怎样？','Hold the decision fixed and vary what people anticipated.',
   option('意外扩张','Surprise',{__expand:true}),option('扩张被预见','Anticipated',{__expand:true,__aware:true}),option('守约被低估','Unexpected restraint',{__aware:true}))
 ]
}
for(const [kind,tabs] of Object.entries(macroCases)){
 tabs.forEach((design,step)=>{
  const base=kind==='technology'?{...growthBase,s:30,g:2,k0:6.25,...(step===1?{__neighbor:-1}:{})}:
   ['fluctuations','inflation'].includes(kind)?cycleBase:kind==='islm'?configs.islm.base:
   {...advancedDefaults(kind,step),...(kind==='stabilization'&&step===1?{__evidence:'forecast'}:kind==='stabilization'&&step===2?{__expand:false,__aware:false}:{})}
  const first=kind==='stabilization'&&step===1?option('预测更新','Forecast',{}):option('起点','Start',{})
  design.kind=kind
  design.step=step
  design.plans=[first,...design.variants].map(({label,patch})=>({label,params:{...base,...patch}}))
  delete design.variants
 })
}
export function macroCase(kind,step,i=0){
 const {tab,plans}=macroCases[kind][step]
 return {kind,step,tab,params:{...plans[i].params}}
}
export function caseValues(kind,step,p,period=0){
 const row=(label,value,unit='')=>({label,value,unit})
 let metrics
 if(kind==='technology'){
  const m=growthModel(p,period)
  if(step===0)metrics=[row('效率水平',m.E),row('有效劳动人均资本',m.k),row('有效劳动人均产出',m.y),row('劳动者人均产出',m.perWorker),row(year20Label,growthModel(p,20).perWorker)]
  if(step===1){
   const other=growthModel({...p,k0:1,s:p.__neighbor<0?p.s:p.__neighbor},period)
   metrics=[row('本镇当前资本',m.k),row('邻镇当前资本',other.k),row('本镇稳态资本',m.steady),row('邻镇稳态资本',other.steady)]
  }
  if(step===2){
   const a=researchModel(p,0),b=researchModel(p,20)
   metrics=[row('效率增速',100*a.g,'%'),row('起始人均产出',a.perWorker),row('第 20 年人均产出',b.perWorker),row('所选年人均产出',researchModel(p,period).perWorker)]
  }
  if(step===3){const a=growthAccounting(p);metrics=[row('资本贡献',a.capital),row('劳动贡献',a.labor),row('TFP残差',a.residual)]}
 }else if(kind==='fluctuations'){
  if(step===2){const m=okunModel(p);metrics=[row('实际增长',m.growth,'%'),row('趋势增长',m.trend,'%'),row('失业率变化',m.change,'百分点'),row('失业率',m.u,'%')]}
  else {const m=demandSupply(p),l=demandSupply(p,true);metrics=[row('短期产出',m.Y),row('短期物价',m.P),row('长期产出',l.Y),row('长期物价',l.P)]}
 }else if(kind==='inflation'){
  if(step===0){const m=supplyModel(p);metrics=[row('价格意外',m.P-m.Pe),row('实际产出',m.Y),row('产出缺口',m.gap)]}
  if(step===1){const m=phillipsModel(p);metrics=[row('自然失业率',m.natural,'%'),row('失业缺口',m.u-m.natural,'百分点'),row('通胀率',m.inflation,'%')]}
  if(step===2){
   const d=disinflation(p)
   metrics=[row('首年失业率',d.series[1].u,'%'),row('首年物价',d.series[1].P),row('达标年物价',d.series[p.years].P),row('累计产出损失',d.loss),row('达标年通胀率',d.series[p.years].inflation,'%')]
  }
 }else if(kind==='islm'){
  const m=solveISLM(p)
  metrics=[row('均衡产出',m.y),row('均衡利率',m.i,'%'),row('消费',m.c),row('投资',m.investment)]
  if(step===0)metrics.unshift(row('利率 5% 时计划支出变化',m.a-130))
  if(step===1)metrics.unshift(row('收入 200 时利率',(200-p.m)/20,'%'))
 }else if(kind==='stabilization'&&step===1){
  const shift=p.__evidence==='lucas'
  metrics=[row('先核查',shift?'行为是否改变':'预测是否过时'),row('仍无法判断',shift?'旧系数能否沿用':'最优政策力度')]
 }else if(kind==='stabilization'&&step===2){
  const x=Number(p.__expand)-Number(p.__aware)
  metrics=[row('相对预期',x===0?'符合预期':x>0?'意外宽松':'意外收紧'),row('短期产出效应',x===0?'无意外效应':x>0?'可能上升':'可能下降')]
 }else{
  const m=advancedResult(kind,step,p)
  metrics=advancedRows(kind,step,m,period).map(([label,unit,value])=>row(label,value,unit))
  if(kind==='dynamics')metrics.push(row('首期产出',m.series[1].Y),row('首期通胀',m.series[1].pi,'%'))
  if(kind==='consumption'&&step===2)metrics.push(row('补贴带来的消费增量',m.aggregate-advancedResult(kind,step,{...p,windfall:0}).aggregate))
  if(kind==='stabilization')metrics.push(row('生效时仍疲弱',m.stillWeak?'是':'否'))
 }
 return {metrics}
}
