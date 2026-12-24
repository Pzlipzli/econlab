import {quantityPlan,couponTable} from './strategyAnalysis.js'
const c=(key,label,min,max,step,value)=>({key,label,min,max,step,value})
const tab=(name,kind,controls,formula,assumptions)=>({name,kind,controls,formula,assumptions})
export const microExperiments={
 'micro-market':[
 tab('供需变化','market',[c('a','需求截距（元/公斤）',10,30,1,20),c('cost','供应成本截距（元/公斤）',0,10,1,4),c('b','需求价格反应斜率',.1,.8,.05,.4)],String.raw`P_D=a-bQ,\quad P_S=c+0.2Q`,'区域标准产品市场；买卖双方价格接受；教学线性曲线。固定供给斜率，一次只改变一个条件。'),
 tab('价格与营业收入','elasticity',[c('price','试算零售价（元/公斤）',4,16,.5,8),c('e','需求弹性绝对值',.2,3,.1,1.5)],String.raw`Q=20(P/8)^{-e},\quad R=PQ`,'恒定弹性需求是假设，不从故事的两天报价中估计。只算销售收入，不是利润。e较大可表示更容易寻找替代品的对照。')],
 'micro-choice':[
 tab('预算与选择','choice',[c('income','本次餐食预算（元）',60,240,10,120),c('px','即食餐价格（元/份）',5,20,1,10),c('alpha','对即食餐的偏好权重',.1,.9,.1,.5)],String.raw`p_xx+5y\le I,\quad U=x^\alpha y^{1-\alpha}`,'将餐食数量视为可分；偏好固定且单调，模型最优点花完预算。真实故事可以保留现金；效用不是幸福的可测金额。'),
 tab('价格变化与补偿','compensation',[c('px','涨价后即食餐价格',10,20,1,12),c('alpha','即食餐偏好权重',.1,.9,.1,.5)],String.raw`I^c=120+(p_x-10)x_0`,'从价格10、预算120共同基准比较。补偿让原组合仍可负担（Slutsky口径）；不是保持原效用的Hicks补偿。')],
 'micro-production':[
 tab('人员与瓶颈','production',[c('workers','四小时内生产人数',1,4,1,3),c('capacity','设备产能倍率',1,2,.25,1)],String.raw`Q(L)=k(45L-5L^2)`,'L=0…4；k固定时模拟产量40、70、90、100。只比较固定设备下劳动变化，不直接推论所有投入翻倍的规模报酬。'),
 tab('投入组合与成本','inputs',[c('target','目标产量（份）',20,160,10,80),c('wage','劳动单价（元/单位）',10,80,5,40),c('rent','设备使用价（元/单位）',20,160,10,80)],String.raw`Q=20\sqrt{LK},\quad C=wL+rK,\quad wL=rK`,'长期可调整两项投入，Cobb–Douglas技术、可分投入、无额外固定成本。比较沿同一等产量线的组合，最优点最小化资源成本。')],
 'micro-competition':[
 tab('短期生产与停产','shutdown',[c('price','每箱收购价（元）',0,40,1,20),c('variable','每箱可避免成本（元）',5,30,1,14),c('fixed','本期不可避免费用（元）',0,1600,100,800)],String.raw`\pi_{100}=100(P-v)-F,\quad\pi_0=-F`,'仅能接或拒绝100箱固定订单，不是可连续选产量的通用企业模型；无其他销售渠道或机会成本。'),
 tab('竞争、税费与最低价','policy',[c('tax','每箱税费（元）',0,8,.5,0),c('floor','最低成交价（元，0为不设）',0,20,1,0)],String.raw`P_D=20-0.1Q,\quad P_S=4+0.1Q,\quad P_b-P_s=t`,'竞争市场，税费交政府；最低价约束买方含税价。未承诺政府收购；约束最低价下按最低成本供应者优先成交，不模拟非价格配给。')],
 'micro-pricing':[
 tab('垄断产量与利润','monopoly',[c('a','需求截距（元/次）',100,220,10,160),c('cost','每次边际成本（元）',10,90,5,40),c('q','计划服务量（次）',0,24,1,12)],String.raw`P=\max(0,a-5Q),\quad MR=a-10Q,\quad\pi=(P-c)Q`,'差异化服务的线性需求试算；常数边际成本，无固定成本与容量约束。计划量可以偏离利润最优，图中另外标明最优。'),
 tab('按次与会员','tariff',[c('n','全年巡检次数',0,12,1,4),c('fee','会员年费（元）',0,300,20,120),c('member','会员每次收费（元）',20,100,5,60)],String.raw`C_A=100n,\quad C_B=F+mn`,'相同巡检范围、质量、时点；额外维修和零件不计。收费比较不等于企业利润比较。')],
 'micro-strategy':[
 tab('数量竞争','cournot',[c('a','市场需求截距',80,180,10,140),c('cost','两家单位成本',10,70,5,20),c('own','George 的备货量',0,60,0.5,25),c('rival','Maya 的备货量',0,60,0.5,10)],String.raw`P=\max(0,a-2(q_1+q_2)),\quad BR_1(q_2)=\max(0,(a-c-2q_2)/4)`,'同质商品、相同常数边际成本、同时数量竞争。把份数看作可分的批量。固定一家，另一家才有一条最佳反应。'),
 tab('促销收益矩阵','matrix',[c('promo','每家促销的额外成本（元）',0,160,10,0)],String.raw`BR_i(s_j)=\arg\max_{s_i}\pi_i(s_i,s_j)`,'一次性同时选择、双方知道教学利润表。滑条只增加选择促销一方的成本；点击格子查看结果，最佳反应与纳什均衡自动重算。')],
 'micro-work':[
 tab('新增工时是否值得','work',[c('wage','额外时薪（元）',10,80,5,40),c('demand','订单贡献倍率',.5,1.5,.1,1),c('available','本人愿意提供的工时上限',0,4,1,3)],String.raw`\Delta\pi_h=MRP_h-w`,'四个小时扣除非劳动投入后的贡献为60、60、60、20，再乘订单倍率。安排同时受企业增量收益和本人自愿时间上限约束。'),
 tab('市场工资与岗位','laborMarket',[c('demand','劳动需求截距（元/小时）',60,140,10,100),c('supply','劳动供给截距（元/小时）',0,40,5,20)],String.raw`w_D=A-2L,\quad w_S=B+2L`,'竞争劳动市场的教学对照；没有买方势力、搜索摩擦和最低工资。不能据此推断现实工资必然等于个人贡献。')],
 'micro-risk':[
 tab('损失、保障与风险偏好','risk',[c('prob','故障概率（%）',0,100,5,20),c('loss','故障维修支出（元）',500,6000,500,3000),c('premium','完全保障费用（元）',0,2000,50,700),c('aversion','风险厌恶系数（每千元）',0,1,.1,.4)],String.raw`E[L]=pD,\quad C=\frac{\ln((1-p)+p e^{aD})}{a}`,'只覆盖约定维修损失，暂不计停工；C是需要用确定支出表示的等价损失。a=0时按风险中性极限。偏好系数是对照参数，不是企业统计估计。'),
 tab('保障后的维护激励','care',[c('cover','损失由保障方承担的比例（%）',0,100,10,100),c('careCost','维护成本（元）',0,500,20,100)],String.raw`B_{private}=(0.2-0.05)3000(1-s)`,'维护将故障概率从20%降至5%，损失3000，风险中性且行为不可观察；保费先固定。比较私人激励与总资源成本，不预测某个居民必然偷懒。')],
 'micro-public':[
 tab('私人选择与外部损害','externality',[c('damage','每单位外部损害（元）',0,60,5,20),c('fee','每单位排放费（元）',0,60,5,0)],String.raw`MB=100-2Q,\quad MPC=20+2Q,\quad MSC=MPC+d`,'产出与噪声强度一一对应，无其他治理技术。损害为教学假设；税费是转移，外部损害是资源或福利损失，二者不可重复算作资源成本。'),
 tab('共同照明与有限取水','commons',[c('cost','路灯项目资源成本（元）',200,1600,100,800),c('benefit','每户照明估值（元）',0,150,10,40),c('pledges','自愿承诺付款户数',0,30,1,10),c('water','每户取水量（桶）',0,5,1,1)],String.raw`B_{light}=30b,\quad V_{pledge}=nb,\quad Q_{water}=30q`,'30户为本实验抽象群体，非30位居民都各为一户的统计断言。路灯服务近似非竞争难排除；水池60桶，超额取用显示缺口，不产生负存量。')],
 'micro-allocation':[
 tab('交换与效率','allocation',[c('x','A获得商品X数量',.5,9.5,.5,8),c('y','A获得商品Y数量',.5,9.5,.5,2)],String.raw`X_A+X_B=10,\ Y_A+Y_B=10,\ U_i=\sqrt{X_iY_i}`,'两人两种可分商品，原配置A(8,2)、B(2,8)，原效用均4。效用只能比较各自前后，不能当元或直接相加作为公平结论。'),
 tab('相关市场的反馈','feedback',[c('shock','市场一需求增加量',0,30,5,0),c('coupling','替代需求联动强度',0,.8,.1,.4)],String.raw`Q_{D1}=60+s-4P_1+kP_2,\ Q_{D2}=60-4P_2+kP_1,\ Q_{Si}=4P_i`,'两个替代品市场的教学缩影，联立求解；部分均衡固定另一个价格在同参数无冲击基准，不把模型结果当真实全镇估计。'),
 tab('总价与呈现','framing',[c('base','基础处理费（元）',50,200,10,100),c('extra','另收服务费（元）',0,80,10,20)],String.raw`P_{total}=P_{base}+P_{extra}`,'两方案服务、时点和风险相同；只改变标题与费用拆分。程序不虚构心理偏误发生率，选择差异也不是个体诊断。')]
}
export const initialMicro=(id,index=0)=>Object.fromEntries(microExperiments[id][index].controls.map(c=>[c.key,c.value]))
const seq=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i))
const curve=(label,points)=>({label,points})
const met=(label,value,unit='')=>({label,value,unit})
export function solveMicro(kind,p){
 let series=[],metrics=[],points=[],bars=[],matrix=null,axis=['数量','元'],note='',extra={}
 switch(kind){
 case 'market':{let q=Math.max(0,(p.a-p.cost)/(p.b+.2)),price=p.cost+.2*q;series=[curve('需求',seq(100,x=>[x,p.a-p.b*x])),curve('供给',seq(100,x=>[x,p.cost+.2*x]))];points=[[q,price,'均衡']];metrics=[met('均衡价格',price,'元/公斤'),met('均衡数量',q,'公斤')];note='需求截距上升与供应成本上升都会推高价格，但数量方向相反。';break}
 case 'elasticity':{let q=20*(p.price/8)**(-p.e);series=[curve('收入',seq(24,i=>{let x=4+i*.5;return[x,x*20*(x/8)**(-p.e)]}))];points=[[p.price,q*p.price,'当前收入']];axis=['价格（元/公斤）','收入（元）'];metrics=[met('销量',q,'公斤'),met('收入',q*p.price,'元'),met('弹性绝对值',p.e)];note=p.e>1?'弹性大于1：沿这条需求涨价降低收入。':p.e<1?'弹性小于1：沿这条需求涨价增加收入。':'单位弹性：收入不随价格变化。';break}
 case 'choice':case 'compensation':{const I=p.income??120,a=p.alpha,x=a*I/p.px,y=(1-a)*I/5;series=[curve('当前预算线',[[0,I/5],[I/p.px,0]])];points=[[x,y,'当前最优']];metrics=[met('即食餐',x,'份'),met('食材包',y,'份'),met('支出',I,'元')];axis=['即食餐（份）','食材包（份）'];if(kind==='compensation'){let x0=a*12,y0=(1-a)*24,ic=120+(p.px-10)*x0,xc=a*ic/p.px,yc=(1-a)*ic/5;series.push(curve('原预算线',[[0,24],[12,0]]),curve('补偿预算线',[[0,ic/5],[ic/p.px,0]]));points.push([x0,y0,'原选择'],[xc,yc,'补偿选择']);metrics=[met('补偿金额',ic-120,'元'),met('替代效应（即食餐）',xc-x0,'份'),met('收入效应（即食餐）',x-xc,'份')];note='先保持原组合可负担，再从补偿预算退回实际预算；两段变化相加等于总变化。'}else{const u=x**a*y**(1-a);series.push(curve('通过最优点的无差异曲线',seq(80,i=>{let xx=.2+i*.5;return[xx,(u/xx**a)**(1/(1-a))]})));note='切点来自给定的偏好函数；图中的数学最优不替代居民自己的偏好。'}break}
 case 'production':{let q=l=>p.capacity*(45*l-5*l*l);series=[curve('总产量',seq(4,l=>[l,q(l)])),curve('新增一人产量',seq(4,l=>[l,l?q(l)-q(l-1):0]))];points=[[p.workers,q(p.workers),'当前人数']];metrics=[met('总产量',q(p.workers),'份'),met('边际产量',q(p.workers)-q(p.workers-1),'份'),met('平均产量',q(p.workers)/p.workers,'份/人')];axis=['人数（四小时窗口）','份'];note='增加人数与提升设备倍率是两种不同干预。固定设备下总产量上升，但新增产量递减。';break}
 case 'inputs':{let scale=p.target/20,L=scale*Math.sqrt(p.rent/p.wage),K=scale*Math.sqrt(p.wage/p.rent),cost=p.wage*L+p.rent*K;series=[curve('目标等产量线',seq(80,i=>{let l=.25+i*.25;return[l,scale*scale/l]})),curve('最低等成本线',[[0,cost/p.rent],[cost/p.wage,0]])];points=[[L,K,'最低成本组合']];axis=['劳动单位 L','设备单位 K'];metrics=[met('劳动',L),met('设备',K),met('最低成本',cost,'元')];note='劳动变贵会改变投入比例；保持目标产量，不能只减人却假定产量不变。';break}
 case 'shutdown':{let work=100*(p.price-p.variable)-p.fixed,stop=-p.fixed;bars=[['采收100箱',work],['不采收',stop]];metrics=[met('采收损益',work,'元'),met('不采损益',stop,'元'),met('采收增量贡献',100*(p.price-p.variable),'元')];note=work>stop?'采收比停产损失小或利润高；这不保证长期盈利。':work<stop?'拒绝这笔订单减少损失。固定费用仍须承担。':'两种短期损益相同；模型内无严格优选。';break}
 case 'policy':{let qe=Math.max(0,(16-p.tax)/.2),pb=20-.1*qe,pFloor=Math.max(pb,p.floor),ps=pFloor-p.tax,qd=Math.max(0,(20-pFloor)/.1),qs=Math.max(0,(ps-4)/.1),q=Math.min(qd,qs),cs=(20-pFloor)*q/2,producer=ps*q-(4*q+.05*q*q),revenue=p.tax*q,welfare=cs+producer+revenue;series=[curve('需求',seq(160,x=>[x,20-.1*x])),curve('供给（卖方净价）',seq(160,x=>[x,4+.1*x])),curve('含税供给',seq(160,x=>[x,4+p.tax+.1*x]))];points=[[q,pFloor,'买方价格'],[q,ps,'卖方净价']];metrics=[met('成交量',q,'箱'),met('买方价格',pFloor,'元/箱'),met('卖方净价',ps,'元/箱'),met('未售意愿量',Math.max(0,qs-qd),'箱'),met('税收',revenue,'元'),met('总剩余',welfare,'元'),met('无谓损失',640-welfare,'元')];note='税负由双方价格变化判断，不能由谁向政府汇款判断。最低价引起的额外供应意愿不是已生产库存。';extra={q,cs,producer,revenue,welfare};break}
 case 'monopoly':{let qstar=(p.a-p.cost)/10,price=q=>Math.max(0,p.a-5*q),profit=(price(p.q)-p.cost)*p.q;series=[curve('需求 P',seq(44,q=>[q,price(q)])),curve('边际收益 MR',seq(44,q=>[q,p.a-10*q])),curve('边际成本 MC',[[0,p.cost],[44,p.cost]])];points=[[p.q,price(p.q),'计划'],[qstar,price(qstar),'利润最优']];metrics=[met('计划价格',price(p.q),'元'),met('计划利润',profit,'元'),met('最优数量',qstar,'次'),met('最优价格',price(qstar),'元')];note='用MR=MC找数量，再到需求曲线读价格；把P=MC用于垄断会选错。';break}
 case 'tariff':{let ca=100*p.n,cb=p.fee+p.member*p.n;series=[curve('按次总价',seq(12,n=>[n,100*n])),curve('会员总价',seq(12,n=>[n,p.fee+p.member*n]))];points=[[p.n,ca,'按次'],[p.n,cb,'会员']];axis=['全年次数','总费用（元）'];metrics=[met('按次费用',ca,'元'),met('会员费用',cb,'元'),met('会员减按次',cb-ca,'元')];note=ca===cb?'总费用相同。':ca<cb?'当前频率下，按次方案总费用较低。':'当前频率下，会员方案总费用较低。';break}
 case 'matrix':{
  matrix=couponTable(p.promo)
  const nash=matrix.flat().filter(x=>x.bestA&&x.bestB)
  metrics=[met('纯策略均衡数量',nash.length),met('额外促销成本',p.promo,'元')]
  note='固定另一家，逐一比较单独改选的利润。双方都无利可图的格子是纯策略纳什均衡。'
  break
 }
 case 'cournot':{
  const plan=quantityPlan(p),{eq,players,curves}=plan
  extra={plan}
  series=[curve('本店最佳反应',curves[0]),curve('对手最佳反应（逆向表示）',curves[1])]
  points=[[p.rival,players[0].reply,'对给定对手的反应'],[eq,eq,'古诺均衡']]
  axis=['对手数量','本店数量']
  metrics=[met('对给定数量的最佳反应',players[0].reply),met('均衡每家数量',eq),met('均衡价格',p.a-4*eq),met('两家合计利润',plan.combined,'元')]
  note='对手计划值可以偏离均衡。均衡要求两家同时处于各自最佳反应上。'
  break
 }
 case 'work':{let values=[60,60,60,20].map(v=>v*p.demand),desired=values.filter(v=>v>p.wage).length,chosen=Math.min(desired,p.available);bars=values.map((v,i)=>['第'+(i+1)+'小时净贡献',v-p.wage]);metrics=[met('企业严格愿购工时',desired,'小时'),met('本人自愿上限',p.available,'小时'),met('本次安排',chosen,'小时'),met('额外工资',chosen*p.wage,'元')];note='边际贡献高于工资才有严格新增激励；相等时无差异，本实验不自动安排。安排还受本人时间约束。';break}
 case 'laborMarket':{let l=(p.demand-p.supply)/4,w=(p.demand+p.supply)/2;series=[curve('劳动需求',seq(40,l=>[l,p.demand-2*l])),curve('劳动供给',seq(40,l=>[l,p.supply+2*l]))];points=[[l,w,'均衡']];metrics=[met('工资',w,'元/小时'),met('总工时',l,'小时')];axis=['市场总工时','时薪（元）'];note='产品需求或生产率提升可使劳动需求右移；工资同时取决于供给条件。';break}
 case 'risk':{let pr=p.prob/100,a=p.aversion/1000,expected=pr*p.loss,ce=a===0||pr===0||pr===1?expected:Math.log(1-pr+pr*Math.exp(a*p.loss))/a;bars=[['无故障概率（%）',100-p.prob],['故障概率（%）',p.prob]];metrics=[met('期望维修支出',expected,'元'),met('确定性等价损失',ce,'元'),met('风险溢价',ce-expected,'元'),met('完全保障费',p.premium,'元')];note=`单次支出是0或${p.loss}元；按当前效用假设，${p.premium<ce?'保障更受偏好':p.premium>ce?'自行承担更受偏好':'二者无差异'}。这是偏好条件下的比较，不是通用购买建议。`;extra={expected,ce};break}
 case 'care':{let privateBenefit=450*(1-p.cover/100),net=privateBenefit-p.careCost;bars=[['私人维护净收益',net],['总资源维护净收益',450-p.careCost]];metrics=[met('私人减少损失',privateBenefit,'元'),met('维护成本',p.careCost,'元'),met('社会减少损失',450,'元')];note='完全保障且行为不可观察时，私人维护收益可能低于总体收益。降低保障或核验维护可改变激励，也可能减少风险保护。';break}
 case 'externality':{let qp=Math.max(0,(80-p.fee)/4),qs=Math.max(0,(80-p.damage)/4);series=[curve('边际收益',seq(30,q=>[q,100-2*q])),curve('私人成本含收费',seq(30,q=>[q,20+2*q+p.fee])),curve('社会边际成本',seq(30,q=>[q,20+2*q+p.damage]))];points=[[qp,100-2*qp,'私人选择'],[qs,100-2*qs,'社会有效量']];metrics=[met('私人选择量',qp),met('社会有效量',qs),met('收费收入',p.fee*qp,'元'),met('实际外部损害',p.damage*qp,'元')];note='按本模型，收费等于边际损害时两种数量相同。收费金额不是外部损害消失的证明。';break}
 case 'commons':{bars=[['照明估值合计',30*p.benefit],['自愿承诺金额',p.pledges*p.benefit],['项目资源成本',p.cost]];metrics=[met('照明净收益',30*p.benefit-p.cost,'元'),met('筹资缺口',Math.max(0,p.cost-p.pledges*p.benefit),'元'),met('取水需求',30*p.water,'桶'),met('超过容量',Math.max(0,30*p.water-60),'桶')];note='总估值高于成本不保证自愿筹资足够；有限水量具有竞争性，超额需求不等于可以凭空取出更多水。';break}
 case 'allocation':{let ua=Math.sqrt(p.x*p.y),ub=Math.sqrt((10-p.x)*(10-p.y));series=[curve('A原效用4',seq(94,i=>{let x=.5+i*.1;return[x,16/x]})),curve('B原效用4',seq(94,i=>{let x=.5+i*.1;return[x,10-16/(10-x)]})),curve('契约曲线',[[0,0],[10,10]])];points=[[8,2,'原配置'],[p.x,p.y,'当前配置']];metrics=[met('A效用',ua),met('B效用',ub),met('B获得X',10-p.x),met('B获得Y',10-p.y)];axis=['A商品X（B从右读）','A商品Y（B从上读）'];extra={ua,ub,pareto:ua>=4&&ub>=4&&(ua>4||ub>4)};note=extra.pareto?'相对原配置，至少一人改善且无人变差；这是帕累托改进，不是公平证明。':'当前配置不构成相对原点的严格帕累托改进。资源总量始终分别为10。';break}
 case 'feedback':{let k=p.coupling,p0=60/(8-k),p1=(8*(60+p.shock)+60*k)/(64-k*k),p2=(480+k*(60+p.shock))/(64-k*k),partial=(60+p.shock+k*p0)/8;bars=[['无冲击价格',p0],['仅市场一调整',partial],['反馈后市场一',p1],['反馈后市场二',p2]];metrics=[met('市场一价格',p1),met('市场二价格',p2),met('市场一数量',4*p1),met('市场二数量',4*p2)];extra={p1,p2,partial};note='市场一需求提高会影响替代市场，再反馈回来。联动为0时，部分与联立结果相同。两市场供需残差均为0。';break}
 case 'framing':{bars=[['拆分报价的总价',p.base+p.extra],['全包报价的总价',p.base+p.extra]];metrics=[met('基础价',p.base,'元'),met('另收费',p.extra,'元'),met('完整总价',p.base+p.extra,'元')];note='两个方案经济条件相同。比较标题与完整总价可以发现遗漏，但不能由一个选择推断心理机制。';break}
 default:throw Error('unknown_experiment')
 }
 return {series,metrics,points,bars,matrix,axis,note,...extra}
}
