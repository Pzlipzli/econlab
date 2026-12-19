import {n,cases,q,explain} from './experiment.js'
const rate='贷款报价|Loan rate|%',cash='客户存款变动|Customer deposit change|元',reserves='准备金|Reserves|元',loan='贷款余额变动|Loan change|元'
const issue=max=>n('新增放款|Loan advanced|元',0,max,cash,x=>[x,x],loan)
function yieldRate(price){
 let lo=0,hi=.2
 for(let k=0;k<50;k++){
  const r=(lo+hi)/2
  const pv=Array.from({length:5},(_,i)=>(500+(i===4?10000:0))/(1+r)**(i+1)).reduce((a,b)=>a+b)
  if(pv>price)lo=r;else hi=r
 }
 return 100*(lo+hi)/2
}
export default {
'money-system':[
 cases('购物状态|Shopping','未列清单|Before list','列出20元清单|$20 list','存款余额|Deposit balance|元',[1000,0],[1000,20],'待付金额|Planned payment|元'),
 n('食品付款|Grocery payment|元',0,20,'Eric 余额|Eric’s balance|元',x=>[1000-x,0],'总存款变动|Total deposit change|元'),
 q('温室融资|Greenhouse finance','直接借款|Direct finance','通过银行|Via bank','居民持有什么？|What does the saver hold?','农场债权|Farm claim','银行存款|Bank deposit','温室产权|Greenhouse'),
 cases('账户范围|Accounts','仅存款|Deposits','加养老金权益|Include pension','所列资产|Listed assets|元',[980,980],[1980,980],'随时可支付|Spendable now|元')
],
'money-bonds':[
 n('一年期年利率|One-year rate|%',0,5,'现值|Present value|元',x=>[10500/(1+x/100),10500],'到期收款|Future payment|元',.1),
 n('五年债券买价|Five-year bond price|元',10000,9500,'到期收益率|Yield to maturity|%',x=>[yieldRate(x),500],'年票息|Coupon|元',10),
 n('收息后卖价|Ex-coupon sale|元',10000,9000,'持有期回报|Holding return|%',x=>[(x+500-10000)/100,500],'收到票息|Coupon|元'),
 n('预期通胀|Expected inflation|%',0,3,'实际回报预期|Expected real return|%',x=>[(1.05/(1+x/100)-1)*100,5],'名义利率|Nominal rate|%',.1)
],
'money-rates':[
 n('参考利率|Base rate|%',4,5,rate,x=>[x+2,2],'信用附加|Credit spread|个百分点',.1),
 n('供给曲线截距|Supply intercept',70,60,'债券价格|Bond price',x=>[(110+x)/2,100*(200/(110+x)-1)],'一年收益率|One-year yield|%'),
 n('信用附加|Credit spread|个百分点',2,1,rate,x=>[5+x,4],'参考利率|Base rate|%',.1),
 n('期限溢价|Term premium|个百分点',0,1,'三年收益率|Three-year yield|%',x=>[4+x,4],'预期短率均值|Mean short rate|%',.1),
 q('资金用途|Payment horizon','长期闲置|Long horizon','一年后必须支付|Payment in one year','哪种期限更匹配？|Which term fits best?','长期可持有|Long term possible','一年期到期|One-year maturity','期限无关|Any term')
],
'money-intermediation':[
 q('放款材料|Loan file','回款已核实|Receipts verified','回款待核|Receipts pending','下一步做什么？|Next action?','进入审批|Submit for approval','补查合同|Check contract','直接打款|Pay at once'),
 n('出资者人数|Savers|人',1,10,'分别核验|Separate checks|元',x=>[200*x,800+50*x],'集中核验|Pooled checks|元'),
 issue(6000),
 q('风险核验|Risk review','放款前|Before loan','放款后|After loan','重点核对什么？|Which risk to check?','借款人资质|Borrower quality','实际用途|Use of funds','忽略风险|Ignore risk')
],
'money-management':[
 n('拟跨行支付|Proposed transfer|元',0,200000,reserves,x=>300000-x),
 n('已确认损失|Loss recognized|万元',0,12,'资产|Assets|万元',x=>[100-x,10-x],'剩余权益|Equity|万元'),
 n('利率同步上调|Rate rise|个百分点',0,1,'利息收入增量|Extra income|元',x=>[4000*x,-3000*x],'净利息收入变化|Net interest change|元',.05),
 q('风险类型|Risk','清算资金紧张|Settlement gap','损失侵蚀权益|Equity loss','优先补什么？|What needs rebuilding?','结算流动性|Liquidity','权益资本|Equity','期限缺口|Maturity gap')
],
'money-regulation':[
 n('贷款权重|Loan weight|%',50,100,'风险加权资产|Risk-weighted assets|万元',x=>[.8*x,1250/x],'资本率|Capital ratio|%'),
 q('监管范围|Supervision','仅核资本率|Capital ratio','加入集中度与披露|Add disclosures','现有材料够吗？|Is the file sufficient?','足够计算|Enough for ratio','还要补资料|More evidence','立即放行|Approve now'),
 n('同人第二账户|Second account|万元',0,3,'保障金额|Covered|万元',x=>[Math.min(4+x,5),Math.max(0,x-1)],'超限部分|Uncovered|万元',.1),
 q('制度组合|Safeguards','仅存款保障|Insurance alone','另加资本监管|Add supervision','新增约束落在哪？|What is constrained?','赔付范围|Payout coverage','银行风险承担|Bank risk-taking','全部风险消失|All risk gone')
],
'money-demand':[
 n('应急预留|Emergency buffer|元',0,200,'支付账户预留|Liquid funds|元',x=>[500+x,500-x],'其余可安排|Other savings|元'),
 n('储蓄利率|Savings rate|%',4,6,'放弃利息|Interest forgone|元每年',x=>[7*x,700],'支付余额|Liquid balance|元',.1),
 q('调查范围|Survey','只问本周|One week','跟踪收入与回报|Repeated observations','能检验什么？|What can we test?','本周余额|Current balance','关系的稳定性|Stability over time','永恒规律|Universal law'),
 cases('货币与流通速度|Money and velocity','100 × 4','200 × 2','名义支出|Nominal spending',[400,2],[400,2],'价格水平|Price level')
],
'money-central-bank':[
 q('柜台业务|Request','个人按揭|Mortgage','准备金结算|Reserve settlement','交给谁办理？|Who handles it?','商业银行|Commercial bank','央行|Central bank','保险公司|Insurer'),
 q('财政请求|Treasury request','账户结算|Account payment','新增融资|New financing','需要哪类授权？|Which authority is needed?','账户指令|Account mandate','另行批准|New approval','无需授权|None'),
 q('决策环节|Policy decision','确定公共目标|Public objectives','选择授权工具|Instrument choice','由谁负责？|Who decides?','公共程序|Public process','政策团队|Policy team','商业银行|Private bank'),
 q('公告草稿|Announcement','只列决定|Decision only','补依据与复核日期|Add reasons and review','读者能做什么？|What can readers do?','只知结果|See decision','追踪和复核|Track and review','保证达标|Guarantee success')
],
'money-creation':[
 issue(10000),
 n('设备款|Equipment payment|元',0,8000,'面包坊存款变动|Bakery deposit change|元',x=>[-x,0],'全行存款变动|Bank total change|元'),
 n('偿还本金|Principal repaid|元',0,2000,'面包坊存款变动|Bakery deposit change|元',x=>[-x,70000-x],'贷款余额|Loan balance|元'),
 n('日内融资|Intraday loan|元',0,20000,reserves,x=>[300000+x,0],cash),
 cases('央行购债的卖方|Bond seller','银行|Bank','居民|Household',cash,[0,10000],[10000,10000],'准备金增量|Extra reserves|元'),
 explain(n('期望准备金率（无现金）|Reserve ratio, no cash|%',20,10,'简单乘数|Simple multiplier',x=>100/x),'没有现金漏出时，乘数等于准备金率的倒数。10% 对应 10 倍。|With no cash drain, the multiplier is the reciprocal of the reserve ratio. At 10% it is 10.'),
 n('归还日内本金|Intraday repayment|元',0,20000,reserves,x=>[320000-x,20000-x],'日内借款余额|Intraday debt|元')
],
'money-policy':[
 n('政策利率|Policy rate|%',5,4,'隔夜利率目标|Overnight target|%',x=>[x,0],'通胀目标调整|Inflation target change|个百分点',.1),
 cases('政策利率|Policy rate','5%','4%','甲 · 利差固定|Fixed spread|%',[7,7],[6,7],'乙 · 利差扩大|Wider spread|%'),
 n(rate,7,6,'年利息|Yearly interest|元',x=>[100*x,650-100*x],'付息后余额|After interest|元',.1),
 n('产出缺口|Output gap|%',0,-2,'规则参考利率|Rule rate|%',x=>[5.5+.5*x,3],'通胀率|Inflation|%',.1),
 q('支付技术|Payments','流通速度稳定|Stable velocity','流通速度改变|Velocity shifts','货币目标的依据如何处理？|What about the money target?','沿用既有关系|Keep relation','重新估计关系|Reassess link','取消问责|End reporting')
]
}
