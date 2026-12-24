<script setup>
import {ArrowRight} from '../pixelArrows.js'
import PredictionCross from './PredictionCross.vue'
import {computed} from 'vue'
import {language,t} from '../i18n.js'
import {format,pair} from '../predictions/experiment.js'
const props=defineProps({spec:Object,position:Number,enabled:Boolean,explored:Boolean})
const emit=defineEmits(['adjust'])
const en=computed(()=>language.value==='en')
const name=v=>pair(v,en.value)
const label=(v,key)=>format(v,key,en.value)

const plot=computed(()=>{
 const s=props.spec
 if(s.qualitative)return []
 const hidden=!props.explored
 const steps=Math.min(160,s.count)
 const sampled=Array.from({length:steps+1},(_,i)=>{const j=Math.round(s.count*i/steps);return {j,y:s.read(j)}})
 return s.metrics.map((metric,k)=>{
  const vals=sampled.map(point=>point.y[k])
  const low=Math.min(...vals),high=Math.max(...vals)
  const x=i=>30+i/s.count*438
  const y=value=>hidden||high-low<1e-8?52:86-(value-low)/(high-low)*68
  const path=sampled.map(({j,y:values},i)=>(i?'L':'M')+x(j)+' '+y(values[k])).join(' ')
  return {path,x,y,metric,base:vals[0],color:k?'#b45f32':'#18705b',range:[low,high]}
 })
})
let pointer=null
function down(e){
 if(!props.enabled||e.button!==0)return
 pointer=e.pointerId
 e.currentTarget.setPointerCapture(pointer)
 move(e)
}
function move(e){
 if(!props.enabled||e.pointerId!==pointer)return
 const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(e.currentTarget.getScreenCTM().inverse()).x
 emit('adjust',Math.round((x-30)*props.spec.count/438))
}
function stop(){pointer=null}
</script>
<template>
<div v-if="spec.qualitative" class="relation">
 <div class="stem">{{name(spec.control)}}</div>
 <svg viewBox="0 0 480 212" aria-hidden="true">
  <path v-for="i in [0,1]" :key="i" :d="'M240 1 V18 Q240 28 '+(i?250:230)+' 28 H'+(i?353:127)+' Q'+(i?365:115)+' 28 '+(i?365:115)+' 43 V202'" fill="none" :stroke="position===i?'#23755b':'#ccd7cd'" stroke-width="3"/>
 </svg>
 <div class="routes">
  <button v-for="i in [0,1]" :key="i" type="button" :disabled="!enabled" :aria-pressed="position===i" @click="emit('adjust',i)">
   <b>{{name(spec.value(i))}}</b>
   <ArrowRight :size="22" style="transform:rotate(90deg)"/>
   <span>{{i&&!explored?'?':name(spec.read(i)[0])}}</span>
  </button>
 </div>
</div>
<PredictionCross v-else-if="spec.graph" :spec="spec" :position="position" :enabled="enabled" @adjust="emit('adjust',$event)"/>
<div v-else class="traces" :class="{enabled}">
 <article v-for="(p,k) in plot" :key="k" :style="{'--trace':p.color}">
  <header><strong>{{name(p.metric)}}</strong><output><small v-if="position">{{label(p.base,p.metric)}} → </small>{{label(spec.read(position)[k],p.metric)}}</output></header>
  <svg viewBox="0 0 498 106" preserveAspectRatio="none" :aria-label="name(p.metric)" role="img" @pointerdown="down" @pointermove="move" @pointerup="stop" @pointercancel="stop" @lostpointercapture="stop">
   <path v-for="j in [0,1,2,3,4]" :key="j" :d="'M'+(30+j*109.5)+' 12 V94'" stroke="#e2e8e1" :opacity="!spec.discrete||j%4===0?1:0"/>
   <path :d="'M30 '+p.y(p.base)+' H468'" stroke="#8da398" stroke-width="1.5" stroke-dasharray="5 5"/>
   <template v-if="explored">
    <path v-if="!spec.discrete" :d="p.path" fill="none" :stroke="p.color" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <template v-else>
     <path :d="p.path" stroke-dasharray="5 6" stroke-width="2" :stroke="p.color" opacity=".55" fill="none"/>
     <rect v-for="j in [0,1]" :key="j" :x="p.x(j)-18" :y="p.y(spec.read(j)[k])-3" width="36" height="6" rx="3" :fill="p.color" opacity=".8"/>
    </template>
   </template>
   <circle cx="30" :cy="p.y(p.base)" r="5" stroke="#748f84" stroke-width="2" fill="white"/>
   <path :d="'M'+p.x(position)+' 6 V100'" stroke="#324e43" opacity=".5" stroke-dasharray="3 4"/>
   <g :transform="'translate('+p.x(position)+','+p.y(spec.read(position)[k])+')'">
    <circle r="13" :fill="p.color" stroke="#fff" stroke-width="2"/>
    <path v-if="enabled" d="M-3 -4 L-7 0 L-3 4 M3 -4 L7 0 L3 4" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle v-else r="3" fill="white"/>
   </g>
  </svg>
  <footer><span>{{label(spec.value(0),spec.control)}}</span><span>{{name(spec.control)}}</span><span>{{label(spec.value(spec.count),spec.control)}}</span></footer>
 </article>
</div>
</template>
<style scoped>
.traces{display:flex;height:100%;flex-direction:column;justify-content:center;gap:12px;user-select:none}
.traces article{flex:1;max-height:208px;min-height:0;display:grid;grid-template-rows:30px minmax(0,1fr) 22px;border-bottom:1px solid #e0e6df;padding:0 4px 7px}
.traces article:last-child{border:0}
.traces header,.traces footer{display:flex;align-items:center;justify-content:space-between;line-height:1.15}
.traces header{color:var(--trace);font-size:16px}
.traces output{color:inherit;font-size:19px;font-weight:650;font-variant-numeric:tabular-nums}
.traces output small{font-size:14px;color:#667a70;font-weight:400}.traces footer{font-size:13px;color:#536d60}
.traces svg{height:100%;width:100%;touch-action:none}
.enabled svg{cursor:ew-resize}
.relation{height:100%;position:relative;display:flex;justify-content:center;align-items:center;flex-direction:column;gap:30px}
.stem{border:1px solid #a5c2b4;border-radius:10px;padding:9px 22px;font-weight:600;font-size:18px;z-index:1;background:#f1f7ee}
.relation>svg{position:absolute;top:23%;width:100%;height:66%}
.routes{z-index:1;display:grid;grid-template-columns:1fr 1fr;width:100%;gap:18px}
.relation .routes button{cursor:pointer;background:none;border:0;padding:4px;opacity:1;border-radius:10px;display:grid;gap:10px;justify-content:stretch;justify-items:center;white-space:normal;text-align:center;font:inherit;line-height:1.25;color:#64776e}
.routes button:disabled{cursor:default}
.routes b,.routes span{box-sizing:border-box;width:100%;min-height:66px;display:grid;place-items:center;font-weight:550;padding:9px;background:#fcfdf9;border:1px solid #c8d6ce;border-radius:10px;font-size:16px}
.routes svg{background:#fffef8}
.routes button[aria-pressed=true] b{background:#25644e;color:white;border-color:#25644e}
.routes button[aria-pressed=true] span{background:#e4f2ea;color:#175745;border-color:#86b8a3}
</style>
