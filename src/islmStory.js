// Both demos read the same authored town events. Only presentation-only wording
// is adapted here: the theatre has narration/cards instead of account windows.
import {gameChapters} from './bankGame.js'
import {equipmentLoanPrincipal,bondPrices,quotedBond} from './marketQuotes.js'
import {stageCast} from './townModel.js'
export const project={principal:equipmentLoanPrincipal,receipts:10550,before:.05,after:.06}
export const oven={principal:equipmentLoanPrincipal,receipts:10450,before:.05,after:.04}
export const payoff=(rate,p=project)=>p.receipts-p.principal*(1+rate)
export const bondPrice=rate=>rate===.06?bondPrices.fiscal:rate===.04?bondPrices.monetary:bondPrices.intro
const fmt=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n)
// A curated projection of the town timeline, not a second simulated world.
// Each beat points back to its original event. Omitted activity still happened;
// it simply does not advance this lesson's causal argument.
const beat=(sourceIndex,zh,en,options={})=>({sourceIndex,zh,en,...options})
export const learningEdit={
intro:[
 beat(0,'小镇上，面包店、维修店和银行每天照常营业。我们跟着 Alice，看看两笔设备贷款。','The bakery, repair shop and bank go about their usual business. Follow Alice as she considers two equipment loans.',{narrator:true}),
 beat(1,'手头的钱，有些要留着随时付款，有些可以买债券赚利息。现在的年利率是 5%。','Some money stays available for payments; some can buy bonds for a return. The current annual interest rate is 5%.'),
 beat(8,'平常，店铺按预计的订单安排生产，卖出的数量也大致符合预期。大家花出去的钱，又成为别人的收入。','Normally, firms produce for expected orders and sales broadly match their plans. One person’s spending becomes someone else’s income.',{narrator:true}),
 beat(11),beat(12),beat(13,undefined,undefined,{card:'maya'}),beat(14),beat(15),
 beat(16),beat(17,undefined,undefined,{card:'noah'}),beat(18),beat(19),beat(20),
 beat(21,'同样是 5% 的利率，Maya 暂缓买烤箱，Noah 愿意添设备。接下来，我们从这个共同起点，分别看看两种变化。','At the same 5% rate, Maya waits while Noah plans to invest. From this shared starting point, let’s explore two different changes.',{narrator:true})
],
fiscal:[
 beat(0,'政府增加早餐采购，Maya 的店多拿到 500 元订单。央行保持货币供给不变。','The government increases breakfast purchases. Maya’s bakery gets an extra ¥500 order. The monetary supply stays unchanged.',{narrator:true}),
 beat(1,'面包交付了，500 元采购款进入面包店账户。政府用已有的钱付款。','The bread is delivered and ¥500 reaches the bakery’s account. The government pays from its existing funds.',{narrator:true,animate:true}),
 beat(2,undefined,undefined,{animate:true}),beat(3,undefined,undefined,{animate:true}),
 beat(4,'政府多买面包，Eric 多挣了工资。他花出去的修车费，又成了维修店的收入。','More government bread purchases bring Eric extra wages. His repair spending then becomes revenue for the repair shop.',{narrator:true}),
 beat(5,'Alice，我想卖掉自己的一些债券，拿钱帮店里周转。','Alice, I’d like to sell some of my own bonds to help fund the bakery.'),
 beat(6,'小镇上的交易多了，大家更想留着能付款的钱。货币供给没变，少买、卖出债券的人多了，债券价格便下降。','More transactions make people want more payment money. With the money supply unchanged, people buy fewer bonds or sell them, pushing bond prices down.',{narrator:true}),
 beat(7,'同一份一年后收到 105 元的债券，现在价格是 99.06 元。买得更便宜，收益率就更高，约为 6%。','A bond paying ¥105 in one year now costs ¥99.06. The lower purchase price means a higher yield, about 6%.',{narrator:true,card:'bond'}),
 beat(11),beat(12),beat(13),
 beat(14,'政府采购增加了收入，但利率上升也让 Noah 放弃了设备项目。其他条件不变，产出增加会被部分投资减少所抵消，这就是投资挤出。','Government purchases increase income, but higher rates make Noah abandon his equipment project. Other things equal, reduced investment partly offsets the output gain: crowding out.',{narrator:true})
],
monetary:[
 beat(0,'这次，央行买入已有债券，向市场投放货币。政府采购保持不变。','This time, the central bank buys existing bonds and injects money. Government purchases stay unchanged.',{narrator:true}),
 beat(1,'Maya 卖出了个人持有的债券，付款账户里的钱增加了。央行向小镇其他债券持有人也支付了款项。','Maya sells personally owned bonds and receives money in her payment account. The central bank also pays other bondholders across town.',{narrator:true}),
 beat(7,'市场上可用的钱多了，人们增加债券购买。同一份一年后收到 105 元的债券，价格涨到 100.96 元，收益率降到约 4%。','With more money available, people buy more bonds. A bond paying ¥105 in a year rises to ¥100.96, bringing its yield down to about 4%.',{narrator:true,card:'bond'}),
 beat(9),beat(10),beat(11),
 beat(12,'资料带齐了，烤箱单独融资。','Here are the documents. Let’s finance the oven separately.'),
 beat(13),beat(14,undefined,undefined,{animate:true}),
 beat(15,'面包店买烤箱的钱，成为设备商的收入。这笔新增设备投资，是利率降低以后才决定做的。','The bakery’s oven purchase becomes the supplier’s revenue. This new investment was chosen because borrowing costs fell.',{narrator:true}),
 beat(19,'Noah 原来就愿意添设备，Maya 则刚刚改变决定。不能把两人的投资都算成降息新带来的。','Noah already wanted equipment; Maya has only now changed her decision. We should not count both investments as newly induced by the rate cut.',{narrator:true}),
 beat(22,'新增投资带来生产和收入。更多交易又让人们需要更多付款的钱，抵消一部分利率下降。其他条件不变，小镇向产出更高、利率更低的新均衡调整。','New investment raises production and income. More transactions also raise money demand, partly offsetting the rate decline. Other things equal, the town adjusts toward higher output and lower interest.',{narrator:true})
]}
const titles={intro:['两笔贷款，两个选择','Two loans, two choices'],fiscal:['一笔订单怎样传下去','How an order travels through town'],monetary:['利率变了，决定也变了','A lower rate, a different decision']}
export const storyCards={}
export const chapters=Object.fromEntries(Object.entries(learningEdit).map(([key,edit])=>{
 let cast=[],scene='',previous=-1
 const lines=edit.map(b=>{
 const l=gameChapters[key][b.sourceIndex]
 const cut=scene!==l.scene||gameChapters[key].slice(previous+1,b.sourceIndex).some(x=>x.scene!==l.scene)
 if(cut)cast=[]
 scene=l.scene;previous=b.sourceIndex;cast=[...new Set([...cast,...stageCast(l)])]
 const offstage=!cast.includes(l.speaker),who=b.narrator||offstage?'旁白':l.speaker
 let zh=b.zh??l.zh,en=b.en??l.en
 if(offstage&&l.channel==='phone'){zh='Alice（电话）：'+zh;en='Alice (on the phone): '+en}
 const prop=`${key}-${b.sourceIndex}`
 if(b.card==='bond'){const q=quotedBond(key);storyCards[prop]=[`价格 ¥${fmt(q.price)} → 到期 ¥105`,`Price ¥${fmt(q.price)} → maturity ¥105`,`一年收益率约 ${(q.rate*100).toFixed(2)}%`,`Annual yield ≈ ${(q.rate*100).toFixed(2)}%`]}
 if(b.card==='maya'||b.card==='noah'){const p=b.card==='maya'?oven:project;storyCards[prop]=[`借款 ¥${fmt(p.principal)}`,`Loan ¥${fmt(p.principal)}`,`一年后净回款 ¥${fmt(p.receipts)}`,`Net proceeds after one year ¥${fmt(p.receipts)}`]}
 // Only salient, actually settled payments animate. The narrative never posts
 // an invented transaction or treats an omitted transaction as cancelled.
 return {scene:l.scene,cast:[...cast],who,zh,en,event:l.event,payment:b.animate?l.payment:null,prop:storyCards[prop]?prop:'',sourceChapter:key,sourceIndex:b.sourceIndex,channel:l.channel}
 })
 return [key==='intro'?'background':key,{zh:titles[key][0],en:titles[key][1],lines}]
}))
export const story=chapters.background.lines
