<script setup>
import {computed,ref} from 'vue'
import {t} from '../i18n.js'
import {marketPoint} from '../marketDay.js'
const props=defineProps({step:Object,amount:Number,enabled:Boolean})
const emit=defineEmits(['adjust'])
const svg=ref(null)
const before=computed(()=>marketPoint(props.step))
const now=computed(()=>marketPoint(props.step,props.amount))
const demand=computed(()=>props.step.id==='fair')
const fmt=n=>Number(n.toFixed(2))
const x=q=>52+(q-15)*11,y=p=>284-(p-4)*14
const px=s=>x(s.quantity),py=s=>y(s.price)
const path=(s,isDemand)=>isDemand
 ? 'M'+x(15)+' '+y(s.demand-6)+' L'+x(55)+' '+y(s.demand-22)
 : 'M'+x(15)+' '+y(s.cost+3)+' L'+x(55)+' '+y(s.cost+11)
const moving=computed(()=>path(now.value,demand.value))
const gripX=computed(()=>x(demand.value?22:48))
const gripY=computed(()=>y(demand.value?now.value.demand-.4*22:now.value.cost+.2*48))
let drag=null
function localY(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.value.getScreenCTM().inverse()).y}
function start(e){
 if(!props.enabled||e.button!==0)return
 drag={pointer:e.pointerId,start:localY(e),initial:props.amount}
 svg.value.setPointerCapture(e.pointerId)
}
function move(e){
 if(!props.enabled||drag?.pointer!==e.pointerId)return
 const units=drag.initial+(drag.start-localY(e))/(14*(demand.value ? .4 : 1))
 emit('adjust',units)
}
function stop(){drag=null}
</script>
<template>
<svg ref="svg" class="market-plot" viewBox="0 0 535 334" role="img"
 :aria-label="t('面包市场，价格 '+fmt(now.price)+' 元，销量 '+fmt(now.quantity)+' 份','Bread market. Price $'+fmt(now.price)+', sales '+fmt(now.quantity)+' portions.')"
 @pointermove="move" @pointerup="stop" @pointercancel="stop" @lostpointercapture="stop">
 <defs><clipPath id="bread-domain"><rect x="52" y="32" width="440" height="252"/></clipPath></defs>
 <g v-for="p in [4,8,12,16,20]" :key="p">
  <path :d="'M52 '+y(p)+' H492'" stroke="#e1e6df"/>
  <text x="39" :y="y(p)+5" text-anchor="end">{{p}}</text>
 </g>
 <g v-for="q in [20,30,40,50]" :key="q">
  <path :d="'M'+x(q)+' 32 V284'" stroke="#e8ece5"/>
  <text :x="x(q)" y="304" text-anchor="middle">{{q}}</text>
 </g>
 <path d="M52 32 V284 H492" fill="none" stroke="#8b9b92" stroke-width="1.3"/>
 <text x="16" y="19">{{t('价格（元 / 份）','Price ($ per portion)')}}</text>
 <text x="492" y="327" text-anchor="end">{{t('销量（份）','Portions sold')}}</text>
 <g clip-path="url(#bread-domain)" fill="none">
  <path v-if="amount>0" :d="path(before,demand)" stroke="#8b9c99" stroke-dasharray="5 5" stroke-width="2"/>
  <path :d="path(now,true)" stroke="#1c705f" stroke-width="3.3"/>
  <path :d="path(now,false)" stroke="#b66835" stroke-width="3.3"/>
  <path :d="'M52 '+py(now)+' H'+px(now)+' V284'" stroke="#4b675c" stroke-width="1.5" stroke-dasharray="3 4"/>
 </g>
 <circle v-if="amount>0" :cx="px(before)" :cy="py(before)" r="5" fill="#fff" stroke="#7a918b" stroke-width="2"/>
 <circle :cx="px(now)" :cy="py(now)" r="6.5" stroke="#fffef8" stroke-width="2.5" fill="#193d35"/>
 <g :transform="'translate('+px(now)+','+(py(now)-59)+')'">
  <rect x="-70" y="-16" width="140" height="30" fill="#21483c" rx="7"/>
  <text y="4" text-anchor="middle" class="price-flag">{{t(fmt(now.price)+' 元 · '+fmt(now.quantity)+' 份','$'+fmt(now.price)+' · '+fmt(now.quantity)+' sold')}}</text>
 </g>
 <g v-if="enabled" class="curve-hit" @pointerdown.prevent="start">
  <path :d="moving" stroke="transparent" stroke-width="26" fill="none" clip-path="url(#bread-domain)"/>
  <circle :cx="gripX" :cy="gripY" r="13" :fill="demand?'#1c705f':'#b66835'" stroke="white" stroke-width="2"/>
  <path :transform="'translate('+gripX+','+gripY+')'" d="M-4 -3 L0 -7 L4 -3 M-4 3 L0 7 L4 3" stroke="white" fill="none" stroke-width="1.8" stroke-linecap="round"/>
 </g>
</svg>
</template>
<style scoped>
.market-plot{display:block;width:100%;height:100%;min-height:0;user-select:none;overflow:visible}
.market-plot text{font:14px system-ui,sans-serif;fill:#54695f}
.market-plot .price-flag{font-weight:600;fill:white}
.curve-hit{cursor:ns-resize;touch-action:none}
</style>
