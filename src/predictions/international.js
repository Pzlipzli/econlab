import {n,cases,q,explain} from './experiment.js'
const ca='经常账户 CA|Current account|元',fa='金融账户 FA|Financial account|元',fx='即期汇率 E|Spot rate E',e='本币/外币 E|Local per FX',y='产出 Y|Output Y',m='实际货币 m|Real money',d='需求变化 d|Demand shift d',gap='付款缺口|Funding gap|外币',net='净资产|Net worth|元',base='基础货币|Monetary base|万元',price='价格水平|Price level'
const audit='复核重点是什么？|What should we review?'
export default {
'intl-13':[
 n('出口收款|Export sale|元',0,1200,ca,x=>[x,x],fa),
 n('本笔进口|New import|元',0,1200,ca,x=>[-x,-x],fa),
 n('拟借境外款|Planned loan|元',0,10000,'境外存款增量|Foreign deposit gain|元',x=>[x,0],'净资产变动|Net worth change|元'),
 n('本地投资|Investment|万元',30,40,'经常账户|Current account|万元',x=>[30-x,30],'国民储蓄|Saving|万元')
],
'intl-14':[
 n(e,1,1.2,'本币应付|Local amount due|元',x=>[1000*x,1000],'外币账单|Foreign invoice|外币',.01),
 n('汇出外币|Foreign payment|外币',0,1000,'工坊存款变动|Workshop cash change|元',x=>[-1.2*x,1.2*x],'存货增加|Inventory added|元'),
 n('外币年利率|Foreign rate|%',5,8,fx,x=>[1.2*(1+x/100)/1.05,1.2],'预期到期汇率|Expected future E',.1),
 n('到期即期价|Future spot',1.2,1.1,'未锁汇支出|Unhedged cost|元',x=>[1000*x,1200],'远期锁定支出|Locked cost|元',.01)
],
'intl-15':[
 n(m,100,120,'本币利率|Domestic rate|%',x=>[5+.1*(100-x),100],y),
 n('本币利率|Domestic rate|%',5,3,fx,x=>[1.2*1.05/(1+x/100),1.2],'预期汇率|Expected E',.1),
 cases('永久扩张后|Permanent expansion','冲击当期|On impact','长期|Long run',fx,[1.2**1.5,1],[1.2,1.2],price),
 cases('扩张当期的物价|Impact prices','黏性|Sticky','灵活|Flexible',fx,[1.2**1.5,1],[1.2,1.2],price)
],
'intl-16':[
 n(e,1,1.2,'进口折合价|Converted price|元',x=>[100*x,120-100*x],'本地价减进口价|Local less import|元'),
 n('本地篮子价格|Local basket',120,150,'购买力平价 E|PPP rate',x=>[x/100,100],'外国价格|Foreign prices'),
 cases('本地价格与汇率|Local price and E','120 · 1.2','150 · 1.5','名义汇率|Nominal E',[1.2,1],[1.5,1],'实际汇率 q|Real rate q'),
 q('比较对象|Item','无运费工具|Frictionless tool','本地理发|Haircut','跨境套利条件如何？|Can buyers arbitrage?','可跨境购买|Can import','服务难搬运|Locally delivered','价格必然相等|Prices must match')
],
mf:[
 n('世界利率（自由流动）|World rate, free flows|%',4,5,'国内利率|Domestic rate|%',x=>[x,0],'利差|Spread|个百分点',.1),
 n('浮动汇率 · 政府采购增量|Float · Extra spending',0,10,y,x=>[100,1-x/40],fx,.5),
 n('浮动汇率 · 实际货币 m|Float · Real balances',100,120,y,x=>[x,1+(x-100)/40],fx),
 cases('固定汇率|Peg','只增货币20|Money +20','只增采购10|Spending +10',y,[100,100],[110,110],'最终货币量|Final money'),
 q('资本流动|Capital flows','自由流动且无溢价|Free, no premium','出现管制|Controls imposed','国内利率仍必然等于世界利率吗？|Must domestic rates match world rates?','沿用等式|Use equality','重新核查|Recheck','必然为零|Always zero')
],
'intl-17':[
 n(d,0,-12,y,x=>[100+x/1.2,1-.005*x/1.2],fx),
 n('预期汇率|Expected E',1,1.2,y,x=>[100+40*(x-1)/1.2,1+(x-1)/1.2],fx),
 cases('财政扩张|Fiscal expansion','暂时|Temporary','永久|Permanent',y,[100+10/1.2,1-.05/1.2],[100,.75],fx),
 explain(n('进出口弹性之和|Sum of elasticities',1.5,.5,'充分调整后净出口变化|Long-run net export change',x=>20*(x-1),null,.05),'贬值先抬高进口账单。弹性之和低于 1 时，数量调整带来的改善仍抵不过这笔涨价。|Depreciation raises the import bill. With elasticities summing to less than one, volume adjustment cannot offset the higher cost.'),
 n('零售传递率|Pass-through|%',0,50,'零售价涨幅|Retail increase|%',x=>[.2*x,20],'进口成本涨幅|Import cost rise|%')
],
'intl-18':[
 n('央行买入外汇|FX purchase|万元',0,20,'外汇资产|Foreign assets|万元',x=>[100+x,200+x],base),
 n('购汇后卖出国内资产|Domestic asset sales|万元',0,20,base,x=>[220-x,120],'外汇资产|Foreign assets|万元'),
 n('兑出需求|FX demand|万元外币',80,120,'实际可兑付|Payable|万元外币',x=>[Math.min(x,100),Math.max(0,x-100)],'未满足需求|Unmet demand|万元外币'),
 q('分析问题|Review goal','追查资金来源|Funding source','解释外逃压力|Outflow pressure',audit,'操作账|Accounts','预期与替代性|Expectations','只看汇率|Exchange rate only')
],
'intl-19':[
 q('固定汇率且资本自由流动|Peg with open capital','利率跟随|Match world rate','还要独立定息|Set rates freely','三项目标能否兼容？|Can all goals coexist?','条件一致|Compatible','存在冲突|Conflict'),
 q('资本自由流动|Free capital','浮动汇率|Float','严格固定|Strict peg','国内利率如何决定？|How are rates set?','可独立调整|Policy discretion','受世界利率约束|World-rate constraint','必须为零|Zero rates'),
 q('制度比较|Regime','金本位|Gold standard','浮动汇率|Float','主要调整渠道是什么？|Main adjustment channel?','黄金流动|Gold flows','汇率变化|Exchange rate','固定金价|Fixed gold price'),
 q('内需弱且融资紧|Weak demand, tight finance','单独压缩支出|Spending cuts','协调融资与需求|Joint response','要兼顾什么？|What is considered?','只压低进口|Imports only','内外平衡|Both balances','只看赤字|Deficit only'),
 q('贸易伙伴|Trading partners','单边估算|Unilateral view','同步收缩|Both contract','需要补看什么？|What enters the forecast?','本地支出|Domestic spending','伙伴进口需求|Partner demand','只看本地价格|Local prices only')
],
'intl-20':[
 q('两地结算|Payments','不同货币|Separate currencies','共同货币|Common currency','兑换费用会怎样？|Conversion costs?','仍有兑换费|Still incurred','区内省去兑换|No conversion','必然更贵|Must rise'),
 q('共同政策|Common policy','两地同向|Similar shocks','一冷一热|Opposite shocks','统一利率容易兼顾吗？|Can one rate fit both?','较容易|Easier','更困难|Harder','完全无影响|No impact'),
 q('共同财政支持|Fiscal support','已经建立|In place','尚在讨论|Only proposed','当前能否用它缓冲冲击？|Available for shocks?','可按规则动用|Usable by rule','暂不可用|Unavailable','已自动到账|Already paid'),
 q('货币区评估|Currency union','平日交易|Normal trade','非对称冲击|Asymmetric shock',audit,'兑换成本|Conversion costs','迁移与分担|Mobility and sharing','只看贸易额|Trade alone')
],
'intl-21':[
 cases('境外出资合同|Foreign financing','6% 债权|6% debt','50% 股权|50% equity','境外方所得|Foreign payoff|元',[10600,13400],[12000,12000],'本地方所得|Local payoff|元'),
 n('可分配现金|Available cash|元',10600,8000,'债权人实收|Debt paid|元',x=>[x,10600-x],'未偿债务|Unpaid debt|元'),
 n('续借落实|Rollover|外币',60,20,gap,x=>[100-x-30,100],'到期债务|Debt due|外币'),
 n('互换提款|Swap draw|外币',0,50,gap,x=>[50-x,60-x],'可用额度余额|Unused line|外币')
],
'intl-22':[
 n(e,1.2,1.8,'债务折合值|Local debt value|元',x=>[40000*x,100000-40000*x],net),
 n(e,1.2,1.8,'外币资产折合值|Matched assets|元',x=>[40000*x,100000+40000*x-40000*x],net),
 n('到期债务|Maturing debt|万元外币',40,60,'缺口|Gap|万元外币',x=>[x-40,40],'可用外汇|FX available|万元外币'),
 cases('本期支持|Relief','无支持|No relief','借新或展期20|Borrow or roll 20','本期缺口|Current gap|万元外币',[20,0],[0,20],'转至未来偿还|Due later|万元外币'),
 q('融资审查|Credit review','比较报价|Rate comparison','外币短债|Short FX debt',audit,'利息成本|Interest expense','错配与续借|Mismatch and rollover','只看汇率|FX quote alone')
]
}
