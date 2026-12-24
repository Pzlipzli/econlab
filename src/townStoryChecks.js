import {incomeQuiz,laborQuiz} from './longRunTransfer.js'
import {solowQuiz} from './transferQuestions.js'
import {corporateModules} from './corporateQuiz.js'
import {investmentModules} from './investmentQuiz.js'
import {internationalModules} from './internationalQuiz.js'
import {moneyModules} from './moneyQuiz.js'
import {microModules} from './microQuiz.js'
const p=zh=>({zh,en:zh})
const q=(id,chapter,prompt,options,reasons,correct=0)=>{const shift=id.length%options.length,order=options.map((_,i)=>(i+shift)%options.length);return {id,q:p(prompt),options:order.map(i=>p(options[i])),answer:order.indexOf(correct),why:p(reasons[correct]+' 可回到故事后的第一张工作台，改变一个条件再比较。'),pitfalls:order.map(i=>p(reasons[i])),source:p(`第${chapter}章相关机制改编；小镇情境为原创，非教材原题。`)}}
export const townStoryChecks={
data:[q('data-real',2,'一家洗衣店单价涨10%，洗衣件数不变。可以直接得出什么？',['营业收入增加，实物服务量不变','实际服务量增加10%','所有家庭生活成本涨10%'],['数量没变，收入变化来自单价。','名义金额变化不是实物数量变化。','一家店价格不能替代完整消费篮子。']),q('data-chain',2,'咖啡店买入豆子50元，制成咖啡卖150元。在只含这条供货链的简例中，避免重复计算应怎样做？',['最终咖啡记150元','豆子和咖啡都作最终品，共200元','只记咖啡店收入减豆子成本100元'],['最终价值包含中间投入；完整增加值还包括上游。','豆子已包含在咖啡价值中。','100只覆盖咖啡店环节，遗漏上游增加值。'])],
income:incomeQuiz.slice(0,2),
labor:laborQuiz.slice(0,2),
solow:solowQuiz.slice(0,2),
technology:[q('technology-method',9,'哪一种比较更能隔离流程改进的效率变化？',['同样人时、设备和质量下比较合格产出','增加一倍人手后比较总产出','降低质量标准后比较件数'],['保持可比投入和质量才有解释力。','新增劳动投入混入了比较。','产品质量不同，不能直接比较有效产出。']),q('technology-level',9,'一次流程改进让产出提高10%，可以据此断言以后每年都增长10%吗？',['不能，一次水平提高不等于持续增长','可以，以后不必继续改进','可以，而且所有企业收益相同'],['持续增长需要后续机制和证据。','一次改进不会自动每年重复。','推广条件和分配结果仍未知。'])],
fluctuations:[q('fluctuations-orders',10,'酒店取消部分餐单，厨房设备未变，合约单价暂时固定。最直接的变化是什么？',['计划生产减少，部分能力闲置','设备能力必然同比减少','单价必然立即下降'],['需求走弱可先反映在数量上。','设备存量没有因取消订单立即消失。','题设已有短期价格约束。']),q('fluctuations-cost',10,'一家店少生产，另一家也少生产。能断言原因相同吗？',['不能，要再看订单、成本和产能','能，都只能是顾客收入下降','能，都只能是机器损坏'],['相同结果可能对应不同冲击。','成本冲击等也会减少产出。','需求下降也可能导致闲置。'])],
inflation:[q('inflation-contract',14,'供货成本意外上涨，固定售价合同尚未到期、其他成本未变，先影响什么？',['每件产品可留余量下降','旧售价自动同步上涨','过去签约时已经知道新成本'],['固定价格使意外成本先压缩余量。','题设合同约束排除了自动改价。','事后信息不等于事前预期。']),q('inflation-rate',14,'价格从100升到110，再升到115.5，第二期发生什么？',['通胀放缓，价格仍上涨','物价下降了5%','通胀率保持10%'],['第二期涨幅5%，仍为正。','涨得慢不是价格下降。','115.5/110−1=5%。'])],
dynamics:[q('dynamics-contract',15,'政策利率上调后，固定贷款合同半年后才重定价。哪项记录合理？',['保留合同利率，记录未来重定价日','把所有客户利率当天一起上调','认为今后所有支出都不受影响'],['不同合同有不同传导时间。','公告不是修改所有已签合同。','延迟不等于永远没有影响。']),q('dynamics-real',15,'名义贷款利率7%，预期通胀从3%降至2%。用相减近似，预期实际利率怎样变？',['约4%升至5%','始终7%','约10%降至9%'],['名义利率减预期通胀；购买力成本上升。','没有区分名义与实际。','这里应该相减，不是相加。'])],
consumption:[q('consumption-temp',16,'本周都多收到300元，一次性奖金与持续加薪的主要区别是什么？',['未来可用资源不同','本周到账额一定不同','奖金不能存起来'],['持续性改变未来资源，不只是本周现金。','题目明确本周增加额相同。','一次性收入同样可以储蓄。']),q('consumption-cash',16,'学生下月有收入，今天存款100元，课程费800元且无法借款。哪项判断符合预算？',['今天无法仅凭未来收入支付800元','未来收入足够，今天就一定能支付','养老金账面价值一定等于可用现金'],['未来收入不能自动解决当前流动性约束。','忽略了借贷约束和到账时间。','非流动资产不等于今天付款账户。'])],
investment:[q('investment-delivery',17,'公司拿到设备报价但未签约、未交付、未付款，应记录什么？',['采购意向和报价','已经新增设备资本','已经减少银行存款'],['报价不是实际资本形成或支付。','交付与生产尚未发生。','未支付就不能扣除余额。']),q('investment-stock',17,'订单取消让材料比计划多留30套，下一步最有理由做什么？',['复核需求并调整后续采购','把积压自动解释为主动扩张','认为账上有存货就没有成本'],['非意愿库存提示计划与实际支出不一致。','库存增加未必是主动选择。','存货占用资源并有持有风险。'])],
stabilization:[q('stabilization-date',18,'今天公布的月报记录六周前的生产。制定政策时应怎样使用？',['区分覆盖期与发布日期，结合新证据','把月报全部当作今天的状态','既然有时滞就永久不看统计'],['信息有价值，但需要识别时点和限制。','发布新不代表所记录的活动也刚发生。','有局限不等于毫无信息。']),q('stabilization-lag',18,'刺激措施生效时经济已自行恢复，为什么要重新评估？',['措施可能叠加在复苏上而非填补原缺口','原来合理的措施永远合理','宣布日必然等于效果发生日'],['状态与时滞改变措施所面对的条件。','政策判断依赖信息和经济状态。','决策与传导都有时间差。'])]
}

for(const [id,m] of Object.entries(microModules))townStoryChecks[id]=m.quiz.slice(0,2)

for(const [id,m] of Object.entries(moneyModules))townStoryChecks[id]=m.quiz.slice(0,2)

for(const [id,m] of Object.entries(internationalModules))townStoryChecks[id]=m.quiz.slice(0,2)

for(const [id,m] of Object.entries(investmentModules))townStoryChecks[id]=m.quiz.slice(0,2)

for(const [id,m] of Object.entries(corporateModules))townStoryChecks[id]=m.quiz.slice(0,2)
