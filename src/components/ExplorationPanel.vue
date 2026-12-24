<script setup>
import {ArrowDown,ArrowRight} from '../pixelArrows.js'
import {computed,ref,watch} from 'vue'
import {formatValue as fmt,metricValue} from '../explorationState.js'
const emit=defineEmits(['details'])
const props=defineProps({model:Object,mode:String,speaker:String,dialogue:String})
const e=computed(()=>props.model),choice=ref('s0'),name=ref(''),hover=ref(null),changePage=ref(0)
watch(()=>e.value.key,()=>{choice.value='s0';name.value='';hover.value=null;changePage.value=0})
watch(()=>e.value.parent,id=>{choice.value=id})
watch(()=>e.value.control?.key,()=>{hover.value=null})
const before=computed(()=>metricValue(e.value.referenceResult,e.value.metric?.label)),numeric=computed(()=>Number.isFinite(before.value)&&Number.isFinite(e.value.metric?.value)),delta=computed(()=>numeric.value?e.value.metric.value-before.value:null)
const limit=computed(()=>Math.max(1,Math.abs(before.value||0),Math.abs(e.value.metric?.value||0))),bar=v=>({left:(v<0?50-46*Math.abs(v)/limit.value:50)+'%',width:46*Math.abs(v)/limit.value+'%'})
const usable=computed(()=>e.value.samples.filter(s=>Number.isFinite(s.y))),range=computed(()=>{const a=usable.value.map(s=>s.y),lo=Math.min(...a),hi=Math.max(...a),pad=Math.max((hi-lo)*.12,.01);return {lo:lo-pad,hi:hi+pad,x0:e.value.samples[0]?.x||0,x1:e.value.samples.at(-1)?.x||1}})
const sx=x=>44+(x-range.value.x0)/(range.value.x1-range.value.x0||1)*300,sy=y=>126-(y-range.value.lo)/(range.value.hi-range.value.lo||1)*100
const line=computed(()=>e.value.samples.map((p,i,a)=>Number.isFinite(p.y)?`${i&&Number.isFinite(a[i-1].y)?'L':'M'}${sx(p.x)} ${sy(p.y)}`:'').join(' '))
const inspected=computed(()=>hover.value==null?usable.value.reduce((a,b)=>Math.abs(b.x-e.value.state[e.value.control?.key])<Math.abs(a.x-e.value.state[e.value.control?.key])?b:a,usable.value[0]):e.value.samples[hover.value])
function inspect(event,apply=false){const svg=event.currentTarget,p=svg.createSVGPoint();p.x=event.clientX;p.y=event.clientY;const x=p.matrixTransform(svg.getScreenCTM().inverse()).x;let best=0;e.value.samples.forEach((s,i)=>{if(Math.abs(sx(s.x)-x)<Math.abs(sx(e.value.samples[best].x)-x))best=i});hover.value=best;if(apply)e.value.applySample(e.value.samples[best].x)}
const selected=computed(()=>e.value.nodes.find(n=>n.id===choice.value)||e.value.nodes[0])
const positions=computed(()=>e.value.nodes.map((n,i,a)=>{let depth=0,p=n;while(p.parent&&depth<12){p=a.find(q=>q.id===p.parent)||{};depth++}return {...n,x:22+depth*21,y:20+i*23}}))
const parentPos=n=>positions.value.find(p=>p.id===n.parent)||n
const controlText=(c,v)=>c.options?.[v]??fmt(v)
const changes=computed(()=>e.value.changes.slice(changePage.value*2,changePage.value*2+2))
watch(()=>e.value.changes.length,()=>{changePage.value=0})
function save(){const n=e.value.save(name.value);if(n){choice.value=n.id;name.value=''}}
</script>
<template>
<section v-if="mode==='analysis'" class="exploration-analysis">
 <header class="explore-context"><small>{{speaker}} · {{e.context}}</small><p :title="dialogue">{{dialogue}}</p></header>
 <section class="explore-outcome"><label>观察结果<select :value="e.metric?.label" @change="e.focusMetric($event.target.value)" aria-label="选择联动指标"><option v-for="m in e.result.metrics" :key="m.label">{{m.label}}</option></select></label>
 <div v-if="e.metric" class="explore-value" :class="{qualitative:!numeric}"><strong>{{fmt(e.metric.value)}}</strong><span>{{e.metric.unit}}</span><b v-if="numeric" :class="{decrease:delta<0}">{{delta>0?'↑ +':delta<0?'↓ ':'＝ '}}{{fmt(delta)}}</b></div>
 <div v-if="numeric" class="explore-pair"><div><small :title="e.referenceResult.context">{{e.referenceResult.context||'对照'}} {{fmt(before)}}</small><i class="pair-track"><i class="pair-zero"/><i class="pair-baseline" :style="bar(before)"/></i></div><div><small :title="e.result.context">{{e.result.context||'当前'}} {{fmt(e.metric.value)}}</small><i class="pair-track"><i class="pair-zero"/><i class="pair-current" :style="bar(e.metric.value)"/></i></div></div>
 <p v-else class="explore-qualitative">对照：{{fmt(before)}}<br><button @click="emit('details')">查看完整判断依据 <ArrowRight :size="16"/></button></p>
 <label class="compare-picker">对照方案<select :value="e.reference.id" @change="e.compare($event.target.value)" aria-label="选择对照方案"><option v-for="n in e.nodes" :value="n.id" :key="n.id">{{n.name}}</option></select></label>
 </section>
 <section class="explore-sensitivity"><label>追踪一个条件<select v-if="e.controls.length" :value="e.control?.key" @change="e.focusControl($event.target.value)" aria-label="选择追踪条件"><option v-for="c in e.controls" :key="c.key" :value="c.key">{{c.label}}</option></select><span v-else>证据判断</span></label>
 <template v-if="usable.length"><svg viewBox="0 0 370 160" role="img" aria-label="单项条件与所选结果的关系，点击采样点应用条件" @pointermove="inspect($event)" @pointerleave="hover=null" @click="inspect($event,true)"><path d="M44 20V126H344" stroke="#9aada5" fill="none"/><g v-for="t in [0,.5,1]" :key="t"><path :d="`M44 ${26+100*t}H344`" stroke="#e4eae5"/><text x="38" :y="30+100*t" text-anchor="end">{{fmt(range.hi-(range.hi-range.lo)*t)}}</text></g><path v-if="!e.control.options" :d="line" fill="none" stroke="#287e68" stroke-width="2.5"/><circle v-for="p in usable" :key="p.x" :cx="sx(p.x)" :cy="sy(p.y)" :r="e.control.options?5:2" fill="#287e68"/><template v-if="inspected&&Number.isFinite(inspected.y)"><path :d="`M${sx(inspected.x)} 20V126`" stroke="#b26431" stroke-dasharray="3 3"/><circle :cx="sx(inspected.x)" :cy="sy(inspected.y)" r="5" fill="#b26431" stroke="white"/></template><text x="44" y="148">{{controlText(e.control,range.x0)}}</text><text x="344" y="148" text-anchor="end">{{controlText(e.control,range.x1)}}</text></svg>
 <div class="sample-readout" v-if="inspected"><span>{{controlText(e.control,inspected.x)}} → {{fmt(inspected.y)}} {{e.metric?.unit}}</span><button @click="e.applySample(inspected.x)">应用该条件</button></div>
 <small class="sample-scope">其余条件保持当前值；采样点连线仅辅助读图，不代表时间路径。</small></template>
 <div v-else class="qualitative-path"><div v-if="e.control?.options" class="condition-branches"><button v-for="(o,i) in e.control.options" :key="i" :aria-pressed="e.state[e.control.key]===i" @click="e.applySample(i)">{{o}}</button></div><span aria-hidden="true"><ArrowDown size="1em"/></span><p>{{e.metric?.detail||e.result.note||'本页依据情境证据作判断，不为未识别的效果补造数值。'}}</p></div>
 </section>
 <section class="explore-changes"><header><strong>与对照不同的条件</strong><span>{{e.changes.length}} 项 <button v-if="e.changes.length>2" @click="changePage=(changePage+1)%Math.ceil(e.changes.length/2)">换一组</button></span></header><div v-for="c in changes" :key="c.key" class="changed-condition"><button @click="e.focusControl(c.key)" :title="c.label">{{c.label}}</button><span>{{controlText(c,c.before)}} → <b>{{controlText(c,c.after)}}</b></span></div><small v-if="!e.changes.length">可调条件与对照相同。时间位置及证据选择见当前场景。</small><small v-else-if="e.changes.length>1">多项条件同时变化，结果差异不能归给其中一项。</small><small v-else>可继续只调整这一项，再保存另一种方案。</small></section>
</section>
<section v-else class="exploration-scenarios"><header><h3>我的实验分支</h3><small>回到任一方案再调整；分支表示试算来源，不是时间。</small></header><svg viewBox="0 0 390 288" class="scenario-tree" role="group" aria-label="保存的实验方案"><g v-for="n in positions" :key="n.id"><path v-if="n.parent" :d="`M${parentPos(n).x} ${parentPos(n).y}V${n.y}H${n.x}`" stroke="#a7bdb2" fill="none"/><g tabindex="0" role="button" :aria-label="n.name" :aria-pressed="choice===n.id" @click="choice=n.id" @keydown.enter.prevent="choice=n.id" @keydown.space.prevent="choice=n.id"><rect :x="n.x-10" :y="n.y-10" :width="378-n.x" height="21" rx="4" :fill="choice===n.id?'#e1eee7':'transparent'"/><circle :cx="n.x" :cy="n.y" r="5" :fill="n.id===e.reference.id?'#bb6f38':'#2e715b'"/><text :x="n.x+13" :y="n.y+4">{{n.name.length>16?n.name.slice(0,16)+'…':n.name}}{{n.id===e.reference.id?' · 对照':''}}{{n.id===e.parent?' · 分支起点':''}}</text></g></g></svg><div class="scenario-actions"><strong :title="selected.name">{{selected.name}}</strong><button @click="e.restore(selected.id)">恢复并继续</button><button @click="e.compare(selected.id)">设为对照</button></div><form class="scenario-save" @submit.prevent="save"><input v-model="name" maxlength="40" aria-label="方案名称" placeholder="为当前方案命名（可选）"/><button type="submit">保存当前方案</button></form><p class="scenario-notice" role="status">{{e.notice||'方案保存在当前浏览器。切换实验后可回来继续比较。'}}</p><footer><small>{{e.nodes.length-1}} / 11 个方案</small><button @click="e.exportSession">导出参数与结果</button></footer></section>
</template>
