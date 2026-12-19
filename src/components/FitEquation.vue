<script setup>
import {ref,watch,nextTick,onMounted,onBeforeUnmount} from 'vue'
import MathFormula from './MathFormula.vue'
const props=defineProps({tex:String})
const host=ref(null),body=ref(null),ratio=ref(1),height=ref(32)
let observer,frame
function measure(){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!host.value?.clientWidth||!body.value)return;const w=body.value.scrollWidth;ratio.value=Math.min(1,host.value.clientWidth/Math.max(w,1));height.value=Math.ceil(body.value.offsetHeight*ratio.value)})}
watch(()=>props.tex,async()=>{await nextTick();measure()})
onMounted(()=>{observer=new ResizeObserver(measure);observer.observe(host.value);observer.observe(body.value);document.fonts?.ready.then(measure);measure()})
onBeforeUnmount(()=>{observer?.disconnect();cancelAnimationFrame(frame)})
</script>
<template><div ref="host" class="fit-equation" :style="{height:height+'px'}"><div ref="body" class="fit-equation-body" :style="{transform:`scale(${ratio})`}"><MathFormula :tex="tex"/></div></div></template>
<style>
.fit-equation{width:100%;min-width:0;position:relative;overflow:hidden;margin:3px 0}.fit-equation-body{width:max-content;min-width:0;transform-origin:left top;position:absolute;left:0;top:0}.fit-equation-body .math-formula{overflow:visible!important;font-size:16px!important;padding:2px 0!important}.fit-equation-body .katex-display{margin:4px 0!important}
</style>
