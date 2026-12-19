<script setup>
import {ref,onMounted,onBeforeUnmount} from 'vue'
const props=defineProps({height:{type:Number,default:800}})
const host=ref(null),scale=ref(0)
let observer,frame
function fit(){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!host.value)return;const box=host.value.getBoundingClientRect();scale.value=Math.max(0,Math.min(host.value.clientWidth/1440,Math.min(host.value.clientHeight,innerHeight-box.top)/props.height))})}
onMounted(()=>{observer=new ResizeObserver(fit);observer.observe(host.value);window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);fit()})
onBeforeUnmount(()=>{observer?.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',fit);window.visualViewport?.removeEventListener('resize',fit)})
</script>
<template><div ref="host" class="learning-canvas-host"><div class="learning-canvas" :style="{height:height+'px',transform:`translateX(-50%) scale(${scale})`,visibility:scale?'visible':'hidden'}"><slot/></div></div></template>
<style>
.learning-canvas-host{position:relative;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;flex:1}
.learning-canvas{position:absolute;left:50%;top:0;transform-origin:top center;width:1440px;box-sizing:border-box}
</style>
