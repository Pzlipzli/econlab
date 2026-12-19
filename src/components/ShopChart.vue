<script setup>
import {ref,computed,onMounted,onBeforeUnmount,useId} from 'vue'
import {CAST,CUSTOMERS,PRODUCERS,SHOP_FORMS,shopDemand,shopSupply,shopSolve,isProducer,sf,shopStageState} from '../shopModel.js'
import {Maximize2} from 'lucide-vue-next'
import {t} from '../i18n.js'
const props=defineProps({model:Object,form:String,actor:String,stage:Number,price:Number,changed:Boolean,probeMax:Number,expanded:Boolean})
const emit=defineEmits(['select','price','expand'])
const uid=useId()
const plot=ref(null),width=ref(460),height=ref(380),baseline=ref(true)
const presentation=computed(()=>shopStageState(props.model,props.form,props.stage))
let observer
onMounted(()=>{observer=new ResizeObserver(([e])=>{width.value=Math.max(240,e.contentRect.width);height.value=e.contentRect.height});observer.observe(plot.value)})
onBeforeUnmount(()=>{observer?.disconnect()})
const right=computed(()=>width.value-18),bottom=computed(()=>height.value-40)
// Stable axes preserve the old/new comparison when a shock is applied.
const xMax=computed(()=>props.form==='linear'?160:200)
const x=q=>48+q/xMax.value*(right.value-48),y=p=>bottom.value-p/16*(bottom.value-30)
const base=computed(()=>SHOP_FORMS[props.form].base),result=computed(()=>shopSolve(props.model,props.form))
const qd=computed(()=>shopDemand(props.price,props.model,props.form)),qs=computed(()=>shopSupply(props.price,props.model,props.form))
const person=computed(()=>CAST.find(p=>p.id===props.actor)),producer=computed(()=>isProducer(props.actor))
const showSupply=computed(()=>props.changed||props.stage>=2)
const focus=computed(()=>producer.value||props.actor==='supply'?'supply':props.actor==='market'?(props.stage===1?'demand':'both'):'demand')
const showPersonal=computed(()=>person.value&&!presentation.value.identify&&!(producer.value?presentation.value.showSupplyShares:presentation.value.showDemandShares))
const individualQuantity=computed(()=>(producer.value?qs.value:qd.value)*(person.value?.weight||1))
const curve=(side,m,w=1)=>Array.from({length:121},(_,i)=>{const q=.02+i/120*(xMax.value-.02);const p=props.form==='linear'?(side==='demand'?m.a-m.b*q/w:m.c+m.d*q/w):side==='demand'?6*(q/(w*m.a))**(-1/m.b):6*(q/(w*m.c))**(1/m.d);return `${x(q)},${y(p)}`}).join(' ')
const groups=computed(()=>[
 ...(presentation.value.showDemandShares?[{side:'demand',people:CUSTOMERS,total:qd.value,symbol:'Qᴰ',label:t('市场需求','Market demand'),step:1,offset:presentation.value.showSupplyShares?-8:0}]:[]),
 ...(presentation.value.showSupplyShares?[{side:'supply',people:PRODUCERS,total:qs.value,symbol:'Qˢ',label:t('市场供给','Market supply'),step:2,offset:8}]:[])
])
const slots=computed(()=>[
 {side:'demand',people:CUSTOMERS,total:qd.value,symbol:'Qᴰ',label:t('市场需求','Market demand'),step:1,visible:presentation.value.showDemandShares},
 {side:'supply',people:PRODUCERS,total:qs.value,symbol:'Qˢ',label:t('市场供给','Market supply'),step:2,visible:presentation.value.showSupplyShares}
])
const cumulative=(people,i)=>people.slice(0,i).reduce((sum,p)=>sum+p.weight,0)
const select=(id,step)=>emit('select',{id,step})
const priceInput=e=>{if(props.changed)return;const r=e.currentTarget.ownerSVGElement.getBoundingClientRect(),local=(e.clientY-r.top)/r.height*height.value;const p=(bottom.value-local)/(bottom.value-30)*16;emit('price',Math.max(3,Math.min(props.probeMax,Math.round(p*10)/10)))}
</script>
<template>
 <div class="shop-chart-legend"><button :aria-pressed="focus!=='supply'" @click="select('market',1)"><i class="d-line"/>{{ t('市场需求','Market demand') }} D</button><button :aria-pressed="focus!=='demand'" @click="select('supply',2)"><i class="s-line"/>{{ t('市场供给','Market supply') }} S</button><label :class="{'reserved-hidden':!changed}" :inert="!changed"><input :checked="baseline||stage===0" type="checkbox" :disabled="stage===0" @change="baseline=$event.target.checked"/>{{ t('原曲线','Original') }}</label><span class="personal-key">{{ changed?t('虚线：冲击前 · 实线：冲击后','Dashed: before shock · Solid: after shock'):showPersonal?person.name+' · '+(producer?t('个人供给','Individual supply'):t('个人需求','Individual demand')):t('同一价格下，横向加总数量','Horizontal quantities at the same price') }}</span></div>
 <div ref="plot" class="shop-plot"><button v-if="!expanded" class="plot-expand icon-button" :aria-label="t('展开曲线图','Expand chart')" @click="emit('expand')"><Maximize2 :size="16"/></button><svg :viewBox="`0 0 ${width} ${height}`" role="group" :aria-label="t('市场供需与个人数量加总','Market supply, demand and individual quantities')">
  <defs><clipPath :id="`${uid}-clip`"><rect x="48" y="30" :width="right-48" :height="bottom-30"/></clipPath></defs>
  <rect x="48" y="30" :width="right-48" :height="bottom-30" fill="transparent" @click="priceInput"/>
  <text x="48" y="15" class="axis-title">{{ t('价格 P（货币单位 / 份）','Price P (currency / loaf)') }}</text>
  <g v-for="v in [0,4,8,12,16]" :key="v"><line x1="48" :x2="right" :y1="y(v)" :y2="y(v)" class="grid-line" pointer-events="none"/><text x="40" :y="y(v)+4" text-anchor="end">{{ v }}</text></g><g v-for="v in [0,xMax/4,xMax/2,xMax*3/4,xMax]" :key="v"><text :x="x(v)" :y="bottom+17" text-anchor="middle">{{ v }}</text></g><text :x="right" :y="height-3" text-anchor="end" class="axis-title">{{ t('数量 Q（份 / 日）','Quantity Q (loaves / day)') }}</text>
  <g :clip-path="`url(#${uid}-clip)`">
   <template v-if="changed&&(baseline||stage===0)"><polyline v-if="presentation.demandAffected" :points="curve('demand',base)" class="base-curve old-demand"/><polyline v-if="presentation.supplyAffected" :points="curve('supply',base)" class="base-curve old-supply"/><circle :cx="x(40)" :cy="y(6)" r="3" class="baseline-point"/></template>
   <polyline :points="curve('demand',model)" :class="['demand-curve',{'curve-muted':focus==='supply'&&stage!==2,'emphasized':focus!=='supply','curve-forming':stage===1&&!changed}]" :pathLength="changed?undefined:1"/>
   <polyline v-if="showSupply" :points="curve('supply',model)" :class="['supply-curve',{'curve-muted':focus==='demand'&&stage!==2,'emphasized':focus!=='demand','curve-forming':stage===2&&!changed}]" :pathLength="changed?undefined:1"/>
   <g role="button" tabindex="0" class="chart-hit-target" :aria-label="t('市场需求曲线','Market demand curve')" @click.stop="select('market',1)" @keydown.enter.prevent="select('market',1)" @keydown.space.prevent="select('market',1)"><polyline :points="curve('demand',model)" class="curve-hit"/></g>
   <g v-if="showSupply" role="button" tabindex="0" class="chart-hit-target" :aria-label="t('市场供给曲线','Market supply curve')" @click.stop="select('supply',2)" @keydown.enter.prevent="select('supply',2)" @keydown.space.prevent="select('supply',2)"><polyline :points="curve('supply',model)" class="curve-hit"/></g>
   <polyline v-if="showPersonal" :points="curve(producer?'supply':'demand',model,person.weight)" :stroke="person.color" class="personal-curve"/>
   <line v-if="!presentation.identify" x1="48" :x2="right" :y1="y(price)" :y2="y(price)" class="probe-line"/>
   <circle v-if="showPersonal" :cx="x(individualQuantity)" :cy="y(price)" r="5" :fill="person.color" stroke="white" stroke-width="2"/>
   <g v-for="group in groups" :key="group.side" class="aggregation-on-curve" :data-aggregation="group.side">
    <g v-for="(p,i) in group.people" :key="p.id" role="button" tabindex="0" :aria-label="`${p.name}: ${sf(p.weight*group.total)}`" @click.stop="select(p.id,stage===2?2:group.step)" @keydown.enter.prevent="select(p.id,stage===2?2:group.step)" @keydown.space.prevent="select(p.id,stage===2?2:group.step)">
     <rect :x="x(cumulative(group.people,i)*group.total)" :y="y(price)+group.offset-7" :width="Math.max(1,x((cumulative(group.people,i)+p.weight)*group.total)-x(cumulative(group.people,i)*group.total))" height="14" fill="transparent"/>
     <line :x1="x(cumulative(group.people,i)*group.total)" :x2="x((cumulative(group.people,i)+p.weight)*group.total)" :y1="y(price)+group.offset" :y2="y(price)+group.offset" :stroke="p.color" :stroke-width="actor===p.id?7:5" pointer-events="none"/><title>{{ p.name }} · P={{ sf(price) }} · q={{ sf(p.weight*group.total) }}</title>
    </g>
    <line :x1="x(group.total)" :x2="x(group.total)" :y1="y(price)+group.offset" :y2="y(price)" :stroke="group.side==='demand'?'#367d71':'#b27b42'" stroke-width="1.5"/>
   </g>
   <circle v-if="!presentation.identify" :cx="x(qd)" :cy="y(price)" r="4" class="demand-point"/><circle v-if="showSupply&&!presentation.identify" :cx="x(qs)" :cy="y(price)" r="4" class="supply-point"/>
   <line v-if="changed&&stage===2" :x1="x(qs)" :x2="x(qd)" :y1="y(price)+19" :y2="y(price)+19" class="shop-gap"/>
   <template v-if="stage===3"><line :x1="x(result.q)" :x2="x(result.q)" :y1="y(result.p)" :y2="bottom" class="guide"/><g role="button" tabindex="0" :aria-label="t('市场均衡','Market equilibrium')" @click="select('market',3)" @keydown.enter.prevent="select('market',3)" @keydown.space.prevent="select('market',3)"><circle :cx="x(result.q)" :cy="y(result.p)" r="12" fill="transparent"/><circle :cx="x(result.q)" :cy="y(result.p)" r="5" class="eq-point"/></g></template>
  </g>
  <text v-if="!presentation.identify" :x="right-3" :y="Math.max(43,y(price)-8)" text-anchor="end" class="probe-label">P = {{ sf(price) }}</text>
  <text v-if="showPersonal" :x="Math.min(right-35,x(individualQuantity)+7)" :y="y(price)-9" :fill="person.color" class="person-point-label">{{ person.name }}</text>
  <text v-if="stage===3" :x="x(result.q)+9" :y="y(result.p)+19" class="eq-label">{{ changed?'E₁':'E₀' }}</text>
 </svg></div>
 <div v-if="!expanded" class="shop-price-probe"><label :for="`${uid}-price`">{{ changed?(stage===3?t('新均衡价格','New equilibrium price'):t('旧均衡价格','Old equilibrium price')):t('观察价格','Observation price') }} <strong>P = {{ sf(price) }}</strong></label><input :class="{'reserved-hidden':changed}" :inert="changed" :disabled="changed" :id="`${uid}-price`" type="range" min="3" :max="probeMax" step=".1" :value="price" @input="emit('price',Number($event.target.value))"/></div>
 <div v-if="!expanded" class="demand-aggregation" data-contributions>
  <section v-for="group in slots" :key="group.side" class="quantity-group" :class="{'is-pending':!group.visible}" :inert="!group.visible" :aria-hidden="!group.visible" :data-quantity-group="group.side"><div class="aggregation-caption"><strong :class="group.side+'-text'">{{ group.label }} {{ group.symbol }}<span class="quantity-detail"> = {{ sf(group.total) }}</span></strong><span>{{ group.side==='demand'?t('计划购买份额','Planned demand shares'):t('计划供给份额','Planned supply shares') }}</span></div><div class="contribution-bar"><button v-for="p in group.people" :key="p.id" :style="{flex:p.weight,background:p.color}" :aria-label="`${p.name}: ${sf(p.weight*group.total)}`" :aria-pressed="actor===p.id" @click="select(p.id,stage===2?2:group.step)"><span>{{ p.name }} <small>{{ p.weight*100 }}%</small></span><b>{{ sf(p.weight*group.total) }}</b></button></div></section>
  <div class="aggregation-caption aggregation-summary" :class="{'reserved-hidden':!groups.length}"><span v-if="!presentation.showSupplyShares">{{ t('市场供给','Market supply') }} Qˢ = {{ sf(qs) }}</span><span v-else>{{ t('同价拼接：需求在上，供给在下','Same-price segments: demand above, supply below') }}</span><span :data-gap="sf(qd-qs)">{{ t('缺口','Gap') }} = {{ sf(qd-qs) }}</span></div>
 </div>
</template>
