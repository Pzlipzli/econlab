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
import {investmentCases} from '../investmentCases.js'
import {corporateCases} from '../corporateCases.js'
import {objectives} from './objectives.js'
import {solowPath} from '../solowComparison.js'

// The catalog gives the narrative assignment. The objective describes the
// transferable skill. Neither includes the student's progress or the quiz bank.
const chapters = new Map(fields.flatMap(field => field.models.map(model => [
  model.id, {field:field.name, task:model.question}
])))
const cases = {data:dataCases, ...longRunCases, ...macroCases, ...moneyCases, ...internationalCases, ...corporateCases, ...investmentCases}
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
