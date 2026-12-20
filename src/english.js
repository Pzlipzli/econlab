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
export const englishDictionary={...reasoningEnglish,...existing,...stories,...courses,...models,...ui,...storyUi,...courseUi,...modelUi,...extraUi,...runtime,...marketDayEnglish,...bridgeEnglish}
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
