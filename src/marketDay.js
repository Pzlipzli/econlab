import {solveBread} from './reasoningDemo.js'

// Use the same two equilibria on both sides of each scene transition.
// At a fixed price 15 additional portions move inverse demand up by 0.4 × 15.
const extraOrders=15
const previousBox=40, newBox=52, portionsPerBox=10
const extraCost=(newBox-previousBox)/portionsPerBox
const fairDemand=22+.4*extraOrders
export const marketDayEnglish={}
export const marketDayEmphasis={}
function phrase(zh,en){marketDayEnglish[zh]=en;return zh}
function line(speaker,zh,en,highlight){
 const text=phrase(zh,en)
 if(highlight)marketDayEmphasis[text]=[phrase(...highlight)]
 return {speaker,text}
}
const delivery={from:'Maple Bakery',to:'Main Street Market',kind:'inventory',value:newBox,cost:40,label:phrase('一箱烘焙原料','One box of baking ingredients')}
export const marketDay={
 id:'market-day',hero:'Maya',
 title:phrase('集市前的备货单','Before the fair opens'),
 goal:phrase('明早广场有集市。和 Henry 商量备货，再去杂货店取一箱原料。','The fair opens tomorrow morning. Plan the bake with Henry, then pick up a box of ingredients at the market.'),
 bridge:phrase('明早开炉前，记得把新进价告诉 Henry。','Remember to tell Henry about the new price before the ovens go on.'),
 steps:[
  {id:'fair',place:'bakery',at:510,time:phrase('周五早上','Friday morning'),
   title:phrase('和 Henry 商量明早烤多少面包','Plan tomorrow’s bake with Henry'),
   lines:[
    line('Henry Walker','Maya，明天的集市又多了两排摊位。光是来问早餐的摊主，就快把我这张纸写满了。','Maya, the fair has two more rows of stalls. The list of vendors asking about breakfast nearly fills this page.'),
    line('Maya','平常一份卖 10 元，镇上几家面包店一早能卖出 30 份。要是还卖这个价呢？','At $10 a portion, the bakeries in town usually sell 30 in a morning. What if the price stays the same?'),
    line('Henry Walker','我问过另外几家了。照原价算，大家一共想多买 15 份。烤箱倒是有空，就是加一炉得多付工钱。','At the usual price, buyers want 15 more portions in all. We have oven space, but another batch means extra wages.',['照原价算，大家一共想多买 15 份','At the usual price, buyers want 15 more portions in all'])
   ],
   documents:[{title:phrase('Henry 的便签','Henry’s note'),body:phrase('全镇平常一早卖 30 份，每份 10 元。明早按原价有 45 份意向。','Town sales usually total 30 portions at $10 each. At the same price, buyers want 45 tomorrow.')}],
   preparation:phrase('先沿用平常的原料价格和排班条件。','Use the usual ingredient costs and staffing conditions for now.'),
   question:phrase('集市带来更多顾客，镇上的面包价格和销量会怎么变？','More shoppers are coming to the fair. What happens to bread prices and sales across town?'),
   control:phrase('原价下新增的需求量','Extra portions wanted at the usual price'),
   max:extraOrders,increment:1,
   answer:phrase('价格上涨，销量增加','Price rises and sales increase'),
   reason:phrase('集市带来的顾客让原价下的面包不够卖。价格上涨后，多烤一炉也划算了，销量跟着增加。','At the same price, people want more bread. The shortage pushes up the price, making extra batches worthwhile.'),
   result:phrase('需求增加 → 原价下供不应求 → 价格上升，店家多烤，销量增加。','Demand increases → a shortage at the old price → prices rise, bakeries bake more and sales increase.'),
   after:phrase('我去找 George 拿原料，顺便问问这批的进价。','I’ll pick up the ingredients from George and check the price of this batch.')},
  {id:'ingredients',place:'market',at:565,time:phrase('周五上午','Later on Friday morning'),
   title:phrase('去杂货店找 George 取原料','Collect the ingredients from George at the market'),
   lines:[
    line('George Lee','Maya，你订的那箱在柜台旁。黄油涨价了，这箱原来 40 元，今天得收 52 元。','Maya, your box is by the counter. Butter’s gone up. The box used to cost $40. Today it’s $52.'),
    line('Maya','一箱正好做十份。这样算下来，每份得多花 1.2 元。别的店也是这个价吗？','One box makes ten portions. That adds $1.20 to each portion. Are the other bakeries paying the same?',['每份得多花 1.2 元','That adds $1.20 to each portion']),
    line('George Lee','都是这个价。刚才隔壁面包店的人还在这儿，拿着明天的备货单算了好一会儿。','Same for everyone. The baker from next door was here a minute ago, going over tomorrow’s order for ages.')
   ],
   documents:[{title:phrase('原料价签','Ingredient price tag'),body:phrase('每箱 40 → 52 元，可做 10 份。集市照常举办。','One box makes 10 portions and now costs $52 instead of $40. The fair is still on.')}],
   preparation:phrase('顾客和刚才一样多，只改原料成本。','Keep the fair crowd the same. Only ingredient costs change.'),
   question:phrase('原料涨价了，和刚才的估计相比，面包价格和销量会怎么变？','The fair is still on. How do higher costs change the price and sales you just estimated?'),
   control:phrase('每份多花的原料费','Extra ingredient cost per portion'),
   max:extraCost,increment:.1,
   answer:phrase('价格再涨，销量回落','Price rises further and sales fall'),
   reason:phrase('成本涨了，按每份 12 元卖，店家愿意烤的面包就少了。面包不够卖，价格上涨，一些顾客便少买了。','Each portion costs more to make. At the previous price, bakeries offer less. The price rises, so some customers buy less.'),
   result:phrase('原料变贵 → 同价下供货减少 → 价格更高，销量比刚才的估计少。','Higher ingredient costs → fewer portions offered at the same price → a higher price and fewer sales than first estimated.'),
   after:phrase('52 元，给你。我回去和 Henry 改一下明早的备货单。','Here’s the $52. I’ll go over the order with Henry.'),
   payments:[delivery]}
 ]
}
export function marketPoint(step,amount=0){
 if(!Number.isFinite(amount)||amount<0||amount>step.max)throw Error('Experiment outside the current task')
 if(step.id!=='fair'&&step.id!=='ingredients')throw Error('Unknown market experiment')
 const {demand,cost,price,quantity}=step.id==='fair'?solveBread(22+.4*amount,4):solveBread(fairDemand,4+amount)
 return {demand,cost,price,quantity}
}
export const signLabel=direction=>direction>0?'↑':direction<0?'↓':'→'
export function predictionLabel(guess){
 return '价格 '+signLabel(guess.price)+' · 销量 '+signLabel(guess.quantity)
}
for(const price of [-1,0,1])for(const quantity of [-1,0,1]){
 phrase(predictionLabel({price,quantity}),'Price '+signLabel(price)+' · Sales '+signLabel(quantity))
}
export function predictionEvent(step,guess){
 if(![guess.price,guess.quantity].every(v=>[-1,0,1].includes(v)))throw Error('Missing prediction')
 return {id:'market-day-'+step.id,title:step.title,result:step.result,choice:predictionLabel(guess),payments:step.payments||[]}
}
