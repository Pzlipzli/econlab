<script setup>
import {ArrowLeft,ArrowRight,ChevronRight} from '../pixelArrows.js'
import {computed,nextTick,onMounted,onBeforeUnmount,ref,watch} from 'vue'
import {Minus,Plus,RotateCcw,Pause,Play} from 'lucide-vue-next'
import {t} from '../i18n.js'
import {townPeople,townOrganizations,townPlaces,townRoads} from '../testTownData.js'
import {townAccounts} from '../testTownLedger.js'
import {account as storyAccount} from '../gameAccounts.js'
import {exteriorImage,mapSize,terrainColor} from '../townExterior.js'
import {useTownCamera} from '../useTownCamera.js'
import TownPixelScene from './TownPixelScene.vue'
import TownInterior from './TownInterior.vue'
import TownFinance from './TownFinance.vue'
import {townInteriors,roomsForPlace} from '../townInteriors.js'

import {statementRows} from '../gameStatements.js'
const time=ref(0),paused=ref(false);let animation,last=0;function tick(now){if(last&&!paused.value)time.value+=Math.min((now-last)/1000,.1);last=now;animation=requestAnimationFrame(tick)}
onMounted(()=>{paused.value=window.matchMedia('(prefers-reduced-motion: reduce)').matches;animation=requestAnimationFrame(tick)});onBeforeUnmount(()=>cancelAnimationFrame(animation));
const world=ref({people:townPeople,organizations:townOrganizations,places:townPlaces,roads:townRoads,accounts:townAccounts,interiors:townInteriors})
const selected=ref(null),inside=ref(false),selectedRoom=ref(null)
const {viewport,zoom,offset,moved,fitMap,centerOn,scaleAt,wheel,down,move,up,key}=useTownCamera()
const place=computed(()=>world.value.places.find(p=>p.id===selected.value))
const residents=computed(()=>world.value.people.filter(p=>p.home===selected.value||place.value?.homeIds?.includes(p.home)||p.work===selected.value))
const roomChoices=computed(()=>roomsForPlace(selected.value,world.value.interiors).sort((a,b)=>a.kind==='lobby'?-1:b.kind==='lobby'?1:a.id.localeCompare(b.id)))
const activeRoom=computed(()=>roomChoices.value.find(r=>r.id===selectedRoom.value)||roomChoices.value[0])
const visibleResidents=computed(()=>inside.value&&activeRoom.value?.kind!=='lobby'?residents.value.filter(p=>activeRoom.value.actors.some(a=>a.id===p.id)):residents.value)
const org=computed(()=>world.value.organizations.find(o=>o.place===selected.value||o.id===place.value?.owner||(['rental_only','for_sale'].includes(activeRoom.value?.tenure)&&o.id==='Creek Homes')))
const profile=computed(()=>world.value.people.find(p=>p.id===accountId.value));
const accountId=ref(null),account=computed(()=>world.value.accounts[accountId.value]),storyLedger=ref(false)
const legacyIds=new Set(['Alice','Eric','Maya','Noah','Maple Bakery','Noah’s Repairs','Maple Bank','Government','Central Bank'])
const legacyName=id=>({Government:'政府','Central Bank':'央行'})[id]||id
const legacyRows=computed(()=>storyLedger.value&&legacyIds.has(accountId.value)?statementRows(storyAccount(legacyName(accountId.value),[],'intro'),'balance'):[])
const format=n=>(n/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2})
const total=rows=>rows.reduce((s,r)=>s+r[1],0)
function select(id){if(moved.value)return;selected.value=id;inside.value=false;selectedRoom.value=null;accountId.value=null}
function openAccount(id){accountId.value=id;storyLedger.value=false}
function enterRoom(id){selectedRoom.value=id||roomChoices.value[0]?.id;if(selectedRoom.value){inside.value=true;accountId.value=null}}
function visitPersonSpace(p,kind){const room=world.value.interiors.find(r=>kind==='home'?r.householdId===p.home:r.placeId===p.work);if(!room)return;selected.value=room.placeId;selectedRoom.value=room.id;inside.value=true;accountId.value=null}
const directory=ref(null),category=ref('trade')
const groups=computed(()=>[
 ['trade',t('商户','Business')],['public',t('公共','Public')],['home',t('住宅','Homes')]
])
const groupOf=p=>p.type==='home'?'home':['civic','clinic','public','utility','park'].includes(p.type)?'public':'trade'
const locations=computed(()=>world.value.places.filter(p=>groupOf(p)===category.value))
watch(place,async current=>{
 if(current)category.value=groupOf(current)
 await nextTick()
 if(directory.value)directory.value.scrollTop=0
})
function locate(p){
 select(p.id)
 centerOn(p)
 nextTick(()=>directory.value?.querySelector('.back')?.focus({preventScroll:true}))
}
function showDirectory(){
 const id=selected.value
 select(null)
 nextTick(()=>directory.value?.querySelector('[data-place="'+id+'"]')?.focus())
}
</script>
<template>
<div class="internal-town">
 <header class="town-header"><h1>Willow Creek 小镇</h1><button @click="$emit('close')"><ArrowLeft :size="16"/>返回首页</button></header>
 <div class="town-layout"><div ref="viewport" class="town-viewport" :style="{backgroundColor:terrainColor}" :class="{showingInterior:inside}" tabindex="0" aria-label="小镇地图，可拖动、双指缩放或用方向键移动" @keydown.self="key" @wheel="wheel" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up">
  <div v-show="!inside" class="town-controls" @pointerdown.stop @wheel.stop>
   <button @click="scaleAt(1/1.16)" :aria-label="t('缩小','Zoom out')" :title="t('缩小','Zoom out')"><Minus :size="18"/></button>
   <span>{{Math.round(zoom*100)}}%</span>
   <button @click="scaleAt(1.16)" :aria-label="t('放大','Zoom in')" :title="t('放大','Zoom in')"><Plus :size="18"/></button>
   <button @click="fitMap" :aria-label="t('重置','Reset')" :title="t('重置','Reset')"><RotateCcw :size="17"/></button>
   <button @click="paused=!paused" :title="paused?'继续行走':'暂停行走'" :aria-label="paused?'继续行走':'暂停行走'"><component :is="paused?Play:Pause" :size="16" fill="currentColor"/></button>
  </div>
  <TownPixelScene v-if="!inside" class="town-canvas" :style="{width:mapSize.width+'px',height:mapSize.height+'px',transform:`translate(${offset.x}px,${offset.y}px) scale(${zoom})`}" :places="world.places" :people="world.people" :time="time" :selected="selected" @select="select" @person="p=>{if(!moved){select(p.work);openAccount(p.id)}}"/><div v-if="inside&&activeRoom" class="interior-layer" @pointerdown.stop @pointermove.stop @pointerup.stop @pointercancel.stop @wheel.stop @keydown.stop><TownInterior :room="activeRoom" :rooms="roomChoices" :all-people="world.people" :time="time" :paused="paused" @room="enterRoom" @person="openAccount" @exit="inside=false" @pause="paused=!paused"/></div></div>
  <aside class="town-detail" ref="directory">
   <template v-if="!place">
    <nav class="town-groups" :aria-label="t('地点','Places')">
     <button v-for="[id,label] in groups" :key="id" :aria-pressed="category===id" @click="category=id">{{label}}</button>
    </nav>
    <div class="town-places">
     <button v-for="p in locations" :key="p.id" :data-place="p.id" @click="locate(p)">
      <img :src="exteriorImage(p)" alt=""/><span>{{p.name}}</span><ChevronRight :size="16"/>
     </button>
    </div>
   </template>
   <template v-else>
    <button v-if="inside" class="back" @click="inside=false;accountId=null"><ArrowLeft :size="16"/>{{t('返回建筑','Building')}}</button>
    <button v-else class="back" @click="showDirectory"><ArrowLeft :size="16"/>{{t('全部地点','All places')}}</button>
    <h2>{{place.name}}</h2><p>{{place.description}}</p><button v-if="!inside&&roomChoices.length" class="enter" @click="enterRoom()">{{place.homeIds?.length?t("进入公寓","Enter apartments"):t("进入建筑","Enter building")}}</button><p v-if="inside&&activeRoom?.tenure==='rental_only'" class="account-note">{{activeRoom.note}}</p><div><h3>{{t("人物","People")}}</h3><p v-if="!visibleResidents.length">公共设施，无固定住户或员工。</p><button v-for="p in visibleResidents" :key="p.id" class="person-row" @click="openAccount(p.id)"><strong>{{p.name}}</strong><span>{{p.job}} · {{p.mbti}} · {{p.home===place.id||place.homeIds?.includes(p.home)?'居住':'工作'}}</span></button><button v-if="org" class="enter" @click="openAccount(org.id)">查看 {{org.name}} 财务 <ArrowRight :size="16"/></button></div><template v-if="account"><div v-if="profile"><h3>{{profile.name}} · {{profile.age}}岁 · {{profile.mbti}}</h3><p>{{profile.job}} · {{profile.story}}</p><div class="space-links"><button @click="visitPersonSpace(profile,'home')">查看住所</button><button @click="visitPersonSpace(profile,'work')">查看工作环境</button></div></div><h3 v-if="storyLedger">{{accountId}} · 资产负债表</h3><button v-if="legacyIds.has(accountId)" @click="storyLedger=!storyLedger">{{storyLedger?'查看小镇期初账本':'查看原剧情账本'}}</button><table v-if="storyLedger"><tbody><tr v-for="(r,i) in legacyRows" :key="i"><td>{{r[0]}}</td><td>{{Number(r[1]).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2})}}</td></tr></tbody></table><TownFinance v-else :id="accountId" :accounts="world.accounts"/></template></template></aside>
 </div>
</div>
</template>
<style scoped>
.internal-town{height:100%;min-height:0;display:flex;flex-direction:column;color:#26372f}.town-header{display:flex;justify-content:space-between;align-items:center;padding:16px 24px;background:#f6f2e8;gap:20px}.town-header h1{font-size:25px;margin:3px 0}.town-header button,.town-detail button{cursor:pointer;border:1px solid #9cac92;border-radius:8px;background:#fffaf0;color:#334936;padding:10px 13px}.town-layout{display:grid;grid-template-columns:minmax(0,1fr) 340px;flex:1;min-height:0}.town-viewport{position:relative;overflow:hidden;touch-action:none;cursor:grab}.town-viewport:active{cursor:grabbing}.town-canvas{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;max-width:none}.town-viewport.showingInterior{touch-action:auto;cursor:default}.interior-layer{position:absolute;inset:0;z-index:4;touch-action:auto}.space-links{display:flex;gap:6px;flex-wrap:wrap}.town-building{cursor:pointer}.town-building:focus{outline:3px solid #b75c38}.town-controls{position:absolute;z-index:2;top:16px;left:16px;display:flex;gap:5px;align-items:center;background:#fff9ec;padding:5px;border-radius:9px}.town-controls button{border:0;background:#e9ede2;padding:6px 11px;cursor:pointer;border-radius:5px}.town-controls span{min-width:54px;text-align:center}.town-detail{overflow:auto;background:#fffaf0;border-left:1px solid #d8ddca;padding:22px}.town-detail h2{margin:8px 0 12px}.town-detail h3{font-size:15px;margin:22px 0 10px}.town-detail p{line-height:1.6}.person-row{width:100%;display:flex;flex-direction:column;text-align:left;margin:6px 0;gap:4px}.person-row span{font-size:12px;color:#637366}.town-detail .enter{display:block;margin-top:15px;background:#42664d;color:white}.town-detail .story-link{margin-top:10px}.town-detail table{width:100%;border-collapse:collapse;font-size:13px}.town-detail td{padding:7px 3px;border-bottom:1px solid #e4e5dc}.town-detail td:last-child{text-align:right;font-variant-numeric:tabular-nums}.pixel-interior{height:190px;margin:12px 0;border:4px solid #b9a37f}.town-detail .sum{font-weight:700;background:#e9eee3}.interior-scene{position:relative;height:145px;background:linear-gradient(#d8e8df 0 67%,#b99d7b 67%);border:5px solid #f1ead8;border-radius:8px;margin:14px 0}.interior-window{position:absolute;left:25px;top:20px;background:#b7dce8;border:6px solid white;padding:12px 24px}.interior-desk{position:absolute;left:85px;bottom:13px;background:#80654d;color:white;padding:10px 17px;border-radius:5px}.interior-door{position:absolute;right:15px;bottom:0;background:#715e4d;color:white;padding:45px 8px 12px}.account-note{font-size:12px;color:#718071}@media(max-width:760px){.internal-town{height:100%;overflow:auto;display:block;min-height:0}.town-layout{display:block}.town-viewport{height:55vh;min-height:380px}.town-detail{min-height:300px}.town-viewport.showingInterior{height:75vh;min-height:580px}.town-header{padding:12px}.town-header h1{font-size:20px}}
</style>
