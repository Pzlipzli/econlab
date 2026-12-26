import './investmentQuiz.js'
import './corporateQuiz.js'
import './internationalQuiz.js'
import './moneyQuiz.js'
import './macroTransfer.js'
import './dataTransfer.js'
import './longRunTransfer.js'
import './microQuiz.js'
import {guidedEnglish} from './predictions/guidedText.js'
import './predictions/microChapters.js'
import {comparisonEnglish} from './microComparisons.js'
import {transferEnglish} from './transferQuestions.js'
// Display-only localization: model identifiers, financial postings and answer keys stay unchanged.
import {bridgeEnglish} from './predictions/dialogue.js'
import {reasoningEnglish} from './predictions/storyReasoning.js'
import {marketDayEnglish} from './marketDay.js'
import existing from './locales/existing.en.json' with {type:'json'}
import stories from './locales/stories.en.json' with {type:'json'}
import courses from './locales/courses.en.json' with {type:'json'}
import models from './locales/models.en.json' with {type:'json'}
import runtime from './locales/runtime.en.json' with {type:'json'}
import ui from './locales/interface.en.json' with {type:'json'}
import storyUi from './locales/interface-stories.en.json' with {type:'json'}
import modelUi from './locales/interface-models.en.json' with {type:'json'}
import extraUi from './locales/interface-extra.en.json' with {type:'json'}
import courseUi from './locales/interface-courses.en.json' with {type:'json'}
const learningCases={
 '有效劳动人均产出':'Output per effective worker','本镇当前资本':'Current capital here','邻镇当前资本':'Current capital next door','本镇稳态资本':'Steady capital here','邻镇稳态资本':'Steady capital next door',
 '效率增速':'Efficiency growth','起始人均产出':'Initial output per worker','第 20 年人均产出':'Output per worker in year 20','所选年人均产出':'Output per worker in selected year',
 '短期物价':'Short-run prices','长期物价':'Long-run prices','趋势增长':'Trend growth','价格意外':'Price surprise','失业缺口':'Unemployment gap','首年失业率':'Year 1 unemployment','首年物价':'Year 1 price level',
 '达标年物价':'Prices in target year','达标年通胀率':'Inflation in target year','利率 5% 时计划支出变化':'Spending change at fixed income and 5% interest','收入 200 时利率':'Interest rate at income 200',
 '首期产出':'Period 1 output','首期通胀':'Period 1 inflation','补贴带来的消费增量':'Extra spending from the payment','生效时仍疲弱':'Still weak on arrival','否':'No','是':'Yes',
 '先核查':'Check first','预测是否过时':'Is the forecast outdated?','仍无法判断':'Still uncertain','最优政策力度':'Optimal policy size','行为是否改变':'Has behavior changed?','旧系数能否沿用':'Do old estimates apply?',
 '相对预期':'Relative to expectations','符合预期':'As expected','短期产出效应':'Short-run output effect','无意外效应':'No surprise effect','意外宽松':'Unexpected easing','可能上升':'May rise','意外收紧':'Unexpected restraint','可能下降':'May fall',
 '检验双方的最佳反应，再把这个方法用到发券决策。':'Check both best responses, then use the same test for coupon decisions.',
 '区分暂时的增长和长期的产出水平，比较设备损失与折旧变化。':'Distinguish temporary growth from lasting changes in output. Compare a capital loss with faster depreciation.',
 '决定早餐备货量，再检查两家是否都不想单独改量。':'Choose orders and check incentives to change either one alone.',
 'George 的备货量':'George’s quantity',
 'Maya 的备货量':'Maya’s quantity',
 '两家合计利润':'Combined profit',
 '固定另一家，逐一比较单独改选的利润。双方都无利可图的格子是纯策略纳什均衡。':'Hold the rival fixed and check each unilateral switch. A cell with no profitable switch for either player is a pure Nash equilibrium.',
 '同质商品、相同常数边际成本、同时数量竞争。把份数看作可分的批量。固定一家，另一家才有一条最佳反应。':'Simultaneous output choices, identical products and the same constant unit cost. Quantities are divisible batches. Hold one firm fixed to find the other’s best reply.',
 '固定对手，分别检查两家的最佳反应。互为最佳反应是纳什均衡，但合计利润未必最高。':'Hold the rival fixed. Mutual best replies form a Nash equilibrium, which need not maximize combined profit.',
 '古诺竞争选产量，发券博弈选策略。发券费用变化后，均衡也可能改变。':'Firms choose quantities in Cournot competition and whether to issue coupons in the second game. Fees can change the equilibrium.',
 '储蓄、折旧和设备损失，哪些改变增长路径，哪些改变长期产出？':'Which changes affect the transition and which affect long-run output? Compare saving, wear and a capital loss.'
}
export const englishDictionary={...learningCases,...reasoningEnglish,...existing,...stories,...courses,...models,...ui,...storyUi,...courseUi,...modelUi,...extraUi,...runtime,...marketDayEnglish,...bridgeEnglish,...transferEnglish,...comparisonEnglish,...guidedEnglish}
const han=/[\u3400-\u9fff]/,slots=/(\{\{[pm]:[^}]+\}\}|\{\d+\})/g
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
const patterns=[],byFirst=new Map(),cache=new Map()
for(const [zh,en] of Object.entries(englishDictionary)){
 if(typeof en!=='string'||!en.trim()&&zh.trim())continue
 const keys=zh.match(slots)
 if(keys){const parts=zh.split(slots);patterns.push({re:new RegExp('^'+parts.map(p=>keys.includes(p)?'([\\s\\S]*?)':escape(p)).join('')+'$'),keys,en});continue}
 const key=zh[0];if(!byFirst.has(key))byFirst.set(key,[]);byFirst.get(key).push([zh,en])
}
for(const list of byFirst.values())list.sort((a,b)=>b[0].length-a[0].length)
patterns.sort((a,b)=>b.re.source.length-a.re.source.length)
export const englishSource=new Map(Object.entries(englishDictionary).map(([zh,en])=>[en,zh]))
export const missingEnglish=new Set()
export function translateEnglish(value,depth=0){
 if(typeof value!=='string'||!han.test(value))return value
 if(Object.hasOwn(englishDictionary,value))return englishDictionary[value]
 if(cache.has(value))return cache.get(value)
 if(depth>5)return value
 const trimmed=value.trim();if(trimmed!==value&&Object.hasOwn(englishDictionary,trimmed))return value.replace(trimmed,englishDictionary[trimmed])
 for(const p of patterns){const match=value.match(p.re);if(match){const captures=Object.fromEntries(p.keys.map((k,i)=>[k,translateEnglish(match[i+1],depth+1)]));const result=p.en.replace(slots,k=>captures[k]??k);if(result!==value&&!han.test(result)){cache.set(value,result);return result}}}
 // Compose dynamic labels from authored phrases without changing their data values.
 // Choose a complete phrase partition: a suffix such as “ 分” must not steal
 // the first character of the next sentence, “分别满足…”. Prefer fewer, longer
 // authored phrases, and never discard unmatched text.
 const best=new Array(value.length+1);best[value.length]={cost:0}
 for(let i=value.length-1;i>=0;i--){
  let choice={cost:best[i+1].cost+(han.test(value[i])?1000000:0),next:i+1,text:value[i],literal:true}
  for(const [source,target] of byFirst.get(value[i])||[]){
   if(!value.startsWith(source,i))continue
   const next=i+source.length,cost=best[next].cost+1
   if(cost<choice.cost||cost===choice.cost&&choice.literal)choice={cost,next,text:target}
  }
  best[i]=choice
 }
 let result='';for(let i=0;i<value.length;i=best[i].next)result+=best[i].text
 if(han.test(result))missingEnglish.add(value)
 else cache.set(value,result)
 return result
}
