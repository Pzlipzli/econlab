// Workbench experiments are explicit, immutable checkpoints, never economic time steps.
export const cloneState=value=>JSON.parse(JSON.stringify(value))
export const metricValue=(result,label)=>result.metrics?.find(m=>m.label===label)?.value
export const formatValue=v=>typeof v==='number'&&Number.isFinite(v)?v.toLocaleString('zh-CN',{maximumFractionDigits:2}):v==null?'不适用':String(v)
export function sampleControl(control,state,solve,label){
 const lo=control.options?0:control.min,hi=control.options?control.options.length-1:control.max,step=control.step||1
 if(!Number.isFinite(lo)||!Number.isFinite(hi)||hi<lo)return []
 const count=Math.min(24,Math.round((hi-lo)/step)),xs=[...new Set(Array.from({length:count+1},(_,i)=>Number((Math.min(hi,lo+Math.round((hi-lo)*(count?i/count:0)/step)*step)).toFixed(8))))]
 return xs.map(x=>({x,y:metricValue(solve({...cloneState(state),[control.key]:x}),label)}))
}
export function changedControls(controls,current,reference){return controls.filter(c=>current[c.key]!==reference[c.key]).map(c=>({...c,before:reference[c.key],after:current[c.key]}))}
export function checkpoint(nodes,parent,params,name){
 const old=nodes.find(n=>JSON.stringify(n.params)===JSON.stringify(params));if(old)return old
 const node={id:`s${Math.max(0,...nodes.map(n=>Number(n.id.slice(1))||0))+1}`,parent,name:name||`方案 ${nodes.length}`,params:cloneState(params)};nodes.push(node);return node
}
