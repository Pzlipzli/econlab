// Original calibrated teaching examples, not estimates or forecasts.
const slider=(key,label,value,min,max,step=1)=>({key,label,value,min,max,step})
const pick=(key,label,options,value=0)=>({...slider(key,label,value,0,options.length-1),options})
const e=(name,kind,beats,controls,formula,assumptions,change,edge,axes=null)=>({name,kind,beats,controls,formula,assumptions,change,edge,axes})
const axis=(x,y,xLabel,yLabel)=>({x,y,xLabel,yLabel})
const quote='统一 E=本币元/外币元；E上升表示本币贬值。数值是独立教学试算，不自动改变剧情账户。'
export const internationalExperiments={
 'intl-13':[
 e('逐笔国际收支','bop',[0,1,2],[pick('transaction','交易',['出口，外商使用本地存款','进口，以本地存款支付外商','外商借款给本地企业','收到无偿经常转移']),slider('amount','交易金额（本币元）',1200,200,10000,100)],String.raw`CA+KA=FA`, '采用教材口径：FA=对外资产净获得−对外负债净发生。资本账户KA本例为零，无统计误差；转移为经常转移，借款不是出口。',{transaction:2},{transaction:1}),
 e('储蓄、投资与经常账户','saving',[3],[slider('saving','国民储蓄 S（万元/年）',30,10,60),slider('investment','国内投资 I（万元/年）',40,10,60)],String.raw`CA=S-I`, '开放经济总量示例，S已包含私人及政府储蓄；不含资产价格与汇率估值变化。不能从一家公司的借款直接推出全镇CA。',{saving:45},{investment:20})],
 'intl-14':[
 e('进口订单与报价','invoice',[0,1],[slider('foreign','订单外币金额',1000,500,3000,100),slider('spot','E（本币元/外币元）',1.2,.8,1.8,.05)],String.raw`\text{本币成本}=E\times\text{外币货款}`,quote+' 不含手续费、税和点差；数量和外币单价固定。',{spot:1.5},{spot:.9}),
 e('存款收益与汇率预期','uip',[2],[slider('domestic','本币年利率（%）',5,0,12,.5),slider('foreignRate','外币年利率（%）',5,0,12,.5),slider('expected','一年后预期 E',1.2,.8,1.8,.05)],String.raw`E=E^e\frac{1+i^*}{1+i}`, quote+' 风险中性、同期限、无交易成本、无风险溢价；按预期本币终值相等计算。UIP是预期均衡条件，不保证实际收益相等。',{foreignRate:8},{expected:1.5},axis(2.2,25,'当前 E（本币元/外币元）','年预期回报（%）')),
 e('远期锁定付款','cip',[3],[slider('spot','即期 E',1.2,.8,1.8,.05),slider('domestic','本币年利率（%）',5,0,12,.5),slider('foreignRate','外币年利率（%）',5,0,12,.5),slider('future','一年后实际 E（比较用）',1.5,.8,1.8,.05)],String.raw`F=E\frac{1+i}{1+i^*}`,quote+' 一年后付1,000外币元；无交易成本和信用风险，按CIP报价。远期价不等于未来即期预测；合约不是免费取消义务的期权。',{domestic:8},{future:.9})],
 'intl-15':[
 e('货币市场连接外汇市场','monetary-link',[0,1],[slider('money','实际货币余额 m（指数）',100,80,120),slider('income','固定产出 Y（指数）',100,80,120),slider('foreignRate','外国年利率（%）',5,1,9)],String.raw`i=5+0.1(Y-m),\quad E=1.2\frac{1+i^*/100}{1+i/100}`,quote+' 短期物价固定、预期E固定为1.2，货币需求线性校准；利率按百分点输入。不推算全镇真实汇率。',{money:120},{income:120}),
 e('冲击后的超调与回归','overshoot',[2,3],[slider('shock','永久货币增加（%）',20,0,30),slider('time','观察时点（模型期）',0,0,12),pick('flexible','价格调整',['缓慢调整','立即灵活调整'])],String.raw`m=\ln(1+s),\ p_t=m(1-e^{-0.2t}),\ e_t=m+0.5m e^{-0.2t}`, '小写m、p、e为相对原基准的对数变化，图画P=exp(p)、E=exp(e)。固定实际产出，价格缓慢收敛；参数0.2和0.5为教学设定。灵活价格对照立即跳到长期值，轨迹不是数据预测。',{shock:30},{flexible:1},axis(12,1.6,'模型期（非实际月份）','E、P（初始均为1）'))],
 'intl-16':[
 e('购买力平价与物价差','ppp',[0,1],[slider('domestic','本国物价指数 P',120,80,180),slider('foreign','外国物价指数 P*',100,80,180)],String.raw`E_{PPP}=P/P^*`,quote+' 基准时同篮子本外币价格均100；绝对PPP基准排除运输、贸易壁垒和非贸易品。不是短期市场汇率预测。',{domestic:150},{foreign:150}),
 e('实际汇率与成本抵消','real-exchange',[2],[slider('exchange','名义 E',1.2,.8,1.8,.05),slider('domestic','本国物价指数 P',120,80,180),slider('foreign','外国物价指数 P*',100,80,180)],String.raw`q=EP^*/P`,quote+' q上升为本国商品相对便宜，即实际贬值；相对价格不等于出口数量，数量还依赖需求与供给。',{exchange:1.5},{exchange:1.5,domestic:150}),
 e('PPP为何偏离','ppp-boundary',[3],[pick('barrier','商品条件',['可贸易、无摩擦','运输与关税成本','本地理发服务']),pick('productivity','生产率条件',['没有新增信息','贸易品生产率相对提高'])],'','定性渠道对照：非贸易品、贸易成本、市场结构、消费篮子差异均可能造成偏离；生产率渠道还需要工资传导等条件，不能精确预测汇率。',{barrier:1},{barrier:2,productivity:1})],
 mf:[
 e('同一政策，两种汇率制度','mf-policy',[0,1,2,3],[pick('regime','汇率制度',['浮动汇率','固定 E=1']),slider('g','政府购买变化 ΔG（指数）',0,-10,10),slider('m','计划实际货币余额 m',100,80,120),slider('world','世界利率 i*（%）',5,4.75,5.25,.25)],String.raw`Y=100+\Delta G+40(E-1)-10(i^*-5),\quad Y=m+20(i^*-5)`,quote+' 小国、短期固定价格、闲置产能、完全资本流动、无风险溢价、静态汇率预期，所以i=i*。固定汇率比较假设储备足以执行干预；m内生，计划m不能独立维持；指数非居民收入或实际资金。',{g:10},{regime:1,m:120},axis(170,2.2,'产出 Y（指数）','E（本币元/外币元）')),
 e('政策结论的适用条件','mf-boundary',[4],[pick('capital','资本流动',['完全自由且资产可替代','存在管制或风险溢价']),pick('capacity','价格与产能',['短期固定价格、有闲置产能','价格灵活或已达产能上限'])],'','条件审查，不为不满足MF假设的经济体硬算同一个政策乘数。现实利差也可能来自预期贬值；这里不声称MF覆盖全部开放经济。',{capital:1},{capacity:1})],
 'intl-17':[
 e('DD–AA与订单变化','ddaa',[0,1],[slider('demand','自主需求变化（指数）',0,-15,15),slider('money','实际货币变化（指数）',0,-20,20),slider('expected','预期 E',1,.8,1.2,.05)],String.raw`DD:Y=60+d+40E,\quad AA:E=E^e+0.005(100+\Delta m-Y)`,quote+' 短期固定物价、有闲置产能。AA来自货币需求与利率平价的局部线性化，系数为教学校准。当前E与预期E不同。',{demand:-12},{expected:1.2},axis(160,2,'产出 Y（指数）','E（本币元/外币元）')),
 e('暂时与永久政策','duration',[2],[pick('policy','政策',['货币增加20','财政购买增加10']),pick('permanent','政策持续性',['暂时：预期不变','永久：预期相应调整'])],String.raw`DD:Y=60+d+40E,\quad AA:E=E^e+0.005(100+\Delta m-Y)`, '短期使用同一DD–AA校准。永久货币增加20时Ee=1.2；永久财政增加10时Ee=0.75使长期产出保持100。长期货币调整由物价吸收；暂时政策Ee=1。这是条件性比较，不是估计。',{permanent:1},{policy:1,permanent:1},axis(160,2,'产出 Y（指数）','E（本币元/外币元）')),
 e('J曲线与进口价格传递','jcurve',[3,4],[slider('depreciation','一次贬值（%）',20,0,30),slider('elasticity','进出口需求弹性之和',1.5,.2,2,.1),slider('pass','进口成本传递率（%）',100,0,100,10)],String.raw`NX_{\infty}=100d(\eta_X+\eta_M-1)`, '初始贸易平衡、收入固定、出口本币价和进口外币价固定。贸易图为全传递下的一阶弹性近似：数量调整份额1−exp(−0.5t)；非精确大变动预测。传递率控件仅改变旁侧进口零售价指标，不能混入全传递的ML条件。',{elasticity:2},{elasticity:.5,pass:50},{...axis(8,40,'数量调整期（示意）','贸易收支变化（初始贸易额100）'),minY:-35})],
 'intl-18':[
 e('央行干预与冲销','intervention',[0,1],[slider('buy','净买入外汇（本币万元）',20,-40,40),pick('sterilize','是否冲销',['不冲销','等额卖出/买回国内资产'])],String.raw`\Delta H=\Delta FA+\Delta DA`, '央行期初外汇资产100、国内资产100、基础货币200万元；汇率固定，忽略估值。冲销是抵消基础货币影响，不保证汇率必有相同效果。',{buy:-20},{sterilize:1}),
 e('保卫固定汇率的储备约束','defend',[2,3],[slider('reserves','可用外汇储备（外币万元）',100,20,120,10),slider('outflow','净兑出需求（外币万元）',60,0,150,10),pick('substitute','资产替代条件',['完全替代、预期不变','不完全替代或风险溢价变化'])],String.raw`R_{end}=R_0-\min(R_0,D)`, '固定E=1，不新增外部融资，未满足的兑出不记成已支付。储备耗尽不意味着汇率按固定比例跳变；风险溢价渠道仅定性说明。',{outflow:120},{substitute:1})],
 'intl-19':[
 e('制度选择与不可能三角','trilemma',[0,1],[pick('fixed','稳定汇率承诺',['浮动','严格固定']),pick('open','资本流动',['有限制','自由']),pick('independent','货币政策',['跟随外部利率约束','自主选择'])],'','理想化严格制度端点，不把现实中的中间制度抹去。三者不能同时完全实现；选择任意两项不等于无需储备、信誉和制度执行。',{fixed:1},{fixed:1,open:1,independent:1}),
 e('货币体系的结算规则','systems',[2],[pick('system','比较的制度',['金本位','布雷顿森林体系','浮动汇率'])],'','历史机制对照，不是当前国际制度描述。金本位的自动调整依赖规则与价格调整；布雷顿森林兼有资本管制和可调整盯住，不能简化成所有货币都直接兑黄金。',{system:1},{system:2}),
 e('内外均衡与政策外溢','coordination',[3,4],[pick('domestic','本地状态',['失业、需求不足','就业接近正常']),pick('external','对外状态',['外部融资紧张','融资条件正常']),pick('response','政策组合',['单独压低国内支出','支出转移并配合协调'])],'','条件式政策诊断，不计算没有依据的福利分数。支出转移可以改变本外商品相对需求，但贸易弹性、对方反应、通胀和融资约束影响结果。',{response:1},{domestic:1,external:1})],
 'intl-20':[
 e('共同货币的收益与调整条件','oca',[0,1,2,3],[pick('trade','相互交易联系',['较弱','密切'],1),pick('shock','两地冲击',['相似','一地衰退另一地繁荣'],1),pick('mobility','跨地就业',['存在明显障碍','就业迁移较顺畅']),pick('fiscal','共同财政支持',['没有','有规则与资金支持'])],'','最优货币区是收益和成本的条件分析，不是四项打分决定政治选择。财政支持需要真实筹资，人员流动也有成本。欧元作为历史应用，不使用2012规则冒充现行法规。',{mobility:1},{trade:0,fiscal:1})],
 'intl-21':[
 e('外部融资：债务还是股权','capital',[0,1],[pick('mode','合同',['固定偿付债务','各出资一半的股权']),slider('proceeds','项目期末可分配金额（元）',24000,8000,30000,1000)],String.raw`D=10000(1+0.06),\quad \text{股权分配}=0.5V`, '双方各出资10,000元。债权到期应付10,600，实际偿付不超过项目可分配额；股权各得一半。忽略其他担保和清算费用；低回报不能自动证明融资不值得。',{mode:1},{proceeds:8000}),
 e('跨境银行的外币资金缺口','bank-funding',[2,3],[slider('rollover','到期外币融资可续借（万元）',60,0,100,10),slider('liquid','可立即动用外币（万元）',30,0,100,10),slider('swap','已落实互换融资额度（万元）',0,0,60,10)],String.raw`\text{缺口}=\max(0,100-L-R-S)`, '到期付款100外币万元；互换按缺口实际提款且需归还，非赠款。只核对币种流动性，不据此判定银行有偿付能力；跨境监管还涉及母国/东道国职责。',{rollover:20},{rollover:20,swap:60})],
 'intl-22':[
 e('外币债务与贬值','mismatch',[0,1],[slider('exchange','E（本币元/外币元）',1.2,1,2,.1),slider('hedge','已持有外币资产（外币元）',0,0,40000,5000)],String.raw`NW=100000+EH-40000E`,quote+' 独立压力测试：本币资产100,000、外币债务40,000、外币资产H。外币资产须已持有才能对冲，不把未来希望拿到的订单当现有资产。',{exchange:1.8},{exchange:1.8,hedge:40000}),
 e('骤停、外债与救助','debt-crisis',[2,3,4],[slider('rollover','获批续借（外币万元）',30,0,60,10),slider('reserves','可用储备（外币万元）',20,0,50,10),slider('support','新救助贷款（外币万元）',0,0,40,10),slider('relief','本期偿付展期（外币万元）',0,0,30,10)],String.raw`\text{缺口}=\max(0,60-\text{展期}-(40-20)-R-\text{续借}-\text{救助})`, '本期出口收入40、必要进口20、到期外债60外币万元。展期仅推迟本金，不减免；续借及救助都是新债，未用融资额度不提款。偿付缺口不等于长期债务不可持续。',{rollover:0},{rollover:0,support:20})]
}
export const initialInternational=(id,i=0)=>Object.fromEntries(internationalExperiments[id][i].controls.map(c=>[c.key,c.value]))
const samples=(max,fn)=>Array.from({length:81},(_,i)=>fn(i*max/80))
export function solveInternational(kind,p){
 const r={metrics:[],cards:[],flows:[],series:[],points:[],rows:[],headers:[],banks:[],note:''}
 const M=(label,value,unit='')=>r.metrics.push({label,value,unit}),C=(title,body,status='neutral')=>r.cards.push({title,body,status}),S=(label,points)=>r.series.push({label,points})
 const dd=(d,m,ee)=>{const y=(60+d+40*ee+.2*(100+m))/1.2,E=ee+.005*(100+m-y);S('DD 商品市场',samples(160,y=>[y,(y-60-d)/40]));S('AA 资产市场',samples(160,y=>[y,ee+.005*(100+m-y)]));r.points=[[y,E,'均衡']];M('产出 Y',y,'指数');M('当前 E',E,'本币/外币');M('预期 E',ee,'本币/外币');r.audit={y,E,demand:d,tradeEffect:40*(E-1),goodsResidual:y-60-d-40*E,assetResidual:E-ee-.005*(100+m-y)}}
 switch(kind){
 case 'bop':{const a=p.amount,ca=[a,-a,0,a][p.transaction],assets=[0,0,a,a][p.transaction],liabilities=[-a,a,a,0][p.transaction],fa=assets-liabilities;r.headers=['记录','经常账户 CA','金融账户 FA'];r.rows=[['本次交易',ca,fa]];M('CA',ca,'元');M('FA（资产增加−负债增加）',fa,'元');M('恒等式残差 CA−FA',ca-fa,'元');M('对外资产变动',assets,'元');M('对外负债变动',liabilities,'元');const desc=['外商在本行的存款减少：本国对外负债减少，FA增加。出口计CA正项。','外商在本行存款增加：本国对外负债增加，FA减少。进口计CA负项。','企业获得外币存款资产，同时承担同额外债：FA净额为零，CA为零。','居民收到无偿经常转移并增加境外存款：CA与FA同增。'][p.transaction];C('两边都要记',desc);r.note=desc+' 会计恒等式不是每项余额都为零。';break}
 case 'saving':{const ca=p.saving-p.investment;M('经常账户 CA',ca,'万元/年');M('净对外融资需求',Math.max(0,-ca),'万元/年');r.flows=[['国民储蓄',`${p.saving} 万元`,'国内投资与对外净融资']];r.note=ca<0?'国内投资超过储蓄，差额需净对外融资；不能仅凭逆差判定投资质量。':'储蓄不低于国内投资，差额对应对外净贷出；顺差本身不是福利评分。';break}
 case 'invoice':M('本币货款',p.foreign*p.spot,'元');M('外币货款',p.foreign,'外币元');r.flows=[['采购企业',`${p.foreign} 外币元 × ${p.spot}`,'海外供应商']];r.note='同一笔外币货款，E越高本币成本越高；报价变化不是已经扣款。';break
 case 'uip':{const E=p.expected*(1+p.foreignRate/100)/(1+p.domestic/100);M('均衡 E',E,'本币/外币');M('本币预期年回报',p.domestic,'%');M('外币折回本币的预期年回报',((1+p.foreignRate/100)*p.expected/E-1)*100,'%');S('本币回报',samples(2.2,x=>[x,p.domestic]));S('外币折回本币的预期回报',samples(2.2,x=>[Math.max(.1,x),((1+p.foreignRate/100)*p.expected/Math.max(.1,x)-1)*100]));r.points=[[E,p.domestic,'预期收益相等']];r.note='外国利率或预期E提高会提高当前均衡E；未来实际汇率可能不同，较高外国利率不是无风险收益。';break}
 case 'cip':{const F=p.spot*(1+p.domestic/100)/(1+p.foreignRate/100);M('一年远期 F',F,'本币/外币');M('锁定1,000外币付款',F*1000,'本币元');M('未锁定的到期付款',p.future*1000,'本币元');r.flows=[['今天签约',`到期按 F=${F.toFixed(4)}`,'一年后交付1,000外币元']];r.note='锁定成本同时放弃有利汇率变动带来的节省；远期合约不保证比事后即期更便宜。';break}
 case 'monetary-link':{const i=5+.1*(p.income-p.money),E=1.2*(1+p.foreignRate/100)/(1+i/100);M('国内利率',i,'%');M('短期 E',E,'本币/外币');r.flows=[['实际货币余额',`${p.money} → 利率 ${i.toFixed(1)}%`,'外币与本币预期收益比较'],['外汇市场',`均衡 E=${E.toFixed(3)}`,'进口与出口报价']];r.note='保持产出、物价和汇率预期不变时，货币增加压低利率并使本币贬值；这些条件变化时须重新计算。';break}
 case 'overshoot':{const m=Math.log1p(p.shock/100),path=t=>p.flexible?[Math.exp(m),Math.exp(m)]:[Math.exp(m+.5*m*Math.exp(-.2*t)),Math.exp(m*(1-Math.exp(-.2*t)))],now=path(p.time);S('汇率 E',samples(12,t=>[t,path(t)[0]]));S('物价 P',samples(12,t=>[t,path(t)[1]]));r.points=[[p.time,now[0],'观察时点']];M('当前 E',now[0],'指数');M('当前 P',now[1],'指数');M('长期 E、P',Math.exp(m),'指数');r.note=!p.shock?'没有货币冲击，价格和汇率保持在原基准。':p.flexible?'价格立即调整时，本例直接到长期均衡，没有超调。':'资产市场先调整、物价后调整；货币扩张后汇率先超过长期贬值幅度，再逐步回归。';break}
 case 'ppp':M('PPP基准 E',p.domestic/p.foreign,'本币/外币');r.headers=['同一篮子','本地价格','外国价格'];r.rows=[['价格指数（初始均100）',p.domestic,p.foreign]];r.note='这是一价条件下的长期基准；运输、非贸易品和不同篮子都会使实际汇率偏离它。';break
 case 'real-exchange':{const q=p.exchange*p.foreign/p.domestic;M('实际汇率 q',q,'指数');M('外国篮子的本币价格',p.exchange*p.foreign,'指数');M('本地篮子价格',p.domestic,'指数');r.note='E上涨若被本国物价同比上涨抵消，q不变；名义贬值不等于持续的实际竞争力改善。';break}
 case 'ppp-boundary':C('商品条件',['可贸易且无摩擦为一价律提供基准，但仍要比较相同品质商品。','运输和关税形成价格楔子；出现差价未必有套利利润。','理发不能像货物一样跨境运送，本地工资和租金会影响价格。'][p.barrier]);C('生产率线索',p.productivity?'贸易品生产率提高可能经工资传到非贸易品价格，形成实际升值；要核对工资传导和部门差异。':'没有部门生产率信息，不能仅由价格较低推断汇率被低估。');r.note='PPP偏离需要分析具体机制，不能仅凭一件商品价格给货币贴上高估或低估标签。';break
 case 'mf-policy':{const di=p.world-5,Y=p.regime?100+p.g-10*di:p.m+20*di,E=p.regime?1:1+(Y-100-p.g+10*di)/40,m=Y-20*di;S('IS* 商品市场',samples(170,y=>[y,1+(y-100-p.g+10*di)/40]));S('LM* 实际货币市场',[[Y,0],[Y,2.2]]);r.points=[[Y,E,'均衡']];M('产出 Y',Y,'指数');M('汇率 E',E,'本币/外币');M('最终实际货币余额',m,'指数');M('国内利率 i=i*',p.world,'%');r.audit={demand:p.g,tradeEffect:40*(E-1),accommodation:m-p.m,goodsResidual:Y-100-p.g-40*(E-1)+10*di,moneyResidual:Y-m-20*di};r.note=p.regime?`固定E=1要求最终m=${m.toFixed(1)}；计划m=${p.m}不一定能维持。财政改变产出时货币随维持汇率的干预调整。`:'浮动时m决定LM*位置；财政扩张通过本币升值挤出净出口，货币扩张通过贬值增加产出。以上依赖本例的完全资本流动等假设。';break}
 case 'mf-boundary':C('资本条件',p.capital?'资本限制或风险溢价存在时，不能直接令i=i*，需要补充资本流动和风险关系。':'在无风险溢价、静态汇率预期及完全资本流动的简化下，可以令i=i*。',p.capital?'caution':'good');C('产能条件',p.capacity?'固定价格的需求扩张不再自动变成实际产出，需要加入价格或供给反应。':'存在闲置产能与短期价格刚性，需求变化才可按当前简化模型转为产出变化。',p.capacity?'caution':'good');r.note='假设不满足时，应更换或扩展模型，不能把简化结论当成政策永远有效/无效。';break
 case 'ddaa':dd(p.demand,p.money,p.expected);r.note='DD向右反映自主支出增加；AA由货币和汇率预期共同决定。图示为均衡比较，生产不因曲线移动而瞬间完成。';break
 case 'duration':{const d=p.policy?10:0,m=p.policy?0:20,ee=p.permanent?(p.policy?.75:1.2):1;dd(d,m,ee);r.note=p.permanent?(p.policy?'永久财政扩张伴随预期升值，在本校准下当前升值完全挤出净出口，产出仍100。':'永久货币增加改变长期预期，短期贬值幅度超过长期；长期物价调整后产出回100。'):'暂时政策保持远期汇率预期不变，不能照搬永久政策的预期变化。';break}
 case 'jcurve':{const d=p.depreciation/100,fn=t=>100*d*(p.elasticity*(1-Math.exp(-.5*t))-1);S('贸易收支变化',samples(8,t=>[t,fn(t)]));M('刚贬值时贸易收支变化',fn(0),'指数');M('充分调整后的近似变化',100*d*(p.elasticity-1),'指数');M('进口零售价变化',p.depreciation*p.pass/100,'%');r.note=!d?'没有贬值冲击，价格效应与数量效应均为零。':p.elasticity>1?'数量尚未调整时进口账单先变贵；弹性之和大于1时，充分调整后近似净出口改善。':'弹性之和不大于1，全传递的一阶近似下，长期贸易收支不因贬值而改善；J曲线不是必然反转向上。';break}
 case 'intervention':{const fx=100+p.buy,da=100-(p.sterilize?p.buy:0),h=fx+da;r.banks=[{name:'央行（万元）',assets:[['外汇资产',fx],['国内资产',da]],liabilities:[['基础货币',h]],equity:0}];M('基础货币变化',h-200,'万元');M('外汇资产变化',p.buy,'万元');M('国内资产变化',da-100,'万元');r.note=p.sterilize?'冲销抵消基础货币变化。在资产完全替代且预期不变时，仅换资产构成不会改变均衡汇率。':'买入外汇增加基础货币，卖出外汇回收基础货币。所有条目使用同一固定汇率计价。';break}
 case 'defend':{const paid=Math.min(p.reserves,p.outflow),gap=p.outflow-paid;M('实际兑出外汇',paid,'外币万元');M('剩余储备',p.reserves-paid,'外币万元');M('尚未满足需求',gap,'外币万元');C('承诺能否履行',gap?'储备不足，不能把未满足需求记成已支付；需要新融资、调整制度或其他明确措施。':'按当前需求与可用储备，可以完成这次兑出；不保证未来没有压力。',gap?'caution':'good');C('冲销干预条件',p.substitute?'不完全替代时，资产构成可能经风险溢价影响汇率，方向和大小需要进一步证据。':'完全替代且预期不变时，冲销干预无法靠资产构成单独改变均衡汇率。');r.note='储备约束和预期会共同影响危机风险，不能仅凭余额推断危机发生的精确时刻。';break}
 case 'trilemma':{const conflict=p.fixed&&p.open&&p.independent;C('当前组合',`${p.fixed?'固定':'浮动'}汇率；资本${p.open?'自由流动':'有限制'}；货币政策${p.independent?'独立':'受外部利率约束'}。`);C('制度约束',conflict?'三项目标同时选满，严格条件下无法持续兼得；至少放松一项。':'当前未同时追求三项严格目标，但仍需考虑制度执行、储备和可信度。',conflict?'caution':'good');r.note='不可能三角讨论政策自主性的约束，不是国家只能拥有三种离散制度。';break}
 case 'systems':{const data=[['金本位','货币按黄金平价连接；逆差可能伴随黄金外流和国内货币收缩，价格与支出调整有成本。'],['布雷顿森林体系','美元与黄金挂钩，其他货币主要盯住美元；资本管制和可调整平价支持国内政策空间，储备中心具有特殊地位。'],['浮动汇率','不承诺固定平价，汇率可吸收部分冲击；金融风险和政策外溢仍然存在。']][p.system];C(...data);r.note='制度历史解释调整责任如何分配，不意味着某一制度在所有时期都更优。';break}
 case 'coordination':C('当前约束',`${p.domestic?'本地就业接近正常':'本地需求不足、有失业'}；${p.external?'外部融资正常':'对外融资紧张'}。`);C('政策审查',p.response?'调整本外商品需求结构并协调融资与伙伴反应；若有闲置产能，可能兼顾就业，但依赖弹性、成本和执行条件。':'削减支出可能减少进口，却也可能压低本地产出；已有失业时尤其需评估内外目标冲突。');r.note='一地的进口就是另一地的出口；同时收缩可能放大需求不足，协调不等于保证各方没有代价。';break
 case 'oca':C('共同货币的交易收益',p.trade?'密切的跨境交易使减少兑换费用和汇率不确定性的收益更显著。':'交易联系较弱时，减少兑换摩擦的收益相对有限。');C('冲击与调整',p.shock?'一地衰退另一地繁荣，统一利率难同时适合两地，失去独立贬值渠道更有代价。':'冲击较同步，统一货币政策更可能同时符合两地需要。',p.shock?'caution':'good');C('替代调整渠道',`${p.mobility?'就业迁移可缓冲本地失业，但有家庭与迁移成本。':'迁移障碍使失业更难通过跨地就业消化。'}${p.fiscal?'财政支持可分担冲击，需明确筹资和规则。':'没有共同财政支持，不能假设另一地会自动付款。'}`);r.note='这些条件用于比较收益与成本，不给出未经福利权重支持的“加入分数”。经济一体化也可能反过来改变条件。';break
 case 'capital':{const promised=p.mode?p.proceeds/2:10600,paid=p.mode?promised:Math.min(promised,p.proceeds);M('外部投资者所得',paid,'元');M('本地投资者所得',p.proceeds-paid,'元');M('债务未偿金额',p.mode?0:promised-paid,'元');r.flows=[['项目期末现金',`${paid.toLocaleString()} 元`,'外国出资者'],['项目期末现金',`${(p.proceeds-paid).toLocaleString()} 元`,'本地出资者']];r.note=p.mode?'股权按约定比例分享上下行；这不保证外国资金一定改善项目质量。':'债务应付金额固定，但项目资金不足仍可能违约；固定合同不等于固定实际回报。';break}
 case 'bank-funding':{const before=Math.max(0,100-p.liquid-p.rollover),draw=Math.min(p.swap,before);M('互换前付款缺口',before,'外币万元');M('实际互换提款',draw,'外币万元');M('剩余付款缺口',before-draw,'外币万元');C('融资与偿付能力','互换提供所需币种流动性，同时新增归还义务。不能据此抹去坏账或增加净资本。');C('跨境监管','母国和东道国需要共享风险与处置资料；本地存款安全不能只靠另一国监管的存在。');r.note='本币资产多不等于外币到期能付；逐币种、逐期限核对资金，并把新增融资负债保留下来。';break}
 case 'mismatch':{const assets=100000+p.exchange*p.hedge,debt=40000*p.exchange;M('本币计价资产',assets,'元');M('本币计价外债',debt,'元');M('净资产',assets-debt,'元');M('相对 E=1.2 的净值变化',(p.exchange-1.2)*(p.hedge-40000),'元');r.banks=[{name:'独立企业压力测试（元）',assets:[['本币资产',100000],['外币资产折算',p.exchange*p.hedge]],liabilities:[['外币债务折算',debt]],equity:assets-debt}];r.note='外币负债超过外币资产时，贬值提高净负债的本币价值；资产负债币种匹配能缓冲，但不消除其他风险。';break}
 case 'debt-crisis':{const due=60-p.relief,own=20+p.reserves,roll=Math.min(p.rollover,Math.max(0,due-own)),support=Math.min(p.support,Math.max(0,due-own-roll)),gap=Math.max(0,due-own-roll-support);M('本期需偿付',due,'外币万元');M('付款缺口',gap,'外币万元');M('新增借款实际提款',roll+support,'外币万元');M('展期本金仍待偿还',p.relief,'外币万元');C('资金来源','出口40−必要进口20，再加可用储备、获批续借及救助贷款；额度未用部分不记入已借款。');r.note='展期将义务移到未来；救助和续借增加新的偿付义务。缓解本期缺口不自动证明长期债务可持续。';break}
 default:throw Error('unknown_international_experiment')
 }
 return r
}
// Exact story-to-experiment bridge; estimates and alternative histories stay isolated.
export const internationalStoryStates={
 'intl-13':[{transaction:0,amount:1200},{transaction:1,amount:1200},{transaction:2,amount:10000},{}],
 'intl-14':[{spot:1.5}, {},{foreignRate:8},{future:.9}],
 'intl-15':[{money:120},{money:120},{},{flexible:1}],
 'intl-16':[{}, {domestic:150},{exchange:1.5,domestic:150},{barrier:2,productivity:1}],
 mf:[{}, {g:10},{m:120},{regime:1,m:120},{capital:1}],
 'intl-17':[{demand:-12},{expected:1.2},{policy:1,permanent:1},{},{pass:50}],
 'intl-18':[{}, {sterilize:1},{outflow:120},{outflow:120,substitute:1}],
 'intl-19':[{fixed:1,open:1,independent:1},{fixed:1,open:1,independent:0},{system:1},{},{response:1}],
 'intl-20':[{trade:0}, {},{mobility:1},{fiscal:1}],
 'intl-21':[{}, {proceeds:8000},{},{rollover:20,swap:60}],
 'intl-22':[{exchange:1.8},{exchange:1.8,hedge:40000},{rollover:0},{rollover:0,support:20},{rollover:0,relief:20}]
}
export function internationalStoryState(id,beat){const index=internationalExperiments[id].findIndex(t=>t.beats.includes(beat));if(index<0)throw Error('unmapped_story_beat');return {index,params:{...initialInternational(id,index),...internationalStoryStates[id][beat]}}}
