<script setup>
import {computed} from 'vue'
import RouteGuide from './RouteGuide.vue'
import TownMapArtwork from './TownMapArtwork.vue'
import {mapSize} from '../townExterior.js'
import {walker,walkingPath,actorImage} from '../townWalking.js'
const props=defineProps({places:Array,people:Array,time:Number,selected:String,followed:Object,journey:Array,camera:Object});defineEmits(['select','person','walk'])
const viewBox=computed(()=>props.camera?`${props.camera.x} ${props.camera.y} ${props.camera.width} ${props.camera.height}`:`0 0 ${mapSize.width} ${mapSize.height}`)
const displayPlaces=computed(()=>props.places.map(p=>{const [l,t,r,b]=p.artworkBox||[p.x-p.width/2,p.y-p.height/2,p.x+p.width/2,p.y+p.height/2];return {...p,x:(l+r)/2,y:(t+b)/2,width:r-l,height:b-t}}).sort((a,b)=>(a.artworkOrder??0)-(b.artworkOrder??0)))
// Route finding is independent of the animation clock.
const residents=computed(()=>props.people.map((person,i)=>({
 person,route:walkingPath(person,props.places),sprite:actorImage(person.id,i)
})))
const walking=computed(()=>{
 if(props.followed)return [{...props.people[0],...props.followed}]
 return residents.value.map(({person,route,sprite},i)=>({
  ...walker(person,i,props.places,props.time,route),sprite
 })).sort((a,b)=>a.y-b.y)
})
</script>
<template><svg @click.self="followed&&$emit('person',null)" :viewBox="viewBox" :width="mapSize.width" :height="mapSize.height" class="pixel-scene" :aria-label="camera?'跟随当前人物的小镇近景地图':'中心商业功能区、外围住宅与绿荫道路的小镇外部地图'">
<TownMapArtwork @click="followed&&$emit('person',null)"/>
<g v-for="p in displayPlaces" :key="p.id" class="building-hit" role="button" tabindex="0" :aria-label="p.name" @click="$emit('select',p.id)" @keydown.enter="$emit('select',p.id)" @keydown.space.prevent="$emit('select',p.id)"><rect :x="p.x-p.width/2-5" :y="p.y-p.height/2-5" :width="p.width+10" :height="p.height+10" rx="8" fill="transparent" :stroke="selected===p.id?'#ed493f':'transparent'" stroke-width="5"/><g class="building-label" :class="{selected:selected===p.id}"><rect :x="p.x-105" :y="p.y+p.height/2+4" width="210" height="27" rx="5" fill="#fff9e9"/><text :x="p.x" :y="p.y+p.height/2+23" text-anchor="middle" font-size="15" fill="#314a3a">{{p.name}}</text></g><title>{{p.name}}</title></g>
<RouteGuide :points="journey" :width="18" :interactive="!!followed" @walk="$emit('walk',$event)"/><g v-for="p in walking" :key="p.id" :transform="`translate(${p.x},${p.y})`" @click.stop="$emit('person',p)" role="button" tabindex="0" :aria-label="`查看 ${p.name}`" @keydown.enter="$emit('person',p)"><circle v-if="followed?.id===p.id" r="25" cy="-22" fill="none" stroke="#ffdc7a" stroke-width="4"/><ellipse cy="2" rx="10" ry="3" fill="#183729" opacity=".22"/><svg x="-13" y="-48" width="26" height="52" :viewBox="`${(p.direction+p.frame)*16} 0 16 32`" style="overflow:hidden"><image :href="p.sprite" width="384" height="32"/></svg><title>{{p.name}} · {{p.job}}</title></g>
</svg></template>
<style scoped>.pixel-scene{image-rendering:pixelated;display:block}.pixel-scene [role=button]{cursor:pointer}.pixel-scene [role=button]:focus{outline:none}.building-label{opacity:0;pointer-events:none}.building-hit:hover .building-label,.building-hit:focus .building-label,.building-label.selected{opacity:1}</style>
