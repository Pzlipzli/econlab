import micro from './theory/micro.json' with {type:'json'}
import money from './theory/money.json' with {type:'json'}
import international from './theory/international.json' with {type:'json'}
import investment from './theory/investment.json' with {type:'json'}
import corporate from './theory/corporate.json' with {type:'json'}
import macro from './theory/macro.json' with {type:'json'}
import {microExperiments} from './microModels.js'
import {microUnits} from './microUnits.js'
import {moneyExperiments} from './moneyModels.js'
import {internationalExperiments} from './internationalModels.js'
import {investmentExperiments} from './investmentModels.js'
import {corporateExperiments} from './corporateModels.js'
import {moneyBook,moneySources} from './moneySources.js'
import {internationalBook,internationalSources} from './internationalSources.js'
import {investmentBook,investmentSources} from './investmentSources.js'
import {corporateBook,corporateSources} from './corporateSources.js'
import {reportModel,reportNotes} from './dataChapter.js'
import {incomeModel,laborModel,chapterNotes} from './longRunModels.js'
import {growthModel,researchModel,growthAccounting} from './growthModels.js'
import {demandSupply,okunModel,supplyModel,phillipsModel,disinflation} from './cycleModels.js'
import {advancedResult} from './advancedLabContent.js'

const groups=[
 {experiments:microExperiments,content:micro,source:id=>'平狄克、鲁宾费尔德《微观经济学》第9版，第 '+microUnits.find(u=>u.id===id).chapters+' 章。'},
 {experiments:moneyExperiments,content:money,source:id=>moneyBook+'；'+moneySources[id]},
 {experiments:internationalExperiments,content:international,source:id=>internationalBook+'；'+internationalSources[id]},
 {experiments:investmentExperiments,content:investment,source:id=>investmentBook+'；'+investmentSources[id]},
 {experiments:corporateExperiments,content:corporate,source:id=>corporateBook+'；'+corporateSources[id]}
]
export const theoryNumber=value=>typeof value==='number'&&Number.isFinite(value)?Number(value.toFixed(4)).toString():value===null?'未定义':String(value)
const texValue=value=>typeof value==='number'&&Number.isFinite(value)?(value<0?'('+theoryNumber(value)+')':theoryNumber(value)):'\\text{'+theoryNumber(value).replace(/[\\{}%$&#_^~]/g,' ')+'}'
export function renderTheoryTemplate(template,params,result){
 return template.replace(/\{\{(p|m):([^{}]+)\}\}/g,(_,type,key)=>{
  if(type==='p') {if(!(key in params))throw Error('Unknown theory parameter: '+key);return texValue(params[key])}
  const metric=result.metrics?.find(m=>m.label===key)
  if(!metric)throw Error('Unknown theory metric: '+key)
  return texValue(metric.value)
 })
}
export function macroTheoryState(id,step,p){
 let m={}
 if(id==='data')m=reportModel(p)
 else if(id==='income')m=incomeModel(p)
 else if(id==='labor')m=laborModel(p,p.__month)
 else if(id==='solow'||id==='technology')m=id==='technology'&&step===3?growthAccounting(p):id==='technology'&&step===2?researchModel(p,p.__year):growthModel(p,p.__year)
 else if(id==='fluctuations')m=step===2?okunModel(p):{...demandSupply(p,p.__horizon==='long'),shortPrice:demandSupply(p,false).P}
 else if(id==='inflation')m=step===0?supplyModel(p):step===1?phillipsModel(p):disinflation(p).series[Math.min(p.__year,p.years+2)]
 else if(['dynamics','consumption','investment','stabilization'].includes(id)){
  if(id==='stabilization'&&step>0)return p
  m=advancedResult(id,step,p);if(id==='dynamics')m=m.series[p.__period]
 }
 return {...p,...Object.fromEntries(Object.entries(m).filter(([,v])=>!Array.isArray(v)&&typeof v!=='object'||v===null).map(([k,v])=>['__'+k,v]))}
}
export function workbenchTheory(key,params,result){
 const [id,index='0']=key.split(':'),step=Number(index)
 let entry,config,source,p=params
 for(const group of groups)if(group.experiments[id]){config=group.experiments[id][step];entry=group.content[config.kind];source=group.source(id);break}
 if(!entry){entry=macro[key];source=id==='islm'?'曼昆《宏观经济学》第8版，第11–12章：总需求与IS–LM。':id==='data'?reportNotes:'曼昆《宏观经济学》第8版。'+chapterNotes[id];p=macroTheoryState(id,step,params)}
 if(!entry)throw Error('Missing theory content: '+key)
 if(config?.kind==='settlement'){
  const brief=p.stage===0?'期初先核对两行的资产、负债与权益，记录存款和准备金的系统合计。':
   p.stage===1?entry.brief:result.audit.blocked?result.note:
   p.stage===3?'实际还本额取计划额与可用余额的较小值。银行贷款与客户存款同步减少，准备金不因还本而变。':
   p.sameBank?'同行支付改变两名客户各自的余额，A 行存款合计不变。支付本身不需要向 B 行转移准备金。':
   '跨行支付从A行转出准备金、向B行转入准备金，系统存款与系统准备金合计不因此改变。'
  entry={...entry,brief}
 }
 let numeric=[...entry.numeric]
 if(config?.kind==='risk'&&p.aversion===0)numeric=[numeric[0],'CE=E[L]={{m:确定性等价损失}}']
 if(config?.kind==='corridor'&&p.access===1)numeric=numeric.slice(0,1)
 if(id==='dynamics'&&p.__period===0)numeric=['Y_0=100,\\quad x_0=0','\\pi_0=2\\%,\\quad r_0=2\\%,\\quad i_0=4\\%']
 if(id==='inflation'&&step===2&&p.__year===0)numeric=['\\pi_0={{p:initial}}\\%,\\quad u_0={{p:natural}}\\%','P_0=100,\\quad Ygap_0=0']
 if((id==='solow'||id==='technology'&&step<2)&&p.__breakRate===0)numeric=[numeric[0],'\\delta_{eff}=0\\;\\Rightarrow\\;\\text{无唯一有限正稳态}']
 if(id==='labor'&&step<2&&p.s+p.f===0)numeric=[numeric[0],'s=f=0\\;\\Rightarrow\\;U_{t+1}=U_t']
 const render=t=>renderTheoryTemplate(t,p,result)
 return {...entry,key,title:config?.name||({islm:'IS–LM',data:'宏观经济数据',income:'国民收入',labor:'就业与失业',solow:'资本积累',technology:'技术与增长',fluctuations:'经济波动',inflation:'通胀与预期',dynamics:'动态总需求与总供给',consumption:'消费',investment:'宏观投资',stabilization:'稳定化政策'})[id],abstract:entry.abstract.map(render),numeric:numeric.map(render),steps:entry.steps.map(s=>({...s,tex:s.tex?render(s.tex):undefined})),brief:entry.brief||entry.steps.slice(0,2).map(s=>s.text).join(''),source,assumptions:config?.assumptions||'',note:result.note||'',results:(result.metrics||[]).slice(0,2).map(m=>({...m,display:theoryNumber(m.value)}))}
}
