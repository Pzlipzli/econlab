import {reasoningGoal,reasoningTitle} from './predictions/storyReasoning.js'
import presentation from './modulePresentation.json' with {type:'json'}
import {corporateUnits,corporateIds} from './corporateUnits.js'
import {investmentUnits,investmentIds} from './investmentUnits.js'
import {internationalUnits,internationalIds} from './internationalUnits.js'
import {moneyUnits,moneyIds} from './moneyUnits.js'
import {microUnits,microIds} from './microUnits.js'
const pair = (zh, en) => ({ zh, en })
const model = (id, zh, en, groupZh, groupEn, questionZh, questionEn) => ({ id, name: pair(zh, en), group: pair(groupZh, groupEn), question: pair(questionZh, questionEn), ready: ['supply','consumer','islm','islm-story','mf','mm'].includes(id) })
export const fields = [
  { id: 'micro', icon: 'store', name: pair('微观经济学', 'Microeconomics'), description: pair('个体选择如何形成市场结果', 'How individual choices shape markets'), models: [
    ...microUnits.map(u=>({id:u.id,name:pair(u.title,u.title),group:pair('一学期核心课程','Semester core'),question:pair(u.goal,u.goal),ready:true})),
  ] },
  { id: 'macro', icon: 'chart', name: pair('宏观经济学', 'Macroeconomics'), description: pair('总量波动、政策与长期增长', 'Fluctuations, policy and long-run growth'), models: [
    model('data', 'Chapter 2 · 宏观经济数据', 'Chapter 2 · Macroeconomic data', '衡量经济', 'Measuring the economy', 'GDP、物价与失业率分别告诉我们什么？', 'What do GDP, prices and unemployment tell us?'),
    model('income', 'Chapter 3 · 国民收入', 'Chapter 3 · National income', '长期经济', 'The long run', '有限的产出如何分配给消费、投资与公共用途？', 'How is output allocated?'),
    model('labor', 'Chapter 7 · 失业', 'Chapter 7 · Unemployment', '长期经济', 'The long run', '有人求职、有人招工，为什么仍有失业？', 'Why does unemployment persist?'),
    model('solow', 'Chapter 8 · 资本积累与人口增长', 'Chapter 8 · Capital and population growth', '长期增长', 'Growth theory', '今天留多少给投资，才能让未来生活更好？', 'How does saving shape future consumption?'),
    model('technology', 'Chapter 9 · 技术、增长证据与政策', 'Chapter 9 · Technology, evidence and policy', '长期增长', 'Growth theory', '持续增长从哪里来，研发和制度的效果如何判断？', 'What sustains growth, and what does the evidence show?'),
    model('fluctuations', 'Chapter 10 · 经济波动导论', 'Chapter 10 · Economic fluctuations', '短期波动', 'Short-run fluctuations', '订单减少与成本上涨，为什么需要不同的判断？', 'How do demand and supply shocks differ?'),
    model('islm', 'Chapter 11–12 · IS–LM 模型', 'Chapter 11–12 · IS–LM model', '短期波动', 'Short-run fluctuations', '财政政策如何影响产出与利率？', 'How does fiscal policy affect output and interest rates?'),
    model('inflation', 'Chapter 14 · 总供给、通胀与失业', 'Chapter 14 · Supply, inflation and unemployment', '短期波动', 'Short-run fluctuations', '预期如何改变短期权衡，降低通胀要付出什么？', 'How do expectations change the costs of disinflation?'),
    model('dynamics', 'Chapter 15 · 动态总需求与总供给', 'Chapter 15 · Dynamic aggregate demand and supply', '宏观进阶与政策', 'Macro theory and policy', '一次冲击如何留下多期影响？', 'Dynamic aggregate demand and supply'),
    model('consumption', 'Chapter 16 · 消费、收入与储蓄', 'Chapter 16 · Consumption, income and saving', '宏观进阶与政策', 'Macro theory and policy', '收入的持续性与借贷约束如何改变消费？', 'Consumption, income and saving'),
    model('investment', 'Chapter 17 · 实际投资与经济波动', 'Chapter 17 · Real investment and fluctuations', '宏观进阶与政策', 'Macro theory and policy', '成本、融资与销售预期怎样影响资本形成？', 'Real investment and fluctuations'),
    model('stabilization', 'Chapter 18 · 稳定政策的选择与边界', 'Chapter 18 · Stabilization policy', '宏观进阶与政策', 'Macro theory and policy', '时滞、预期与承诺如何改变政策判断？', 'Stabilization policy'),
  ] },
  { id: 'money', icon: 'landmark', name: pair('货币银行学', 'Money & banking'), description: pair('货币、信用与利率的形成', 'Money, credit and interest rates'), models: [
    ...moneyUnits.map(u=>({id:u.id,name:pair(u.title,u.title),group:pair('一学期核心课程','Semester core'),question:pair(u.goal,u.goal),ready:true})),
  ] },
  { id: 'international', icon: 'globe', name: pair('国际金融', 'International finance'), description: pair('开放经济中的政策与汇率', 'Policy and exchange rates in open economies'), models: [
    ...internationalUnits.map(u=>({id:u.id,name:pair(u.title,u.title),group:pair(u.chapter==='MF'||u.chapter<=18?'汇率与开放经济 · 第13–18章及MF':'国际宏观政策 · 第19–22章',u.chapter==='MF'||u.chapter<=18?'Exchange rates and open economy':'International macroeconomic policy'),question:pair(u.goal,u.goal),ready:true})),
  ] },
  { id: 'corporate', icon: 'building', name: pair('公司金融', 'Corporate finance'), description: pair('融资结构与企业价值', 'Capital structure and firm value'), models: [
    ...corporateUnits.map(u=>({id:u.id,name:pair(u.title,u.title),group:pair('公司理财核心课程','Corporate finance core'),question:pair(u.goal,u.goal),ready:true})),
  ] },
  { id: 'investment', icon: 'scatter', name: pair('投资与资产定价', 'Investments & asset pricing'), description: pair('风险、组合与资产收益', 'Risk, portfolios and asset returns'), models: [
    ...investmentUnits.map(u=>({id:u.id,name:pair(u.title,u.title),group:pair('投资学核心课程','Investments core'),question:pair(u.goal,u.goal),ready:true})),
  ] },
].map(f => ({...f, enabled:['macro','micro','money','international','investment','corporate'].includes(f.id), models:f.models.map(m=>({...m,ready:f.id==='corporate'?corporateIds.includes(m.id):f.id==='investment'?investmentIds.includes(m.id):f.id==='international'?internationalIds.includes(m.id):f.id==='money'?moneyIds.includes(m.id):f.id==='micro'?microIds.includes(m.id):f.id==='macro'&&['islm','data','income','labor','solow','technology','fluctuations','inflation','dynamics','consumption','investment','stabilization'].includes(m.id)}))}))
for(const field of fields)for(const model of field.models){
 const copy=presentation[model.id]
 if(copy){
  const title=reasoningTitle(model.id)??copy.title
  model.name=pair(title,title)
  const summary=reasoningGoal(model.id)??copy.summary
  model.question=pair(summary,summary)
 }
 field.models.forEach(m=>{m.group.zh=m.group.zh.replace(/ · 第.*章及MF| · 第.*章/g,'')})
}
export function parseRoute(hash) {
  let [fieldId, modelId, view] = hash.replace(/^#\/?/, '').split('/')
  if(modelId==='islm-story'){modelId='islm';view='game'}
  const field = fields.find(f => f.id === fieldId && f.enabled)
  if (!field) return { field: null, model: null }
  const model=field.models.find(m=>m.id===modelId&&m.ready)
  return {field:field.id,model:model?.id||null,...((['islm','data','income','labor','solow','technology','fluctuations','inflation','dynamics','consumption','investment','stabilization'].includes(model?.id)||microIds.includes(model?.id)||moneyIds.includes(model?.id)||internationalIds.includes(model?.id)||investmentIds.includes(model?.id)||corporateIds.includes(model?.id))&&['lab','game','module','story','quiz'].includes(view)?{view}:{})}
}
export const routePath = (field, model, view) => field ? `#/${field}${model ? `/${model}${view?`/${view}`:''}` : ''}` : '#/'
