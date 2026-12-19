<script setup>
import {computed,useId} from 'vue'
import {routeEndpoint} from '../townRouteProgress.js'
const props=defineProps({points:Array,width:{type:Number,default:6},interactive:Boolean})
const emit=defineEmits(['walk'])
function walk(event){
 const svg=event.currentTarget.ownerSVGElement,matrix=svg?.getScreenCTM()
 if(!matrix)return
 const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse())
 emit('walk',{x:point.x,y:point.y})
}
const id=useId().replace(/[^a-zA-Z0-9_-]/g,'')
const route=computed(()=>{
 const points=(props.points||[]).filter((p,i,a)=>!i||p.x!==a[i-1].x||p.y!==a[i-1].y)
 const segments=points.slice(1).map((p,i)=>({a:points[i],b:p,length:Math.hypot(p.x-points[i].x,p.y-points[i].y)}))
 const length=segments.reduce((n,s)=>n+s.length,0)
 const count=Math.min(20,Math.max(1,Math.floor(length/(props.width*6))))
 const sample=d=>{for(const s of segments){if(d<=s.length)return {x:s.a.x+(s.b.x-s.a.x)*d/s.length,y:s.a.y+(s.b.y-s.a.y)*d/s.length,angle:Math.atan2(s.b.y-s.a.y,s.b.x-s.a.x)*180/Math.PI};d-=s.length}return null}
 return {path:points.map((p,i)=>`${i?'L':'M'}${p.x},${p.y}`).join(' '),length,count,duration:Math.max(1,length/(props.width*9)),end:routeEndpoint(points),arrows:Array.from({length:count},(_,i)=>sample(length*(i+.5)/count))}
})
const arrow=computed(()=>{const w=props.width;return `M${-w},${-w*.65} L${w*.15},0 L${-w},${w*.65} L${-w*.35},${w*.65} L${w*.8},0 L${-w*.35},${-w*.65} Z`})
</script>
<template>
 <g v-if="route.length" class="route-guide" pointer-events="none" :aria-hidden="interactive?undefined:'true'">
  <defs><linearGradient :id="id+'-glow'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e52e28"/><stop offset=".55" stop-color="#ff8065"/><stop offset="1" stop-color="#fff2cb"/></linearGradient></defs>
  <path :d="route.path" fill="none" stroke="#171a17" :stroke-width="width+2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path :d="route.path" fill="none" stroke="#ed493f" :stroke-width="width" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="route-flow"><g v-for="i in route.count" :key="i"><path :d="arrow" :fill="`url(#${id}-glow)`" stroke="#171a17" :stroke-width="width*.15" stroke-linejoin="round"/><animateMotion :path="route.path" :dur="route.duration+'s'" :begin="(-route.duration*(i-1)/route.count)+'s'" rotate="auto" repeatCount="indefinite" calcMode="paced"/></g></g>
  <g class="route-still"><path v-for="(a,i) in route.arrows" :key="i" :transform="`translate(${a.x},${a.y}) rotate(${a.angle})`" :d="arrow" :fill="`url(#${id}-glow)`" stroke="#171a17" :stroke-width="width*.15"/></g>
  <path v-if="route.end" :transform="`translate(${route.end.x},${route.end.y}) rotate(${route.end.angle})`" :d="`M0,0 L${-width*1.5},${-width} L${-width*1.5},${width} Z`" fill="#ed493f" stroke="#171a17" :stroke-width="width*.18" stroke-linejoin="round"/>
  <path v-if="interactive" class="route-hit" :d="route.path" fill="none" stroke="transparent" :stroke-width="Math.max(18,width*2.7)" pointer-events="stroke" role="button" tabindex="0" aria-label="点击任务路线上的位置走过去" @click.stop="walk" @keydown.enter.stop.prevent="emit('walk',route.end)" @keydown.space.stop.prevent="emit('walk',route.end)"/>
 </g>
</template>
<style scoped>
.route-guide{image-rendering:auto}.route-still{display:none}
.route-hit{cursor:pointer;outline:none}.route-hit:focus{outline:none}.route-hit:focus-visible{stroke:#ffdf7a55}
@media(prefers-reduced-motion:reduce){.route-flow{display:none}.route-still{display:block}}
</style>
