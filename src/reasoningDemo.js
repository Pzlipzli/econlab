// A separate teaching scenario: hypothetical market estimates, no ledger writes.
export const REASONING_VERSION = 'bakery-demand-v1'
const pair = (zh, en) => ({ zh, en })
export const resultOptions = [
 { id:'both-up', label:pair('价格上涨，成交量增加','Price rises; quantity increases') },
 { id:'price-up-quantity-down', label:pair('价格上涨，成交量减少','Price rises; quantity decreases') },
 { id:'price-down-quantity-up', label:pair('价格下降，成交量增加','Price falls; quantity increases') },
 { id:'price-up-quantity-same', label:pair('价格上涨，成交量不变','Price rises; quantity stays the same') },
]
export const chainLabels = [pair('什么发生了变化？','What changed?'),pair('这个变化怎样影响买卖双方？','How does it affect buyers and sellers?'),pair('为什么会得到你选择的结果？','Why does your chosen result follow?')]
export const storyBeats = [
 { speaker:'Maya Taylor', image:'/assets/shop-interior/maya-walk.png', role:pair('Maple Bakery · 店主','Maple Bakery · Owner'), text:pair('Maya 把周末排班表铺在柜台上。广场要办集市，Henry 正等着她决定：明早该准备多少面包。','Maya spreads the weekend rota across the counter. A fair is coming to the square. Henry is waiting to hear how much bread to prepare tomorrow.'), emphasis:pair('','') },
 { speaker:'Henry Walker', image:'/assets/town/actor6.png', role:pair('Maple Bakery · 主面包师','Maple Bakery · Head baker'), text:pair('“平常这个时段，全镇几家店一共卖出大约30份，市价是每份10元。今早问价的人明显多了，许多人愿意按原价预订。”','“On a normal morning, the town’s bakeries sell about 30 portions altogether, at $10 each. More people have been asking today, and many are willing to reserve at the usual price.”'), emphasis:pair('许多人愿意按原价预订','many are willing to reserve at the usual price') },
 { speaker:'Maya Taylor', image:'/assets/shop-interior/maya-walk.png', role:pair('Maple Bakery · 店主','Maple Bakery · Owner'), text:pair('“面粉还是昨天的进价，烤箱也有余量。多烤一些，就得安排额外工时；售价高一些，大家才愿意接下那些加量。”','“Flour still costs what it did yesterday, and the ovens have room. Baking more takes extra staff hours. A higher selling price makes those extra batches worthwhile.”'), emphasis:pair('多烤一些，就得安排额外工时','Baking more takes extra staff hours') },
 { speaker:'Maya Taylor', image:'/assets/shop-interior/maya-walk.png', role:pair('Maple Bakery · 店主','Maple Bakery · Owner'), text:pair('“先看整个面包市场会怎么变，再安排我们这家店的备货。若集市带来了更多顾客，成本和设备都保持原样，新成交价和成交量会怎样？”','“Let’s work out how the whole bread market changes before planning our own stock. If the fair brings more customers while costs and equipment stay as they are, what happens to the new market price and quantity?”'), emphasis:pair('整个面包市场','the whole bread market') },
]

export function solveBread(demand=22,cost=4) {
 if(!Number.isFinite(demand)||demand<22||demand>28||!Number.isFinite(cost)||cost<4||cost>7)throw Error('invalid_parameters')
 const quantity=(demand-cost)/.6,price=cost+.2*quantity
 return {demand,cost,quantity,price,atOldPrice:{price:10,demanded:(demand-10)/.4,supplied:(10-cost)/.2}}
}
export const baselineBread=solveBread(),targetBread=solveBread(28),transferBread=solveBread(22,7)
export const canonicalExplanation=pair(
 '集市带来更多买家 → 同一价格下想买的份数增加，需求曲线右移 → 原价10元时，买家想买45份，卖家愿卖30份 → 价格面临上行压力 → 沿原供给曲线，卖家愿意增加供货；沿新的需求曲线，想买的数量有所回落 → 在12元、40份处重新一致。',
 'The fair brings more buyers → more bread is wanted at each price, shifting demand right → at the old $10 price, buyers want 45 portions while sellers offer 30 → upward pressure on price → sellers offer more along the unchanged supply curve, while quantity demanded falls along the new demand curve → the plans meet at $12 and 40 portions.'
)
export const examples = {
 reversed:{title:pair('选对了，但因果说反了','Right result, reversed reasoning'),selected:'both-up',chain:[pair('集市吸引了更多顾客，面包需求增加。','The fair brings more customers, so demand increases.'),pair('价格上涨会使顾客想买得更多。','A higher price makes customers want to buy more.'),pair('需求和供给曲线一起右移，所以价格与成交量都增加。','Demand and supply both shift right, so price and quantity increase.')]},
 incomplete:{title:pair('结果正确，推理缺了一环','Right result, missing a link'),selected:'both-up',chain:[pair('周末顾客多了，需求增加。','There are more customers at the weekend, so demand increases.'),pair('需求曲线向右移动。','The demand curve moves right.'),pair('按照图形记忆，价格和数量都会增加。','From remembering the graph, price and quantity both increase.')]},
 sound:{title:pair('一条完整的解释','A complete explanation'),selected:'both-up',chain:[pair('集市带来更多顾客，同一价格下想买的面包更多；面粉进价和设备没有变化。','The fair brings more buyers: more bread is wanted at each price. Flour costs and equipment are unchanged.'),pair('原来价格下，想买的数量超过愿卖的数量，价格就会受到向上的压力。','At the old price, the quantity wanted exceeds the quantity offered, putting upward pressure on price.'),pair('价格提高后，面包店沿原供给曲线增加供货，买家沿新的需求曲线减少想买的数量，直到二者相等。因此新价格和总成交量高于原来。','As price rises, bakeries offer more along the original supply curve. Buyers reduce quantity demanded along the new demand curve until the plans meet. The new price and total quantity exceed the baseline.')]},
}
export function exampleAttempt(id,language='zh') {const e=examples[id];if(!e)throw Error('invalid_example');return {selected:e.selected,chain:e.chain.map(p=>p[language])}}
export function isExampleAttempt(attempt,id,language) {const a=exampleAttempt(id,language);return a.selected===attempt.selected&&a.chain.every((s,i)=>s===attempt.chain[i])}
// Author-written previews are only available for their exact, labelled sample answers.
export function previewFeedback(id,language='zh') {
 const en=language==='en',choose=(zh,english)=>en?english:zh
 const result={source:'example',resultCorrect:true,reasoning:id==='sound'?'sound':id==='incomplete'?'incomplete':'needs_revision',summary:'',links:[],nextPrompt:''}
 const make=(step,status,explanation)=>({step,status,explanation})
 if(id==='reversed') {
  result.summary=choose('你选中了正确的方向，但第二步把价格与购买意愿的关系说反了，第三步又加入了题目中没有发生的供给变化。','Your selected direction is correct. Step 2 reverses the price–quantity-demanded relationship, and step 3 adds a supply shift that did not occur.')
  result.links=[make(0,'supported',choose('把集市与新增顾客联系起来，找到了需求变化的来源。','You connect the fair to new buyers and identify the source of the demand change.')),make(1,'incorrect',choose('沿同一条需求曲线，价格越高，想买的数量越少。这里先发生的是顾客增加；涨价是在新需求形成之后出现的。','Along a given demand curve, a higher price lowers quantity demanded. Here the arrival of buyers comes first; the price rise follows the demand shift.')),make(2,'incorrect',choose('原料成本和设备保持不变，供给曲线留在原位。价格提高使卖家沿这条曲线增加供货；“多供货”与“供给曲线右移”需要分开。','Input costs and equipment stay fixed, so the supply curve stays put. A higher price moves sellers along it. Offering more is different from shifting supply right.'))]
  result.nextPrompt=choose('保留第一步。请改写后两步：原价下哪一方想交易得更多？价格变化后，卖家沿哪条曲线作出反应？','Keep step 1. Rewrite the next two: whose planned quantity is larger at the old price, and which curve do sellers move along when price changes?')
 }else if(id==='incomplete') {
  result.summary=choose('你识别出了需求右移，也选对了结果。现在的解释还没说明：价格为什么上升、卖家又为什么愿意多卖。','You identify a rightward demand shift and choose the right result. Your explanation still needs to say why price rises and why sellers offer more.')
  result.links=[make(0,'supported',choose('事件与需求增加相连。','You connect the event to increased demand.')),make(1,'supported',choose('需求右移的方向正确；接下来要比较原价下双方的数量。','The shift direction is correct. Next compare the two planned quantities at the old price.')),make(2,'missing',choose('图形记忆给出了方向，尚未解释中间机制。原价下15份的缺口与卖家的供货反应可以补上这一环。','A remembered graph gives the direction, but not the mechanism. Use the 15-portion gap at the old price and sellers’ supply response to fill this link.'))]
  result.nextPrompt=choose('把第三步展开成“原价下的缺口 → 价格变化 → 买卖双方反应”。','Expand step 3 into “gap at the old price → price response → buyers’ and sellers’ responses.”')
 }else {
  result.summary=choose('结果与机制相互支持：你说明了新增顾客、原价下的缺口，以及买卖双方随价格调整的反应。','Your result is supported by your mechanism: new buyers, a gap at the old price, and both sides’ responses as price changes.')
  result.links=[make(0,'supported',choose('区分了需求变化与保持不变的生产条件。','You distinguish the demand change from unchanged production conditions.')),make(1,'supported',choose('从原价下的数量缺口解释了价格上行压力。','You explain upward price pressure using the gap at the old price.')),make(2,'supported',choose('明确说明了沿原供给曲线和沿新需求曲线的反应。','You explain movement along the original supply curve and the new demand curve.'))]
  result.nextPrompt=choose('换一个事件再独立判断：顾客没有增加，面粉变贵，结果会有什么不同？','Now reason independently about a different event: no extra buyers, but flour becomes more expensive. What changes?')
 }
 return result
}
