import {n,cases,q,explain} from './experiment.js'
const u='失业率|Unemployment rate|%',labor='劳动参与率|Participation|%',prod='计划产量|Planned output|份',cap='设备产能|Capacity|份',tools='可用设备|Equipment|套',deposit='存款变动|Deposit change|元',balance='存款余额|Balance|元',none='未支付|Unpaid',no='否|No',yes='是|Yes',fixed='已签售价|Agreed price|元',margin='每份剩余|Margin per portion|元',income='实发工资|Net pay|元'
const paid=()=>n('代扣（税前1,000元）|Withholding on $1,000|元',0,200,income,x=>[1000-x,x],'转交政府|Paid to government|元')
const oven=(a,b)=>n('一年期利率|Loan rate|%',a,b,'一年后本息|Amount due|元',x=>[10000+100*x,450-100*x],'Maya 预计余款|Maya’s surplus|元',.05)
const noah=(a,b)=>n('一年期利率|Loan rate|%',a,b,'一年后本息|Amount due|元',x=>[10000+100*x,550-100*x],'Noah 预计余款|Noah’s surplus|元',.05)
export const bank={
 intro:{
 cash:n('储蓄中用于买债|Savings put in bonds|元',0,600,'现金结余|Cash left|元',x=>[700-x,700],'总储蓄|Total savings|元'),
 maya:oven(4,5),noah:noah(4,5)},
 fiscal:{
 funding:n('财政存款支付采购|Public purchases|元',0,500000,'财政存款|Treasury balance|元',x=>[10000000-x,0],'基础货币增量|New base money|元',5000),
 bonds:n('80份债券成交单价|Price per bond × 80|元',100,99.06,'Maya 到账|Maya receives|元',x=>[80*x,80*x-8000],'处置盈亏|Gain or loss|元'),
 reprice:noah(5,6)},
 monetary:{
 purchase:n('央行收购单价（80份）|Central bank bid × 80|元',100,100.96,'Maya 到账|Maya receives|元',x=>[80*x,0],'面包坊利润增量|Bakery profit change|元'),
 oven:oven(5,4),
 credit:n('发放设备贷款|Loan issued|元',0,10000,'面包坊付款余额|Bakery balance|元',x=>[x,x],'贷款负债增量|New debt|元'),
 additional:cases('利率|Interest rate','5%','4%','有意投资人数|Willing to invest|人',[1,0],[2,1],'新增意向|New plans|人')}
}
export default {
 data:[
 n('早餐单价|Breakfast price|元',10,11,'销售收入|Revenue|元',x=>[20*x,20],'销量|Breakfasts sold|份',.05),
 n('原料款（成品220元）|Inputs, final price $220|元',0,55,'面包坊增加值|Bakery value added|元',x=>[220-x,220],'合计增加值|Total value added|元'),
 n('另计入库早餐|Extra output stored|份',0,10,'本期产出|Output value|元',x=>[480+10*x,400],'学校支出|School spending|元'),
 n('进口茶价|Imported tea|元',15,20,'消费篮子指数|CPI',x=>[100*(40+x)/42,100*580/480],'GDP 平减指数|GDP deflator',.25),
 n('食品周支出|Weekly food|元',100,110,'整篮费用|Basket cost|元',x=>[350+x,100*(x-100)/450],'相对上周涨幅|Basket increase|%'),
 n('60人已就业，另有求职者|Jobseekers, 60 employed|人',0,10,u,x=>[100*x/(60+x),60+x],labor),
 n('停止求职人数|Job search exits|人',0,5,u,x=>[100*(10-x)/(70-x),70-x],labor),
 q('简报范围|Report coverage','本店早餐|Breakfast sales','全镇实际产出|Town real output','现有票据足够吗？|Are the receipts enough?','足够核算|Enough evidence','仍需调查|More data needed')
 ],
 income:[
 n('新增订单（已订90）|Extra orders, 90 booked|份',0,30,'当日接单总量|Orders today|份',x=>[Math.min(100,90+x),Math.max(0,x-10)],'需改期|Deferred|份'),
 n('验收早餐|Meals delivered|份',0,10,'面包坊收款|Bakery receipts|元',x=>[11*x,0],'Maya 个人收款|Personal receipts|元'),
 paid(),
 n('设备报价|Price quote|元',0,3000,'预算预留|Budget set aside|元',x=>[x,0],deposit),
 n('新增工具|Extra equipment|套',1,2,'总产量|Output|份',x=>x===1?[88,8]:[92,4],'最后一套增产|Marginal output|份'),
 n('政府购买|Government purchases',200,300,'国民储蓄|National saving',x=>[420-x,420-x],'均衡投资|Investment')
 ],
 labor:[
 n('新发布空缺|Vacancy posted|人',0,1,'待招人数|Unfilled jobs|人',x=>[x,0],'已入职|New starts|人'),
 q('Chris 的状态|Chris','仍在施工|On site','项目结束并求职|Available, seeking work','属于哪一类？|Which status?','就业|Employed','失业|Unemployed','非劳动力|Inactive'),
 q('Chris 的进度|Chris','尚在求职|Searching','约好下周入职|Start agreed','今天如何登记？|Status today?','尚未匹配|Unmatched','已匹配待入职|Awaiting start','独立上岗|Qualified'),
 cases('就业人数持平|Same headcount','无人流动|No moves','一进一出|One in, one out','净就业变化|Net change|人',[0,0],[0,2],'入职和离职合计|Gross flows|人'),
 n('找工率（离职18人）|Job finding, 18 exits|%',0,20,'找到工作|Hires|人',x=>[x,118-x],'月底失业人数|Unemployed|人'),
 n('实际工资下限|Wage floor',5,4,'实际工资|Real wage',x=>[Math.max(x,5),120-10*Math.max(x,5)],'就业人数|Employment|人',.1)
 ],
 solow:[
 n('报废数量|Retired pumps|套',0,2,tools,x=>[10-x,0],deposit),
 n('补购新泵|Replacement pumps|套',0,2,tools,x=>[8+x,-3000*x],deposit),
 n('增购新泵|Extra pump|套',0,1,tools,x=>[10+x,-3000*x],deposit),
 n('工人数量|Workers|人',2,3,'每人设备|Pumps per worker|套',x=>[10/x,10],'总设备|Total pumps|套'),
 cases('储蓄率调整|Saving policy','各自原计划|Original rates','均改为50%|Both at 50%','资本不足时消费|Low capital: consumption',[1.6,1.6],[1,4],'过度积累时消费|High capital: consumption')
 ],
 technology:[
 n('待返工（共100份）|Rework out of 100|份',0,20,'合格成品|Good units|份',x=>[100-x,(100-x)/4],'每工时产量|Units per hour|份'),
 cases('两小时安排|Two hours','正常烘焙|Bake','参加培训|Training','课程支出|Fee|元',[0,2],[200,0],'可生产时间|Time baking|小时'),
 cases('同样投入试做|Same inputs','首轮|First trial','修正后|Revised','合格产量|Good output|份',[75,80],[90,80],'原流程产量|Baseline output|份'),
 q('复做条件|Replication','只发流程卡|Card only','同设备同标准复做|Matched trial','能否比较结果？|Comparable evidence?',no,yes),
 n('劳动效率 E|Efficiency E',1,1.02,'每位劳动者产出|Output per worker',x=>[20*x,20],'每单位有效劳动|Per effective worker',.001),
 q('两镇条件|Two towns','长期条件相同|Matched fundamentals','长期储蓄率不同|Saving rates differ','能沿用同一稳态吗？|Same steady state?',yes,no),
 n('产出增长率|Output growth|%',3,6,'增长残差|Residual|个百分点',x=>[x-2.9,2.9],'要素贡献|Input contribution|个百分点',.1)
 ],
 fluctuations:[
 n('会议退订|Cancelled meals|份',0,20,prod,x=>[100-x,100],cap),
 cases('会议退订|Cancellations','0 份|None','20 份|20 meals',income,[800,200],[800,200],'约定代扣|Withheld|元'),
 n('每份原料成本|Unit cost|元',4.5,6,margin,x=>[11-x,11],fixed,.1),
 n('恢复的订单|Orders restored|份',0,20,prod,x=>[80+x,100],cap),
 n('实际增长率|Real growth|%',3,1,u,x=>[5+(3-x)/2,(3-x)/2],'失业率变化|Change|个百分点',.1)
 ],
 inflation:[
 n('下季原料预期|Next quarter cost|元',4.5,4.8,'本周合同成本|Current cost|元',x=>[4.5,x-4.5],'预期差额|Expected gap|元'),
 n('新合同单价|New unit price|元',11,12,'下季周订单额|Future weekly value|元',x=>[80*x,0],'今日收款|Cash today|元',.1),
 n('原料实际成本|Actual unit cost|元',4.8,6,margin,x=>[12-x,12],fixed,.05),
 cases('观察时间|Observation','第一期|Period 1','第二期|Period 2','价格指数|Price level',[110,10],[115.5,5],'通胀率|Inflation|%'),
 cases('通胀来源|Inflation source','成本冲击 +2|Cost shock +2','失业率降到3%|Jobless rate 3%','通胀率|Inflation|%',[6,5],[6,3],u),
 n('预期通胀|Expected inflation|%',6,5,'所需失业率|Required jobless rate|%',x=>[5+x-5,105],'期末价格指数|Price level',.1)
 ],
 dynamics:[
 q('加息当天|Rate decision','政策利率上调|Policy hike','四周后订单减少|Orders fall in 4 weeks','证据到了哪一步？|What is known?','已经确认|Observed','仍是预测|Forecast'),
 n('新贷款报价|New rate|%',6,7,'旧合同利率|Fixed rate|%',x=>[6,x-3],'新实际利率约|New real rate ≈|%',.1),
 cases('客户回访|Client call','回访前|Before','确认扩建延期|Expansion delayed','已确认延期|Known delays|项',[0,0],[1,0],'询价已成交|Inquiries closed|项'),
 q('冲击结束时|Shock ends','合同均已重定价|All repriced','旧合同仍在|Old contracts remain','旧条款还会影响后续吗？|Do old terms still matter?',no,yes),
 q('成本冲击后|After a cost shock','只比较通胀|Inflation alone','评估更强的政策反应|Assess stronger response','还需保留什么？|What else matters?','仅通胀路径|Inflation only','产出缺口路径|Output gap path','只看终点|Endpoint only'),
 cases('名义利率与预期通胀|Rate and inflation','7% · 3%','8% · 5%','名义利率|Nominal rate|%',[7,4],[8,3],'预期实际利率约|Real rate ≈|%')
 ],
 consumption:[
 cases('本周工资|Pay this week',none,'实发800＋300|Net $800 + $300',balance,[1000,800],[2100,800],'正常周薪实发|Regular net pay|元'),
 n('房租支付|Rent payment|元',0,310,balance,x=>[2100-x,1950-x],'另留150后可用|After $150 reserve|元'),
 q('可用资金|Payment resources','已到账存款|Current deposit','未来工资|Future wages','今天能直接支付吗？|Spendable today?',yes,no),
 n('生活用品已付，另付学费|After groceries, tuition|元',0,800,balance,x=>[1640-x,150+x],'合计支出|Total spending|元'),
 n('受约束家庭占比|Constrained share|%',0,50,'当期户均增量|Mean extra spending',x=>[10+.1*x,20],'一次性收入增量|Income shock'),
 n('剩余工作年数|Working years left|年',0,5,'年均消费|Annual spending',x=>[(100+40*x)/10,100+40*x],'可用总资源|Total resources')
 ],
 investment:[
 cases('设备替换|Replacement','换前|Before','旧台换新台|One in, one out','累计购入|Gross purchases|台',[0,1],[1,1],'在用数量|In service|台'),
 q('成本比较|Cost horizon','购买当天|On purchase','持有使用期|Lifetime','应覆盖哪些成本？|What costs count?','买价|Price only','含维护及资金成本|Upkeep and capital','只算利息|Interest alone'),
 n('已安排款项|Prior commitments|元',0,35000,'可分配余额|Uncommitted cash|元',x=>[40000-x,40000],balance),
 n('验收设备支出|Equipment payment|元',0,3000,balance,x=>[40000-x,x],'新增固定资产|New capital|元'),
 cases('5套旧房已转手|Five resales','新房施工中|Building','5套新房完工|Five completed','住房存量|Homes|套',[100,0],[105,5],'净新增|Net additions|套')
 ],
 stabilization:[
 n('发布延迟|Publication lag|周',0,6,'数据距今天|Age of data|周',x=>[x,0],'发布日期距今天|Age of release|周'),
 q('回访范围|Coverage','一家店|One shop','推至全镇|Whole town','证据够说明复苏吗？|Enough evidence of recovery?',yes,no),
 q('应对工具|Response','自动稳定器|Automatic stabilizer','新工程|New project','能否按原规则立即运行？|Runs under existing rules?',yes,no),
 q('措施生效时|At implementation','需求仍低迷|Demand weak','需求已恢复|Demand recovered','原方案怎么处理？|What next?','核对缺口|Check slack','重估过热风险|Check overheating','照旧加码|Expand regardless'),
 q('政策制度|Policy regime','原有措施|Old regime','长期新规则|New lasting rule','旧估计怎样使用？|How to use old estimates?','原环境参考|Baseline','重验行为关系|Retest behavior','永远不变|Fixed forever'),
 q('意外扩张|Expansion','公众未预料|Surprise','已写入预期|Anticipated','还能依赖意外刺激吗？|Can surprise effects be relied on?','短期可能|Possibly briefly','难以重复|Hard to repeat','永远有效|Always works')
 ]
}
