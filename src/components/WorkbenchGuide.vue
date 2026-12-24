<script setup>
import {ArrowLeft,ArrowRight} from '../pixelArrows.js'
import {ref,computed,nextTick,onBeforeUnmount,watch} from 'vue'
import {X} from 'lucide-vue-next'
import {t,language} from '../i18n.js'
import {recordGuide} from '../guideProgress.js'
import {workbenchGuideSteps} from '../workbenchGuides.js'
import {placeTourCard} from '../tourLayout.js'
const props=defineProps({model:String,root:Object})
const dialog=ref(null),card=ref(null),step=ref(0),active=ref(false)
const rect=ref({top:0,left:0,width:0,height:0}),position=ref({left:12,top:12})
const steps=computed(()=>workbenchGuideSteps(props.model,language.value)),current=computed(()=>steps.value[step.value])
let opener,observer,frame,scrollPositions=[]
const px=box=>Object.fromEntries(Object.entries(box).filter(([k])=>k!=='docked').map(([k,v])=>[k,v+'px']))
function target(){return props.root?.querySelector(current.value.selector)}
function positionCard(){
 if(!active.value||!card.value)return
 const el=target();if(!el)return
 const r=el.getBoundingClientRect(),viewport={width:window.innerWidth,height:window.innerHeight}
 const left=Math.max(8,r.left),top=Math.max(8,r.top),right=Math.min(viewport.width-8,r.right),bottom=Math.min(viewport.height-8,r.bottom)
 rect.value={left,top,width:Math.max(0,right-left),height:Math.max(0,bottom-top)}
 position.value=placeTourCard(rect.value,viewport,card.value.offsetWidth,card.value.offsetHeight)
 // Large or stacked panels use a docked card; keep its highlight out from under the text.
 if(position.value.docked)rect.value.height=Math.max(0,Math.min(bottom,position.value.top-12)-top)
}
function schedulePosition(){cancelAnimationFrame(frame);frame=requestAnimationFrame(positionCard)}
async function revealTarget(){
 props.root?.querySelector('.adaptive-workbench')?.dispatchEvent?.(new CustomEvent('workbench-guide-target',{detail:{selector:current.value.selector}}))
 await nextTick();if(!active.value)return
 const el=target();if(!el)return
 el.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'})
 observer?.disconnect();observer=new ResizeObserver(schedulePosition);observer.observe(el);if(card.value)observer.observe(card.value)
 positionCard();schedulePosition()
}
async function open(){
 if(active.value)return
 opener=document.activeElement
 scrollPositions=[props.root,...(props.root?.querySelectorAll('*')||[])].filter(el=>el&&(el.scrollTop||el.scrollLeft)).map(el=>[el,el.scrollTop,el.scrollLeft])
 step.value=0;active.value=true;await nextTick();if(!dialog.value?.isConnected)return
 dialog.value.showModal();await revealTarget()
 window.addEventListener('resize',schedulePosition);window.addEventListener('scroll',schedulePosition,true);window.addEventListener('transitionend',schedulePosition,true)
}
function cleanup(){observer?.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',schedulePosition);window.removeEventListener('scroll',schedulePosition,true);window.removeEventListener('transitionend',schedulePosition,true)}
function close(status='skipped'){
 if(!active.value)return
 recordGuide(props.model,'lab',status);active.value=false;dialog.value?.close();cleanup()
 // Return to the original experiment position, rather than the last highlighted panel.
 props.root?.querySelectorAll('*').forEach(el=>{if(el.scrollTop)el.scrollTop=0})
 if(props.root)props.root.scrollTop=0
 scrollPositions.forEach(([el,top,left])=>{if(el.isConnected){el.scrollTop=top;el.scrollLeft=left}})
 nextTick(()=>{const button=opener?.isConnected&&opener!==document.body?opener:document.querySelector('.settings-menu .menu-trigger');button?.focus({preventScroll:true})})
}
async function advance(delta){if(step.value+delta===steps.value.length){close('completed');return}step.value+=delta;await revealTarget()}
watch(language,()=>{if(active.value)revealTarget()})
onBeforeUnmount(()=>{active.value=false;dialog.value?.close();cleanup()})
defineExpose({open})
</script>
<template>
 <dialog ref="dialog" class="workbench-tour" aria-labelledby="workbench-tour-title" @cancel.prevent="close()">
  <div class="workbench-tour-highlight" :style="px(rect)" :data-target="current.selector"/>
  <section ref="card" class="workbench-tour-card" :style="px(position)">
   <header><span>{{t('工作台引导','Workbench tutorial')}} · {{step+1}} / {{steps.length}}</span><button @click="close()" :aria-label="t('关闭引导','Close tutorial')"><X :size="18"/></button></header>
   <h2 id="workbench-tour-title">{{current.title}}</h2><p>{{current.body}}</p>
   <footer><button @click="close()">{{t('跳过引导','Skip tutorial')}}</button><div><button v-if="step>0" @click="advance(-1)" :aria-label="t('上一步','Previous step')"><ArrowLeft :size="17"/></button><button class="primary" @click="advance(1)">{{step===steps.length-1?t('开始探索','Start exploring'):t('下一步','Next')}}<ArrowRight :size="17"/></button></div></footer>
  </section>
 </dialog>
</template>
<style scoped>
.workbench-tour{position:fixed;inset:0;width:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:hidden;color:#294b39}
.workbench-tour::backdrop{background:transparent}
.workbench-tour-highlight{position:fixed;box-shadow:0 0 0 9999px #33483ab0;border:3px solid #ebc46d;border-radius:9px;pointer-events:none;box-sizing:border-box}
.workbench-tour-card{position:fixed;width:min(370px,calc(100vw - 24px));max-height:calc(100dvh - 24px);box-sizing:border-box;overflow:auto;overscroll-behavior:contain;padding:20px;background:#fffdf4;border:1px solid #d5dccb;border-radius:12px;box-shadow:0 12px 50px #1b382d38}
.workbench-tour-card header,.workbench-tour-card footer,.workbench-tour-card footer>div{display:flex;align-items:center;justify-content:space-between;gap:8px}
.workbench-tour-card header{font-size:12px;color:#71816a}.workbench-tour-card h2{font-size:21px;line-height:1.5;margin:12px 0}.workbench-tour-card p{font-size:16px;line-height:1.8;margin:0 0 20px}.workbench-tour-card button{display:inline-flex;align-items:center;justify-content:center;gap:6px;font:inherit;font-size:13px;cursor:pointer;border:1px solid #bdcdb2;background:#f4f6ec;color:#315c4a;padding:8px 10px;border-radius:7px}.workbench-tour-card button:focus-visible{outline:3px solid #c79943;outline-offset:2px}.workbench-tour-card .primary{background:#32644f;color:white}.workbench-tour-card header button{border:0;background:none;padding:3px}
@media(max-height:500px){.workbench-tour-card{padding:12px}.workbench-tour-card h2{font-size:18px;margin:6px 0}.workbench-tour-card p{font-size:14px;line-height:1.5;margin-bottom:10px}}
</style>
