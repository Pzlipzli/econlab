<script setup>
import {personName} from '../personNames.js'
import {computed} from 'vue'
import {t,language} from '../i18n.js'
import {spriteNames,destination,walkPosition} from '../storyMotion.js'
const props=defineProps({scene:String,gameMode:Boolean,cast:Array,speaker:String,entrants:Array,walk:Number,clock:Number,payment:Object,paymentProgress:Number,card:Array,ready:Boolean})
function gameDestination(name){const p=destination(props.scene,name);if(!props.gameMode)return p;const host={bank:'Alice',bakery:'Maya',workshop:'Noah'}[props.scene];if(name===host)return p;return {x:{Alice:465,Maya:335,Noah:390,Eric:245}[name]||465,y:292}}
const people=computed(()=>props.cast.map(name=>{const target=gameDestination(name),moving=props.entrants.includes(name)&&props.walk<1,p=moving?walkPosition(target,props.walk):{...target,direction:18};return {name,...p,moving,frame:moving?Math.floor(props.clock/125)%6:0}}).sort((a,b)=>a.y-b.y))
function endpoint(n){if(['centralBank','government','bondMarket'].includes(n))return{x:675,y:120};if(n==='supplier')return{x:720,y:290};const p=gameDestination(n);return{x:p.x,y:p.y-35}}
const paymentPoint=computed(()=>{if(!props.payment)return{};const a=endpoint(props.payment.from),b=endpoint(props.payment.to),p=props.paymentProgress;return{x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p-Math.sin(Math.PI*p)*45}})
</script>
<template>
<svg class="room-canvas" viewBox="0 0 800 430" role="img" :aria-label="t('室内人物对话场景','Indoor character dialogue scene')">
 <defs><pattern id="room-wood" width="80" height="26" patternUnits="userSpaceOnUse"><rect width="80" height="26" :fill="scene==='bank'?'#d4ded7':'#d8bd96'"/><path d="M0 0H80V26M12 8H42M54 18H72" fill="none" :stroke="scene==='bank'?'#bdc9c1':'#c2a47d'" stroke-width="1"/></pattern></defs>
 <g shape-rendering="crispEdges">
 <rect width="800" height="430" fill="#56665e"/><rect x="12" y="12" width="776" height="406" fill="url(#room-wood)"/><rect x="12" y="12" width="776" height="95" :fill="scene==='bank'?'#dce6df':'#eee0c7'"/><path d="M12 107H788" stroke="#9c9d86" stroke-width="9"/>
 <g v-for="x in [40,170]" :key="x"><rect :x="x" y="26" width="105" height="65" fill="#a3997d"/><rect :x="x+5" y="31" width="95" height="52" fill="#bcd8d2"/><path :d="`M${x+8} 34L${x+40} 34L${x+8} 66`" fill="#d9e8dd"/><path :d="`M${x+52} 31V83M${x+5} 57H${x+100}`" stroke="#f8f2df" stroke-width="4"/></g>
 <rect x="325" y="25" width="220" height="52" fill="#41685b"/><rect x="330" y="30" width="210" height="42" fill="none" stroke="#b7c5a5"/>
 <g v-if="scene==='bakery'">
  <rect x="564" y="27" width="78" height="90" fill="#75817c"/><rect x="571" y="50" width="64" height="53" fill="#434e49"/><path d="M579 63H626M579 84H626" stroke="#d3ba8b" stroke-width="6"/><circle cx="578" cy="38" r="4" fill="#d4c798"/><circle cx="626" cy="38" r="4" fill="#d4c798"/>
  <rect x="663" y="30" width="88" height="80" fill="#af8c61"/><path d="M707 34V107M670 70H744" stroke="#8f704d" stroke-width="3"/>
  <rect x="225" y="137" width="120" height="117" fill="#967552"/><g v-for="r in 3" :key="r"><rect x="231" :y="139+r*32" width="108" height="7" fill="#e8c492"/><image v-for="c in 4" :key="c" href="/assets/shop-interior/bread.png" :x="207+c*27" :y="109+r*32" width="27" height="27"/></g>
  <rect x="42" y="132" width="110" height="50" fill="#aa855e"/><path d="M36 132H157" stroke="#ead8ae" stroke-width="10"/><g v-for="x in [48,76,104]" :key="x"><rect :x="x" y="111" width="18" height="21" fill="#c6a36f"/><path :d="`M${x+4} 111V106H${x+14}V111`" fill="none" stroke="#8e744d" stroke-width="2"/></g>
  <image href="/assets/story-props/crate.png" x="40" y="195" width="65" height="65"/>
 </g>
 <g v-if="scene==='workshop'">
  <rect x="330" y="117" width="290" height="60" fill="#a58a67"/><rect x="322" y="109" width="306" height="14" fill="#d8bc8e"/><path d="M344 176V203M605 176V203M340 149H610" stroke="#776952" stroke-width="8"/>
  <rect x="570" y="24" width="176" height="72" fill="#b5a180"/><g v-for="x in [590,625,660,695,730]" :key="x"><path :d="`M${x} 38V77M${x-7} 39L${x} 48L${x+7} 39`" fill="none" stroke="#536e71" stroke-width="5"/></g>
  <image href="/assets/story-props/tools.png" x="370" y="73" width="62" height="52"/><image href="/assets/story-props/shelf.png" x="43" y="125" width="112" height="105"/><image href="/assets/story-props/shelf.png" x="660" y="133" width="96" height="90"/>
  <g stroke="#49666a" fill="none" stroke-width="5"><circle cx="230" cy="237" r="28"/><circle cx="320" cy="237" r="28"/><path d="M230 237L263 192L286 237H230L272 204L320 237L305 180H325M252 192H277"/></g>
  <image href="/assets/story-props/tools.png" x="684" y="259" width="62" height="52"/>
 </g>
 <g v-if="scene==='bank'">
  <image href="/assets/story-props/atm.png" x="44" y="130" width="81" height="132"/><image href="/assets/story-props/bench.png" x="170" y="178" width="138" height="39"/>
  <rect x="650" y="26" width="104" height="82" fill="#9bada4"/><rect x="660" y="34" width="84" height="64" fill="#c1ccc2"/><circle cx="701" cy="65" r="23" fill="#879c91"/><path d="M686 65H716M701 50V80" stroke="#d8e0d5" stroke-width="5"/>
  <g stroke="#9fae9f" stroke-width="5"><path d="M340 200V260M388 200V260"/></g><path d="M340 208H388" stroke="#856c55" stroke-width="4"/>
 </g>
 <image href="/assets/story-props/plant.png" x="730" y="305" width="32" height="79"/>
 <!-- The open south doorway and mat identify the start of every arrival path. -->
 <rect x="64" y="389" width="92" height="41" fill="#9a967e"/><rect x="69" y="391" width="82" height="22" fill="#577869"/><path d="M75 396H145M75 402H145M75 408H145" stroke="#95a48c" stroke-width="2"/><path d="M60 388V430M160 388V430" stroke="#e4dac4" stroke-width="8"/>
 </g>
 <text x="435" y="56" text-anchor="middle" class="room-sign">{{scene==='bank'?'MAPLE BANK':scene==='bakery'?'MAPLE BAKERY':'NOAH’S REPAIRS'}}</text>
 <text x="110" y="380" text-anchor="middle" class="door-label">{{t('入口','ENTRY')}}</text>
 <g v-for="p in people" :key="p.name" :transform="`translate(${p.x},${p.y})`" :data-person="p.name" :data-walking="p.moving">
  <ellipse cy="-3" rx="22" ry="6" :fill="speaker===p.name?'#c59e50':'#59664d'" :opacity="speaker===p.name?.4:.18"/>
  <g :class="{'room-idle':!p.moving}" :style="{'animation-delay':`${p.x/100}s`}"><svg x="-24" y="-96" width="48" height="96" :viewBox="`${(p.direction+p.frame)*16} 0 16 32`" style="width:48px;height:96px;overflow:hidden"><image :href="`/assets/shop-interior/${spriteNames[p.name]}-walk.png`" width="384" height="32"/></svg></g>
  <g v-if="speaker===p.name&&ready"><rect x="-58" y="-116" width="116" height="24" rx="5" fill="#fff8e7"/><text y="-99" text-anchor="middle" class="person-name">{{personName(p.name)}}</text></g>
 </g>
 <!-- Counter is a foreground layer: the shopkeeper's legs remain behind it. -->
 <g v-if="scene!=='workshop'" shape-rendering="crispEdges"><rect x="552" y="177" width="170" height="66" :fill="scene==='bank'?'#6d9283':'#a17c52'"/><rect x="560" y="193" width="154" height="41" :fill="scene==='bank'?'#91b0a0':'#c5a06e'"/><path d="M610 195V232M663 195V232" stroke="#7e8d72" stroke-width="2"/><rect x="546" y="173" width="182" height="12" fill="#e3d7b8"/><rect x="668" y="152" width="38" height="22" fill="#536e65"/><rect x="672" y="140" width="30" height="20" fill="#8eaaa0"/><rect x="677" y="144" width="20" height="10" fill="#d2e4cf"/><image v-if="scene==='bakery'" href="/assets/shop-interior/bread.png" x="560" y="148" width="29" height="29"/></g>
 <g v-if="payment&&ready&&paymentProgress<1"><text v-if="['centralBank','government','bondMarket'].includes(payment.from)" x="675" y="100" text-anchor="middle" class="payment-source">{{payment.from==='government'?t('政府采购款','Government payment'):payment.from==='bondMarket'?t('债券成交款','Bond sale'):t('央行购债款','Central bank payment')}}</text><text v-if="payment.to==='supplier'" x="715" y="265" text-anchor="middle" class="payment-source">{{['8,000','200'].includes(payment.amount)?t('面粉供应商','Flour supplier'):t('设备商','Equipment supplier')}}</text></g>
 <g v-if="payment&&ready&&paymentProgress<1" :transform="`translate(${paymentPoint.x},${paymentPoint.y})`" class="room-payment" :aria-label="`${payment.from} → ${payment.to}`"><circle r="16" fill="#f2cc68" stroke="#9d7734" stroke-width="3"/><text y="6" text-anchor="middle" font-size="21" fill="#765422">¥</text><text v-if="payment.amount" y="-24" text-anchor="middle" class="payment-amount">{{payment.amount}}</text></g>
 <g v-if="card&&ready" transform="translate(315,345)" class="room-fact"><rect width="400" height="67" rx="5" fill="#fff8e8" fill-opacity=".95" stroke="#b5a58b"/><text x="14" y="26">{{card[language==='zh'?0:1]}}</text><text x="14" y="51">{{card[language==='zh'?2:3]}}</text></g>
</svg>
</template>
<style scoped>
.room-canvas{display:block;width:100%;height:100%;image-rendering:pixelated}.room-sign{font:700 15px monospace;fill:#f3ecd7;letter-spacing:1px}.person-name{font:700 14px system-ui;fill:#29483b}.door-label{font:13px system-ui;fill:#586e5c;letter-spacing:2px}.room-fact text{font:15px system-ui;fill:#304e3f}.room-fact text+text{font-size:16px;font-weight:600}.payment-source{font:14px system-ui;fill:#31553b;paint-order:stroke;stroke:#fff8dc;stroke-width:4px}.payment-amount{font:bold 18px system-ui;fill:#31553b;paint-order:stroke;stroke:#fff8dc;stroke-width:4px}.room-idle{animation:room-breathe 1.8s ease-in-out infinite}@keyframes room-breathe{50%{transform:translateY(-3px)}}@media(prefers-reduced-motion:reduce){.room-idle{animation:none}}
</style>
