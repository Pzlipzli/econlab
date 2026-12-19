<script setup>
import {ref,computed,onMounted,onBeforeUnmount,watch,nextTick} from 'vue'
const props=defineProps({active:Boolean,label:String})
const viewport=ref(null),flow=ref(null),page=ref(0),count=ref(1),width=ref(400)
const offset=computed(()=>page.value*(width.value+24))
let resizeObserver,mutationObserver,frame
function measure(){
 cancelAnimationFrame(frame)
 frame=requestAnimationFrame(()=>{
  if(!props.active||!viewport.value?.clientWidth)return
  width.value=viewport.value.clientWidth
  count.value=Math.max(1,Math.ceil((flow.value.scrollWidth+24)/(width.value+24)))
  page.value=Math.min(page.value,count.value-1)
 })
}
function changePage(delta){page.value=Math.max(0,Math.min(count.value-1,page.value+delta))}
// Keyboard focus must reveal its column too; pagination never removes live controls.
function revealFocus(event){
 const box=flow.value.getBoundingClientRect(),scale=box.width/flow.value.offsetWidth
 const column=Math.floor(((event.target.getBoundingClientRect().left-box.left)/scale+1)/(width.value+24))
 if(column>=0&&column<count.value)page.value=column
 viewport.value.scrollLeft=0
}
watch(()=>props.active,async()=>{await nextTick();measure()})
onMounted(()=>{
 resizeObserver=new ResizeObserver(measure);resizeObserver.observe(viewport.value)
 mutationObserver=new MutationObserver(measure);mutationObserver.observe(flow.value,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['open']})
 document.fonts?.ready.then(measure);measure()
})
onBeforeUnmount(()=>{cancelAnimationFrame(frame);resizeObserver?.disconnect();mutationObserver?.disconnect()})
</script>
<template><section class="workbench-pages" :aria-label="label">
 <div ref="viewport" class="workbench-page-window" @toggle.capture="measure" @focusin="revealFocus"><div ref="flow" class="workbench-page-flow" :style="{columnWidth:width+'px',transform:`translateX(-${offset}px)`}"><slot/></div></div>
 <nav class="workbench-page-controls" :aria-label="label+'分页'" :style="{visibility:count>1?'visible':'hidden'}"><button :disabled="page===0" @click="changePage(-1)">上一页</button><span aria-live="polite">{{page+1}} / {{count}}</span><button :disabled="page===count-1" @click="changePage(1)">下一页</button></nav>
</section></template>
