<script setup>
import ZoomViewport from './ZoomViewport.vue'
import {CAST,isProducer} from '../shopModel.js'
import {t} from '../i18n.js'
const props=defineProps({actor:String,stage:Number,changed:Boolean,expanded:Boolean})
const emit=defineEmits(['select','expand'])
const select=(id,step)=>emit('select',{id,step})
const x=i=>[38,108,178,265,335][i]
const center=i=>i<3?108:300
</script>
<template>
 <div class="supply-trace"><div class="trace-heading"><strong>{{ t('关系导航','Relationship map') }}</strong></div>
 <ZoomViewport :expanded="expanded" :label="t('关系图视图','Relationship map view')" @expand="emit('expand')"><svg viewBox="0 0 376 246" role="group" :aria-label="t('三名消费者加总为市场需求，两家店加总为市场供给，共同决定均衡','Three consumers sum to market demand; two bakeries sum to market supply; together they determine equilibrium')">
  <g v-for="(person,i) in CAST" :key="person.id" class="trace-link" role="button" tabindex="0" :aria-label="`${person.name} → ${i<3?'Qᴰ':'Qˢ'}`" @click="select(person.id,i<3?1:2)" @keydown.enter.prevent="select(person.id,i<3?1:2)" @keydown.space.prevent="select(person.id,i<3?1:2)">
   <path :d="`M ${x(i)} 49 C ${x(i)} 83, ${center(i)} 83, ${center(i)} 126`" class="trace-hit"/>
   <path :d="`M ${x(i)} 49 C ${x(i)} 83, ${center(i)} 83, ${center(i)} 126`" :stroke="person.color" :class="['trace-line',{'active':actor===person.id||(i<3?stage===1:stage===2)}]"/>
  </g>
  <g v-for="(person,i) in CAST" :key="`node-${person.id}`" role="button" tabindex="0" class="trace-node" :aria-label="person.name" @click="select(person.id,isProducer(person.id)?2:1)" @keydown.enter.prevent="select(person.id,isProducer(person.id)?2:1)" @keydown.space.prevent="select(person.id,isProducer(person.id)?2:1)"><rect :x="x(i)-32" y="15" width="64" height="34" rx="7" :style="{stroke:person.color,fill:actor===person.id?person.color:'#fff'}"/><text :x="x(i)" y="37" :style="{fill:actor===person.id?'white':person.color}">{{ person.name }}</text></g>
  <g v-for="(cx,i) in [108,300]" :key="cx" class="trace-link" role="button" tabindex="0" :aria-label="t('市场均衡','Market equilibrium')" @click="select('market',3)" @keydown.enter.prevent="select('market',3)" @keydown.space.prevent="select('market',3)"><path :d="`M${cx} 160 Q${cx} 214 204 214`" class="trace-hit"/><path :d="`M${cx} 160 Q${cx} 214 204 214`" :class="['trace-line',{active:stage===3}]" :stroke="i?'#b27b42':'#367d71'"/></g>
  <g class="trace-node" role="button" tabindex="0" :aria-label="t('市场需求','Market demand')" @click="select('market',1)" @keydown.enter.prevent="select('market',1)" @keydown.space.prevent="select('market',1)"><rect x="48" y="126" width="120" height="34" rx="7"/><text x="108" y="148">Σqᵢ = Qᴰ</text></g>
  <g class="trace-node" role="button" tabindex="0" :aria-label="t('市场供给','Market supply')" @click="select('supply',2)" @keydown.enter.prevent="select('supply',2)" @keydown.space.prevent="select('supply',2)"><rect x="240" y="126" width="120" height="34" rx="7"/><text x="300" y="148">Σqˢⱼ = Qˢ</text></g>
  <g class="trace-node" role="button" tabindex="0" :aria-label="t('市场均衡','Market equilibrium')" @click="select('market',3)" @keydown.enter.prevent="select('market',3)" @keydown.space.prevent="select('market',3)"><rect x="144" y="197" width="120" height="36" rx="7"/><text x="204" y="221">Qᴰ = Qˢ</text></g>
 </svg></ZoomViewport></div>
</template>
