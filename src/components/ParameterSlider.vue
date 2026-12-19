<script setup>
import {inject} from 'vue'
const exploration=inject('workbenchExploration',null)
import EconText from './EconText.vue'
defineProps({param:Object,value:Number,label:String,selected:Boolean})
defineEmits(['change'])
</script>
<template><div @focusin="exploration?.focusControl(param.key)" @pointerdown="exploration?.focusControl(param.key)" :class="['slider-control',param.side,{selected,'tracked-control':exploration?.control?.key===param.key}]"><div class="slider-label"><label :for="`param-${param.key}`"><EconText :text="label"/> <small>{{ param.symbol }}</small></label><output :for="`param-${param.key}`">{{ value }}</output></div><input :id="`param-${param.key}`" type="range" :aria-label="label" :min="param.min" :max="param.max" :step="param.step" :value="value" @input="$emit('change',Number($event.target.value))"/><div class="slider-ends"><span>{{ param.min }}</span><span>{{ param.max }}</span></div></div></template>
