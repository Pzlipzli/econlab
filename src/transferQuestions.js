// In-app practice only. Each item changes the setting or the assumption.
// Each wrong option has its own diagnosis. The correct option uses the common reasoning.
export const transferEnglish={}
function pair(zh,en){
 transferEnglish[zh]=en
 return {zh,en}
}
export function practice(id,source,question,options,answer,why){
 const micro=id.startsWith('micro-')
 return {id,source:pair(...source),q:pair(...question),answer,why:pair(...why),
  ...(micro?{book:'平狄克、鲁宾费尔德《微观经济学》第9版'}:{}),
  options:options.map(([zh,en])=>pair(zh,en)),
  pitfalls:options.map((row,i)=>pair(...(i===answer?why:row.slice(2))))
 }
}
const cournot=['第 12.2 节，习题 3、6 的变式','Section 12.2, adapted from exercises 3 and 6']
const game=['第 12.4 节，单次博弈的应用','Section 12.4, application to a one-shot game']
export const strategyQuiz=[
 practice('micro-strategy-q0',cournot,
  ['两家水厂同时报产量。乙多供水后，甲按原产量卖出的水价下降了。要找到甲对乙新产量的最佳反应，该比较什么？','Two suppliers choose water quantities simultaneously. If B supplies more, the price A gets for its old quantity falls. How should A find its best response to B’s new quantity?'],[
   ['让两家一起调量，比较合计利润','Vary both quantities and compare joint profit','合计利润没有给出甲自己的激励。','Joint profit does not measure A’s incentive.'],
   ['固定乙的新产量，比较甲各产量下的利润','Fix B’s new quantity and compare A’s profits across quantities'],
   ['固定原来的售价，比较甲的利润','Hold the old price fixed and compare A’s profits','甲改变供水量也会改变市场价格。','A’s own output affects the market price.'],
   ['固定甲的产量，看乙愿不愿意再改','Fix A’s quantity and check whether B would change again','这样检验的是乙的最佳反应。','That checks B’s best response.']
  ],1,['甲每试一个产量，都要按新的总供水量确定价格，再扣除自己的成本。','For each choice by A, use the price implied by total supply and subtract A’s costs.']),
 practice('micro-strategy-q1',cournot,
  ['两家印厂各接 12 批订单。对方接 12 批时，甲的唯一最佳选择是 12 批，乙的是 9 批。能判定什么？','Two printers each accept 12 batches. Against 12, A’s unique best reply is 12 and B’s is 9. What follows?'],[
   ['各接 12 批是均衡，因为甲不想改','12 each is an equilibrium because A is satisfied','只检验甲会漏掉乙的获利机会。','Checking A alone misses B’s opportunity.'],
   ['甲 12、乙 9 必定是均衡','A at 12 and B at 9 must be an equilibrium','还不知道乙改到 9 后甲如何反应。','A’s best response to 9 is unknown.'],
   ['两家一起减到 9 批一定更好','Both must gain if both cut back to 9','乙单独减产的收益不能说明双方减产的结果。','A unilateral cut tells us little about a joint cut.'],
   ['各接 12 批不是均衡，乙单独减量能多赚','12 each fails the equilibrium test because B can gain by cutting alone']
  ],3,['一个有利的单方变动就能推翻原方案。确认新均衡还得重新检查两家。','One profitable unilateral change rules out the old plan. Check both firms again for any new plan.']),
 practice('micro-strategy-q2',cournot,
  ['两个采石场各产 8 吨时互为最佳反应，各赚 64。一起减到 6 吨各赚 72，仅一家减到 6 吨时它赚 60。为什么各产 8 吨能维持？','Two quarries are mutual best responders at 8 tons each, earning 64 each. At 6 each they earn 72 each. A quarry cutting to 6 alone earns 60. Why can 8 each persist?'],[
   ['减产要双方配合才增利，单独减产反而亏掉 4','A joint cut pays, but cutting alone costs 4'],
   ['一起减产能增利，所以单独减产也能','A joint gain makes a unilateral cut profitable','单独减量时对方仍然供应 8 吨。','The rival still supplies 8 after a unilateral cut.'],
   ['各产 8 吨时合计利润最高','The joint profit peaks at 8 each','各产 6 吨的合计利润已经更高。','Joint profit is higher at 6 each.'],
   ['市场价只受另一家的产量影响','Only the rival’s output affects price','两家的产量都计入市场总供给。','Both firms contribute to total supply.']
  ],0,['看单方激励时要比较 60 和 64。72 和 64 比较的是两家一起行动的结果。','Compare 60 with 64 for a unilateral change. Comparing 72 with 64 evaluates a joint move.']),
 practice('micro-strategy-q3',cournot,
  ['两家冰厂同时决定产量，需求和乙的成本不变，只有甲的单位成本上升。双方仍生产，需求线向下倾斜且为直线。新的古诺均衡会怎样？','Two ice plants choose quantities simultaneously. Only A’s constant unit cost rises. Demand is linear and downward sloping. Both plants stay active. What happens in the new Cournot equilibrium?'],[
   ['甲减产，乙不变','A cuts and B stays put','这只看到了固定乙时甲的反应。','That stops at A’s response holding B fixed.'],
   ['两家都减产','Both cut output','乙的成本没变，甲减产给乙留下了市场。','B’s costs are unchanged and A leaves it more room.'],
   ['甲减产，乙增产','A cuts and B expands'],
   ['甲增产，乙减产','A expands and B cuts','成本上升使甲在同样的对手产量下更愿意减产。','Higher cost reduces A’s best reply for a given rival quantity.']
  ],2,['甲的最佳反应向低产量移动。乙面对更少的竞争供给，最佳产量上升。','A’s best reply shifts toward lower quantities. B responds to less competing output by producing more.']),
 practice('micro-strategy-q4',game,
  ['两家影院同时决定是否加午夜场。都不开各赚 90，只有一家开时它赚 110、另一家赚 75，都开各赚 65。哪些是纯策略纳什均衡？','Two cinemas decide simultaneously whether to add a midnight show. If neither opens, each earns 90. A sole opener earns 110 and the other earns 75. If both open, each earns 65. Which pure equilibria exist?'],[
   ['两家都加场','Both open','对方加场时自己不开能从 65 提高到 75。','Against an open rival, closing raises profit from 65 to 75.'],
   ['恰好一家加场，哪一家都可以','Exactly one opens, either cinema'],
   ['两家都不加场','Neither opens','对方不开时自己单独加场能赚 110。','Opening alone yields 110 against a closed rival.'],
   ['两家做相同选择的两种组合','Both outcomes with matching decisions','在两个对称组合里都有单方改选的动机。','Both symmetric outcomes invite a unilateral switch.']
  ],1,['影院选的是开或不开。固定对手时，110 高于 90，75 高于 65，因此两家都想与对方选得不同。','Each cinema chooses whether to open. With the rival fixed, 110 beats 90 and 75 beats 65. Each wants the opposite action to its rival.'])
]

const capital=['第 8.1 节，资本积累与稳态的应用','Section 8.1, capital accumulation and the steady state']
export const solowQuiz=[
 practice('solow-maintain',capital,
  ['一座港口多年保持人均产出不变，每年仍有新吊车投入使用。工人数量和技术不变，产出随资本增加而增加。哪种解释成立？','Output per worker at a port has stayed constant for years despite annual purchases of cranes. Labor and technology are fixed and output rises with capital. Which explanation fits?'],[
   ['稳态意味着总投资为零','Steady state requires zero gross investment','购置新设备就是正的总投资。','Purchases are positive gross investment.'],
   ['新增吊车使资本不断增加，只是边际产量递减','Capital keeps rising but marginal returns diminish','边际产量递减时新增资本仍有正产出。','Diminishing returns still allow positive output gains.'],
   ['每年投资刚好补足折旧，净投资为零','Investment offsets depreciation, leaving zero net investment'],
   ['只要每年投资额相同，资本就不变','Constant investment alone keeps the stock constant','投资是否抵得上折旧才决定资本变化。','The gap between investment and depreciation determines the change.']
  ],2,['投资维持了既有产能。若停止更新，折旧会使资本和产出下降。','Investment maintains capacity. Without replacements, depreciation reduces capital and output.']),
 practice('solow-shock',['第 8.1 节，第 213–214 页的灾后恢复机制','Section 8.1, recovery after destruction, pp. 213–214'],
  ['两座原本相同的岛都处于稳态。甲岛一次风暴损失部分资本，乙岛此后每年折旧率更高。两岛的储蓄率、技术和人口不变。哪个判断成立？','Two identical islands start in steady state. A storm destroys part of A’s capital once. On B, depreciation rises permanently. Saving rates, technology and population stay fixed. Which prediction follows?'],[
   ['甲会回到原有水平，乙会走向更低的稳态','A recovers to the old level and B approaches a lower steady state'],
   ['两岛最终都能回到原有水平','Both eventually return to the old level','乙岛在原有资本水平上每年要补更多折旧。','B needs more replacement at the old capital stock every year.'],
   ['甲永久受损，乙能适应并恢复','A loses permanently and B adapts and recovers','一次损失没有改变甲以后的投资和折旧规则。','The one-time loss leaves A’s accumulation rule unchanged.'],
   ['两岛稳态人均增长率都会下降','Both have lower steady-state growth per worker','长期水平变化不意味着增长率永久改变。','A change in level need not change long-run growth.']
  ],0,['甲只改变了资本起点。乙改变了每年维持资本所需的投资，投资和折旧会在更低处相等。','Only A’s starting stock changed. B needs more replacement each year, so investment and depreciation balance at a smaller stock.']),
 practice('solow-rate',['第 8.1 节，章末复习题 1 的变式','Section 8.1, adapted from review question 1'],
  ['一座城市从稳态永久提高储蓄率，之后连续五年人均产出增速超过原来。若人口、技术、折旧率保持不变，这五年最能支持什么判断？','A city permanently raises its saving rate from steady state. Output per worker grows faster than before for five years. Population, technology and depreciation are fixed. What can explain these five years?'],[
   ['今后人均产出会一直以更高速度增长','Growth per worker will stay faster forever','过渡期有正增长，不能推断稳态增长率更高。','Positive growth in transition does not establish faster steady-state growth.'],
   ['增长率回落时人均产出也会回到原水平','Output returns to its old level as growth slows','增速下降时产出仍可能继续增加。','Output can keep rising as growth slows.'],
   ['提高储蓄率当年必然立刻提高消费','Consumption must have risen immediately','当期资本已定，储蓄增加先挤压消费。','With capital given, saving more initially leaves less to consume.'],
   ['投资暂时超过折旧，人均产出向更高稳态靠近','Investment temporarily exceeds depreciation as output moves toward a higher level']
  ],3,['资本积累时折旧增加，新增资本带来的产出渐少。净投资最终趋于零，人均产出留在更高水平。','Wear rises with capital and additional output per unit falls. Net investment approaches zero at a higher level of output.']),
 practice('solow-workers',['第 8.3 节，人口增长与维持人均资本所需的投资','Section 8.3, population growth and break-even investment'],
  ['纺织镇的投资超过折旧，但多出的机器不足以让新工人也配到原来的人均数量。技术不变。下一年会怎样？','A textile town invests more than depreciation, but the extra machines cannot equip new workers at the old ratio. Technology is fixed. What happens next year?'],[
   ['总资本与人均产出都上升','Total capital and output per worker both rise','资本的增长速度没有赶上工人数的增长速度。','Capital grows more slowly than the workforce.'],
   ['总资本上升，人均产出下降','Total capital rises and output per worker falls'],
   ['总资本下降，人均产出也下降','Total capital and output per worker both fall','投资超过折旧意味着总资本仍在增加。','Investment exceeds wear, so total capital increases.'],
   ['人均产出不变，因为折旧已补足','Output per worker stays constant because wear is covered','补足磨损只够维持原来的总资本。','Replacing worn capital alone maintains the old total stock.']
  ],1,['稳住人均资本需要同时补足折旧并装备新增工人。人均机器减少使每位工人的产出降低。','Maintaining capital per worker requires replacing worn equipment and equipping new workers. With fewer machines per worker, output per worker falls.']),
 practice('solow-consumption',['第 8.2 节，向黄金律稳态过渡','Section 8.2, transition to the Golden Rule'],
  ['一地资本已超过使稳态人均消费最高的水平。现在降低储蓄率，恰好转向黄金律。技术和人口不变。与原稳态相比，人均消费会怎样？','A region holds more capital than the level that maximizes steady-state consumption per worker. It cuts saving to reach the Golden Rule. With fixed labor and technology, how does consumption per worker compare with the old steady state?'],[
   ['当期减少，长期增加','Lower now and higher in the long run','降低储蓄率会让当期产出中更多部分用于消费。','Saving less frees a larger share of current output.'],
   ['当期增加，长期减少','Higher now and lower in the long run','资本减少也缩小了长期需要弥补的折旧。','Less capital also reduces required replacement.'],
   ['当期和新稳态都更高','Higher both now and in the new steady state'],
   ['当期不变，只有新稳态更高','Unchanged now and higher only in the new steady state','当期产出已定不等于消费份额不变。','Given current output, its consumption share can still change.']
  ],2,['当期少储蓄就能多消费。原先资本过多，长期节省的折旧超过产出损失，稳态消费也会增加。','Less saving releases consumption immediately. Starting above the Golden Rule, the eventual saving in replacement exceeds lost output.'])
]
