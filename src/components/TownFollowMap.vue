<script setup>
import {ref,computed,watch,onMounted,onBeforeUnmount} from 'vue'
import TownPixelScene from './TownPixelScene.vue'
import {followView,trackPoint} from '../townFollowCamera.js'
const props=defineProps({places:Array,people:Array,selected:String,followed:Object,journey:Array,overview:Boolean,active:Boolean})
defineEmits(['select','person','walk'])
const viewport=ref(null),size=ref({w:1000,h:550}),tracked=ref({x:props.followed.x,y:props.followed.y})
let observer,frame=0,last=0,reduced=false
const actor=computed(()=>props.followed)
const camera=computed(()=>props.overview?null:followView(tracked.value,size.value.w,size.value.h))
function stop(){cancelAnimationFrame(frame);frame=0;last=0}
function snap(){stop();tracked.value={x:props.followed.x,y:props.followed.y}}
function tick(now){
 const dt=last?Math.min((now-last)/1000,.05):1/60;last=now
 tracked.value=trackPoint(tracked.value,props.followed,dt)
 if(tracked.value.x!==props.followed.x||tracked.value.y!==props.followed.y)frame=requestAnimationFrame(tick)
 else {frame=0;last=0}
}
function follow(){if(!props.active||props.overview||reduced){snap();return}if(!frame)frame=requestAnimationFrame(tick)}
watch(()=>[props.followed.x,props.followed.y],follow)
watch(()=>[props.active,props.overview],snap)
onMounted(()=>{
 reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const measure=()=>{const el=viewport.value;if(el?.clientWidth&&el?.clientHeight)size.value={w:el.clientWidth,h:el.clientHeight}}
 measure();observer=new ResizeObserver(measure);observer.observe(viewport.value)
})
onBeforeUnmount(()=>{stop();observer?.disconnect()})
</script>
<template><div ref="viewport" class="town-follow-map" :data-camera="overview?'overview':'follow'">
<TownPixelScene :places="places" :people="people" :time="0" :selected="selected" :followed="actor" :journey="journey" :camera="camera" @select="$emit('select',$event)" @person="$emit('person',$event)" @walk="$emit('walk',$event)"/>
</div></template>
<style scoped>
.town-follow-map{width:100%;height:100%;overflow:hidden;background:#b8c99d}
.town-follow-map :deep(.pixel-scene){width:100%;height:100%;display:block}
/* Smooth the camera only; the actor and remaining route share the exact world position. */
</style>
