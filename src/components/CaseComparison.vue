<script setup>
import {ArrowUpRight} from '../pixelArrows.js'
import {computed,ref} from 'vue'
import {t,displayText} from '../i18n.js'
const props=defineProps({config:Object,values:Object,story:Object,design:Object,solve:Function,period:Number})
const emit=defineEmits(['apply','opening'])
const dialog=ref(null)
const same=(x,y)=>x===y||(typeof x==='number'&&Math.abs(x-y)<1e-8)
const active=p=>Object.keys(p).every(k=>same(p[k],props.values[k]))
const rows=computed(()=>{
 const presets=props.design.plans
 const plans=presets.some(p=>active(p.params))?presets:
  [...presets,{label:t('我的调整','My settings'),params:props.values}]
 return plans.map(plan=>({...plan,metrics:props.solve(plan.params).metrics}))
})
const format=n=>typeof n==='string'?displayText(n):n==null?t('无唯一值','No unique value'):Number(n.toFixed(2)).toLocaleString('en-US')
function use(p){emit('apply',{...p});dialog.value.close()}
</script>
<template>
<div class="case-line">
 <strong>{{displayText(design.question)}}</strong>
 <button class="case-open" @click="emit('opening');dialog.showModal()">{{t('并排比较','Compare cases')}} <ArrowUpRight :size="14"/></button>
</div>
<Teleport to="body">
 <dialog class="case-sheet" ref="dialog" aria-labelledby="case-heading" @click.self="dialog.close()" @keydown.stop>
  <article>
   <header><small>{{displayText(config.name)}}</small><button autofocus @click="dialog.close()">{{t('返回图表','Back to graph')}} ×</button></header>
   <h2 id="case-heading">{{displayText(design.question)}}</h2>
   <p v-if="story?.kind===config.kind && story?.step===design.step && story?.review" class="case-story">
    <b>{{displayText(story.review.title)}}</b> · {{displayText(story.review.logic)}}
   </p>
   <p>{{t('每列从同一起点出发。下划线表示改动的条件。选列名，在主图中继续调整。','Each column starts from the same settings. Underlined inputs changed. Select a column to try it on the graph.')}}</p>
   <p v-if="config.note">{{config.note}}</p>
   <p v-if="period!=null">{{t('按同一月份比较','Compared at month')}} {{period}} · {{t('流量按该月初人数计算','Flows use the opening stocks')}}</p>
   <div class="case-scroll" tabindex="0">
    <table>
     <thead><tr><th scope="col">{{t('条件','Inputs')}}</th>
      <th v-for="r in rows" :key="r.label" scope="col">
       <button :aria-pressed="active(r.params)" @click="use(r.params)">{{displayText(r.label)}}</button>
      </th></tr></thead>
     <tbody><tr v-for="c in config.controls" :key="c.key">
      <th scope="row">{{displayText(c.label)}}</th>
      <td v-for="r in rows" :key="r.label" :class="{modified:!same(r.params[c.key],c.value)}">{{c.format?c.format(r.params[c.key]):format(r.params[c.key])}}</td>
     </tr></tbody>
     <tbody class="case-outcomes">
      <tr v-for="(metric,i) in rows[0].metrics" :key="metric.label">
       <th scope="row">{{displayText(metric.label)}} <small>{{displayText(metric.unit)}}</small></th>
       <td v-for="r in rows" :key="r.label" :class="{selected:active(r.params)}">{{format(r.metrics[i].value)}}</td>
      </tr>
     </tbody>
    </table>
   </div>
  </article>
 </dialog>
</Teleport>
</template>
<style scoped>
.case-line{display:flex;align-items:center;gap:10px;justify-content:space-between;flex:none;font-size:14px;line-height:1.35;color:#305747}
.case-line .case-open{flex:none;white-space:nowrap;padding:5px 10px;background:#f8edcb;color:#4e4624;border:1px solid #ae955e}
.case-sheet{color:#28493d;background:#fffcef;border:2px solid #45634d;padding:0;width:min(920px,94vw);max-height:90dvh;font:inherit;box-shadow:4px 5px #304937}
.case-sheet::backdrop{background:#132d2788}
.case-sheet article{padding:clamp(12px,2vw,26px)}
.case-sheet header{display:flex;align-items:center;justify-content:space-between;gap:8px}
.case-sheet h2{margin:12px 0;font-size:clamp(19px,2vw,25px);line-height:1.35}
.case-sheet p{line-height:1.55;font-size:15px;margin:10px 0 14px}
.case-story{padding:10px;border-left:4px solid #a87934;background:#f8eed3}
.case-scroll{overflow:auto}
.case-sheet table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;font-size:15px}
.case-sheet td,.case-sheet th{padding:10px;text-align:center;border-bottom:1px solid #d5dfcc;min-width:78px}
.case-sheet tr th:first-child{text-align:left;min-width:130px;max-width:205px}
.case-sheet button{background:#fffbe9;border:1px solid #829574;color:#294737;padding:7px 9px;cursor:pointer;font:inherit;font-weight:600;line-height:1.3}
.case-sheet button:hover,.case-sheet button[aria-pressed=true]{background:#355944;color:white}
.modified{text-decoration:underline;text-underline-offset:4px;font-weight:700}
.case-outcomes{background:#e8efdf;border-top:2px solid #668467}
.case-outcomes .selected{background:#d3e6cb;font-weight:700}
@media(max-width:640px){.case-sheet th:first-child{position:sticky;left:0;background:#fffcef}.case-sheet td,.case-sheet th{padding:6px}}
</style>
