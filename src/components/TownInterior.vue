<script setup>
import {computed,ref,watch} from 'vue'
import {actorImage} from '../townWalking.js'
import {interiorActorPosition} from '../townInteriors.js'
const props=defineProps({room:Object,rooms:Array,allPeople:Array,time:Number,paused:Boolean,cinematic:Boolean})
const emit=defineEmits(['person','room','exit','pause'])
const selectedObject=ref(null)
watch(()=>props.room.id,()=>selectedObject.value=null)
const actors=computed(()=>props.room.actors.map(a=>{const p=props.allPeople.find(p=>p.id===a.id);return {...a,...interiorActorPosition(a,props.time),person:p,sprite:actorImage(p.name,props.allPeople.findIndex(q=>q.id===p.id))}}))
function roomLabel(room){if(room.id==='apartment-lobby')return '公共门厅';if(room.placeId==='apartment'){const number=['101','102','201','202','301','302'][Number(room.householdId.slice(1))-12];return `${number} · ${room.name.replace(' 的家','').replace('的家','')}`}return room.name}
</script>
<template>
<section class="interior-view" aria-label="建筑室内" @keydown.esc="emit('exit')">
 <header class="room-header"><div><small>{{room.kind==='home'?'LIVING SPACE':'WORK & COMMUNITY'}}</small><h2>{{room.name}}</h2></div><div class="room-actions"><button @click="emit('pause')">{{paused?'继续活动':'暂停活动'}}</button><button @click="emit('exit')">← 返回街道</button></div></header>
 <nav v-if="rooms.length>1" class="room-tabs" aria-label="选择公寓房间"><button v-for="r in rooms" :key="r.id" :class="{active:r.id===room.id}" :aria-pressed="r.id===room.id" @click="emit('room',r.id)">{{roomLabel(r)}}</button></nav>
 <div class="room-stage">
  <svg :preserveAspectRatio="cinematic?'xMidYMid slice':'xMidYMid meet'" :viewBox="cinematic?'0 28 480 336':'0 0 480 336'" class="town-room" :aria-label="room.name+'，可点击家具、人物或出口'">
   <image :href="`/assets/town-interiors/${room.id}.png`" width="480" height="336"/>
   <g v-for="(o,i) in room.objects" :key="i" class="room-object" role="button" tabindex="0" :aria-label="o.label" @click="selectedObject=o" @keydown.enter="selectedObject=o" @keydown.space.prevent="selectedObject=o"><rect :x="o.x" :y="o.y" :width="o.w" :height="o.h" rx="2" fill="transparent" :stroke="selectedObject===o?'#f2ca77':'transparent'" stroke-width="2"/><title>{{o.label}}</title></g>
   <g class="zone-labels" aria-hidden="true"><g v-for="z in room.zones" :key="z.id"><rect :x="z.rect[0]+4" :y="z.rect[1]+2" :width="z.label.length*8+12" height="13" rx="3" fill="#f5f1de" opacity=".9"/><text :x="z.rect[0]+10" :y="z.rect[1]+11" font-size="8" fill="#526158">{{z.label}}</text></g></g>
   <g v-for="a in actors" :key="a.id" :transform="`translate(${a.x},${a.y})`" class="room-person" role="button" tabindex="0" :aria-label="`查看 ${a.person.name}，${a.activity}`" @click="emit('person',a.id)" @keydown.enter="emit('person',a.id)" @keydown.space.prevent="emit('person',a.id)">
    <ellipse cy="1" rx="7" ry="2" fill="#36493e" opacity=".25"/><svg x="-8" y="-30" width="16" height="32" :viewBox="`${(a.direction+a.frame)*16} 0 16 32`" style="overflow:hidden"><image :href="a.sprite" width="384" height="32"/></svg>
    <rect :x="-a.person.name.length*2.3-4" y="6" :width="a.person.name.length*4.6+8" height="12" rx="3" fill="#fff9e8" opacity=".94"/><text y="14" text-anchor="middle" font-size="8" fill="#304f3a">{{a.person.name}}</text><title>{{a.person.name}} · {{a.activity}}</title>
   </g>
   <g role="button" tabindex="0" class="room-exit" aria-label="返回街道" @click="emit('exit')" @keydown.enter="emit('exit')" @keydown.space.prevent="emit('exit')"><rect x="220" y="312" width="40" height="24" fill="transparent"/><text x="240" y="330" font-size="8" text-anchor="middle" fill="#2c4e3a">出口</text></g>
  </svg>
 </div>
 <footer class="room-caption" aria-live="polite"><strong>{{selectedObject?.label||room.theme||'空间介绍'}}</strong><p>{{selectedObject?(selectedObject.detail||'室内陈设，可继续点击人物查看其背景与财务。'):room.description}}</p><small>点击家具查看用途 · 点击人物查看资料与财务 · Esc 返回街道</small></footer>
</section>
</template>
<style scoped>
.interior-view{height:100%;display:flex;flex-direction:column;min-height:0;background:#e7e9db;color:#344c40;overflow:auto;cursor:default;touch-action:auto}.room-header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:15px 20px;background:#f6f3e8;border-bottom:1px solid #ccd4c4}.room-header small{font-size:9px;letter-spacing:2px;color:#71816c}.room-header h2{font-size:19px;margin:3px 0}.room-actions{display:flex;gap:6px;flex-wrap:wrap}button{border:1px solid #bdc9b6;border-radius:6px;background:#fffdf2;padding:8px 10px;color:#3f5e47;cursor:pointer}.room-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:10px 18px}.room-tabs button{font-size:12px}.room-tabs .active{background:#42664d;color:#fff9e9;border-color:#42664d}.room-stage{flex:1;min-height:240px;display:flex;justify-content:center;align-items:center;padding:14px 18px;background:radial-gradient(ellipse at center,#f0eddd,#d5dfce)}.town-room{display:block;width:100%;height:100%;max-height:650px;min-height:240px;image-rendering:pixelated;filter:drop-shadow(0 8px 9px #43564222)}.town-room [role=button]{cursor:pointer;outline:none}.room-object:hover rect,.room-object:focus rect{stroke:#e9c775;stroke-width:2}.room-person:focus ellipse,.room-person:hover ellipse{fill:#ecac46;opacity:.8}.room-exit:focus rect,.room-exit:hover rect{stroke:#e9c775;stroke-width:2}.zone-labels{pointer-events:none}.room-caption{padding:12px 20px;background:#f6f3e8;border-top:1px solid #ccd4c4}.room-caption strong{font-size:14px}.room-caption p{font-size:13px;line-height:1.55;margin:5px 0}.room-caption small{font-size:11px;color:#768473}@media(max-width:760px){.room-header{padding:10px;align-items:flex-start}.room-header h2{font-size:15px}.room-actions button{font-size:11px;padding:6px}.room-stage{padding:5px;min-height:260px}.room-caption{padding:10px}.room-tabs{padding:6px;gap:4px}}
</style>
