// Chapter 2 is one story. Events below are a new report-day episode, not a replay
// of either Chapter 11 policy branch. Flows are yuan/day; reference prices are explicit.
export const chapterTitle='Chapter 2 · 雨天的早餐订单'
export const reportEvents=[
{id:'order',scene:'bakery',who:'Maya',cast:['Maya','Eric'],text:'五十份早餐，十点前送到学校。Eric，你帮我把最后一盘装好，今天的加班费是一百元。',evidence:'学校订单 · 50 份 × ¥10',action:'装盒',kind:'bread'},
{id:'rain',scene:'bakery',who:'Eric',cast:['Maya','Eric'],text:'学校刚打来电话。雨太大，一辆校车停运，今天只收四十份。剩下十份怎么办？',evidence:'确认收货 40 份 · 剩余 10 份',kind:'bread'},
{id:'store',scene:'bakery',who:'Maya',cast:['Maya','Eric'],text:'这十份已经做好，先放进冷柜，明天可以接着卖。别扔掉，我还指望它们收回成本。',evidence:'本日生产 50 份 · 交付 40 · 完好入库 10',kind:'inventory'},
{id:'arrival',scene:'bakery',who:'Alice',cast:['Maya','Eric','Alice'],text:'我来送学校的结算回单。四十份已经收到了，四百元采购款也到账了。',payment:{from:'government',to:'Maya',amount:'400'},evidence:'学校收货 → 财政支付 ¥400',kind:'payment'},
{id:'flour',scene:'bakery',who:'Maya',cast:['Maya','Eric','Alice'],text:'收到。面粉商今天送来的两百元面粉，全部用在这批早餐里；货款也已经付清了。',payment:{from:'Maya',to:'supplier',amount:'200'},evidence:'本地面粉商 · 当日产出与付款 ¥200',kind:'payment'},
{id:'wage',scene:'bakery',who:'Maya',cast:['Maya','Eric','Alice'],text:'Eric，一百元加班费转给你了。雨还没停，回家骑车慢一点。',payment:{from:'Maya',to:'Eric',amount:'100'},evidence:'面包店 → Eric · 工资 ¥100',kind:'payment'},
{id:'bike',scene:'bakery',who:'Eric',cast:['Maya','Eric','Alice'],text:'正好，我的刹车坏了。刚才下坡差点滑出去，我得先去 Noah 那里。',evidence:'下一站 · Noah’s Repairs',kind:'travel'},
{id:'repair',scene:'workshop',who:'Noah',cast:['Noah','Eric'],text:'前后刹车都调好了，两次维修服务，各四十元。现在试试，别再硬骑了。',evidence:'本日维修 · 2 次 × ¥40',kind:'repair'},
{id:'repairpay',scene:'workshop',who:'Eric',cast:['Noah','Eric'],text:'八十元转过去了。今天多挣的一百元，转眼又花掉八十，好在车终于安全了。',payment:{from:'Eric',to:'Noah',amount:'80'},evidence:'Eric → 维修店 · ¥80',kind:'payment'},
{id:'deadline',scene:'workshop',who:'Alice',cast:['Noah','Eric','Alice'],text:'你们也在这里。镇报今晚要交一期经济简报，编辑看见今天的收款比上个同样工作日高，就想写“大家都更富了”。我觉得还得核对。',evidence:'今晚截稿 · 收款增加 = 大家更富？',kind:'headline'},
{id:'count',scene:'workshop',who:'Noah',cast:['Noah','Eric','Alice'],text:'他是不是把面粉、面包，还有工资都加了？同一笔钱转来转去，不代表每次都多做了一份东西。',evidence:'待核对：面粉 200 + 面包 500 + 工资 100？',kind:'ledger'},
{id:'value',scene:'bank',who:'Alice',cast:['Alice','Maya'],text:'Maya，我们把今天这条生产链单独圈出来：面粉商增加值两百；你的早餐价值五百，减掉面粉两百，增加值三百。再加维修八十，合计五百八十。',evidence:'增加值：200 + 300 + 80 = ¥580',kind:'value'},
{id:'unsold',scene:'bank',who:'Maya',cast:['Alice','Maya'],text:'可我只收到了四百元，为什么早餐是五百？',evidence:'现金收款 ¥400 ≠ 当日产出 ¥500',kind:'inventory'},
{id:'reconcile',scene:'bank',who:'Alice',cast:['Alice','Maya'],text:'冷柜里的十份也已经做出来了。学校买的四百算政府购买，冷柜新增的一百算库存投资。加上 Eric 的八十元维修消费，还是五百八十。',evidence:'C 80 + I 100 + G 400 = ¥580',kind:'value'},
{id:'tomorrow',scene:'bank',who:'Maya',cast:['Alice','Maya'],text:'那明天把这十份卖掉，就不能再说我又生产了一百元。家里买走一百，店里库存正好少一百。',evidence:'次日只清库：C +100，I −100，新增 GDP 0',kind:'inventory'},
{id:'profit',scene:'bank',who:'Alice',cast:['Alice','Maya'],text:'对。工资已经付清，没卖出的早餐还在店里。企业账按成本记这批存货，产出统计按今天的产出价格计值，两张表不能直接混用。店里的钱也不是你个人的生活费。',evidence:'财务利润 160 · 成本存货 60 · 统计存货 100',kind:'ledger'},
{id:'prices',scene:'bakery',who:'Maya',cast:['Maya','Alice'],text:'这是上个可比工作日的价目表。那时早餐八元，现在十元；两个工作日都做了五十份。涨的是售价，不是早餐的份数。',evidence:'同样 50 份：以前 ¥8 / 份 → 今天 ¥10 / 份',kind:'prices'},
{id:'real',scene:'bakery',who:'Alice',cast:['Maya','Alice'],text:'维修也是同样两次、每次四十。按今天价格是五百八十；把今天数量按以前价格重算，仍是四百八十。编辑的“产量大增”这句话得改。',evidence:'名义 ¥580 · 实际 ¥480 · 基准 ¥480',kind:'prices'},
{id:'tea',scene:'bakery',who:'Eric',cast:['Maya','Alice','Eric'],text:'我倒是真的觉得钱不够用了。平常买的外地茶从十元涨到十五元，早餐也贵了。',evidence:'外地茶 · ¥10 → ¥15',kind:'basket'},
{id:'basket',scene:'bakery',who:'Alice',cast:['Maya','Alice','Eric'],text:'我们跟踪的家庭篮子是四份早餐和一包茶：以前四十二元，现在五十五元。可茶是外地产的，不在刚才本地产出的五百八十里。两种物价指数问的不是同一件事。',evidence:'固定消费篮：¥42 → ¥55 · CPI 130.95',kind:'basket'},
{id:'substitute',scene:'bakery',who:'Eric',cast:['Maya','Alice','Eric'],text:'这星期我少买茶，改喝白水了。照原样买确实贵了，可我已经没有照原样买。',evidence:'固定篮子不自动反映替代；也不是每个人的生活费',kind:'basket'},
{id:'jobs',scene:'workshop',who:'Noah',cast:['Noah','Alice'],text:'编辑还问我：求职登记的人少了，是不是大家都找到工作？可我这里一个新人都没招。',evidence:'求职人数下降 ≠ 新增岗位',kind:'jobs'},
{id:'survey',scene:'workshop',who:'Alice',cast:['Noah','Alice'],text:'调查组回访的是同一批一百名成年人。原来六十人就业、十人求职、三十人不在劳动力里。现在五位求职者暂时不找了，还没有找到工作。',evidence:'同一调查样本：E 60；U 10→5；非劳动力 30→35',kind:'jobs'},
{id:'discourage',scene:'workshop',who:'Noah',cast:['Noah','Alice'],text:'我认识其中一位。他说跑了几趟都没消息，先在家照顾孩子。把他从失业名单上拿走，日子也不会自动变轻松。',evidence:'就业仍为 60 人 · 参与率 70% → 65%',kind:'jobs'},
{id:'report',scene:'bank',who:'Alice',cast:['Alice','Maya','Noah','Eric'],text:'简报改好了：这组商家的实际产出未增加，家庭固定篮子更贵，调查样本的就业人数未增加。不能拿一个变好的百分比，把这些差别全抹掉。',evidence:'产出 / 物价 / 就业 · 三项分别报告',kind:'headline'},
{id:'ending',scene:'bank',who:'Eric',cast:['Alice','Maya','Noah','Eric'],text:'那就把这些都写上。还有，别把今天的大雨直接说成经济变差——先看看平常雨天是什么样。我先回家，明天还要上班。',evidence:'简报提交 · 明天，继续营业',kind:'headline'}
]
export const shortIndices=[0,1,2,3,5,7,8,10,11,12,13,14,16,17,18,19,21,22,23,24,25]
export const shortEvents=shortIndices.map(i=>reportEvents[i])
export const baselineData={breadQ:50,breadP:10,repairQ:2,repairP:40,delivered:40,teaP:15,exit:5,hire:0}
export function reportModel(input={}){
 const s={...baselineData,...input};const nominal=s.breadQ*s.breadP+s.repairQ*s.repairP,real=s.breadQ*8+s.repairQ*40;
 const g=Math.min(s.delivered,s.breadQ)*s.breadP,i=(s.breadQ-Math.min(s.delivered,s.breadQ))*s.breadP,c=s.repairQ*s.repairP;
 const e=60+s.hire,u=10-s.exit-s.hire,outside=30+s.exit,lf=e+u;
 return {...s,nominal,real,c,i,g,deflator:real?nominal/real*100:null,basket:4*s.breadP+s.teaP,cpi:(4*s.breadP+s.teaP)/42*100,e,u,outside,lf,unemployment:100*u/lf,participation:lf}
}
export const reportCash=[['财政',-400],['面包店',100],['面粉商',200],['Eric',20],['维修店',80]]
export const reportNotes='曼昆《宏观经济学》第8版，第2章，书页17–41（PDF57–81）。本章是一段虚构的新增小镇日常：生产链按元/日；原IS–LM上月总账按元/月。只统计本章这组交易，不把580元当全镇GDP。调查为同一批100名成人，不代表全镇只有100人。所有比较保持核算边界一致。'
