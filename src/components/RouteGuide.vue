<script setup>
import {computed} from 'vue'
import {guideGeometry} from '../townRouteProgress.js'

const props=defineProps({points:{type:Array,default:()=>[]},width:{type:Number,default:6},interactive:Boolean})
const emit=defineEmits(['walk'])
const route=computed(()=>guideGeometry(props.points,props.width))
const pose=p=>'translate('+p.x+','+p.y+') rotate('+p.angle+') scale('+props.width/10+')'

function walk(event){
 const matrix=event.currentTarget.ownerSVGElement?.getScreenCTM()
 if(!matrix)return
 const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse())
 emit('walk',{x:point.x,y:point.y})
}
</script>
<template>
 <g v-if="route" class="route-guide" pointer-events="none" :aria-hidden="interactive?undefined:'true'">
  <g fill="none" stroke-linejoin="miter">
   <path :d="route.ribbon" stroke="#392b28" :stroke-width="width*1.06"/>
   <path :d="route.ribbon" stroke="#ac4031" :stroke-width="width*.83"/>
   <path :d="route.ribbon" stroke="#e85c43" :stroke-width="width*.6"/>
  </g>
  <g v-for="a in route.arrows" :key="a.key" class="route-chevron" :transform="pose(a)" :opacity="a.opacity">
   <path d="M-4 -5H0V-4H1V-3H2V-2H3V-1H4V1H3V2H2V3H1V4H0V5H-4V3H-3V2H-2V1H-1V-1H-2V-2H-3V-3H-4Z" fill="#512e23"/>
   <path class="route-light" :style="{animationDelay:(-a.toEnd/(width*10))+'s'}"
    d="M-3 -4H-1V-3H0V-2H1V-1H2V1H1V2H0V3H-1V4H-3V3H-2V2H-1V1H0V-1H-1V-2H-2V-3H-3Z"/>
  </g>
  <g :transform="pose(route.end)">
   <path d="M0 -1H-2V-3H-4V-5H-6V-7H-8V-9H-12V9H-8V7H-6V5H-4V3H-2V1H0Z" fill="#392b28"/>
   <path d="M-2 -1H-4V-3H-6V-5H-8V-7H-10V7H-8V5H-6V3H-4V1H-2Z" fill="#ec6446"/>
   <path d="M-4 -1H-6V-3H-8V3H-6V1H-4Z" fill="#fff0b1"/>
  </g>
  <path v-if="interactive" class="route-hit" :d="route.path" fill="none" stroke="transparent" :stroke-width="Math.max(18,width*2.7)" pointer-events="stroke" role="button" tabindex="0" aria-label="点击任务路线上的位置走过去" @click.stop="walk" @keydown.enter.stop.prevent="emit('walk',route.end)" @keydown.space.stop.prevent="emit('walk',route.end)"/>
 </g>
</template>
<style scoped>
.route-light{fill:#ffcf79}
@media(prefers-reduced-motion:no-preference){
 .route-light{animation:light 1.8s ease-in-out infinite}
 @keyframes light{0%,65%,100%{fill:#ffbb60}82%{fill:#fffee1}}
}
.route-hit{cursor:pointer;outline:none}.route-hit:focus-visible{stroke:#ffdf7a55}
</style>
