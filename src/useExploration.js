import {computed,ref,reactive,watch,provide} from 'vue'
import {cloneState,changedControls,checkpoint,sampleControl,metricValue} from './explorationState.js'
export function useExploration(spec){
 const sessions=new Map(),session=ref(null),selectedMetric=ref(''),selectedControl=ref(''),notice=ref(''),revision=ref(0)
 const key=computed(spec.key),controls=computed(()=>spec.controls().map(c=>({...c,label:typeof c.label==='object'?c.label.zh:c.label})))
 function persist(){try{localStorage.setItem('econlab-exploration-v1:'+key.value,JSON.stringify(session.value))}catch{notice.value='浏览器存储不可用；方案仍保留在本次页面中。'}}
 watch(key,()=>{
  if(!sessions.has(key.value)){
   const root={id:'s0',parent:null,name:'初始条件',params:cloneState(spec.initial())};let saved
   try{saved=JSON.parse(localStorage.getItem('econlab-exploration-v1:'+key.value))}catch{}
   // Ignore corrupt/obsolete or externally modified checkpoint payloads.
   const valid=saved?.nodes?.length<=12&&saved.nodes[0]?.id==='s0'&&JSON.stringify(saved.nodes[0].params)===JSON.stringify(root.params)&&saved.nodes.every((n,i,a)=>typeof n.name==='string'&&n.name.length<=40&&typeof n.id==='string'&&(!i||a.slice(0,i).some(p=>p.id===n.parent))&&Object.keys(root.params).every(k=>typeof n.params?.[k]===typeof root.params[k]&&(!(typeof n.params[k]==='number')||Number.isFinite(n.params[k]))))
   sessions.set(key.value,valid?{...saved,parent:'s0'}:{nodes:[root],parent:'s0',compare:'s0'})
  }
  session.value=sessions.get(key.value);session.value.compare='s0';selectedMetric.value='';selectedControl.value='';notice.value=''
 },{immediate:true,flush:'sync'})
 const solve=p=>{const r=spec.solve(p);return r.metrics?.length?r:{...r,metrics:(r.cards||[]).map((c,i)=>({label:'判断 '+(i+1),value:c.title,detail:c.body,status:c.status}))}}
 const state=computed(()=>cloneState(spec.read())),result=computed(()=>solve(state.value)),nodes=computed(()=>session.value.nodes)
 const reference=computed(()=>nodes.value.find(n=>n.id===session.value.compare)||nodes.value[0]),referenceResult=computed(()=>solve(reference.value.params))
 const metrics=computed(()=>result.value.metrics||[]),metric=computed(()=>metrics.value.find(m=>m.label===selectedMetric.value)||metrics.value[0]),control=computed(()=>controls.value.find(c=>c.key===selectedControl.value)||controls.value[0])
 const changes=computed(()=>changedControls(controls.value,state.value,reference.value.params))
 const samples=computed(()=>control.value&&metric.value?sampleControl(control.value,state.value,solve,metric.value.label):[])
 function focusMetric(label){if(metrics.value.some(m=>m.label===label)){selectedMetric.value=label;revision.value++}}
 function focusControl(k){selectedControl.value=k;revision.value++}
 function save(name){
  if(nodes.value.length>=12&&!nodes.value.some(n=>JSON.stringify(n.params)===JSON.stringify(state.value))){notice.value='本实验已保存 11 个方案。可导出记录，或恢复已有方案继续比较。';return}
  const n=checkpoint(session.value.nodes,session.value.parent,state.value,name?.trim().slice(0,40)||(result.value.context?`方案 ${nodes.value.length} · ${result.value.context}`:undefined));session.value.parent=n.id;notice.value=`已保存「${n.name}」；可在方案页恢复或设为对照。`;persist();return n
 }
 function restore(id){const n=nodes.value.find(n=>n.id===id);if(!n)return;spec.apply(cloneState(n.params));session.value.parent=id;notice.value=`已恢复「${n.name}」，再调整并保存会从这里分支。`;persist()}
 function compare(id){if(!nodes.value.some(n=>n.id===id))return;session.value.compare=id;notice.value='对照已切换；联动分析按新对照重新计算。';persist()}
 function applySample(x){if(!control.value)return;spec.apply({...state.value,[control.value.key]:x});revision.value++}
 function exportSession(){const data={experiment:key.value,title:spec.title(),type:'模型情形比较；分支不代表时间',reference:reference.value.id,nodes:nodes.value.map(n=>({...n,result:spec.solve(n.params)}))};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=key.value.replace(/[^\w-]/g,'-')+'-experiments.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 const api=reactive({key,title:computed(spec.title),controls,state,result,reference,referenceResult,nodes,metric,control,changes,samples,notice,revision,selectedMetric,selectedControl,focusMetric,focusControl,save,restore,compare,applySample,exportSession,metricValue,context:computed(()=>spec.context?.()||'模型情形比较 · 不改动故事账本'),parent:computed(()=>session.value.parent)})
 provide('workbenchExploration',api);return api
}
