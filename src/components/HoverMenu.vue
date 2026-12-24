<script setup>
import {ChevronDown} from '../pixelArrows.js'
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
defineProps({ label:String, align:{type:String,default:'left'} })
const open=ref(false), trigger=ref(null), menu=ref(null), root=ref(null)
let timer, hoverOpened=false
function show(){clearTimeout(timer);open.value=true}
function hover(){if(matchMedia('(hover: hover)').matches){show();hoverOpened=true}}
function toggle(){if(hoverOpened){hoverOpened=false;show()}else if(open.value)close();else show()}
function leave(){timer=setTimeout(()=>open.value=false,150)}
function close(){clearTimeout(timer);open.value=false;hoverOpened=false}
async function keyboard(e){
 if(e.key==='Escape'){e.preventDefault();close();trigger.value.focus();return}
 if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return
 e.preventDefault();show();await nextTick()
 const items=[...menu.value.querySelectorAll('button,a')], index=items.indexOf(document.activeElement)
 const next=e.key==='Home'?0:e.key==='End'?items.length-1:e.key==='ArrowDown'?(index+1)%items.length:(index-1+items.length)%items.length
 items[next]?.focus()
}
function outside(e){if(open.value&&!root.value?.contains(e.target))close()}
onMounted(()=>document.addEventListener('pointerdown',outside))
onBeforeUnmount(()=>{clearTimeout(timer);document.removeEventListener('pointerdown',outside)})
</script>
<template>
 <div ref="root" :class="['hover-menu',align]" @mouseleave="leave" @keydown="keyboard" @focusout="e=>{if(!e.currentTarget.contains(e.relatedTarget))close()}">
  <button ref="trigger" class="menu-trigger" :aria-label="label" :aria-expanded="open" aria-haspopup="true" @mouseenter="hover" @click="toggle"><slot name="trigger"/><ChevronDown :size="12" /></button>
  <Transition name="popover"><div v-if="open" ref="menu" class="hover-menu-content" :aria-label="label" @click="e=>{if(e.target.closest('button,a'))close()}"><slot /></div></Transition>
 </div>
</template>
