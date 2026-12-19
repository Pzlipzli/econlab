<script setup>
import {ref,computed,onBeforeUnmount} from 'vue'
import {Plus,Minus,Scan,Maximize2} from 'lucide-vue-next'
import {t} from '../i18n.js'
defineProps({expanded:Boolean,label:String})
defineEmits(['expand'])
const viewport=ref(null),scale=ref(1),offset=ref({x:0,y:0}),dragging=ref(false)
const style=computed(()=>({transform:`translate(${offset.value.x}px,${offset.value.y}px) scale(${scale.value})`}))
let pointer=null,suppress=false,suppressTimer
function constrain(x,y,s=scale.value){const r=viewport.value.getBoundingClientRect();return {x:Math.max(64-r.width*s,Math.min(r.width-64,x)),y:Math.max(64-r.height*s,Math.min(r.height-64,y))}}
function zoom(factor,point){const r=viewport.value.getBoundingClientRect(),p=point||{x:r.width/2,y:r.height/2},next=Math.max(.5,Math.min(4,scale.value*factor)),ratio=next/scale.value;offset.value=constrain(p.x-(p.x-offset.value.x)*ratio,p.y-(p.y-offset.value.y)*ratio,next);scale.value=next}
function reset(){scale.value=1;offset.value={x:0,y:0}}
function wheel(e){const r=viewport.value.getBoundingClientRect();zoom(Math.exp(-Math.max(-100,Math.min(100,e.deltaY))*.008),{x:e.clientX-r.left,y:e.clientY-r.top})}
function down(e){if(e.button!==0||e.target.closest('.viewport-tools')||pointer)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,origin:{...offset.value}}}
function move(e){if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;if(!dragging.value&&Math.hypot(dx,dy)<5)return;if(!dragging.value){dragging.value=true;viewport.value.setPointerCapture(e.pointerId)}offset.value=constrain(pointer.origin.x+dx,pointer.origin.y+dy)}
function up(e){if(!pointer||pointer.id!==e.pointerId)return;if(dragging.value){suppress=true;clearTimeout(suppressTimer);suppressTimer=setTimeout(()=>suppress=false,200);if(viewport.value.hasPointerCapture(e.pointerId))viewport.value.releasePointerCapture(e.pointerId)}pointer=null;dragging.value=false}
function click(e){if(e.target.closest('.viewport-tools'))return;if(suppress){e.preventDefault();e.stopImmediatePropagation();suppress=false}}
function key(e){if(e.target!==viewport.value)return;if(['+','=','-','0','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='0')reset();else if(e.key==='+'||e.key==='=')zoom(1.25);else if(e.key==='-')zoom(.8);else offset.value=constrain(offset.value.x+({ArrowLeft:40,ArrowRight:-40}[e.key]||0),offset.value.y+({ArrowUp:40,ArrowDown:-40}[e.key]||0))}}
onBeforeUnmount(()=>clearTimeout(suppressTimer))
</script>
<template>
 <div ref="viewport" class="zoom-viewport" :class="{'is-dragging':dragging}" tabindex="0" role="group" :aria-label="label" :data-zoom="scale.toFixed(2)" @wheel.prevent="wheel" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @lostpointercapture="up" @click.capture="click" @keydown="key">
  <div class="zoom-content" :style="style"><slot/></div>
  <div class="viewport-tools" @pointerdown.stop @wheel.stop @click.stop>
   <button :aria-label="t('缩小','Zoom out')" :disabled="scale<=.5" @click="zoom(.8)"><Minus :size="16"/></button>
   <button :aria-label="t('放大','Zoom in')" :disabled="scale>=4" @click="zoom(1.25)"><Plus :size="16"/></button>
   <button :aria-label="t('恢复视图','Reset view')" @click="reset"><Scan :size="16"/></button>
   <button v-if="!expanded" :aria-label="t('展开视图','Expand view')" @click="$emit('expand')"><Maximize2 :size="16"/></button>
  </div>
 </div>
</template>
