<script setup>
import {useId} from 'vue'
import ZoomViewport from './ZoomViewport.vue'
import {CAST,PRODUCERS,isProducer} from '../shopModel.js'
import {t} from '../i18n.js'
defineProps({actor:String,stage:Number,expanded:Boolean})
const uid=useId()
const emit=defineEmits(['select','aggregate','expand'])
const asset=n=>`/assets/shop-interior/${n}`
</script>
<template>
 <div class="shop-room mall-room" :aria-label="t('Maple Arcade：两家面包店的室内商场','Maple Arcade: an indoor market with two bakeries')">
  <ZoomViewport :expanded="expanded" :label="t('商场视图','Market view')" @expand="emit('expand')">
  <svg viewBox="0 0 400 296" class="shop-world" role="group" :aria-label="t('三名消费者与两家面包店','Three consumers and two bakeries')">
   <defs>
    <pattern :id="`${uid}-tiles`" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="#e4dfd0"/><path d="M0 0H32V32" fill="none" stroke="#c8c6b6"/><path d="M2 2H30V30" fill="none" stroke="#eeeadf"/></pattern>
    <pattern :id="`${uid}-wood`" width="40" height="16" patternUnits="userSpaceOnUse"><rect width="40" height="16" fill="#ddc39d"/><path d="M0 0H40V16" fill="none" stroke="#c6aa83"/><path d="M5 5H24M18 11H35" fill="none" stroke="#e8cfaa"/></pattern>
    <g :id="`${uid}-loaf`"><path d="M0 4H12V8H0Z" fill="#976c43"/><path d="M1 2H11V6H1ZM3 0H9V2H3Z" fill="#d5a563"/><path d="M3 2V5M7 2V5" stroke="#f1d6a0" stroke-width="2"/></g>
   </defs>
   <g shape-rendering="crispEdges">
    <rect width="400" height="296" fill="#737b70"/><rect x="5" y="5" width="390" height="286" :fill="`url(#${uid}-tiles)`"/>
    <rect x="8" y="7" width="384" height="29" fill="#eae8dc"/><rect x="8" y="33" width="384" height="5" fill="#b5baa5"/>
    <g v-for="(shop,i) in PRODUCERS" :key="shop.id" :transform="`translate(${16+i*192},43)`">
     <rect x="2" y="3" width="176" height="137" fill="#b8b49f"/><rect width="176" height="132" :fill="`url(#${uid}-wood)`"/>
     <rect width="176" height="25" fill="#f0e4ca"/><rect y="24" width="176" height="4" fill="#b59c78"/>
     <rect x="2" y="2" width="172" height="19" :fill="shop.color"/>
     <rect x="0" y="28" width="4" height="104" fill="#b6a286"/><rect x="172" y="28" width="4" height="104" fill="#b6a286"/>
     <rect x="124" y="35" width="40" height="45" fill="#7c837d"/><rect x="128" y="38" width="32" height="36" fill="#b5bbb0"/><rect x="131" y="47" width="26" height="22" fill="#5c6461"/><rect x="134" y="50" width="20" height="16" fill="#94775c"/><path d="M132 42H137M150 42H155" stroke="#ebe1c6" stroke-width="2"/>
     <rect x="10" y="39" width="54" height="71" fill="#94734d"/><rect x="13" y="42" width="48" height="66" fill="#c09c6b"/>
     <g v-for="row in [0,1,2]" :key="row"><rect x="12" :y="60+row*21" width="50" height="4" fill="#805f43"/><rect x="12" :y="59+row*21" width="50" height="2" fill="#eed3a0"/><use v-for="col in [0,1,2]" :key="col" :href="`#${uid}-loaf`" :x="15+col*15" :y="50+row*21"/></g>
     <rect x="11" y="124" width="53" height="7" :fill="shop.color" opacity=".65"/>
    </g>
    <rect x="195" y="40" width="10" height="139" fill="#b7b9a7"/><rect x="197" y="42" width="6" height="134" fill="#d6d8c4"/>
    <path d="M12 183H388M12 186H388" stroke="#c3bba2"/>
    <rect x="171" y="274" width="58" height="16" fill="#8c9c86"/><path d="M175 278H225M175 283H225" stroke="#c3cbb2" stroke-width="2"/>
    <g v-for="x in [20,365]" :key="x"><rect :x="x" y="249" width="15" height="17" fill="#b58e66"/><rect :x="x-2" y="248" width="19" height="5" fill="#d6b489"/><path :d="`M${x+7} 250V227`" stroke="#5f7b57" stroke-width="3"/><rect :x="x-4" y="229" width="13" height="10" fill="#85a17a"/><rect :x="x+7" y="223" width="12" height="12" fill="#68865e"/><rect :x="x+4" y="237" width="15" height="8" fill="#78986c"/></g>
   </g>
   <g v-for="(shop,i) in PRODUCERS" :key="`shop-${shop.id}`" class="mall-store" role="button" tabindex="0" :aria-label="shop.shop" @click="emit('aggregate',shop.id)" @keydown.enter.prevent="emit('aggregate',shop.id)" @keydown.space.prevent="emit('aggregate',shop.id)"><rect :x="16+i*192" y="43" width="176" height="132" fill="transparent"/><text :x="104+i*192" y="59" text-anchor="middle" class="mall-store-name">{{ shop.shop }}</text></g>
   <g v-for="person in CAST" :key="person.id" :class="['shop-person',{'is-selected':actor===person.id}]" :style="{'--person-color':person.color}" role="button" tabindex="0" :aria-label="person.name" :aria-pressed="actor===person.id" @click="emit('select',person.id)" @keydown.enter.prevent="emit('select',person.id)" @keydown.space.prevent="emit('select',person.id)">
    <rect :x="person.x-6" :y="person.y-4" width="28" height="41" rx="5" class="person-halo"/>
    <g class="idle-person" :style="{'animation-delay':`${CAST.indexOf(person)*-.45}s`}"><svg v-if="person.id==='james'" :x="person.x" :y="person.y" width="16" height="32" viewBox="288 0 16 32" overflow="hidden"><image href="/assets/modern-market/shopkeeper-walk.png" width="384" height="32"/></svg><image v-else :href="asset(`${person.id}.png`)" :x="person.x" :y="person.y" width="16" height="32"/></g>
    <title>{{ person.name }} · {{ person.shop||t('消费者','Consumer') }}</title>
   </g>
   <g v-for="(shop,i) in PRODUCERS" :key="`counter-${shop.id}`" :transform="`translate(${16+i*192},43)`" shape-rendering="crispEdges" pointer-events="none">
    <rect x="72" y="91" width="96" height="37" fill="#9d7a52"/><rect x="76" y="101" width="88" height="23" fill="#c6a375"/><rect x="79" y="104" width="38" height="16" fill="#b99566"/><rect x="122" y="104" width="38" height="16" fill="#b99566"/><rect x="70" y="88" width="100" height="10" fill="#d9c39a"/><rect x="72" y="88" width="96" height="3" fill="#f8e8c4"/>
    <rect x="145" y="78" width="15" height="10" fill="#7c8a7b"/><rect x="146" y="71" width="12" height="12" fill="#b2b9a6"/><rect x="148" y="73" width="8" height="6" fill="#658b80"/><rect x="143" y="87" width="19" height="3" fill="#969e8b"/><use :href="`#${uid}-loaf`" x="78" y="81"/>
   </g>
   <g v-for="person in CAST" :key="`label-${person.id}`" class="shop-name" pointer-events="none"><rect :x="person.x-18" :y="isProducer(person.id)?person.y-18:person.y+34" width="53" height="17" rx="3" :fill="actor===person.id?person.color:'#fffdf5ed'"/><text :x="person.x+8" :y="isProducer(person.id)?person.y-5:person.y+47" text-anchor="middle" :fill="actor===person.id?'#fff':'#4a544a'">{{ person.name }}</text></g>
  </svg>
  </ZoomViewport>
  <div class="shop-title"><img :src="asset('bread.png')" alt=""/><span>Maple Arcade</span><small>{{ t('室内面包商场','Indoor bread market') }}</small></div>
 </div>
</template>
