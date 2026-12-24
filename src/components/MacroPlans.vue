<script setup>
import {macroCases} from '../macroCases.js'
import {displayText} from '../i18n.js'
const props=defineProps({id:String,step:Number,values:Object})
const emit=defineEmits(['apply'])
const matches=p=>Object.entries(p).every(([k,x])=>props.values[k]===x)
</script>
<template>
<div class="lab-presets macro-plans">
 <button class="case-apply" v-for="plan in macroCases[id][step].plans" :key="plan.label"
  :aria-pressed="matches(plan.params)" @click="emit('apply',{...plan.params})">{{displayText(plan.label)}}</button>
</div>
</template>
