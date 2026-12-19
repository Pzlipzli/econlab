<script setup>
import {ref,reactive,computed,watch,onMounted,onBeforeUnmount} from 'vue'
import {configs,solve,solveMM,fmt} from '../classicModels.js'
import {t} from '../i18n.js'
import EconText from './EconText.vue'
import MathFormula from './MathFormula.vue'
const props=defineProps({id:String,params:Object,regime:String,lesson:Number,focus:String,threeStep:Boolean,comparison:Object})
const box=ref(null),width=ref(460),height=ref(420),baseline=ref(true)
const drawn=reactive({...props.params});let frame,observer
watch(()=>({...props.params}),target=>{cancelAnimationFrame(frame);const from={...drawn},start=performance.now();if(matchMedia('(prefers-reduced-motion: reduce)').matches){Object.assign(drawn,target);return}const tick=now=>{const s=Math.min(1,(now-start)/800),p=1-(1-s)**3;for(const k in target)drawn[k]=from[k]+(target[k]-from[k])*p;if(s<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)})
onMounted(()=>{observer=new ResizeObserver(([e])=>{width.value=Math.max(240,e.contentRect.width);height.value=Math.max(160,e.contentRect.height)});observer.observe(box.value)})
onBeforeUnmount(()=>{observer?.disconnect();cancelAnimationFrame(frame)})
const mm=computed(()=>props.id==='mm'),mf=computed(()=>props.id==='mf')
const rateCeiling=computed(()=>Math.ceil((props.params.ru+(props.params.ru-4)*.7/.3+2)/10)*10)
const ranges=computed(()=>mm.value?{x:[0,70],y:[0,rateCeiling.value],xt:[0,20,40,60,70],yt:Array.from({length:6},(_,i)=>rateCeiling.value*i/5)}:mf.value?{x:[100,300],y:[0,3],xt:[100,150,200,250,300],yt:[0,1,2,3]}:{x:[0,400],y:[0,12],xt:[0,100,200,300,400],yt:[0,3,6,9,12]})
const right=computed(()=>width.value-20),bottom=computed(()=>height.value-44)
const x=v=>52+(v-ranges.value.x[0])/(ranges.value.x[1]-ranges.value.x[0])*(right.value-52)
const y=v=>bottom.value-(v-ranges.value.y[0])/(ranges.value.y[1]-ranges.value.y[0])*(bottom.value-32)
const r=computed(()=>solve(props.id,drawn,props.regime)),actual=computed(()=>solve(props.id,props.params,props.regime))
const comparison=computed(()=>props.comparison||configs[props.id].base)
const base=computed(()=>solve(props.id,comparison.value,props.regime))
const point=computed(()=>mm.value?[drawn.leverage,r.value.re]:[r.value.y,mf.value?r.value.e:r.value.i])
const line=(fn)=>Array.from({length:81},(_,i)=>{const v=ranges.value.x[0]+i/80*(ranges.value.x[1]-ranges.value.x[0]);return `${x(v)},${y(fn(v))}`}).join(' ')
function curves(p){const a=solve(props.id,p,props.regime);if(mm.value)return{first:line(v=>solveMM({...p,leverage:v}).re),second:line(()=>4),third:line(v=>solveMM({...p,leverage:v}).wacc),reference:line(()=>p.ru)};if(mf.value)return{first:line(v=>(.6*v-a.a)/40),second:`${x(a.y)},${y(0)} ${x(a.y)},${y(3)}`};return{first:line(v=>(a.a-.4*v)/10),second:line(v=>(v-p.m)/20)}}
const hasChanges=computed(()=>Object.keys(configs[props.id].base).some(k=>props.params[k]!==comparison.value[k]))
const lines=computed(()=>curves(drawn)),old=computed(()=>curves(comparison.value))
const names=computed(()=>mm.value?['rE','rD','WACC']:mf.value?['IS*','LM*']:['IS','LM'])
const yTitle=computed(()=>mm.value?t('要求回报率（%）','Required return (%)'):mf.value?t('汇率 e（本币 / 外币）','e (domestic / foreign currency)'):t('利率 i（%）','Interest rate i (%)'))
const xTitle=computed(()=>mm.value?t('债务占比 D/V（%）','Debt share D/V (%)'):t('产出 Y（教学单位）','Output Y (teaching units)'))
const showPoint=computed(()=>mm.value?props.lesson>=2:props.lesson===2||props.lesson===5)
const showFirst=computed(()=>!mm.value||props.lesson>=2)
const construction=computed(()=>{
 if(props.lesson>1)return[]
 if(mm.value)return props.lesson===0?[[0,props.params.ru]]:[]
 if(mf.value)return props.lesson===0?[[(base.value.a+20)/.6,.5],[(base.value.a+60)/.6,1.5]]:[[200,.5],[200,1.5]]
 return props.lesson===0?[[(actual.value.a-30)/.4,3],[(actual.value.a-70)/.4,7]]:[[props.params.m+60,3],[props.params.m+140,7]]
})
const valueMax=computed(()=>Math.max(actual.value.v||0,actual.value.vu||0,1))
</script>
<template>
 <div class="plot-legend classic-legend"><span v-if="showFirst" class="demand-text">━ {{ names[0] }}</span><span v-if="lesson>=1" class="supply-text">━ {{ names[1] }}</span><span v-if="mm && lesson>=3" class="wacc-text">━ WACC</span><span v-if="mm">┄ rᵤ = {{ params.ru }}%</span><span v-else>┄ {{ t('对照','Reference') }}</span></div>
 <p v-if="mf" class="axis-convention"><EconText :text="t('e ↑ = 本币贬值 · i = i* = 4%','e ↑ = depreciation · i = i* = 4%')"/></p>
 <div ref="box" class="plot-area classic-plot"><svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="`${configs[id].title}: ${mm?'rE='+fmt(actual.re)+'%, WACC='+fmt(actual.wacc)+'%':'Y='+fmt(actual.y)+', '+(mf?'e='+fmt(actual.e):'i='+fmt(actual.i)+'%')}`">
  <defs><clipPath :id="`clip-${id}`"><rect x="52" y="32" :width="right-52" :height="bottom-32"/></clipPath></defs>
  <text x="52" y="17" class="axis-title">{{ yTitle }}</text>
  <g v-for="v in ranges.yt" :key="`y${v}`"><line x1="52" :x2="right" :y1="y(v)" :y2="y(v)" class="grid-line"/><text x="43" :y="y(v)+4" text-anchor="end">{{ v }}</text></g>
  <g v-for="v in ranges.xt" :key="`x${v}`"><text :x="x(v)" :y="bottom+19" text-anchor="middle">{{ v }}</text></g>
  <text :x="right" :y="height-5" text-anchor="end" class="axis-title">{{ xTitle }}</text>
  <g :clip-path="`url(#clip-${id})`">
   <template v-if="!mm && baseline && (threeStep?hasChanges:lesson>=3)"><polyline :points="old.first" class="base-curve"/><polyline v-if="!threeStep || lesson>=1" :points="old.second" class="base-curve"/><circle v-if="!threeStep || lesson===2" :cx="x(base.y)" :cy="y(mf?base.e:base.i)" r="3" class="baseline-point"/></template>
   <polyline v-if="mm" :points="lines.reference" class="base-curve"/>
   <polyline v-if="showFirst" :key="`first-${lesson}`" :points="lines.first" pathLength="1" :class="['demand-curve',{'curve-forming':lesson===(mm?2:0),'curve-muted':focus==='supply',emphasized:focus!=='supply'}]"/>
   <polyline v-if="lesson>=1" :key="`second-${lesson}`" :points="lines.second" pathLength="1" :class="['supply-curve',{'curve-forming':lesson===1,'curve-muted':focus==='demand',emphasized:focus!=='demand'}]"/>
   <polyline v-if="mm && lesson>=3" :points="lines.third" :class="['wacc-curve',{'curve-forming':lesson===3}]" pathLength="1"/>
   <template v-if="mf && regime==='fixed' && lesson>=3"><line x1="52" :x2="right" :y1="y(1)" :y2="y(1)" class="peg-line"/><line v-if="lesson===3" :x1="x(params.m+80)" :x2="x(params.m+80)" :y1="y(0)" :y2="y(3)" class="attempt-line"/></template>
   <g v-for="(p,i) in construction" :key="`construction-${lesson}-${i}`" class="construction-points"><circle :cx="x(p[0])" :cy="y(p[1])" r="4" :class="lesson===0?'demand-point':'supply-point'"/><text :x="x(p[0])+8" :y="y(p[1])-9">{{ `(${fmt(p[0])}, ${fmt(p[1])})` }}</text></g>
   <template v-if="showPoint"><line x1="52" :x2="x(point[0])" :y1="y(point[1])" :y2="y(point[1])" class="guide"/><line :x1="x(point[0])" :x2="x(point[0])" :y1="y(point[1])" :y2="bottom" class="guide"/><circle :cx="x(point[0])" :cy="y(point[1])" r="5" class="eq-point"/></template>
   <circle v-if="mm && lesson>=3" :cx="x(drawn.leverage)" :cy="y(r.wacc)" r="5" class="wacc-point"/>
  </g>
  <text v-if="showPoint" :x="Math.min(right-8,Math.max(70,x(point[0])+9))" :y="Math.max(46,y(point[1])-10)" :text-anchor="point[0]>ranges.x[1]*.85?'end':'start'" class="eq-label">{{ mm?`rE ${fmt(actual.re)}%`:threeStep?(hasChanges?'E₁':'E₀'):lesson===2?'E₀':'E₁' }}</text>
  <text v-if="mf && regime==='fixed' && lesson>=3" :x="right-3" :y="y(1)-8" text-anchor="end">{{ t('固定 e=1','Peg e=1') }}</text>
 </svg></div>
 <div v-if="!mm && !threeStep" class="chart-options"><label><input v-model="baseline" type="checkbox"/>{{ t('初始对照','Baseline comparison') }}</label><span v-if="mf && regime==='fixed' && lesson===3" class="supply-text">┆ {{ t('投放目标 LM*','Attempted LM*') }}</span></div>
 <div v-if="mm && lesson>=3" class="mm-value-comparison" aria-label="MM I">
  <div class="value-heading"><strong>MM I · <EconText :text="t('企业价值','Firm value')"/></strong><small>{{ t('同一公司税率','Same corporate tax rate') }} {{ params.tax }}%</small></div>
  <div class="value-row"><span>Vᵤ</span><div><i :style="{width:`${actual.vu/valueMax*100}%`}"/></div><output>{{ fmt(actual.vu) }}</output></div>
  <div class="value-row"><span>Vʟ</span><div><i class="levered-bar" :style="{width:`${actual.v/valueMax*100}%`}"/></div><output>{{ fmt(actual.v) }}</output></div>
  <p><EconText :text="t('利息税盾','Interest tax shield')"/> T꜀D = {{ fmt(actual.shield) }}</p>
 </div>
 <div class="classic-formulas">
  <template v-if="id==='islm'"><MathFormula :tex="String.raw`\mathrm{IS}:\quad 0.4Y+10i=${fmt(actual.a)}`"/><MathFormula :tex="String.raw`\mathrm{LM}:\quad Y-20i=${params.m}`"/><MathFormula tex="A=I_0+G-0.6T"/><MathFormula :style="{visibility:showPoint?'visible':'hidden'}" :tex="String.raw`Y^{*}=${fmt(actual.y)},\quad i^{*}=${fmt(actual.i)}\%`"/></template>
  <template v-else-if="mf"><p><b class="demand-text">IS*</b> 0.6Y = {{ fmt(actual.a) }} + 40e</p><p><b class="supply-text">LM*</b> Y = M/P + 80</p><small>{{ regime==='fixed'?t('固定汇率：e=1；最终货币量由均衡决定。','Peg: e=1; equilibrium determines final money.'):t('浮动汇率：货币量给定；汇率调整。','Float: money is given; the exchange rate adjusts.') }}</small><p v-if="showPoint" class="model-result">Y* = {{ fmt(actual.y) }} · e* = {{ fmt(actual.e) }}<br/>M/P = {{ fmt(actual.money) }}</p></template>
  <template v-else><p><b>MM I</b> Vʟ = Vᵤ + T꜀D</p><p><b class="demand-text">MM II</b> rE = rᵤ + (rᵤ − rD)(1 − T꜀)D/E</p><p><b class="wacc-text">WACC</b> = rᵤ(1 − T꜀D/Vʟ)</p><small>Vᵤ = EBIT(1 − T꜀)/rᵤ · rD = 4%</small></template>
 </div>
</template>
