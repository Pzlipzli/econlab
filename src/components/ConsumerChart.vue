<script setup>
import {ref,computed,onMounted,onBeforeUnmount,useId} from 'vue'
import {Maximize2} from 'lucide-vue-next'
import {t} from '../i18n.js'
import {consumerSolve,consumerUtility,consumerAffordable,consumerBundle,consumerContour,cf} from '../consumerModel.js'
const props=defineProps({model:Object,stage:Number,bundle:Object,focus:String,expanded:Boolean,scale:Number,search:Number})
const emit=defineEmits(['bundle','expand','focus'])
const uid=useId(),plot=ref(null),width=ref(440),height=ref(360)
let observer,drag=null
onMounted(()=>{observer=new ResizeObserver(([e])=>{width.value=Math.max(240,e.contentRect.width);height.value=Math.max(100,e.contentRect.height)});observer.observe(plot.value)})
onBeforeUnmount(()=>observer?.disconnect())
const right=computed(()=>width.value-22),bottom=computed(()=>height.value-44)
const x=v=>48+v/18*(right.value-48),y=v=>bottom.value-v/18*(bottom.value-32)
const optimum=computed(()=>consumerSolve(props.model)),u=computed(()=>consumerUtility(props.bundle.x,props.bundle.y,props.model.alpha)),feasible=computed(()=>consumerAffordable(props.bundle,props.model))
const a=computed(()=>consumerBundle(props.model,.2)),b=computed(()=>consumerBundle(props.model,.7))
const path=level=>Array.from({length:181},(_,i)=>{const q=.015+i/180*18;return `${x(q)},${y(consumerContour(level,q,props.model.alpha))}`}).join(' ')
function pick(e){const r=e.currentTarget.getBoundingClientRect();const xx=(e.clientX-r.left)/r.width*width.value,yy=(e.clientY-r.top)/r.height*height.value;emit('bundle',{x:Math.round(Math.max(0,Math.min(18,(xx-48)/(right.value-48)*18))*100)/100,y:Math.round(Math.max(0,Math.min(18,(bottom.value-yy)/(bottom.value-32)*18))*100)/100})}
function down(e){if(e.button!==0||e.target.closest('[data-candidate]'))return;drag=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);pick(e)}
function move(e){if(drag===e.pointerId)pick(e)}
function up(){drag=null}
function key(e){const axis=['ArrowLeft','ArrowRight'].includes(e.key)?'x':'y',direction=['ArrowLeft','ArrowDown'].includes(e.key)?-.25:.25;if(!e.key.startsWith('Arrow'))return;e.preventDefault();emit('bundle',{...props.bundle,[axis]:Math.max(0,Math.min(18,Math.round((props.bundle[axis]+direction)*100)/100))})}
</script>
<template>
 <div class="consumer-legend"><span><i class="budget-key"/>{{ t('预算边界','Budget boundary') }}</span><span><i class="utility-key" :class="{'optimal-key':stage>=2&&search>=.999}"/>{{ t('无差异曲线','Indifference curve') }}</span><span class="consumer-chart-note">{{ stage===3?'B(p,w) = B(tp,tw)':stage===0?t('阴影区域：可负担的消费束','Shaded region: affordable bundles'):t('灰虚线：高于可达最优效用的参照曲线','Gray dashed: a reference above attainable utility') }}</span></div>
 <div ref="plot" class="consumer-plot">
  <button v-if="!expanded" class="plot-expand icon-button" :aria-label="t('展开消费者图','Expand consumer chart')" @click="emit('expand')"><Maximize2 :size="16"/></button>
  <svg :viewBox="`0 0 ${width} ${height}`" role="group" :aria-label="t('预算集合、无差异曲线和消费束','Budget set, indifference curves and consumption bundles')" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @lostpointercapture="up">
   <defs><clipPath :id="`${uid}-clip`"><rect x="48" y="32" :width="right-48" :height="bottom-32"/></clipPath></defs>
   <rect x="48" y="32" :width="right-48" :height="bottom-32" fill="#fffef9"/>
   <g v-for="v in [0,4,8,12,16]" :key="v" class="consumer-grid"><line x1="48" :x2="right" :y1="y(v)" :y2="y(v)"/><line :x1="x(v)" :x2="x(v)" y1="32" :y2="bottom"/><text x="39" :y="y(v)+5" text-anchor="end">{{ v }}</text><text :x="x(v)" :y="bottom+21" text-anchor="middle">{{ v }}</text></g>
   <text x="48" y="18" :class="{'axis-focus':focus==='milk'}">{{ t('牛奶 x₂（份）','Milk x₂ (units)') }}</text><text :x="right" :y="height-3" text-anchor="end" :class="{'axis-focus':focus==='bread'}">{{ t('面包 x₁（份）','Bread x₁ (units)') }}</text>
   <g :clip-path="`url(#${uid}-clip)`">
    <polygon :points="`${x(0)},${y(0)} ${x(model.w/model.p1)},${y(0)} ${x(0)},${y(model.w/model.p2)}`" class="budget-fill"/>
    <rect v-if="stage===0" :x="x(0)" :y="y(model.w/model.p2)" :width="x(model.w/model.p1)-x(0)" :height="y(0)-y(model.w/model.p2)" class="budget-bound"/>
    <polyline v-if="stage>=1&&model.w>0" :points="path(optimum.u*1.2)" class="utility-unattainable"/>
    <polyline v-if="stage>=1&&u>0" :points="path(u)" class="utility-contour" :class="{'at-optimum':stage>=2&&search>=.999}"/>
    <line :x1="x(0)" :y1="y(model.w/model.p2)" :x2="x(model.w/model.p1)" :y2="y(0)" class="budget-line"/>
    <line v-if="stage===3" :x1="x(0)" :y1="y(model.w/model.p2)" :x2="x(model.w/model.p1)" :y2="y(0)" class="scaled-budget"/>
    <g v-if="stage===1&&model.w>0"><g v-for="(point,i) in [a,b]" :key="i" data-candidate role="button" tabindex="0" :aria-label="t('比较消费束','Compare bundle')+' '+(i?'B':'A')" @click.stop="emit('bundle',point)" @keydown.enter.prevent="emit('bundle',point)" @keydown.space.prevent="emit('bundle',point)"><circle :cx="x(point.x)" :cy="y(point.y)" r="12" fill="transparent"/><circle :cx="x(point.x)" :cy="y(point.y)" r="4" fill="#9c9bb1"/><text :x="x(point.x)+8" :y="y(point.y)-7">{{ i?'B':'A' }}</text></g></g>
    <line :x1="x(bundle.x)" :x2="x(bundle.x)" :y1="y(bundle.y)" :y2="bottom" class="bundle-guide"/><line x1="48" :x2="x(bundle.x)" :y1="y(bundle.y)" :y2="y(bundle.y)" class="bundle-guide"/>
    <g tabindex="0" role="button" :aria-label="t('当前消费束，可用方向键调整','Current bundle; use arrow keys to adjust')" @keydown="key"><circle :cx="x(bundle.x)" :cy="y(bundle.y)" r="12" fill="transparent"/><circle :cx="x(bundle.x)" :cy="y(bundle.y)" r="6" :fill="feasible?'#326f61':'#b15b51'" stroke="white" stroke-width="2"/></g>
   </g>
   <text :x="Math.min(right-30,x(bundle.x)+10)" :y="Math.max(46,y(bundle.y)-10)" class="bundle-label">{{ stage>=2&&search>=.999?'x*':'x' }}</text>
   <text :x="right-6" y="46" text-anchor="end" class="utility-value">{{ stage>=1?'u = '+cf(u):'B(p,w)' }}</text>
  </svg>
 </div>
</template>
