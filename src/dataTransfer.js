import {practice} from './transferQuestions.js'
import {dataCase} from './dataComparisons.js'

const source=['第 2 章 · 情境应用题','Chapter 2 · Application']
export const dataQuiz=[
 practice('data-transfer-1',source,
  ['一家家具厂上季造好一批桌子并计入库存。本季家庭按原价买走，厂里没有生产，也没有额外服务。这笔销售如何影响本季核算？',
   'A workshop built desks last quarter and recorded them as inventory. Households buy them at the original price this quarter, with no new production or services. How does the sale enter this quarter’s accounts?'],[
   ['消费和 GDP 都增加','Consumption and GDP both rise','桌子在生产时已经计入产出。','The desks were counted when produced.'],
   ['消费增加，库存投资等额减少，GDP 不变','Consumption rises, inventory investment falls equally, GDP is unchanged'],
   ['消费不变，库存投资减少，GDP 下降','Consumption stays flat, inventory investment and GDP fall','本季有家庭购买，应计入消费。','Households make a purchase this quarter.'],
   ['消费与库存投资都不变','Consumption and inventory investment are unchanged','净效果为零仍有两个分项变化。','Zero net output can mask changes in two components.']
  ],1,['家庭支出增加，企业卖出旧库存。两项相抵，本季没有新增产出。','Household spending rises while firms run down stocks. The two entries offset and there is no new output.']),
 practice('data-transfer-2',source,
  ['一家本地木材商无中间投入，以 80 元把木材卖给木工。木工只用这批木材，付工资 50 元并将成品以 180 元卖给家庭。怎样核对这条生产链的增加值？',
   'A local timber firm with no intermediate inputs sells wood for $80. A carpenter uses only that wood, pays $50 in wages and sells finished goods to households for $180. How do the two stages reconcile?'],[
   ['80 + 180 = 260','80 + 180 = 260','木材价值已经包含在成品里。','The finished sale already includes the wood.'],
   ['80 + 100 + 50 = 230','80 + 100 + 50 = 230','工资已是木工环节增加值的一部分。','Wages are part of the carpenter’s value added.'],
   ['只算 180 − 80 = 100','Only 180 − 80 = 100','只算了木工，漏掉木材商。','That leaves out the timber firm.'],
   ['80 + (180 − 80) = 180','80 + (180 − 80) = 180']
  ],3,['从各自产值中扣除中间投入再加总。工资是新增价值的分配。','Deduct intermediate purchases at each stage and add the results. Wages distribute part of that value.']),
 practice('data-transfer-3',source,
  ['一个岛只生产渔获和渡运服务。基期渔获 40 箱、每箱 10 元，渡运 20 次、每次 5 元。本期为 50 箱、每箱 8 元，渡运次数和单价不变。哪项正确？',
   'An island produces only fish and ferry trips. In the base year it sells 40 crates at $10 and 20 trips at $5. This year it sells 50 crates at $8 with trips and fares unchanged. Which statement holds?'],[
   ['名义产出不变，实际产出增加，平减指数下降','Nominal output is flat, real output rises and the deflator falls'],
   ['名义和实际产出都不变','Both nominal and real output stay flat','按同样的单价算，多出的十箱仍有价值。','At common prices, ten extra crates add value.'],
   ['实际产出增加，平减指数不变','Real output rises, the deflator is unchanged','名义不变而实际增加，两者的比值会变小。','The nominal to real ratio falls.'],
   ['名义产出下降，实际产出不变','Nominal output falls and real output stays flat','渔获单价下降与数量上升恰好抵消了对销售额的影响。','The change in quantity exactly offsets the price decline in receipts.']
  ],0,['名义产出均为 500。本期用基期价格算为 600，平减指数约 83.33。','Nominal output is 500 in both years. Base prices give current real output of 600, so the deflator is about 83.33.']),
 practice('data-transfer-4',source,
  ['本地一家工厂只生产出口设备，家庭固定消费篮子中没有这种设备。本期只有该设备价格提高，数量不变。哪个指标直接上升？',
   'A domestic factory makes machinery only for export. It is absent from the fixed household basket. Only its price rises, with quantities fixed. Which index rises directly?'],[
   ['只有消费价格指数','CPI alone','家庭没有购买这类设备。','Households do not buy this machinery.'],
   ['两个都上升','Both indexes','出口设备不在给定的消费篮子里。','Exported machinery is outside the given basket.'],
   ['只有 GDP 平减指数','GDP deflator alone'],
   ['两个都不变','Neither index','出口产品仍属于本地产出。','Exports are still part of domestic production.']
  ],2,['本地设备涨价会提高现价产出，基期价格下的产出不变。家庭篮子成本也没变。','Higher machinery prices raise nominal domestic output at fixed real output. The household basket costs the same.']),
 practice('data-transfer-5',source,
  ['一次追踪调查中，200 名成人原有 120 人就业、20 人失业。下次失业人数降至 10，参与率降至 68%。哪些变化能解释数据？只有原失业者改变状态。',
   'Among 200 adults, 120 initially work and 20 are unemployed. At follow-up ten are unemployed and participation is 68%. Only people initially unemployed change status. Which transitions fit?'],[
   ['10 人就业，无人退出','Ten find work, none exit','这样参与人数仍是 140。','Participation would still be 140 people.'],
   ['6 人就业，4 人退出','Six find work and four exit'],
   ['4 人就业，6 人退出','Four find work and six exit','退出六人时，劳动力为 134，参与率 67%。','Six exits imply 134 participants and a rate of 67%.'],
   ['10 人退出，无人就业','Ten exit, none find work','这样只剩 130 人参与。','That would leave 130 participants.']
  ],1,['劳动力从 140 降到 136，说明 4 人退出。136 人中 10 人失业，其余 126 人就业，比原来多 6 人。','The labor force falls from 140 to 136, so four exit. Ten of the 136 are unemployed, leaving 126 workers, a gain of six.'])
].map((q,i)=>({...q,reviewLab:dataCase([0,0,1,1,2][i])}))
