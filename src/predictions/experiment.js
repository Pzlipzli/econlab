// Each row describes one decision, from its reference state to the stated case.
// Values are measured in the units printed on the corresponding axes.
const units={元:'$',万元:'×10k',人:'people',份:'portions',台:'units',套:'units',箱:'boxes',张:'units',次:'times',户:'households',公斤:'kg',小时:'h',年:'yr',周:'wk',包:'packs',个百分点:'pp',股:'shares',笔:'',外币:'FX',种:'',家:'firms',项:'',桶:'buckets',只:'',天:'days',点:'pts',元每份:'$/portion',元每公斤:'$/kg',元每小时:'$/h',元每年:'$/year',元每股:'$/share',万元外币:'×10k FX'}
export const pair=(s,en=false)=>s.split('|')[+en]||s.split('|')[0]
export const format=(v,label,en=false)=>{
 if(typeof v==='string')return pair(v,en)
 const key=label.split('|')[2]||''
 const unit=en?(units[key]??key):key
 const precision=(!key||label.includes('WACC')||label.startsWith('折现率|'))?4:2
 const num=(Number(v.toFixed(precision))||0).toLocaleString('en-US',{maximumFractionDigits:precision})
 return unit==='$'?'$'+num:num+(unit&&unit!=='%'?' ':'')+unit
}
export const n=(control,from,to,first,model,second,interval)=>{
 const span=Math.abs(to-from)
 const step=interval??(span>=10000?100:span>=1000?10:span>=1?1:.01)
 const count=Math.round(span/step)
 const value=i=>i===count?to:Number((from+(to-from)*i/count).toFixed(8))
 return {control,metrics:[first,second].filter(Boolean),count,value,read:i=>[model(value(i))].flat()}
}
// Two observed cases or alternative rules. Never interpolate across these.
export const cases=(control,from,to,first,start,end,second)=>({
 control,metrics:[first,second].filter(Boolean),count:1,value:i=>i?to:from,read:i=>[i?end:start].flat(),discrete:true
})
export const q=(control,from,to,focus,before,after,alternative)=>({
 ...cases(control,from,to,focus,before,after),qualitative:true,alternatives:[before,after,alternative].filter(Boolean)
})
export const explain=(spec,reason)=>({...spec,reason})
export const delta=(a,b)=>Math.abs(a-b)<1e-8?0:Math.sign(b-a)
export function options(spec,k,en=false){
 if(!spec.qualitative)return [1,0,-1].map(key=>({key,label:pair(key===1?'上升|Up':key===0?'不变|Same':'下降|Down',en)}))
 const rows=spec.alternatives.map((s,key)=>({key,label:pair(s,en)}))
 const shift=[...spec.control+spec.value(1)].reduce((sum,c)=>sum+c.charCodeAt(0),0)%rows.length
 return rows.slice(shift).concat(rows.slice(0,shift))
}
export const correct=(spec,k)=>spec.qualitative?1:delta(spec.read(0)[k],spec.read(spec.count)[k])
export function responseParts(spec,guess,en=false){
 if(spec.qualitative)return [pair(spec.alternatives[guess[0]],en)]
 return spec.metrics.map((m,k)=>pair(m,en)+' '+({1:'↑',0:'→','-1':'↓'})[guess[k]])
}
export function response(spec,guess,en=false){
 return responseParts(spec,guess,en).join(' · ')
}
export function question(spec,en=false){
 const scenario=[0,spec.count].map(i=>format(spec.value(i),spec.control,en)).join(' → ')
 const subject=spec.metrics.map(m=>pair(m,en)).join(en?' and ':'和')
 if(spec.qualitative)return pair(spec.control,en)+' · '+format(spec.value(1),spec.control,en)+'　'+subject
 return pair(spec.control,en)+'  '+scenario+'　'+(en?'What happens to '+subject+'?':subject+'会怎么变？')
}
