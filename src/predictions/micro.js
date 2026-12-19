import {n,cases,q,explain} from './experiment.js'
const cost='总支出|Spending|元',left='预算余额|Budget left|元',meals='即食餐数量|Ready meals|份',hours='加班时间|Extra hours|小时'
const membership=x=>[100*x,120+60*x]
const visit=(a,b)=>n('每年上门次数|Visits per year|次',a,b,'按次总价|Pay per visit|元',membership,'会员总价|Membership|元')
const promo='George 的选择|George’s move',off='不促销|Regular',on='促销|Promotion',g='George 利润|George’s profit|元',m='Maya 利润|Maya’s profit|元'
export default {
'micro-market':[
 n('番茄到货量|Tomato delivery|公斤',40,20,'交货缺口|Delivery shortfall|公斤',x=>[40-x,0],'预订量变化|Order change|公斤'),
 cases('天气|Weather','正常|Normal','低温减产|Cold snap','可交货量|Available|公斤',[40,4],[20,6],'批发报价|Quote|元每公斤'),
 cases('零售价|Retail price','8 元/公斤|$8/kg','10 元/公斤|$10/kg','甲的收入|A revenue|元',[8*20,8*20],[10*18,10*12],'乙的收入|B revenue|元'),
 n('验收番茄|Tomatoes accepted|公斤',0,20,'店铺存款变动|Store cash change|元',x=>[-x*6,x*6],'农场收到货款|Farm receipts|元')
],
'micro-choice':[
 n(meals,0,6,cost,x=>[60+10*x,60-10*x],left),
 n('即食餐单价|Meal price|元',10,12,cost,x=>[6*x+60,60-6*x],left,.1),
 n('预算补偿|Compensation|元',0,12,'原组合资金缺口|Shortfall|元',x=>[12-x,12/5],'两种单价之比|Price ratio'),
 n(meals,6,4,cost,x=>[60+12*x,60-12*x],left)
],
'micro-production':[
 n('同班人数|Crew size|人',3,4,'总产量|Output|份',x=>[[0,40,70,90,100][x],50-10*x],'最后一人增产|Last worker adds|份'),
 n('同班人数|Crew size|人',1,4,'总产量|Output|份',x=>[45*x-5*x*x,50-10*x],'边际产量|Marginal output|份'),
 n('追加工时费|Extra wages|元',0,200,'接单新增成本|Incremental cost|元',x=>[300+x,5000],'已付装修费|Past renovation|元'),
 q('排产期限|Planning horizon','本周|This week','长期|Long run','哪些投入可调？|Which inputs can change?','只调工时|Hours only','工时和设备|Hours and equipment','只调设备|Equipment only')
],
'micro-competition':[
 cases('本期安排|Harvest plan','放弃|Skip','采收|Harvest','净收益|Net income|元',[-800,0],[2000-1400-800,1400],'可避免费用|Avoidable cost|元'),
 cases('收支考察期|Cost horizon','本期|This season','长期全成本|All costs','需覆盖成本|Cost to cover|元',[1400,600],[2200,-200],'收入减相关成本|Surplus|元'),
 n('愿卖箱数（愿买80）|Offered, 80 wanted|箱',80,120,'实际成交|Sold|箱',x=>[Math.min(x,80),Math.max(0,x-80)],'剩余|Unsold|箱'),
 n('收购数量|Accepted|箱',0,100,'杂货店存款变动|Store cash change|元',x=>[-20*x,20*x],'农场销售收入|Farm revenue|元')
],
'micro-pricing':[
 q('报价|Quote','维持原价|Unchanged','提高报价|Raise price','有替代服务时，即时订单更可能怎样？|With alternatives, what is more likely?','维持原量|Same volume','部分客户推迟|Some defer','更多人立即下单|More rush orders'),
 visit(1,4),visit(3,2),
 cases('单次报价|Fee','100 元|$100','120 元|$120','销量|Orders|次',[10,600],[6,480],'扣变动成本后|Contribution|元')
],
'micro-strategy':[
 cases(promo,off,on,g,[400,400],[500,250],m),
 cases('Maya 已促销，George|Maya promotes. George',off,on,g,[250,500],[300,300],m),
 cases('两家店|Both shops',off,on,'合计利润|Joint profit|元',[800,100],[600,-50],'单方改策略的增益|Unilateral gain|元'),
 q('服务内容|Service','原服务|Original','增加提前取餐|Early pickup','原收益表还能直接用吗？|Can the payoff table be reused?','沿用原表|Keep table','重估成本与需求|Recalculate both','只改店名|Rename shops')
],
'micro-work':[
 n('每小时耗材|Materials per hour|元',0,30,'扣耗材后的收入|After materials|元',x=>[90-x,90-x-40],'再扣工资后|After wages|元'),
 n(hours,3,4,'累计工资|Total wages|元',x=>[40*x,3*20-(x-3)*20],'工坊净增收益|Workshop gain|元'),
 q('排班限制|Availability','上午有空|Morning free','下午有课|Afternoon class','Ben 会怎样安排？|What will Ben do?','可以接单|Accept work','保留上课时间|Keep class time','全天加班|Work all day'),
 n(hours,0,3,'Ben 的加班费|Ben’s extra pay|元',x=>[40*x,0],'已收客户款|Client cash received|元')
],
'micro-risk':[
 q('二手设备|Used equipment','双方都看过记录|Both saw the log','只有卖方知道使用史|Only seller knows history','质量信息如何分布？|Who knows more?','双方相同|Equal','卖方更多|Seller','买方更多|Buyer'),
 n('故障概率|Failure chance|%',0,20,'期望维修费|Expected repair|元',x=>[30*x,3000],'故障时费用|Cost if broken|元'),
 q('质量信息|Quality information','可分级报价|Separate quotes','统一平均报价|One pooled price','优质卖家可能如何反应？|What could high-quality sellers do?','按质议价|Price by quality','退出交易|Withdraw','一定多卖|Always sell more'),
 n('保修赔付比例|Warranty coverage|%',0,100,'保养省下的自付费|Private savings|元',x=>[450*(1-x/100),450],'总维修费节省|Total savings|元')
],
'micro-public':[
 q('施工噪声|Construction noise','企业账本|Firm accounts','社区评估|Community view','谁的成本要计入？|Whose costs count?','企业成本|Firm only','企业和居民|Firm and residents','居民损害|Residents only'),
 q('再治理一单位|One more unit','减损高于成本|Benefit above cost','减损低于成本|Benefit below cost','净收益会怎样？|What happens to net benefit?','增加|Rises','减少|Falls','持平|Unchanged'),
 n('每户取水量（30户）|Water per household × 30|桶',2,3,'总需求|Total wanted|桶',x=>[30*x,60],'可用水量|Available water|桶'),
 n('路灯验收款|Approved repairs|元',0,800,'政府存款变动|Public cash change|元',x=>[-x,x],'工坊收入|Repair revenue|元')
],
'micro-allocation':[
 cases('换房安排|Home swap','维持原状|Original','双方自愿换房|Agreed swap','处境改善人数|Better off|人',[0,0],[2,0],'新增住房|New homes|套'),
 q('房屋维修|Home repairs','只看住房|Housing only','维修工时也受影响|Labor hours affected','还要核对哪个市场？|What else must be checked?','仅住房|Housing alone','相关劳务市场|Labor services','无须复核|Nothing else'),
 cases('报价方式|Quote','100＋20 元|$100 + $20','120 元全包|$120 all-in','总价|Total price|元',[120,20],[120,0],'单列费用|Separate fees|元'),
 q('维修进度|Repair stage','服务已验收|Work accepted','只确认排期|Only scheduled','现在应如何处理？|What is due now?','按约结算|Settle invoice','保存排期|Record schedule','支付两次|Pay twice')
]
}
