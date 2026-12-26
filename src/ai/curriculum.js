import {labSnapshot} from './client.js'
import {fields} from '../catalog.js'
import {modules} from '../moduleContent.js'
import {translateEnglish} from '../english.js'
import {microExperiments} from '../microModels.js'
import {investmentExperiments} from '../investmentModels.js'
import {comparisons} from '../microComparisons.js'
import {dataCases} from '../dataComparisons.js'
import {longRunCases} from '../longRunComparisons.js'
import {macroCases} from '../macroCases.js'
import {moneyCases} from '../moneyCases.js'
import {internationalCases} from '../internationalCases.js'
import {corporateCases} from '../corporateCases.js'
import {objectives} from './objectives.js'
import {solowPath} from '../solowComparison.js'

// The catalog gives the narrative assignment. The objective describes the
// transferable skill. Neither includes the student's progress or the quiz bank.
const chapters = new Map(fields.flatMap(field => field.models.map(model => [
  model.id, {field:field.name, task:model.question}
])))
const cases = {data:dataCases, ...longRunCases, ...macroCases, ...moneyCases, ...internationalCases, ...corporateCases}
function localized(value,language) {
  if (language!=='en' || typeof value!=='string') return value
  const translated=translateEnglish(value)
  // Keep a complete source sentence when the UI dictionary covers only fragments.
  return /[一-鿿]/.test(translated) ? value : translated
}

export function courseContext(id, language) {
  const {field,task} = chapters.get(id)
  return {
    chapterId:id, field:field[language],
    topic:localized(modules[id].title[language],language),
    chapterTask:localized(task[language],language),
    learningObjective:objectives[id][Number(language==='en')]
  }
}

// These models have their own workbench instead of the shared case comparison.
const focusedQuestions = {
  cournot:['固定对手产量后，哪一家还可以单独改量增加利润？','Holding rival output fixed, can either firm increase profit by changing its own quantity?'],
  matrix:['给定对手的选择，促销费用会怎样改变各自的最佳反应？','Given the rival’s action, how do promotion costs change each best response?'],
  'solow:0':['提高储蓄率后，人均产出水平和增长率在过渡期与稳态各怎样变？','How does higher saving affect output per worker and its growth rate during transition and in steady state?'],
  'solow:1':['从不同起点走向黄金律，谁要先减少当期消费？','Starting from different saving rates, who must sacrifice current consumption to approach the Golden Rule?'],
  'solow:2':['加入新工人后，投资足以维持每位工人的资本吗？','With new workers arriving, is investment sufficient to maintain capital per worker?'],
  claims:['项目现金不足时，偿付顺序如何影响各方的回款？','How does priority allocate a cash shortfall across claimholders?'],
  transfer:['发行和转让中，买方的钱分别流向谁？','Who receives the buyer’s money in an issue and in a resale?'],
  orders:['成交价格和成交数量如何随订单约束而变？','How do order restrictions affect execution price and quantity?'],
  nav:['怎样从基金净值核对成交价、折溢价和费用？','How do price, premium or discount, and fees relate to net asset value?'],
  moments:['平均回报能否反映波动与复合增长？','What does an average return miss about volatility and compounding?'],
  portfolio:['给定权重，相关性怎样改变组合风险？','At fixed weights, how does correlation affect portfolio risk?'],
  allocation:['改变风险资产占比怎样影响总组合的收益与波动？','How does the risky share affect portfolio return and volatility?'],
  capm:['哪种风险会改变 CAPM 的要求回报？','Which risk changes the required return under CAPM?'],
  factors:['因子暴露和风险价格怎样共同决定要求回报？','How do exposures and factor prices jointly affect required return?'],
  information:['检验市场有效性需要限定哪些可用信息？','Which information set is available in this efficiency test?'],
  costs:['交易成本会抵消多少账面优势？','How much of the apparent advantage survives trading costs?'],
  event:['在消息公开之后才交易，哪些收益才有可能实现？','Which returns are feasible for a trade made after the announcement?'],
  reference:['最终财富相同，改变参考点为什么会影响评价？','Why could a different reference point change how identical final wealth is perceived?'],
  arbitrage:['融资约束如何影响套利者等待价格收敛的能力？','How do funding limits affect the ability to wait for convergence?'],
  joint:['更换风险基准后，异常回报是否仍然存在？','Does the abnormal return survive a change in risk benchmark?'],
  search:['反复筛选样本后，怎样检验结果能否重复？','After repeated searches, how could the apparent result be replicated?'],
  bond:['折现率变化如何影响各期现金流的现值？','How do yield changes affect the present value of dated cash flows?'],
  duration:['利率变化多大时需要留意久期近似的误差？','How does the size of the rate change affect the accuracy of a duration approximation?'],
  matching:['未来付款日能否获得足够的现金？','Will enough cash be available when the liability falls due?'],
  term:['隐含远期利率如何联系不同期限的即期利率？','How does an implied forward rate connect spot rates across maturities?'],
  ddm:['股利增长率接近折现率时，稳定增长估值还有哪些限制？','What limits constant-growth valuation as growth approaches the discount rate?'],
  multiple:['盈利口径发生变化后，估值倍数还能直接比较吗？','Can valuation multiples be compared after changing the earnings basis?'],
  cashflow:['利润中有多少能转化为可分配现金？','How much profit can be converted to distributable cash?']
}
const solowTabs = ['投资与折旧','黄金律与消费','人口增长']
export function experimentContext(id, step, language) {
  const config = (microExperiments[id] || investmentExperiments[id])?.[step]
  const design = cases[id]?.[step] ?? (microExperiments[id] && comparisons[config.kind])
  const tab = design?.tab ?? config?.name ?? solowTabs[step]
  const focus = focusedQuestions[config?.kind ?? id+':'+step]
  return {
    model:localized(tab,language),
    focusQuestion:design ? localized(design.question,language) : focus[Number(language==='en')]
  }
}

export function storyContext(id, prompt, language) {
  const lab = prompt.lab
  const step = microExperiments[id]?.findIndex(e=>e.kind===lab?.kind) ?? lab?.step ?? 0
  const course = courseContext(id,language)
  return {
    ...course, scene:localized(prompt.title,language),
    model:lab ? experimentContext(id,step,language).model : course.topic,
    focusQuestion:localized(prompt.question,language)
  }
}

// The legacy prediction card and the public market-day demo use different
// calculations from the lab. Only the topic is shared, not the lab parameters.
export function predictionContext(id, beat, language) {
  const step = investmentExperiments[id]?.findIndex(e=>e.beats.includes(beat)) ?? 0
  const course = courseContext(id,language)
  if (id==='micro-market') course.chapterTask=language==='en'
    ? 'Compare bread prices and sales after the fair brings more buyers and ingredient costs rise.'
    : '比较集市增加客流和原料涨价时的面包价格与销量。'
  return {...course,model:experimentContext(id,step,language).model}
}

// Include the quantities plotted in SolowComparison, especially the rate from t
// to t+1. A single output level does not establish continued growth.
function solowOutcomes(params) {
  const path=solowPath(params)
  const row=path.rows[params.__year]
  return {
    totalCapital:row.K, depreciationPerWorker:row.depreciation,
    netCapitalChangePerWorker:row.net, nextYearOutputGrowthPerWorkerPct:row.growth,
    steadyOutputPerWorker:path.output, steadyConsumptionPerWorker:path.steadyC
  }
}

export function workbenchLesson(lab, theory, language, tab, comparison) {
  const [id, index='0'] = lab.key.split(':')
  return {
    ...courseContext(id,language),
    ...experimentContext(id,tab ?? Number(index),language),
    ...labSnapshot(lab,theory,{display:value=>localized(value,language),comparison}),
    ...(id==='solow' && {pathOutcomes:{
      initial:solowOutcomes(comparison?.params ?? lab.reference.params),current:solowOutcomes(lab.state)
    }})
  }
}
