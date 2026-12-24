<script setup>
import CaseComparison from './CaseComparison.vue'
import {microChapters} from '../predictions/microChapters.js'
import {comparisons} from '../microComparisons.js'
import {language,t,displayText} from '../i18n.js'
import {ref,computed,watch} from 'vue'
import {useExploration} from '../useExploration.js'
import WorkbenchFrame from './WorkbenchFrame.vue'
import StrategyBoard from './StrategyBoard.vue'
import ParameterSlider from './ParameterSlider.vue'
import MathFormula from './MathFormula.vue'
import {microUnits} from '../microUnits.js'
import {microExperiments,initialMicro,solveMicro} from '../microModels.js'
const props=defineProps({id:String,storyPreset:Object}),emit=defineEmits(['test'])
const unit=microUnits.find(u=>u.id===props.id),tabs=microExperiments[props.id],index=ref(Math.max(0,tabs.findIndex(tab=>tab.kind===props.storyPreset?.kind))),values=ref({...initialMicro(props.id,index.value),...props.storyPreset?.params}),prediction=ref(''),checked=ref(false),question=ref(''),reply=ref(''),busy=ref(false),error=ref('')
const config=computed(()=>tabs[index.value]),current=computed(()=>solveMicro(config.value.kind,values.value)),base=computed(()=>solveMicro(config.value.kind,exploration.reference.params))

const exploration=useExploration({key:()=>props.id+':'+index.value,title:()=>config.value.name,controls:()=>config.value.controls,read:()=>values.value,initial:()=>initialMicro(props.id,index.value),apply:p=>{values.value=p},solve:p=>solveMicro(config.value.kind,p)})
const fmt=v=>typeof v==='number'?Number(v.toFixed(2)).toLocaleString('zh-CN'):v
const lines=computed(()=>[...base.value.series.map(s=>({...s,baseline:true})),...current.value.series])
const bounds=computed(()=>{if(config.value.kind==='allocation')return {x:10,y:10};const pts=lines.value.flatMap(s=>s.points).filter(p=>p.every(Number.isFinite));let x=Math.max(1,...pts.map(p=>p[0])),y=Math.max(1,...pts.filter(p=>p[1]>=0).map(p=>p[1]));if(['choice','compensation'].includes(config.value.kind))y=Math.max(values.value.income??120,150)/5;if(config.value.kind==='inputs')y=Math.max(10,2*(current.value.points[0]?.[1]||1));return {x,y:y*1.1}})
const sx=x=>70+x/bounds.value.x*800,sy=y=>260-y/bounds.value.y*205,path=pts=>pts.map((p,i)=>`${i?'L':'M'}${sx(p[0])},${sy(p[1])}`).join(' '),colors=['#356fa3','#b8663e','#77639b']
const barRows=computed(()=>current.value.bars.map((b,i)=>({label:b[0],value:b[1],base:base.value.bars[i]?.[1]??0}))),barMax=computed(()=>Math.max(1,...barRows.value.flatMap(b=>[Math.abs(b.value),Math.abs(b.base)])))
function select(i){inspector.value=null;activeCurve.value='';index.value=i;reset();prediction.value='';checked.value=false;reply.value=''}
const strategic=props.id==='micro-strategy'
function reset(){
 inspector.value=null
 if(!strategic)exploration.compare("s0")
 values.value={...initialMicro(props.id,index.value),...(config.value.kind===props.storyPreset?.kind?props.storyPreset.params:{})}
 checked.value=false
}
function move(key,q){values.value={...values.value,[key]:q}}
function comparePlan(kind){
 const plan=current.value.plan
 const q=kind==='joint'?plan.joint:plan.eq
 values.value={...values.value,own:q,rival:q}
}
const design=computed(()=>comparisons[config.value.kind])
function applyCase(params){
 inspector.value=null
 exploration.compare('s0')
 values.value={...params}
}
const matches=p=>Object.entries(p).every(([k,v])=>Math.abs(v-values.value[k])<1e-8)
watch(values,()=>{checked.value=false;reply.value=''},{deep:true})
const inspector=ref(null),activeCurve=ref('')
const plotPoints=computed(()=>{const out=[];for(const p of current.value.points){const found=out.find(q=>Math.abs(q[0]-p[0])<1e-6&&Math.abs(q[1]-p[1])<1e-6);if(found)found[2]+=' / '+p[2];else out.push([...p])}return out})
function pointLabel(p,i){
 const x=sx(p[0]),y=sy(p[1])
 if(config.value.kind==='market'){
  // Lift the label into the space between the two lines, including longer English coordinates.
  const center=Math.max(158,Math.min(780,x+12))
  const nearby=current.value.series.flatMap(line=>line.points.filter(([q])=>Math.abs(sx(q)-center)<=84))
  const top=Math.min(y,...nearby.map(([,price])=>sy(price)))
  return {x:center,y:Math.max(52,top-8),'text-anchor':'middle'}
 }
 const likelyOverlap=plotPoints.value.slice(0,i).some(q=>Math.abs(sx(q[0])-x)<220&&Math.abs(sy(q[1])-y)<54)
 const dy=likelyOverlap?(y<sy(plotPoints.value[0][1])?-46:27):-12
 const anchor=x>625?'end':'start'
 return {x:x+(anchor==='end'?-8:8),y:Math.min(254,Math.max(46,y+dy)),'text-anchor':anchor}
}
function focusCurve(label){activeCurve.value=activeCurve.value===label?'':label;if(config.value.kind==='market')exploration.focusControl(label==='供给'?'cost':'a')}
function inspectPlot(event){const svg=event.currentTarget,p=svg.createSVGPoint();p.x=event.clientX;p.y=event.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());if(q.x<70||q.x>870||q.y<40||q.y>260){inspector.value=null;return}const x=(q.x-70)/800*bounds.value.x;inspector.value={x,rows:current.value.series.map(s=>{let i=s.points.findIndex((b,i)=>i>0&&x>=Math.min(s.points[i-1][0],b[0])&&x<=Math.max(s.points[i-1][0],b[0])&&b[0]!==s.points[i-1][0]);if(i<1)return null;const a=s.points[i-1],b=s.points[i],y=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]||1);return {label:s.label,y}}).filter(r=>r&&Number.isFinite(r.y)&&r.y>=0&&r.y<=bounds.value.y)}}

watch(()=>exploration.reference.id,()=>{reply.value='';error.value=''})
watch(language,()=>{reply.value='';error.value=''})

</script>
<template><WorkbenchFrame class="micro-lab" :speaker="unit.hero" :dialogue="unit.goal">
<template #steps><div class="lab-steps"><small class="micro-step-caption">{{index+1}} / {{tabs.length}}</small><nav aria-label="选择实验"><button v-for="(tab,i) in tabs" :key="tab.name" :aria-current="i===index?'step':undefined" @click="select(i)">{{tab.name}}</button></nav></div></template>
<template #chart>
<StrategyBoard v-if="strategic" :key="index" :result="current" :fee="values.promo" @move="move"/>
<section v-else class="lab-main-chart micro-chart"><header class="micro-plot-heading"><h2>{{config.name}}</h2><span>{{t('对照','Reference')}} · {{displayText(exploration.reference.name)}} · {{t('改动项','Changes')}} {{exploration.changes.length}}</span></header>
<CaseComparison v-if="design" :design="design" :solve="params=>solveMicro(config.kind,params)" :config="config" :values="values" :story="storyPreset" @apply="applyCase"/>
<div v-if="current.bars.length" class="micro-bars"><div v-for="b in barRows" :key="b.label" class="micro-bar-row"><strong>{{b.label}}</strong><div class="micro-bar-track"><span class="base-bar" :style="{width:Math.abs(b.base)/barMax*48+'%',left:b.base<0?(50-Math.abs(b.base)/barMax*48)+'%':'50%'}"></span><span class="value-bar" :class="{negative:b.value<0}" :style="{width:Math.abs(b.value)/barMax*48+'%',left:b.value<0?(50-Math.abs(b.value)/barMax*48)+'%':'50%'}"></span></div><output>{{fmt(b.value)}} <small>对照 {{fmt(b.base)}}</small></output></div></div>
<svg v-else viewBox="0 0 920 310" role="img" :aria-label="config.name+'：当前与对照方案'" class="micro-svg" @pointermove="inspectPlot" @pointerleave="inspector=null"><defs><clipPath :id="'plot-'+id"><rect x="70" y="40" width="800" height="220"/></clipPath></defs><path d="M70 40V260H870" fill="none" stroke="#576b5c"/><g v-for="i in 6" :key="i"><path :d="`M70 ${sy((i-1)*bounds.y/5)}H870`" stroke="#e3e9e0"/><text :x="sx((i-1)*bounds.x/5)" y="282" text-anchor="middle">{{fmt((i-1)*bounds.x/5)}}</text><text x="62" :y="sy((i-1)*bounds.y/5)+4" text-anchor="end">{{fmt((i-1)*bounds.y/5)}}</text></g><text x="470" y="305" text-anchor="middle">{{current.axis[0]}}</text><text x="70" y="24">{{current.axis[1]}}</text><text v-if="inspector" x="870" y="24" text-anchor="end" class="plot-readout">{{current.axis[0]}} {{fmt(inspector.x)}}<tspan v-for="r in inspector.rows" :key="r.label"> · {{r.label}} {{fmt(r.y)}}</tspan></text><g :clip-path="`url(#plot-${id})`"><path v-for="(line,i) in lines" :key="i" :d="path(line.points)" fill="none" :stroke="colors[i%Math.max(1,current.series.length)]||colors[0]" :stroke-width="line.baseline?2:activeCurve===line.label?4:3" :stroke-dasharray="line.baseline?'6 5':undefined" :opacity="line.baseline?.4:activeCurve&&activeCurve!==line.label?.25:1"/>
<path v-for="line in current.series" :key="'hit'+line.label" :d="path(line.points)" fill="none" stroke="transparent" stroke-width="18" tabindex="0" role="button" :aria-label="'追踪'+line.label" class="curve-hit" @click="focusCurve(line.label)" @keydown.enter.prevent="focusCurve(line.label)" @keydown.space.prevent="focusCurve(line.label)"/>
<g v-for="(p,i) in base.points" :key="'base'+i"><circle :cx="sx(p[0])" :cy="sy(p[1])" r="6" fill="#fffdf7" stroke="#7f9486" stroke-width="2"/></g>
<g v-for="(p,i) in plotPoints" :key="i"><path :d="`M70 ${sy(p[1])}H${sx(p[0])}V260`" fill="none" stroke="#ad7852" stroke-dasharray="3 4" opacity=".6"/><circle :cx="sx(p[0])" :cy="sy(p[1])" r="6" fill="#a95337" stroke="white"/><text class="point-label" v-bind="pointLabel(p,i)">{{p[2]}} ({{fmt(p[0])}}, {{fmt(p[1])}})</text></g><g v-if="inspector"><path :d="`M${sx(inspector.x)} 40V260`" stroke="#6a7f71"/><circle v-for="(r,i) in inspector.rows" :key="r.label" :cx="sx(inspector.x)" :cy="sy(r.y)" r="4" :fill="colors[i%3]" stroke="white"/></g></g></svg>
<div v-if="current.series.length" class="micro-series"><button v-for="(s,i) in current.series" :key="s.label" :style="{color:colors[i%3]}" :class="{'curve-selected':activeCurve===s.label}" @click="focusCurve(s.label)">━ {{s.label}}</button><small>{{t("○ 对照　● 当前","○ Baseline　● Current")}}</small></div><div class="micro-metrics"><div v-for="m in current.metrics" :key="m.label" class="metric-selectable" :class="{'metric-focused':exploration.metric?.label===m.label}" role="button" tabindex="0" :aria-pressed="exploration.metric?.label===m.label" @click="exploration.focusMetric(m.label)" @keydown.enter.prevent="exploration.focusMetric(m.label)" @keydown.space.prevent="exploration.focusMetric(m.label)"><small>{{m.label}}</small><strong>{{fmt(m.value)}} <small>{{m.unit}}</small></strong></div></div><p v-if="config.kind!=='market'" role="status" class="micro-result">{{current.note}}</p></section></template>
<template #parameters><section class="lab-parameters micro-parameters"><header><h3>改变一个条件</h3><button @click="reset">重置本实验</button></header><div class="micro-presets"><template v-if="config.kind==='cournot'">
<button @click="values=initialMicro(id,index)">{{t('最初备货单','First orders')}}</button>
<button @click="comparePlan('joint')">{{t('合计利润最高','Max joint profit')}}</button>
<button @click="comparePlan('eq')">{{t('互为最佳反应','Mutual best replies')}}</button>
<button @click="select(1)">{{t('迁移到发券 →','Try coupons →')}}</button>
</template>
<template v-else-if="config.kind==='matrix'">
<button v-for="fee in [0,70,120]" :key="fee" @click="move('promo',fee)">{{t('费用 ','Fee $')}}{{fee}}</button>
<button @click="select(0)">{{t('返回数量竞争','Back to quantities')}}</button>
</template>
<template v-else-if="design">
<button v-for="plan in design.plans" :key="plan.label" class="case-apply" :aria-pressed="matches(plan.params)" @click="applyCase(plan.params)">{{displayText(plan.label)}}</button>
</template></div><div class="lab-slider-grid" :class="{pairSliders:config.kind==='cournot'}"><ParameterSlider v-for="control in config.controls" :key="control.key" :param="control" :label="control.label" :value="strategic?Number(values[control.key].toFixed(3)):values[control.key]" @change="values[control.key]=$event"/></div></section></template>
<template #chat><section class="lab-chat micro-card"><h3>先预测，再验证</h3><label>改变参数前，你预计什么会变？<textarea v-model="prediction" rows="2" placeholder="写下方向、机制和保持不变的条件"></textarea></label><button @click="checked=true" :disabled="!prediction.trim()">核对机制</button><p v-if="checked">{{current.note}} 请把你的预测与图中当前值和初始值逐项对照。</p></section></template>


<template #explanation><section class="lab-explanation micro-card"><h3>计算与适用条件</h3><MathFormula :tex="config.formula"/><p>{{config.assumptions}}</p><p>{{unit.limit}}</p></section></template>
<template #resources><details class="micro-card"><summary>教材与故事对应</summary><p>平狄克、鲁宾费尔德《微观经济学》第9版，第 {{unit.chapters}} 章。函数和参数为本模块的显式教学设定。</p><ol v-if="strategic"><li>{{t('第 12.2 节，习题 3、6。固定对手，区分自己的最优选择、均衡和合计利润最高的组合。','Section 12.2, exercises 3 and 6. Compare one best reply, equilibrium and joint profit.')}}</li><li>{{t('第 12.4 节。对照两种选择时，先只改一行或一列。','Section 12.4. Compare a unilateral change by moving just one row or column.')}}</li></ol><ol v-else><li v-for="s in microChapters[id].scenes" :key="s.title">{{s.title}}</li></ol><p>{{unit.bridge}}</p></details></template>
<template #test><button class="micro-test" @click="emit('test')">进入本单元练习 · 5题</button></template>
</WorkbenchFrame></template>
<style>
.learning-module .fixed-workbench .micro-presets .case-apply{transition:none!important}
.learning-module .fixed-workbench .micro-presets .case-apply[aria-pressed=true]{background:#335b43!important;color:#fffcef!important;border-color:#335b43!important}
.learning-module .fixed-workbench .micro-chart>.case-line{grid-column:1/-1}
.learning-module .fixed-workbench .micro-presets:has(.case-apply){overflow-x:auto;min-width:0}

.learning-module .fixed-workbench .lab-slider-grid.pairSliders{grid-template-columns:repeat(2,minmax(0,1fr))!important}

.micro-chart{background:#fffdf5;padding:20px;border:1px solid #d8e1d3;border-radius:12px;min-height:480px;box-sizing:border-box}.micro-chart h2{font-size:23px;margin:0 0 10px}.micro-svg .point-label{paint-order:stroke;stroke:#fffdf7;stroke-width:4px;stroke-linejoin:round;pointer-events:none}.micro-svg{width:100%;height:340px;display:block}.micro-svg text{font:12px system-ui;fill:#3b5545}.micro-series{display:flex;flex-wrap:wrap;gap:14px;font-size:14px}.micro-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:15px 0}.micro-metrics>div{background:#edf2e6;padding:10px;border-radius:8px}.micro-metrics small{display:block;font-size:14px;color:#60745e}.micro-metrics strong{font-size:22px;display:block;margin-top:6px}.micro-metrics strong small{display:inline;font-size:13px}.micro-result{line-height:1.7;font-size:16px}.micro-parameters,.micro-card{border:1px solid #d8e1d3;background:#fffdf5;padding:18px;border-radius:10px;margin-top:14px;font-size:16px;line-height:1.7}.micro-parameters header{display:flex;justify-content:space-between;align-items:center;gap:12px}.micro-parameters h3,.micro-card h3{margin:0 0 10px;font-size:19px}.micro-presets{display:flex;gap:8px;margin-bottom:14px}.micro-card textarea{box-sizing:border-box;width:100%;font:inherit;padding:10px;border:1px solid #b9cbb8;border-radius:8px;resize:vertical}.micro-card button,.micro-parameters button,.micro-test{border:1px solid #afc0a9;border-radius:8px;background:#edf2e6;color:#315c46;padding:9px 12px;font:inherit;cursor:pointer}.micro-test{margin:16px 0;background:#315c46;color:white}.micro-reply{white-space:pre-wrap}.micro-matrix{min-height:280px;font-size:15px}.micro-matrix table{width:100%;table-layout:fixed;border-collapse:collapse}.micro-matrix th{font-size:14px;padding:7px}.micro-matrix td{padding:4px}.micro-matrix button{width:100%;padding:16px 5px;background:#f4f4e9;border:2px solid #c9d4c0;border-radius:9px;color:#31513c;font-size:18px;cursor:pointer}.micro-matrix button small{display:block;font-size:12px;margin-top:8px}.micro-matrix .equilibrium{border-color:#306b50;background:#e0eddc}.micro-matrix .selected{outline:3px solid #c39c50;outline-offset:1px}.micro-bars{min-height:230px;padding:16px 0}.micro-bar-row{display:grid;grid-template-columns:140px 1fr 100px;gap:8px;align-items:center;margin:20px 0;font-size:14px}.micro-bar-track{height:30px;background:#f0f2e9;position:relative}.micro-bar-track:after{content:'';position:absolute;left:50%;height:100%;border-left:1px solid #737f71}.micro-bar-track span{position:absolute;height:10px;top:4px;background:#a9c3a9}.micro-bar-track .value-bar{top:17px;background:#306b50}.micro-bar-track .negative{background:#b36b4d}.micro-bar-row output small{display:block;font-size:12px;color:#70826d}.micro-bars>p{font-size:13px}.micro-card summary{cursor:pointer;font-weight:600}.micro-parameters>p{font-size:13px;color:#65745d}@media(max-width:700px){.micro-chart{padding:12px}.micro-svg{height:290px}.micro-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.micro-bar-row{grid-template-columns:100px 1fr 70px}.micro-matrix button{font-size:14px}.micro-matrix th{font-size:12px}}
</style>

<style>
.micro-lab .micro-step-caption{display:none}
@media(min-width:1000px){
 .compact-islm-lab .micro-lab{display:flex;flex-direction:column;height:100%;min-height:0;box-sizing:border-box}
 .compact-islm-lab .micro-lab .islm-lab-grid{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);flex:1;min-height:0;align-items:start;overflow:auto}
 .compact-islm-lab .micro-lab .lab-left,.compact-islm-lab .micro-lab .lab-right{display:block;min-height:0}
 .compact-islm-lab .micro-lab .micro-chart{min-height:0;display:block}
 .micro-lab .micro-svg{height:clamp(240px,32dvh,330px)}
 .micro-lab .micro-bars,.micro-lab .micro-matrix{min-height:190px}
 .micro-lab .micro-metrics{margin:8px 0}.micro-lab .micro-metrics>div{padding:7px}.micro-lab .micro-metrics strong{font-size:20px}
 .micro-lab .micro-result{margin:7px 0}
 .micro-lab .micro-parameters{margin-top:8px}.micro-lab .micro-presets{margin:7px 0}.micro-lab .micro-parameters>p{margin:6px 0}
 .micro-lab .micro-card{padding:12px;margin-top:8px}.micro-lab .lab-bubble{height:auto;min-height:65px}
 .micro-lab .lab-explanation{max-height:none;overflow:visible}
}
</style>

<style>.micro-svg text{font-size:16px}.micro-lab .lab-pixel-strip svg{height:38px!important;width:20px!important}</style>
