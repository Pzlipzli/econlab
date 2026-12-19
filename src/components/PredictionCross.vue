<script setup>
import {computed,ref} from 'vue'
import {language,t} from '../i18n.js'
import {pair,format} from '../predictions/experiment.js'
const props=defineProps({spec:Object,position:Number,enabled:Boolean})
const emit=defineEmits(['adjust'])
const s=props.spec,graph=s.graph
const en=computed(()=>language.value==='en')
const [xmin,xmax,ymin,ymax]=graph.domain
const x=q=>58+(q-xmin)*420/(xmax-xmin),y=p=>247-(p-ymin)*211/(ymax-ymin)
const eq=computed(()=>graph.point(s.read(props.position)))
const colors=['#1b705d','#ac572e']
const curve=(i,p)=>'M'+x(xmin)+' '+y(graph.curves(xmin,s.value(p))[i])+' L'+x(xmax)+' '+y(graph.curves(xmax,s.value(p))[i])
const grip=p=>y(graph.curves(graph.grip,s.value(p))[graph.moving])
const svg=ref(null)
let drag=null
function local(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.value.getScreenCTM().inverse()).y}
function down(e){
 if(!props.enabled||e.button!==0)return
 drag={id:e.pointerId,y:local(e),initial:props.position}
 svg.value.setPointerCapture(e.pointerId)
}
function move(e){
 if(drag?.id!==e.pointerId||!props.enabled)return
 emit('adjust',Math.round(drag.initial+(local(e)-drag.y)*s.count/(grip(s.count)-grip(0))))
}
function stop(){drag=null}
const tick=z=>Number(z.toFixed(3))
</script>
<template>
<div class="cross">
 <div class="legend"><span v-for="(l,k) in graph.labels" :key="l" :style="{color:colors[k]}">● {{pair(l,en)}}</span><span v-if="position">┄ {{t('原来','Before')}}</span></div>
 <svg ref="svg" viewBox="0 0 520 292" @pointermove="move" @pointerup="stop" @pointercancel="stop" @lostpointercapture="stop">
  <defs><clipPath id="prediction-axes"><rect x="58" y="36" width="420" height="211"/></clipPath></defs>
  <text x="10" y="20">{{pair(graph.y,en)}}</text>
  <text x="480" y="289" text-anchor="end">{{pair(graph.x,en)}}</text>
  <g v-for="i in [0,1,2,3,4,5]" :key="i">
   <path :d="'M58 '+(36+211*i/5)+' H478 M'+(58+84*i)+' 36 V247'" stroke="#dde6dd"/>
   <text text-anchor="end" x="49" :y="41+211*i/5">{{tick(ymax-(ymax-ymin)*i/5)}}</text>
   <text text-anchor="middle" :x="58+84*i" y="265">{{tick(xmin+(xmax-xmin)*i/5)}}</text>
  </g>
  <g clip-path="url(#prediction-axes)" fill="none">
   <path v-if="position" :d="curve(graph.moving,0)" stroke="#93a69d" stroke-dasharray="6 4" stroke-width="2"/>
   <path v-for="k in [0,1]" :key="k" :d="curve(k,position)" :stroke="colors[k]" stroke-width="3"/>
   <path :d="'M58 '+y(eq[1])+' H'+x(eq[0])+' V247'" stroke="#3c5a50" stroke-width="1.5" stroke-dasharray="4 4"/>
  </g>
  <circle :cx="x(eq[0])" :cy="y(eq[1])" r="6" fill="#213e33" stroke="white" stroke-width="2"/>
  <g v-if="enabled" @pointerdown.prevent="down" style="cursor:ns-resize;touch-action:none">
   <path :d="curve(graph.moving,position)" stroke="transparent" stroke-width="24" clip-path="url(#prediction-axes)"/>
   <circle :cx="x(graph.grip)" :cy="grip(position)" r="14" :fill="colors[graph.moving]" stroke="white" stroke-width="2"/>
   <path :transform="'translate('+x(graph.grip)+','+grip(position)+')'" d="M-5 -3 L0 -8 L5 -3 M-5 3 L0 8 L5 3" fill="none" stroke="white" stroke-width="2"/>
  </g>
 </svg>
 <div class="readouts"><span v-for="(m,k) in s.metrics" :key="m">{{pair(m,en)}} <strong>{{format(s.read(position)[k],m,en)}}</strong></span></div>
</div>
</template>
<style scoped>
.cross{display:grid;min-height:0;grid-template-rows:30px minmax(0,1fr) 28px;user-select:none}
.cross svg{width:100%;height:100%;touch-action:none}
.cross text{fill:#4f665c;font:14px system-ui,sans-serif}
.legend,.readouts{display:flex;justify-content:center;align-items:center;gap:26px;font-size:15px}
.readouts strong{font-size:17px;color:#1b705d}
</style>
