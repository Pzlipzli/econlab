<script setup>
import {inject,ref,onMounted,onBeforeUnmount,watch,nextTick} from 'vue'
import {Menu} from 'lucide-vue-next'
defineProps({compact:Boolean})
const navigation=inject('moduleNavigation',null)
const host=ref(null),navScale=ref(1),navTop=ref(96),navRight=ref(24)
let observer,frame,root
function positionTools(){
 root=host.value?.closest('.learning-module');if(!root)return
 const box=root.getBoundingClientRect()
 navScale.value=Math.max(.1,Math.min(box.width/1440,Math.min(box.height,innerHeight-box.top)/800))
 navTop.value=box.top+16*navScale.value
 navRight.value=innerWidth-box.right+24*navScale.value
 // Story controls share the stage button's scale, right edge and 12px row gap.
 root.style.setProperty('--story-tools-scale',navScale.value)
 root.style.setProperty('--story-tools-top',(16+36+12)*navScale.value+'px')
 root.style.setProperty('--story-tools-right',24*navScale.value+'px')
}
function schedulePosition(){cancelAnimationFrame(frame);frame=requestAnimationFrame(positionTools)}
onMounted(()=>{positionTools();window.addEventListener('resize',schedulePosition);document.addEventListener('fullscreenchange',schedulePosition);observer=new ResizeObserver(schedulePosition);if(root)observer.observe(root)})
watch(()=>navigation?.phase.value,async()=>{await nextTick();positionTools()})
onBeforeUnmount(()=>{observer?.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',schedulePosition);document.removeEventListener('fullscreenchange',schedulePosition);for(const key of ['--story-tools-scale','--story-tools-top','--story-tools-right'])root?.style.removeProperty(key)})
</script>
<template>
<div v-if="navigation" ref="host" class="module-tool-host" :class="{'compact-tools':compact}" :style="{'--phase-nav-scale':navScale,'--phase-nav-top':navTop+'px','--phase-nav-right':navRight+'px'}" @keydown.esc="navigation.jumpOpen.value=false">
 <nav class="module-tool-stack" aria-label="学习工具">
  <button @click="navigation.jumpOpen.value=!navigation.jumpOpen.value" :aria-expanded="navigation.jumpOpen.value" aria-label="阶段跳转"><Menu :size="18"/><span>阶段跳转</span></button>
 <nav v-if="navigation.jumpOpen.value" class="phase-menu" aria-label="选择学习阶段"><strong>跳转到</strong><button v-for="(label,i) in ['完整故事','工作台','练习']" :key="label" :aria-current="navigation.phase.value===i?'step':undefined" @click="navigation.switchPhase(i)">{{label}} <span v-if="navigation.phase.value===i">· 当前</span></button></nav>
 </nav>
</div>
</template>
<style scoped>
.module-tool-host{position:sticky;top:0;height:0;flex:none;z-index:60;width:100%;margin:0}.module-tool-stack{position:fixed;right:var(--phase-nav-right);top:var(--phase-nav-top);transform:scale(var(--phase-nav-scale));transform-origin:top right;display:flex}.module-tool-stack>button{display:flex;align-items:center;gap:8px;justify-content:center;height:36px;width:220px;box-sizing:border-box;padding:0 14px;font:inherit;font-size:16px;line-height:1.1;border:1px solid var(--border);border-radius:7px;background:var(--surface);color:var(--ink);cursor:pointer;white-space:nowrap}.module-tool-stack svg{width:20px;height:20px}.phase-menu{position:absolute;top:calc(100% + 12px);right:0;width:100%;box-sizing:border-box;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:12px;box-shadow:0 8px 35px #193d2933}.phase-menu strong{display:block;font-size:12px;color:#849070;margin-bottom:8px}.phase-menu button{display:block;width:100%;padding:10px;text-align:left;border:0;border-radius:7px;background:transparent;color:#365e46;font:inherit;font-size:14px;cursor:pointer}.phase-menu button:hover,.phase-menu button[aria-current]{background:var(--soft)}
</style>
