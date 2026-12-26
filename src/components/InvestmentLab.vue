<script setup>
import CaseComparison from './CaseComparison.vue'
import {investmentCases,investmentResults} from '../investmentCases.js'
import {investmentChapters} from '../predictions/investmentChapters.js'
import {displayText,t} from '../i18n.js'
import {ref,computed,inject} from 'vue'
import ResultVisual from './ResultVisual.vue'
import {useExploration} from '../useExploration.js'
import WorkbenchFrame from './WorkbenchFrame.vue'
import ParameterSlider from './ParameterSlider.vue'
import MathFormula from './MathFormula.vue'
import {investmentUnits} from '../investmentUnits.js'
import {investmentExperiments,initialInvestment,solveInvestment} from '../investmentModels.js'
import {investmentBook,investmentSources,investmentSourceNote} from '../investmentSources.js'
const props=defineProps({id:String,storyPreset:Object}),emit=defineEmits(['test'])
const unit=investmentUnits.find(u=>u.id===props.id),tabs=investmentExperiments[props.id]
const progress=inject('internationalProgress',ref(null)),navigation=inject('moduleNavigation',null)
const reached=computed(()=>progress.value?.model===props.id?progress.value.beat:0)
const chapter=investmentChapters[props.id]
const evidence=computed(()=>chapter.scenes[reached.value])
const entry=props.storyPreset??(progress.value?.model===props.id?evidence.value.lab:null)
const index=ref(entry?.step??0)
const values=ref({...(entry?.params??initialInvestment(props.id,index.value))})
const config=computed(()=>tabs[index.value]),current=computed(()=>solveInvestment(config.value.kind,values.value)),base=computed(()=>solveInvestment(config.value.kind,exploration.reference.params))

const exploration=useExploration({key:()=>props.id+':'+index.value,title:()=>config.value.name,controls:()=>config.value.controls,read:()=>values.value,initial:()=>initialInvestment(props.id,index.value),apply:p=>{values.value=p},solve:p=>solveInvestment(config.value.kind,p)})
const fmt=v=>typeof v==='number'?Number(v.toFixed(2)).toLocaleString('zh-CN'):v
const baselineMetric=label=>base.value.metrics.find(m=>m.label===label)
const lines=computed(()=>[...base.value.series.map((s,i)=>({...s,baseline:true,color:i})),...current.value.series.map((s,i)=>({...s,color:i}))])
const colors=['#356fa3','#b8663e','#77639b']
const sx=x=>{
 const {minX=0,x:max}=config.value.axes
 return 58+(x-minX)/(max-minX)*490
}
const xTicks=computed(()=>{
 const {minX=0,x:max,xIntervals=5}=config.value.axes
 return Array.from({length:xIntervals+1},(_,i)=>minX+(max-minX)*i/xIntervals)
})
const sy=y=>282-(y-(config.value.axes.minY||0))/(config.value.axes.y-(config.value.axes.minY||0))*238
const tick=i=>(config.value.axes.minY||0)+(i-1)*(config.value.axes.y-(config.value.axes.minY||0))/5
const path=points=>points.map(([x,y],i)=>`${i?'L':'M'}${sx(x)},${sy(y)}`).join(' ')
function select(i){
 index.value=i
 values.value=entry?.step===i?{...entry.params}:initialInvestment(props.id,i)
}
const design=computed(()=>investmentCases[props.id][index.value])
const comparison=computed(()=>({
 kind:props.id,name:config.value.name,
 controls:config.value.controls.map(c=>c.options?{...c,format:v=>displayText(c.options[v])}:c),
 note:t('独立教学情形，试算不改变小镇账本。','Illustrative scenarios. These comparisons do not change the town accounts.')
}))
const compareValues=p=>investmentResults(config.value.kind,p)
const matches=p=>Object.entries(p).every(([k,x])=>Math.abs(values.value[k]-x)<1e-8)
function applyPlan(p){
 values.value={...p}
 exploration.compare('s0')
}
function loadEvidence(i){
 const {step,params}=chapter.scenes[i].lab
 select(step)
 applyPlan(params)
}
</script>
<template><WorkbenchFrame class="money-lab investment-lab" :speaker="unit.hero" :dialogue="chapter.goal">
<template #steps><div class="lab-steps"><nav aria-label="选择实验"><button v-for="(tab,i) in tabs" :key="tab.kind" :aria-current="i===index?'step':undefined" @click="select(i)">{{tab.name}}</button></nav></div></template>
<template #chart><section class="lab-main-chart money-chart" :data-experiment="config.kind"><header><div><small>实验 {{index+1}} / {{tabs.length}}</small><h2>{{config.name}}</h2></div><CaseComparison :config="comparison" :values="values" :story="storyPreset" :design="design" :solve="compareValues" @apply="applyPlan"/></header>
<div class="money-visual">
<div v-if="current.series.length&&current.flows.length" class="money-flows"><div v-for="(flow,i) in current.flows" :key="i" class="money-flow"><strong>{{flow[0]}}</strong><div><span>{{flow[1]}}</span><svg viewBox="0 0 120 20" aria-hidden="true"><path d="M2 10H114M104 3L114 10L104 17"/></svg></div><strong>{{flow[2]}}</strong></div></div>
<svg v-if="current.series.length" viewBox="0 0 600 338" class="money-svg" role="img" :aria-label="config.name+'，当前与所选对照'"><defs><clipPath :id="'money-clip-'+id"><rect x="58" y="35" width="490" height="247"/></clipPath></defs><path d="M58 35V282H548" fill="none" stroke="#566e60"/><g v-for="i in 6" :key="i"><path :d="`M58 ${sy(tick(i))}H548`" stroke="#dde4d9"/><text x="50" :y="sy(tick(i))+4" text-anchor="end">{{fmt(tick(i))}}</text></g>
<text v-for="x in xTicks" :key="'period-'+x" :x="sx(x)" y="304" text-anchor="middle">{{fmt(x)}}</text>
<path v-if="config.axes.minX<0" :d="`M${sx(0)} 35V282`" stroke="#637767" stroke-dasharray="3 3"/><text x="58" y="22">{{config.axes.yLabel}}</text><text x="300" y="330" text-anchor="middle">{{config.axes.xLabel}}</text><g :clip-path="`url(#money-clip-${id})`"><path v-if="config.axes.minY<0" :d="`M58 ${sy(0)}H548`" stroke="#637767" stroke-dasharray="3 3"/><path v-for="(s,i) in lines" :key="i" :d="path(s.points)" fill="none" :stroke="colors[s.color%3]" :opacity="s.baseline?.4:1" :stroke-width="s.baseline?2:3" :stroke-dasharray="s.baseline?'7 5':undefined"/><g v-for="p in current.points" :key="p[2]"><circle :cx="sx(p[0])" :cy="sy(p[1])" r="5" fill="#ae482f" stroke="white"/><title>{{p[2]}} · {{fmt(p[0])}}, {{fmt(p[1])}}</title></g></g></svg>
<div v-if="current.points.length" class="money-series point-legend"><span v-for="p in current.points" :key="p[2]">● {{p[2]}} · {{fmt(p[0])}}, {{fmt(p[1])}}</span></div><div v-if="current.series.length" class="money-series"><span v-for="(s,i) in current.series" :key="s.label" :style="{color:colors[i%3]}">● {{s.label}}</span></div>
<ResultVisual v-if="!current.series.length" :current="current" :base="base" :config="config" :values="values" @choose="values[$event.key]=$event.value"/>
</div>
<div v-if="current.series.length" class="money-metrics"><article v-for="m in current.metrics" :key="m.label" class="metric-selectable" :class="{'metric-focused':exploration.metric?.label===m.label}" role="button" tabindex="0" :aria-pressed="exploration.metric?.label===m.label" @click="exploration.focusMetric(m.label)" @keydown.enter.prevent="exploration.focusMetric(m.label)" @keydown.space.prevent="exploration.focusMetric(m.label)"><small>{{m.label}}</small><strong>{{fmt(m.value)}} <span>{{m.unit}}</span></strong><small v-if="baselineMetric(m.label)">对照 {{fmt(baselineMetric(m.label).value)}} {{m.unit}}</small><small v-else>对照条件下无此指标</small></article></div>
</section></template>
<template #parameters><section class="lab-parameters money-parameters"><header><h3>{{t('改变条件','Change conditions')}}</h3><button @click="applyPlan(design.plans[0].params)">{{t('重置','Reset')}}</button></header><div class="money-presets"><button v-for="plan in design.plans" :key="plan.label" class="case-apply" :aria-pressed="matches(plan.params)" @click="applyPlan(plan.params)">{{displayText(plan.label)}}</button></div><div class="lab-slider-grid"><template v-for="control in config.controls" :key="control.key"><label v-if="control.options" class="money-select" @focusin="exploration.focusControl(control.key)">{{control.label}}<select :aria-label="control.label" :value="values[control.key]" @change="values[control.key]=Number($event.target.value)"><option v-for="(label,i) in control.options" :key="label" :value="i">{{label}}</option></select></label><ParameterSlider v-else :param="control" :label="control.label" :value="values[control.key]" @change="values[control.key]=$event"/></template></div></section></template>
<template #explanation><p class="money-result" role="status">{{current.note}}</p><details class="money-source"><summary>查看明细与判断依据</summary><div v-if="current.banks?.length" class="money-ledgers"><article v-for="bank in current.banks" :key="bank.name"><h3>{{bank.name}}</h3><div class="money-taccounts"><section><h4>资产</h4><p v-for="row in bank.assets" :key="row[0]"><span>{{row[0]}}</span><b>{{fmt(row[1])}}</b></p><footer>合计 <b>{{fmt(bank.assets.reduce((n,r)=>n+r[1],0))}}</b></footer></section><section><h4>负债与权益</h4><p v-for="row in bank.liabilities" :key="row[0]"><span>{{row[0]}}</span><b>{{fmt(row[1])}}</b></p><p :class="{negative:bank.equity<0}"><span>权益</span><b>{{fmt(bank.equity)}}</b></p><footer>合计 <b>{{fmt(bank.liabilities.reduce((n,r)=>n+r[1],bank.equity))}}</b></footer></section></div></article></div>
<div v-if="current.rows.length" class="money-table-scroll"><table><thead><tr><th v-for="h in current.headers" :key="h">{{h}}</th></tr></thead><tbody><tr v-for="(row,i) in current.rows" :key="i"><td v-for="(cell,j) in row" :key="j">{{fmt(cell)}}</td></tr></tbody></table></div>
<div class="money-evidence" v-if="current.cards.length"><article v-for="c in current.cards" :key="c.title" :class="c.status"><h3>{{c.title}}</h3><p>{{c.body}}</p></article></div></details><section class="lab-explanation money-explanation"><h3>{{config.formula?'计算与适用条件':'判断依据与适用条件'}}</h3><MathFormula v-if="config.formula" :tex="config.formula"/><p>{{config.assumptions}}</p><p>{{unit.limit}}</p></section></template>
<template #resources>
 <section class="investment-link">
  <div>
   <small>{{progress?.model===id?t('已完成的工作记录','Latest completed scene'):t('本章故事凭证','Opening evidence')}}</small>
   <strong>{{displayText(evidence.title)}}</strong>
   <span>{{displayText(evidence.context)}}</span>
  </div>
  <button @click="loadEvidence(reached)">{{t('带入这份凭证','Load this case')}}</button>
  <button @click="navigation?.switchPhase(0)">{{t('回到当前故事','Return to story')}}</button>
 </section>
 <details class="money-source">
  <summary>{{t('教材依据与剧情对应','Sources and scenes')}}</summary>
  <p>{{investmentBook}}，{{investmentSources[id]}}。</p>
  <p>{{investmentSourceNote}}</p>
  <ul><li v-for="i in config.beats" :key="i">
   <button @click="loadEvidence(i)">{{displayText(chapter.scenes[i].title)}}</button>
   <p>{{displayText(chapter.scenes[i].context)}}</p>
  </li></ul>
  <p>{{unit.bridge}}</p>
 </details>
</template>
<template #test><button class="lab-test-button" @click="emit('test')">进入本单元练习 · 5题</button></template>
</WorkbenchFrame></template>
<style>
.investment-link{display:flex;align-items:center;gap:12px;border:1px solid #b8cec2;border-radius:10px;padding:12px;background:#f2f6ed;margin:0 0 10px;flex-wrap:wrap}.investment-link>div{flex:1 1 350px;display:grid;gap:5px;min-width:0}.investment-link small{font-size:14px;color:#536b5d}.investment-link strong{font-size:17px}.investment-link span{font-size:15px;line-height:1.6}.investment-link button{font:inherit;min-height:40px;border:1px solid #a9c4b4;border-radius:6px;background:#fffdf7;color:#294b3b;padding:8px 12px}.investment-lab .lab-left .investment-link{flex-shrink:0}.investment-lab .money-chart{min-height:520px!important}

.money-lab{color:#294b3b}.money-lab h3{margin:0 0 10px;font-size:18px}.money-lab h2{font-size:24px;margin:4px 0}.money-chart>header{display:flex;justify-content:space-between;align-items:center;gap:12px}.money-simulation{font-size:14px;border:1px solid #c7d9ca;border-radius:20px;padding:4px 10px;white-space:nowrap}.money-chart{padding:18px!important;box-sizing:border-box;min-height:480px!important}.money-visual{min-height:170px}.money-svg{width:100%;height:330px;display:block}.money-svg text{font:13px system-ui;fill:#314d3e}.money-series{display:flex;flex-wrap:wrap;gap:12px;font-size:14px}.money-flows{display:grid;gap:10px;padding:12px 0}.money-flow{display:grid;grid-template-columns:minmax(90px,1fr) minmax(95px,1.2fr) minmax(90px,1fr);align-items:center;gap:8px;text-align:center}.money-flow>strong{padding:16px 10px;border:1px solid #b9cebe;background:#edf3e8;border-radius:10px;font-size:16px}.money-flow>div{font-size:14px;line-height:1.6}.money-flow svg{display:block;width:100%;height:20px;stroke:#ac492e;stroke-width:3;fill:none}.money-ledgers{display:grid;gap:12px}.money-ledgers>article{border:1px solid #c5d6c6;background:#fbfcf6;border-radius:10px;padding:14px}.money-taccounts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.money-taccounts>section+section{border-left:1px solid #c3d3c5;padding-left:12px}.money-taccounts h4{margin:0 0 8px;font-size:16px}.money-taccounts p,.money-taccounts footer{display:flex;justify-content:space-between;gap:10px;margin:6px 0;line-height:1.6;font-size:15px}.money-taccounts footer{border-top:1px solid #c3d3c5;padding-top:8px}.money-taccounts b{font-variant-numeric:tabular-nums}.money-taccounts .negative{color:#a93e29}.money-table-scroll{overflow-x:auto;margin:12px 0}.money-table-scroll table{width:100%;border-collapse:collapse;font-size:16px}.money-table-scroll th,.money-table-scroll td{text-align:left;border-bottom:1px solid #d9e2d3;padding:10px}.money-table-scroll th{background:#edf2e6}.money-evidence{display:grid;gap:12px}.money-evidence article{background:#eff3e9;border-left:4px solid #748d78;border-radius:6px;padding:14px}.money-evidence article.caution{border-color:#b15b39;background:#fff2df}.money-evidence article.good{border-color:#377457}.money-evidence p{margin:0;font-size:17px;line-height:1.8}.money-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:16px}.money-metrics article{padding:12px;background:#eff3e9;border-radius:8px;display:flex;flex-direction:column;gap:5px}.money-metrics small{font-size:14px;line-height:1.5}.money-metrics strong{font-size:22px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.money-metrics strong span{font-size:14px;font-weight:400}.money-result{border-left:3px solid #50755b;padding:10px 14px;background:#e8efe2;line-height:1.8;font-size:17px}.money-presets,.money-booking-steps{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.money-booking-steps button[aria-pressed=true]{background:#315f4b;color:white}.money-select{display:flex;flex-direction:column;gap:8px;font-size:16px}.money-select select{font:inherit;min-width:0;width:100%;padding:10px 26px 10px 10px;border:1px solid #bccfbd;border-radius:6px;background:#fffdf7;color:#294b3b}.money-parameters p,.money-explanation p,.money-source p{font-size:16px;line-height:1.8}.money-reflection{padding:16px;border:1px solid #d3deca;border-radius:10px;background:#fffdf7}.money-reflection>button,.money-tutor>button{margin-top:10px;min-height:38px}.money-reflection textarea{min-height:72px!important;font-size:16px!important;resize:vertical!important}.money-reflection p{font-size:16px;line-height:1.8}.money-tutor{margin-top:14px;border-top:1px solid #d3deca;padding-top:12px}.money-reply{white-space:pre-wrap}.money-source{padding:14px;margin:12px 0;border:1px solid #d3deca;border-radius:8px;line-height:1.8;background:#fffdf7}.money-source summary,.money-tutor summary{font-size:16px;cursor:pointer}.money-source li{font-size:16px}.money-lab .lab-parameters{flex:none}.money-lab .lab-test-button{margin-top:12px}.money-lab .lab-explanation{flex:none!important;overflow:visible!important;max-height:none!important}.money-lab .lab-slider-grid{gap:14px!important}.money-lab .lab-pixel-strip,.money-lab .lab-bubble,.money-lab .lab-chat,.money-lab .money-source{flex-shrink:0}
@media(min-width:1000px) and (min-height:740px){.compact-islm-lab .money-lab .lab-left,.compact-islm-lab .money-lab .lab-right{overflow-y:auto;overflow-x:hidden;padding-right:8px;scrollbar-gutter:stable;overscroll-behavior:contain}.compact-islm-lab .money-lab .lab-main-chart{flex:none;min-height:490px!important}.money-lab .lab-right{padding-bottom:24px}}
@media(max-width:600px){.money-chart{padding:12px!important;min-height:400px!important}.money-chart h2{font-size:21px}.money-metrics{gap:7px}.money-metrics strong{font-size:20px}.money-lab .lab-slider-grid{grid-template-columns:1fr}.money-flow{grid-template-columns:1fr;gap:4px}.money-flow svg{width:55px;margin:auto;transform:rotate(90deg);height:30px}.money-flow>div{display:flex;flex-direction:column;align-items:center;padding:5px}.money-flow>strong{padding:10px}.money-svg{height:280px}.money-taccounts p{font-size:14px}.money-taccounts{gap:8px}.money-taccounts>section+section{padding-left:8px}}

@media(min-width:1000px){
.learning-module.compact-islm-lab:has(.investment-lab){display:flex;flex-direction:column;overflow:hidden;padding-bottom:0}
.compact-islm-lab .investment-lab{display:flex;flex-direction:column;flex:1;min-height:0}
.compact-islm-lab .investment-lab .islm-lab-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);flex:1;min-height:0;align-items:stretch}
.compact-islm-lab .investment-lab .lab-left,.compact-islm-lab .investment-lab .lab-right{display:flex;flex-direction:column;min-height:0;overflow-y:auto;overflow-x:hidden;padding-right:8px;scrollbar-gutter:stable;overscroll-behavior:contain}
.compact-islm-lab .investment-lab .lab-main-chart{flex:none;min-height:0!important}
.compact-islm-lab .investment-lab .lab-bubble{height:125px;min-height:125px;overflow:auto}
.investment-lab .money-svg{height:290px}
}
</style>
