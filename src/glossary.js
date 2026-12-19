import { shallowRef } from 'vue'
import {consumerGlossary} from './consumerGlossary.js'
import {classicGlossary} from './classicGlossary.js'
const entry=(id,zh,en,descriptionZh,descriptionEn,extra=[])=>({id,zh,en,descriptionZh,descriptionEn,aliases:[zh,en,...extra]})
export const glossary=[
 ...classicGlossary,
 ...consumerGlossary,
 entry('individual-demand','个人需求','Individual demand','单个消费者在不同价格下愿意且能够购买的数量。本演示为每个角色指定不同的需求规模，个人数量可横向加总。','The quantities one consumer is willing and able to buy at different prices. Each role has a different demand scale; their quantities add horizontally.'),
 entry('market-demand','市场需求','Market demand','同一价格下所有消费者需求量的总和：QD(P)=Σqi(P)。不是把个人价格相加，也不是简单平均个人需求。','The sum of all consumers’ quantities at the same price: QD(P)=Σqi(P). It is neither a sum of prices nor an average of individual demands.'),
 entry('market-supply','市场供给','Market supply','同一价格下所有生产者愿意供应数量的总和。本店场景中 Olivia 代表生产者合计，是价格接受者。','The sum of producers’ quantities at the same price. Olivia in this scene represents aggregate producers and takes the market price as given.'),
 entry('horizontal-sum','水平加总','Horizontal aggregation','固定纵轴价格，把各个人的横轴数量相加。图中的彩色段对应 Eric、Maya、Noah 在同一价格下的贡献。','Hold the vertical-axis price fixed and add quantities on the horizontal axis. Colored segments show Eric’s, Maya’s and Noah’s contributions at that price.',['横向加总','horizontal sum']),
 entry('price-taker','价格接受者','Price taker','单个买卖者接受给定市场价格，不能凭自身决定市场价格。这是完全竞争假设的一部分。','An individual buyer or seller takes the market price as given and cannot determine it alone, as assumed under perfect competition.'),
 entry('marginal-cost','边际成本','Marginal cost','多生产一单位商品所增加的成本。竞争生产者的向上倾斜供给可由相关产量区间内递增的边际成本解释。','The extra cost of one additional unit. Upward-sloping competitive supply can be explained by rising marginal costs over the relevant output range.'),
 entry('constant-elasticity','常弹性','Constant elasticity','需求或供给的百分比响应在曲线上保持不变。这里 QD=A(P/6)^−εD、QS=B(P/6)^εS，P必须大于零。','Percentage responsiveness remains constant along the curve. Here QD=A(P/6)^−εD and QS=B(P/6)^εS, requiring positive prices.'),
 entry('demand-scale','需求规模','Demand scale','常弹性演示中的 A 为 P=6 时的需求量，不是价格轴截距。提高它使每个给定价格下的需求量增加。','In the constant-elasticity demo, A is quantity demanded at P=6, not a price-axis intercept. Increasing it raises demand at every price.'),
 entry('supply-capacity','供应能力','Supply capacity','常弹性演示中的 B 为 P=6 时的供给量。提高它表示同一价格下能提供更多，不能按线性成本截距解读。','In the constant-elasticity demo, B is quantity supplied at P=6. Increasing it means more supply at a given price; it is not a linear cost intercept.'),

 entry('equilibrium','市场均衡','Market equilibrium','模型中相互影响的计划与约束同时一致的状态。在商品市场中表现为需求量等于供给量；在 IS–LM 中要求商品与货币市场同时出清。','A state where interacting plans and constraints are mutually consistent. Supply and demand must match in a goods market; IS–LM requires both goods and money markets to clear.',['供需均衡','初始均衡','新均衡','均衡','equilibrium']),
 entry('clearing','市场出清','Market clearing','在当前价格下，计划购买量与计划供应量相等，没有意愿数量的缺口。','At the current price, planned purchases equal planned supply, leaving no gap between desired quantities.',['供需平衡','Market clears']),
 entry('demand-quantity','需求量','Quantity demanded','在一个给定价格下，消费者愿意且能够购买的数量，是需求曲线上的一个点。','The amount consumers are willing and able to buy at one given price: a point on the demand curve.'),
 entry('supply-quantity','供给量','Quantity supplied','在一个给定价格下，企业愿意且能够提供的数量，是供给曲线上的一个点。','The amount firms are willing and able to supply at one given price: a point on the supply curve.'),
 entry('demand-curve','需求曲线','Demand curve','其他条件不变时，不同价格与相应需求量的关系。在线性版本 P=A−bQ；在常弹性版本中则为幂函数关系。注意曲线移动与沿曲线移动的区别。','The relationship between prices and quantities demanded, other things equal. The linear version uses P=A−bQ; the constant-elasticity version uses a power function. Distinguish shifts from movement along the curve.',['逆需求曲线','inverse demand']),
 entry('supply-curve','供给曲线','Supply curve','其他条件不变时，不同价格与相应供给量的关系。线性版本 P=C+dQ；提高 C 降低同价供给。常弹性版本用供应能力与弹性参数描述。','The relationship between prices and quantities supplied, other things equal. In the linear version P=C+dQ; higher C lowers supply at a given price. The constant-elasticity version uses capacity and elasticity parameters.',['逆供给曲线','inverse supply']),
 entry('normal','正常品','Normal good','其他条件不变时，收入增加会使需求增加的商品。它描述收入效应，不代表商品品质好坏。','A good whose demand rises when income rises, other things equal. This describes an income effect, not product quality.',['正常商品','normal-good']),
 entry('inferior','劣等品','Inferior good','其他条件不变时，收入增加反而使需求减少的商品。这不是质量判断；当前收入冲击未采用此假设。','A good whose demand falls when income rises, other things equal. It is not a quality judgment; this is not the assumption used by our income preset.'),
 entry('shortage','短缺','Shortage','在给定价格下，需求量大于供给量。缺口为 Qd−Qs，通常产生涨价压力；它不等于已发生的成交损失。','Quantity demanded exceeds quantity supplied at a given price. The gap Qd−Qs creates upward price pressure; it is not an observed loss of transactions.'),
 entry('excess','过剩','Surplus','在给定价格下，供给量大于需求量。缺口为 Qs−Qd，通常产生降价压力；区别于经济剩余。','Quantity supplied exceeds quantity demanded at a given price. The gap Qs−Qd creates downward price pressure. Distinct from economic surplus.'),
 entry('cs','消费者剩余','Consumer surplus','消费者愿意支付的金额与实际支付金额之差。在线性模型中，是需求曲线下、价格线上方的三角形面积。','Willingness to pay minus the amount paid. In this linear model it is the triangle below demand and above the equilibrium price.'),
 entry('ps','生产者剩余','Producer surplus','企业收到的金额与提供相应数量所需的最低补偿之差。图中是价格线下、供给曲线上方的面积。','The amount received minus the minimum compensation needed to supply that output: the area below price and above supply.'),
 entry('total-surplus','经济剩余','Economic surplus','消费者剩余加生产者剩余。在当前无外部性等假设下，可衡量交易带来的总净收益。','Consumer surplus plus producer surplus. Under this model’s assumptions, including no externalities, it measures total gains from trade.',['总剩余','Total surplus','Surplus areas']),
 entry('competition','完全竞争','Perfect competition','许多买卖双方交易同质商品，个体接受市场价格，不能单独决定价格；本模型采用这一简化。','Many buyers and sellers trade a homogeneous good and individually take the market price as given. This model uses that simplification.'),
 entry('ceteris','其他条件不变','Other things equal','分析一个因素时，暂时固定其他因素。例如收入冲击只改变 A，保持 b、C、d 不变。','Hold other factors fixed while analyzing one change. The income preset changes A while keeping b, C and d unchanged.',['保持其他条件不变','ceteris paribus']),
 entry('static','比较静态','Comparative statics','比较冲击前后两个均衡状态，不说明市场经过多久、以何种路径到达新均衡。','Compare equilibria before and after a change without modeling the time or path taken to move between them.'),
 entry('shift','曲线移动','Curve shift','收入、成本等非本商品价格因素改变，导致整条关系曲线变化。它不同于价格改变引起的沿曲线移动。','A non-price factor such as income or costs changes the relationship itself, rather than moving a point along a fixed curve.'),
 entry('along','沿曲线移动','Movement along a curve','本商品价格变化、其他条件不变时，在同一条曲线上从一个点移到另一个点。','Changing the good’s own price, with other conditions fixed, moves from one point to another on the same curve.'),
 entry('intercept-a','需求水平','Demand intercept','A 是逆需求曲线在价格轴上的截距。b 不变时，A 越高，同一价格下的需求量越大；A 不是收入金额。','A is the price-axis intercept of inverse demand. With b fixed, higher A means more demanded at any given price. A is not income itself.',['需求截距','逆需求截距']),
 entry('intercept-c','供给成本','Supply intercept','C 是逆供给曲线在价格轴上的截距。本演示用它表示成本条件，不能直接当作完整的企业成本函数。','C is the price-axis intercept of inverse supply. It represents cost conditions here, not a complete firm cost function.',['供给截距']),
 entry('slope','斜率','Slope','曲线上纵轴变化与横轴变化的比值。本图需求斜率为 −b，供给斜率为 d；斜率不是弹性。','Vertical change divided by horizontal change. Here demand has slope −b and supply has slope d. Slope is not elasticity.',['需求斜率','供给斜率','Demand slope','Supply slope']),
 entry('elasticity','弹性','Elasticity','一个变量相对变化百分比对另一个变量相对变化百分比的响应。例如需求价格弹性用需求量百分比变化除以价格百分比变化。','A percentage response to a percentage change in another variable. Price elasticity of demand compares percentage changes in quantity demanded and price.'),
 entry('externality','外部性','Externality','交易或生产影响未参与交易的第三方，而影响未完全反映在价格中；例如污染。本模型暂不包含此机制。','A transaction or production affects third parties in ways not fully reflected in prices, such as pollution. This mechanism is excluded here.',['externalities']),
 entry('control','价格管制','Price control','对价格设置法定上限或下限。它可能阻止市场在曲线交点出清；本模型未实施价格管制。','A legal ceiling or floor on price, which can prevent clearing at the curves’ intersection. No price control is applied here.',['price controls']),
 entry('demand','需求','Demand','消费者在各个可能价格下愿意且能够购买多少的整体关系，区别于某个价格下的需求量。','The full relationship between prices and amounts buyers are willing and able to purchase, rather than the quantity at one price.'),
 entry('supply','供给','Supply','企业在各个可能价格下愿意且能够提供多少的整体关系，区别于某个价格下的供给量。','The full relationship between prices and amounts firms are willing and able to provide, rather than the quantity at one price.'),
 entry('shock','冲击','Shock','来自当前模型之外的条件变化，例如收入或技术改变。本实验用预设参数变化来表示。','A change in conditions originating outside the current model, such as income or technology. Presets represent it with parameter changes.'),
 entry('price','价格','Price','每单位商品交换所需的货币金额。本演示以抽象货币单位计量，不对应现实商品报价。','Money paid per unit of the good. Values here are illustrative currency units, not real market quotes.'),
 entry('income','收入','Income','一定时期内得到的货币或资源流量。供需演示用需求截距表示收入效应；宏观模型中 Y 同时表示总产出与总收入。','A flow of earnings or resources. The supply-and-demand demo uses an intercept shift for the income effect; macro models use Y for both aggregate output and income.'),
 entry('tax','税收','Tax','政府征收的支付。供需演示不含税，宏观模型采用总额税 T，MM 扩展采用公司税率 Tc；这些概念与单位商品税不同。','A government levy. The supply-and-demand demo has no tax; macro models use lump-sum T and MM uses corporate tax Tc, distinct from a per-unit commodity tax.',['taxes']),
]
const aliases=glossary.flatMap(item=>item.aliases.map(label=>({item,label}))).sort((a,b)=>b.label.length-a.label.length)
export function tokenizeTerms(value){
 const out=[];let plain='',i=0
 while(i<value.length){
  const match=aliases.find(({label})=>value.slice(i,i+label.length).toLowerCase()===label.toLowerCase() && (!/^[a-z]/i.test(label)||(!/[a-z]/i.test(value[i-1]||'')&&!/[a-z]/i.test(value[i+label.length]||''))))
  if(match){if(plain){out.push({text:plain});plain=''}out.push({text:value.slice(i,i+match.label.length),term:match.item.id});i+=match.label.length}else{plain+=value[i++]}
 }
 if(plain)out.push({text:plain});return out
}
export const activeTerm=shallowRef(null)
export function openTerm(id,anchor){activeTerm.value={entry:glossary.find(item=>item.id===id),anchor}}
export function closeTerm(restore=false){const anchor=activeTerm.value?.anchor;activeTerm.value=null;if(restore)anchor?.focus({preventScroll:true})}
