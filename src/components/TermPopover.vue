<script setup>
import {ref,watch,nextTick,onMounted,onBeforeUnmount} from 'vue'
import {X} from 'lucide-vue-next'
import {activeTerm,closeTerm} from '../glossary.js'
import {t,language} from '../i18n.js'
const popup=ref(null),position=ref({left:'8px',top:'8px'})
let positionFrame=0
function place(){
 if(!popup.value||!activeTerm.value)return
 if(!activeTerm.value.anchor.isConnected){closeTerm();return}
 const a=activeTerm.value.anchor.getBoundingClientRect(),r=popup.value.getBoundingClientRect()
 position.value={left:Math.max(8,Math.min(a.left,innerWidth-r.width-8))+'px',top:Math.max(8,Math.min(innerHeight-r.height-8,a.bottom+r.height+8<innerHeight?a.bottom+6:a.top-r.height-6))+'px'}
}
watch([activeTerm,language],async()=>{
 if(!activeTerm.value)return
 await nextTick();if(!popup.value||!activeTerm.value)return
 popup.value.showPopover()
 place()
 popup.value.querySelector('button')?.focus({preventScroll:true})
})
function outside(e){if(activeTerm.value&&!popup.value?.contains(e.target)&&!activeTerm.value.anchor.contains(e.target))closeTerm()}
function escape(e){if(e.key==='Escape'&&activeTerm.value){e.preventDefault();e.stopImmediatePropagation();closeTerm(true)}}
function reposition(e){if(activeTerm.value&&!popup.value?.contains(e.target)){cancelAnimationFrame(positionFrame);positionFrame=requestAnimationFrame(place)}}
onMounted(()=>{document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape,true);window.addEventListener('resize',reposition);document.addEventListener('scroll',reposition,true)})
onBeforeUnmount(()=>{cancelAnimationFrame(positionFrame);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape,true);window.removeEventListener('resize',reposition);document.removeEventListener('scroll',reposition,true)})
</script>
<template><Teleport to="body"><div v-if="activeTerm" ref="popup" popover="manual" class="term-popover" role="dialog" :aria-label="t('术语解释','Term definition')" :style="position"><header><strong>{{ t(activeTerm.entry.zh,activeTerm.entry.en) }}</strong><button :aria-label="t('关闭术语解释','Close definition')" @click="closeTerm(true)"><X :size="15"/></button></header><small>{{ t(activeTerm.entry.en,activeTerm.entry.zh) }}</small><p>{{ t(activeTerm.entry.descriptionZh,activeTerm.entry.descriptionEn) }}</p></div></Teleport></template>
