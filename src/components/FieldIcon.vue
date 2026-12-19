<script setup>
import {ChartNoAxesCombined,CircleDollarSign,Earth,Building2,ChartScatter} from 'lucide-vue-next'
defineProps({field:String,size:{type:Number,default:44}})
const icons={macro:ChartNoAxesCombined,money:CircleDollarSign,international:Earth,corporate:Building2,investment:ChartScatter}
const curve=Array.from({length:61},(_,i)=>{const x=2.5+i/8;return `${i?'L':'M'}${(5+1.4*x).toFixed(3)} ${(19-35/x).toFixed(3)}`}).join(' ')
</script>
<template><svg v-if="field==='micro'" :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M5 5L19 19"/><path :d="curve"/><circle cx="12" cy="12" r=".8" fill="currentColor" stroke="none"/></svg><component v-else :is="icons[field]||ChartScatter" :size="size" :stroke-width="1.5" aria-hidden="true"/></template>
