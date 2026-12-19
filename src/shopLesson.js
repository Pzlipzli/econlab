import {CAST,CUSTOMERS,PRODUCERS,SHOP_FORMS,shopChanged,shopDemand,shopSupply,shopSolve,personalDemand,personalSupply,isProducer,sf} from './shopModel.js'
export function shopStages(changed,lang='zh'){
 const zh=[changed?'冲击与曲线移动':'个人需求','消费者需求加总','生产者供给加总',changed?'达到新均衡':'市场均衡']
 const en=[changed?'Shock and curve shift':'Individual demand','Aggregate consumer demand','Aggregate producer supply',changed?'Reach the new equilibrium':'Market equilibrium']
 return lang==='zh'?zh:en
}
export function shopShockReason(m,form,scenario,lang='zh'){
 const t=(zh,en)=>lang==='zh'?zh:en,b=SHOP_FORMS[form].base,parts=[]
 if(scenario==='income')return t('收入提高，面包在这里是正常品。相同价格下，消费者愿意且能够购买更多，所以需求曲线向右移动；供给曲线不变。','Income rises and bread is a normal good here. Consumers are willing and able to buy more at the same price, so demand shifts right; supply is unchanged.')
 if(scenario==='cost')return t('面粉等投入成本上升。相同价格下，两家店愿意生产和供应更少，所以供给曲线向左移动；需求曲线不变。','Input costs such as flour prices rise. Both bakeries are willing to produce and supply less at the same price, so supply shifts left; demand is unchanged.')
 if(scenario==='technology')return t('烘焙技术改善。相同价格下，两家店愿意生产和供应更多，所以供给曲线向右移动；需求曲线不变。','Baking technology improves. Both bakeries are willing to produce and supply more at the same price, so supply shifts right; demand is unchanged.')
 for(const side of ['demand','supply']){
  const demand=side==='demand',level=demand?'a':'c',response=demand?'b':'d',fn=demand?shopDemand:shopSupply
  if(m[level]===b[level]&&m[response]===b[response])continue
  const old=fn(6,b,form),next=fn(6,m,form),more=next>old,flat=Math.abs(next-old)<1e-8
  if(m[response]!==b[response])parts.push(t(`${demand?'需求':'供给'}的价格响应参数改变，曲线形状随之改变，不能一概称为平行移动。在原价 6 下，计划量${flat?'不变':more?'增加':'减少'}。`,`${demand?'Demand':'Supply'} responsiveness changes, reshaping the curve rather than necessarily shifting it in parallel. At the original price 6, planned quantity ${flat?'is unchanged':more?'increases':'decreases'}.`))
  else parts.push(t(`${demand?'需求条件':'生产条件'}改变。相同价格下，${demand?'消费者愿意且能够购买':'生产者愿意供应'}${more?'更多':'更少'}，所以${demand?'需求':'供给'}曲线向${more?'右':'左'}移动。`,`${demand?'Demand':'Production'} conditions change. At the same price, ${demand?'consumers are willing and able to buy':'producers are willing to supply'} ${more?'more':'less'}, so ${side} shifts ${more?'right':'left'}.`))
 }
 return parts.join(' ')
}
export function shopNarration({m,form,stage,actor,price,scenario,lang='zh'}){
 const t=(zh,en)=>lang==='zh'?zh:en,changed=shopChanged(m,form),base=SHOP_FORMS[form].base,r=shopSolve(m,form)
 const who=CAST.find(a=>a.id===actor),producer=isProducer(actor),consumer=who?.role==='consumer'
 const qd=shopDemand(price,m,form),qs=shopSupply(price,m,form)
 const qty=producer?personalSupply(actor,price,m,form):consumer?personalDemand(actor,price,m,form):actor==='supply'?qs:qd
 const speaker=who?`${who.name}${producer?' · '+who.shop:''}`:t('商场观察','Market observation')
 if(stage===3){
  const prefix=t(`${changed?'新':'当前'}交点处，面包的均衡价格为 ${sf(r.p)}，均衡数量为 ${sf(r.q)} 份 / 日。`,`At the ${changed?'new':'current'} intersection, the equilibrium price of bread is ${sf(r.p)} and equilibrium quantity is ${sf(r.q)} loaves per day.`)
  const detail=producer?t(`我的 ${who.shop} 计划供应 ${sf(personalSupply(actor,r.p,m,form))} 份；两家店的供给量相加，与消费者的总需求量相等。`,`My ${who.shop} plans to supply ${sf(personalSupply(actor,r.p,m,form))} loaves. The two bakeries' quantities add up to total demand.`):consumer?t(`按我的需求函数，我计划购买 ${sf(personalDemand(actor,r.p,m,form))} 份。`,`My demand function gives a planned purchase of ${sf(personalDemand(actor,r.p,m,form))} loaves.`):t('三个消费者的需求量合计，等于 Olivia 和 James 两家店的供给量合计。','The three consumers’ total quantity demanded equals the combined supply of Olivia’s and James’s bakeries.')
  return{speaker,text:prefix+' '+detail}
 }
 if(changed&&stage===0)return{speaker,text:shopShockReason(m,form,scenario,lang)}
 if(stage===1){
  const sum=CUSTOMERS.map(p=>`${p.name} ${sf(personalDemand(p.id,price,m,form))}`).join(' + ')
  return{speaker,text:t(`${consumer?`我计划购买 ${sf(qty)} 份。`:''}在同一价格 P=${sf(price)} 下，${sum} = ${sf(qd)} 份。把三个人的需求量横向相加，就得到市场需求量；相加的是数量，不是价格。`,`${consumer?`I plan to buy ${sf(qty)} loaves. `:''}At the same price P=${sf(price)}, ${sum} = ${sf(qd)} loaves. Adding individual quantities horizontally gives market demand; we add quantities, not prices.`)}
 }
 if(stage===2){
  const sum=PRODUCERS.map(p=>`${p.name} ${sf(personalSupply(p.id,price,m,form))}`).join(' + ')
  const gap=qd-qs,pressure=gap>1e-8?t(`计划需求比供给多 ${sf(gap)} 份，形成短缺。`,`Planned demand exceeds supply by ${sf(gap)} loaves: a shortage.`):gap< -1e-8?t(`计划供给比需求多 ${sf(-gap)} 份，形成过剩。`,`Planned supply exceeds demand by ${sf(-gap)} loaves: a surplus.`):t('供需计划相等。','Supply and demand plans match.')
  return{speaker,text:t(`在${changed?'原来的':'同一个'}价格 P=${sf(price)} 下，${sum} = ${sf(qs)} 份。两家店的供给量横向相加，就是市场供给量；消费者合计想买 ${sf(qd)} 份。${pressure}`,`At ${changed?'the original':'the same'} price P=${sf(price)}, ${sum} = ${sf(qs)} loaves. The two bakeries' quantities sum horizontally to market supply; consumers want ${sf(qd)} loaves. ${pressure}`)}
 }
 if(producer)return{speaker,text:t(`在价格 ${sf(price)} 下，我的 ${who.shop} 计划供应 ${sf(qty)} 份面包。Olivia 和 James 各自按供给函数安排生产，两家店都是价格接受者。`,`At price ${sf(price)}, my ${who.shop} plans to supply ${sf(qty)} loaves. Olivia and James each follow their supply function; both are price takers.`)}
 return{speaker,text:t(`今天面包价格是 ${sf(price)}。按${consumer?'我':'市场'}的需求函数，计划购买 ${sf(qty)} 份。价格下降时，消费者愿意且能够购买更多。`,`Bread is ${sf(price)} today. ${consumer?'My':'Market'} demand gives a planned purchase of ${sf(qty)} loaves. At lower prices, consumers are willing and able to buy more.`)}
}
export function shopTheory(m,form,scenario,lang='zh'){
 const t=(zh,en)=>lang==='zh'?zh:en,changed=shopChanged(m,form),base=shopSolve(SHOP_FORMS[form].base,form),r=shopSolve(m,form)
 const qd=shopDemand(base.p,m,form),qs=shopSupply(base.p,m,form)
 return[
  {title:changed?t('冲击：方向与原因','Shock: direction and reason'):t('个人需求：其他条件不变','Individual demand: other things equal'),text:changed?shopShockReason(m,form,scenario,lang):t('需求曲线描述每个价格下愿意且能够购买的数量。只改变面包自身价格，是沿需求曲线移动。','A demand curve gives quantity willing and able to be bought at each price. A change in bread’s own price moves along the curve.')},
  {title:t('需求：同价水平加总','Demand: horizontal sum'),text:t(`固定${changed?'原来的':'同一个'}价格，把 Eric、Maya、Noah 的需求量相加：Qᴰ=qᴱ+qᴹ+qᴺ。加总数量而不是价格。${changed?`原价 ${sf(base.p)} 下，总需求量为 ${sf(qd)}。`:''}`,`Hold ${changed?'the original':'the same'} price and add Eric’s, Maya’s and Noah’s quantities: Qᴰ=qᴱ+qᴹ+qᴺ. Add quantities, not prices.${changed?` At the original price ${sf(base.p)}, total demand is ${sf(qd)}.`:''}`)},
  {title:t('供给：两家店水平加总','Supply: add both bakeries'),text:t(`同一价格下，Qˢ=qˢᴼ+qˢᴶ。Olivia 的 Maple Bakery 与 James 的 Cedar Bread 都是价格接受者。${changed?`原价 ${sf(base.p)} 下，Qᴰ−Qˢ=${sf(qd-qs)}；正数为短缺，负数为过剩。`:'这里加总的是供给量，投入—产出的生产函数是另一概念。'}`,`At the same price, Qˢ=qˢᴼ+qˢᴶ. Olivia’s Maple Bakery and James’s Cedar Bread are price takers. ${changed?`At the original price ${sf(base.p)}, Qᴰ−Qˢ=${sf(qd-qs)}: positive means shortage, negative means surplus.`:'We aggregate quantities supplied, not input–output production functions.'}`)},
  {title:changed?t('新交点：达到新均衡','New intersection: equilibrium'):t('交点：供需计划一致','Intersection: plans agree'),text:t(`${changed?'新':'当前'}交点满足 Qᴰ=Qˢ，均衡价格为 ${sf(r.p)}，均衡数量为 ${sf(r.q)}。${changed?`原均衡为 P=${sf(base.p)}、Q=${sf(base.q)}。曲线移动与随后沿曲线的价格调整需区分。`:'均衡同时匹配三名消费者和两家生产者的计划。'}`,`The ${changed?'new':'current'} intersection satisfies Qᴰ=Qˢ: equilibrium price ${sf(r.p)}, quantity ${sf(r.q)}. ${changed?`The original equilibrium is P=${sf(base.p)}, Q=${sf(base.q)}. Distinguish a curve shift from subsequent movement along the curves.`:'Equilibrium matches the plans of three consumers and two producers.'}`)}
 ]
}
