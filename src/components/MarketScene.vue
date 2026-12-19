<script setup>
import {ref,onMounted,onBeforeUnmount} from 'vue'
import {t} from '../i18n.js'
import EconText from './EconText.vue'
defineProps({lesson:Number,content:Object,background:{type:String,default:'market-plaza.png'},sceneLabel:String})
const stage=ref(null),sceneHeight=ref(320)
let observer
onMounted(()=>{observer=new ResizeObserver(entries=>{const r=entries[0].contentRect;sceneHeight.value=Math.max(256,r.height/r.width*380)});observer.observe(stage.value)})
onBeforeUnmount(()=>observer?.disconnect())
const people=[{x:64,y:160,asset:'resident-green-walk.png'},{x:96,y:176,asset:'resident-blue-walk.png'},{x:128,y:160,asset:'resident-green-walk.png'}]
const asset=name=>`/assets/modern-market/${name}`
</script>
<template>
 <section class="modern-market story-market" :aria-label="sceneLabel || t('市场对话','Market conversation')">
  <div ref="stage" class="modern-stage">
   <svg :viewBox="`10 ${(256-sceneHeight)/2} 380 ${sceneHeight}`" class="modern-world" role="group" :aria-label="sceneLabel || t('消费者与商店的对话','A conversation between consumers and the shop')">
    <defs><pattern id="market-paving" patternUnits="userSpaceOnUse" width="16" height="16"><svg width="16" height="16" viewBox="0 0 16 16" overflow="hidden"><image :href="asset(background)" width="400" height="256"/></svg></pattern></defs>
    <rect x="0" y="-400" width="400" height="1056" fill="url(#market-paving)"/><rect x="0" y="256" width="400" height="400" fill="#55525b"/>
    <image :href="asset(background)" width="400" height="256"/>
    <g :class="{'actor-selected':content.focus==='demand'||content.focus==='both'}"><rect x="55" y="157" width="99" height="55" rx="6" class="actor-selection demand-selection"/>
     <g v-for="(person,i) in people" :key="i" class="idle-person" :style="{'animation-delay':`${i*-.55}s`}"><svg :x="person.x" :y="person.y" width="16" height="32" viewBox="0 0 16 32" overflow="hidden"><image :href="asset(person.asset)" x="-288" width="384" height="32"/></svg></g>
    </g>
    <g :class="{'actor-selected':content.focus==='supply'||content.focus==='both'}"><rect x="297" y="171" width="30" height="40" rx="5" class="actor-selection supply-selection"/><g class="idle-person" style="animation-delay:-.8s"><svg x="304" y="176" width="16" height="32" viewBox="0 0 16 32" overflow="hidden"><image :href="asset('shopkeeper-walk.png')" x="-288" width="384" height="32"/></svg></g></g>
    <foreignObject v-for="bubble in content.bubbles" :key="`${lesson}-${bubble.side}`" :x="bubble.side==='demand'?18:content.bubbles.length>1?208:162" y="4" :width="content.bubbles.length>1?174:220" height="150" class="speech-object"><div xmlns="http://www.w3.org/1999/xhtml" class="speech-anchor"><div :class="['speech-bubble',bubble.side]" :data-speaker="bubble.side"><strong>{{ bubble.speaker || (bubble.side==='demand'?t('消费者','Consumers'):t('店主','Shopkeeper')) }}</strong><p><EconText :text="bubble.text"/></p></div></div></foreignObject>
   </svg>
  </div>
 </section>
</template>
