<script setup>
import {ref,computed,onMounted,onBeforeUnmount} from 'vue'
import TownPixelScene from './TownPixelScene.vue'
import {followView} from '../townFollowCamera.js'

const props=defineProps({places:Array,people:Array,selected:String,followed:Object,journey:Array,overview:Boolean})
defineEmits(['select','person','walk'])
const viewport=ref(null),size=ref({w:1000,h:550})
// Use the exact same pose as the sprite and route in this render. An independent
// camera loop would chase the previous frame and move the sprite back and forth.
const camera=computed(()=>props.overview?null:followView(props.followed,size.value.w,size.value.h))
let observer
onMounted(()=>{
 const measure=()=>{const el=viewport.value;if(el?.clientWidth&&el?.clientHeight)size.value={w:el.clientWidth,h:el.clientHeight}}
 measure();observer=new ResizeObserver(measure);observer.observe(viewport.value)
})
onBeforeUnmount(()=>observer?.disconnect())
</script>
<template><div ref="viewport" class="town-follow-map" :data-camera="overview?'overview':'follow'">
<TownPixelScene :places="places" :people="people" :time="0" :selected="selected" :followed="followed" :journey="journey" :camera="camera" @select="$emit('select',$event)" @person="$emit('person',$event)" @walk="$emit('walk',$event)"/>
</div></template>
<style scoped>
.town-follow-map{width:100%;height:100%;overflow:hidden;background:#b8c99d}
.town-follow-map :deep(.pixel-scene){width:100%;height:100%;display:block}
</style>
