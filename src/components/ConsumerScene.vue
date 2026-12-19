<script setup>
import {useId} from 'vue'
import {t} from '../i18n.js'
import {cf} from '../consumerModel.js'
import ZoomViewport from './ZoomViewport.vue'
defineProps({bundle:Object,model:Object,stage:Number,focus:String,expanded:Boolean})
defineEmits(['focus','expand'])
const uid=useId()
</script>
<template>
 <div class="consumer-room"><ZoomViewport :expanded="expanded" :label="t('Eric 的购物场景','Eric’s shopping scene')" @expand="$emit('expand')">
  <svg viewBox="0 0 400 250" class="consumer-world" role="group" :aria-label="t('面包和牛奶商店','Bread and milk shop')">
   <defs><pattern :id="`${uid}-floor`" width="32" height="24" patternUnits="userSpaceOnUse"><rect width="32" height="24" fill="#e3dbc9"/><path d="M0 0H32V24" fill="none" stroke="#cdc6b4"/></pattern><g :id="`${uid}-bread`"><path d="M0 5H18V12H0Z" fill="#a67543"/><path d="M2 2H16V9H2ZM5 0H13V3H5Z" fill="#dbb074"/><path d="M6 3V7M11 3V7" stroke="#f4d8a5" stroke-width="2"/></g><g :id="`${uid}-milk`"><path d="M3 0H11V4H14V21H0V4H3Z" fill="#f9faf0"/><path d="M3 0H11V3H3Z" fill="#7395ad"/><path d="M0 9H14V16H0Z" fill="#a6c1c8"/></g></defs>
   <g shape-rendering="crispEdges"><rect width="400" height="250" fill="#7e8775"/><rect x="5" y="5" width="390" height="240" :fill="`url(#${uid}-floor)`"/><rect x="7" y="7" width="386" height="36" fill="#f0e9d8"/><path d="M8 43H392" stroke="#b0b99d" stroke-width="6"/>
    <rect x="28" y="62" width="130" height="94" fill="#b28e61"/><rect x="32" y="66" width="122" height="84" fill="#d7bd92"/><rect x="240" y="62" width="130" height="94" fill="#859d9e"/><rect x="244" y="66" width="122" height="84" fill="#cedbd3"/>
    <g v-for="row in [0,1]" :key="row"><use v-for="i in 5" :key="i" :href="`#${uid}-bread`" :x="35+i*19" :y="77+row*34"/><rect x="32" :y="92+row*34" width="122" height="5" fill="#a58256"/><use v-for="i in 5" :key="'m'+i" :href="`#${uid}-milk`" :x="247+i*19" :y="70+row*34"/><rect x="244" :y="92+row*34" width="122" height="5" fill="#8aa1a1"/></g>
    <rect x="155" y="211" width="90" height="17" fill="#a89577"/><rect x="151" y="207" width="98" height="6" fill="#c3b08b"/>
   </g>
   <text x="200" y="31" text-anchor="middle" class="consumer-shop-name">MAPLE CORNER</text>
   <g role="button" tabindex="0" :aria-label="t('面包与横轴','Bread and horizontal axis')" @click="$emit('focus','bread')" @keydown.enter.prevent="$emit('focus','bread')" @keydown.space.prevent="$emit('focus','bread')"><rect x="27" y="60" width="132" height="99" rx="3" fill="transparent" :stroke="focus==='bread'?'#a5743c':'transparent'" stroke-width="3"/><text x="94" y="177" text-anchor="middle" class="consumer-shelf-label">{{ t('面包','Bread') }} · p₁={{ cf(model.p1) }}</text></g>
   <g role="button" tabindex="0" :aria-label="t('牛奶与纵轴','Milk and vertical axis')" @click="$emit('focus','milk')" @keydown.enter.prevent="$emit('focus','milk')" @keydown.space.prevent="$emit('focus','milk')"><rect x="239" y="60" width="132" height="99" rx="3" fill="transparent" :stroke="focus==='milk'?'#5c8694':'transparent'" stroke-width="3"/><text x="305" y="177" text-anchor="middle" class="consumer-shelf-label">{{ t('牛奶','Milk') }} · p₂={{ cf(model.p2) }}</text></g>
   <g class="idle-person"><image href="/assets/shop-interior/eric.png" x="184" y="146" width="28" height="56"/></g><text x="199" y="139" text-anchor="middle" class="consumer-person-name">Eric</text>
   <text x="178" y="241" text-anchor="middle" class="basket-quantity">x₁={{ cf(bundle.x) }}</text><text x="226" y="241" text-anchor="middle" class="basket-quantity">x₂={{ cf(bundle.y) }}</text>
   <use :href="`#${uid}-bread`" x="168" y="193"/><use :href="`#${uid}-milk`" x="214" y="184"/>
  </svg>
 </ZoomViewport></div>
</template>
