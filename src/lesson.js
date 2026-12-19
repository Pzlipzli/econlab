import { BASE, solve, demandAt, supplyAt } from './model.js'
export const LESSON_MS=5000
export const lessonPhase=i=>i<3?0:i<5?1:2
export function lessonSteps(changed){return changed?[0,1,2,3,4,5]:[0,1,2]}
export function lessonContent(i,m,scenario,lang='zh'){
 const t=(zh,en)=>lang==='zh'?zh:en, f=n=>Number(n.toFixed(1)).toString()
 const qd=demandAt(60,m),qs=supplyAt(60,m),r=solve(m)
 const dc=m.a!==BASE.a||m.b!==BASE.b,sc=m.c!==BASE.c||m.d!==BASE.d
 const bubble=(side,text)=>({side,text})
 const initial=[
 {label:t('需求曲线如何形成','Build the demand curve'),focus:'demand',explanation:t('其他条件不变时，价格越低，消费者愿意且能够购买的数量越多。把不同价格下的需求量连接起来，形成需求曲线。','Holding other conditions fixed, consumers buy more at lower prices. Connecting quantities at different prices forms the demand curve.'),bubbles:[bubble('demand',t('如果价格是 80，我们买 20；降到 40，我们就买 60。价格不同，购买计划也不同。','At a price of 80, we buy 20. At 40, we buy 60. Our buying plans change with the price.'))]},
 {label:t('供给曲线如何形成','Build the supply curve'),focus:'supply',explanation:t('其他条件不变时，较高的价格使企业愿意供应更多。把不同价格下的供给量连接起来，形成供给曲线。','Holding other conditions fixed, firms supply more at higher prices. Connecting these quantities forms the supply curve.'),bubbles:[bubble('supply',t('价格是 40 时，我们供应 20；价格升到 80，就愿意供应 60。','At a price of 40, we supply 20. At 80, we are willing to supply 60.'))]},
 {label:t('找到初始均衡','Find the initial equilibrium'),focus:'both',explanation:t('在交点 E₀，价格为 60、数量为 40。消费者想买的数量恰好等于企业想卖的数量，市场出清。','At E₀, price is 60 and quantity is 40. Buyers and sellers agree on the quantity, so the market clears.'),bubbles:[bubble('demand',t('这个价格下，我们愿意买 40。','At this price, we want to buy 40.')),bubble('supply',t('我们也愿意供应 40，正好对上了。','We want to supply 40 too. Our plans match.'))]},
 ]
 if(i<3)return initial[i]
 if(i===3){
  const focus=dc&&sc?'both':dc?'demand':'supply'
  let cause=t('条件变了，整条曲线随之改变。先比较同一价格下的购买与供应意愿。','Conditions have changed, changing the curves. First compare intentions at the same price.')
  if(scenario==='income')cause=t('正常品假设下，收入提高使消费者在同一价格下愿意买更多；需求曲线右移，供给曲线暂时不变。','For a normal good, higher income raises demand at a given price. Demand shifts right; supply stays unchanged.')
  if(scenario==='cost')cause=t('成本上升使企业供应相同数量时需要更高的价格；供给曲线左上移。','Higher costs require a higher price to supply the same quantity. Supply shifts up and left.')
  if(scenario==='technology')cause=t('技术进步降低成本，企业在同一价格下愿意供应更多；供给曲线右下移。','Better technology lowers costs, so firms supply more at the same price. Supply shifts down and right.')
  const bubbles=[]
  if(dc)bubbles.push(bubble('demand',scenario==='income'?t('收入提高了！还是同样的价格，我们现在愿意买更多。','Our income has risen! At the same price, we now want to buy more.'):t(`购买条件变了。在原价 60 下，我们现在想买 ${f(qd)}。`,`Our buying conditions changed. At the old price of 60, we now want ${f(qd)}.`)))
  if(sc)bubbles.push(bubble('supply',scenario==='cost'?t('生产变贵了。还是原来的价格，我们愿意供应的数量变少了。','Production costs more. At the old price, we are willing to supply less.'):scenario==='technology'?t('生产更有效率了！同样价格下，我们愿意供应更多。','Production is more efficient! At the same price, we can supply more.'):t(`供应条件变了。在原价 60 下，我们现在愿意供应 ${f(qs)}。`,`Our supply conditions changed. At the old price of 60, we now supply ${f(qs)}.`)))
  return{label:t('冲击改变了什么','See what the shock changes'),focus,explanation:cause,bubbles}
 }
 if(i===4)return{label:t('比较原价格下的缺口','Compare the gap at the old price'),focus:'both',explanation:t(`暂时保持价格 60：需求量 ${f(qd)}，供给量 ${f(qs)}。${Math.abs(qd-qs)<.001?'双方相等，没有由缺口产生的价格压力。':qd>qs?`短缺 ${f(qd-qs)}，产生涨价压力。`:`过剩 ${f(qs-qd)}，产生降价压力。`}`,`At the old price of 60, quantity demanded is ${f(qd)} and quantity supplied is ${f(qs)}. ${Math.abs(qd-qs)<.001?'They match, so the gap creates no price pressure.':qd>qs?`The shortage of ${f(qd-qs)} creates upward price pressure.`:`The surplus of ${f(qs-qd)} creates downward price pressure.`}`),bubbles:[bubble('demand',t(`如果价格仍是 60，我们想买 ${f(qd)}。`,`If the price stays at 60, we want ${f(qd)}.`)),bubble('supply',t(`我们愿意供应 ${f(qs)}。${Math.abs(qd-qs)<.001?'双方数量相等。':qd>qs?'想买的比我们想卖的多。':'想卖的比大家想买的多。'}`,`We supply ${f(qs)}. ${Math.abs(qd-qs)<.001?'Our plans match.':qd>qs?'Buyers want more than we supply.':'We supply more than buyers want.'}`))]}
 return{label:t('到达新的均衡点','Reach the new equilibrium'),focus:'both',explanation:t(`新的交点 E₁ 给出价格 ${f(r.p)}、数量 ${f(r.q)}。价格变化使双方沿各自当前曲线调整意愿，直到需求量与供给量相等。`,`The new intersection E₁ gives a price of ${f(r.p)} and quantity of ${f(r.q)}. The price change moves intentions along the current curves until they match.`),bubbles:[bubble('demand',t(`价格变成 ${f(r.p)} 后，我们愿意买 ${f(r.q)}。`,`At the new price of ${f(r.p)}, we want to buy ${f(r.q)}.`)),bubble('supply',t(`这个价格下，我们也愿意供应 ${f(r.q)}，又平衡了。`,`At this price, we also supply ${f(r.q)}. Our plans match again.`))]}
}
