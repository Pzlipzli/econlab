export const CAST=Object.freeze([
 {id:'eric',name:'Eric',role:'consumer',weight:.4,color:'#367d71',x:64,y:196},
 {id:'maya',name:'Maya',role:'consumer',weight:.35,color:'#6478a8',x:174,y:216},
 {id:'noah',name:'Noah',role:'consumer',weight:.25,color:'#94749e',x:310,y:198},
 {id:'olivia',name:'Olivia',role:'producer',shop:'Maple Bakery',weight:.6,color:'#b27b42',x:100,y:106},
 {id:'james',name:'James',role:'producer',shop:'Cedar Bread',weight:.4,color:'#ab6460',x:292,y:106},
])
export const CUSTOMERS=CAST.filter(p=>p.role==='consumer')
export const PRODUCERS=CAST.filter(p=>p.role==='producer')
export const isProducer=id=>PRODUCERS.some(p=>p.id===id)
export const SHOP_FORMS={
 linear:{base:{a:10,b:.1,c:2,d:.1},params:[{key:'a',symbol:'A',zh:'需求水平',en:'Demand intercept',min:8,max:14,step:.5,side:'demand'},{key:'b',symbol:'b',zh:'逆需求斜率',en:'Inverse demand slope',min:.08,max:.16,step:.01,side:'demand'},{key:'c',symbol:'C',zh:'供给成本',en:'Supply intercept',min:1,max:4,step:.25,side:'supply'},{key:'d',symbol:'d',zh:'逆供给斜率',en:'Inverse supply slope',min:.08,max:.16,step:.01,side:'supply'}]},
 elastic:{base:{a:40,b:1,c:40,d:1},params:[{key:'a',symbol:'A',zh:'需求规模',en:'Demand scale',min:28,max:56,step:2,side:'demand'},{key:'b',symbol:'εᴰ',zh:'需求弹性绝对值',en:'Demand elasticity magnitude',min:.5,max:1.5,step:.1,side:'demand'},{key:'c',symbol:'B',zh:'供应能力',en:'Supply capacity',min:24,max:56,step:2,side:'supply'},{key:'d',symbol:'εˢ',zh:'供给弹性',en:'Supply elasticity',min:.5,max:1.5,step:.1,side:'supply'}]},
}
export const sf=n=>Number(n.toFixed(2)).toLocaleString('en-US',{maximumFractionDigits:2})
export function shopDemand(p,m,form='linear'){if(form==='elastic'){if(p<=0)throw new RangeError('Constant-elasticity demand requires P > 0');return m.a*(p/6)**(-m.b)}return Math.max(0,(m.a-p)/m.b)}
export const shopSupply=(p,m,form='linear')=>form==='elastic'?m.c*(Math.max(0,p)/6)**m.d:Math.max(0,(p-m.c)/m.d)
export function shopSolve(m,form='linear'){const p=form==='elastic'?6*(m.a/m.c)**(1/(m.b+m.d)):(m.a*m.d+m.c*m.b)/(m.b+m.d);return{p,q:shopDemand(p,m,form)}}
export const personalDemand=(id,p,m,form)=>CUSTOMERS.find(a=>a.id===id).weight*shopDemand(p,m,form)
export const personalSupply=(id,p,m,form)=>PRODUCERS.find(a=>a.id===id).weight*shopSupply(p,m,form)
export const shopChanged=(m,form)=>Object.keys(m).some(k=>Math.abs(m[k]-SHOP_FORMS[form].base[k])>1e-9)
// Show the shock comparison immediately, then unpack each side's horizontal sum.
export function shopStageState(m,form,stage){
 const base=SHOP_FORMS[form].base,changed=shopChanged(m,form)
 return {model:m,identify:changed&&stage===0,
 demandAffected:Math.abs(m.a-base.a)>1e-9||Math.abs(m.b-base.b)>1e-9,
 supplyAffected:Math.abs(m.c-base.c)>1e-9||Math.abs(m.d-base.d)>1e-9,
 showDemandShares:stage===1||stage===2,showSupplyShares:stage===2}
}
export function shopDerivation(m,form){
 const {p,q}=shopSolve(m,form),f=sf
 const equations=form==='linear'?[
  '(A − P*) / b = (P* − C) / d',
  'd(A − P*) = b(P* − C)  ⇒  (b + d)P* = Ad + bC',
  `P* = (${f(m.a)} × ${f(m.d)} + ${f(m.b)} × ${f(m.c)}) / (${f(m.b)} + ${f(m.d)}) ≈ ${f(p)}`,
  `Q* = (${f(m.a)} − ${f(p)}) / ${f(m.b)} ≈ ${f(q)}`
 ]:[
  'A(P*/6)^−εᴰ = B(P*/6)^εˢ',
  '(P*/6)^(εᴰ + εˢ) = A / B',
  `P* = 6 × (${f(m.a)} / ${f(m.c)})^[1 / (${f(m.b)} + ${f(m.d)})] ≈ ${f(p)}`,
  `Q* = ${f(m.a)} × (${f(p)} / 6)^−${f(m.b)} ≈ ${f(q)}`
 ]
 return {equations,p,q,qd:shopDemand(p,m,form),qs:shopSupply(p,m,form)}
}
export function shopPreset(name,form){const b=SHOP_FORMS[form].base;return{...b,...(name==='income'?{a:b.a*1.2}:name==='cost'?{c:form==='linear'?3.5:32}:{c:form==='linear'?1:48})}}
export function cleanShopState(form,input){return Object.fromEntries(SHOP_FORMS[form].params.map(p=>{const n=input?.[p.key];return[p.key,Number.isFinite(n)?Math.max(p.min,Math.min(p.max,Math.round(n/p.step)*p.step)):SHOP_FORMS[form].base[p.key]]}))}
export function shopFormula(side,m,form,actor='market'){
 const w=CUSTOMERS.find(p=>p.id===actor)?.weight
 if(side==='supply'){
  const firm=PRODUCERS.find(p=>p.id===actor),q=firm?`qˢ${actor==='olivia'?'ᴼ':'ᴶ'}(P)`:'Qˢ(P)'
  return form==='linear'?`${q} = ${firm?sf(firm.weight)+' × ':''}max[0, (P − ${sf(m.c)}) / ${sf(m.d)}]`:`${q} = ${sf((firm?.weight||1)*m.c)}(P/6)^${sf(m.d)}`
 }
 const q=w?`q${actor==='eric'?'ᴱ':actor==='maya'?'ᴹ':'ᴺ'}(P)`:'Qᴰ(P)'
 return form==='linear'?`${q} = ${w?sf(w)+' × ':''}max[0, (${sf(m.a)} − P) / ${sf(m.b)}]`:`${q} = ${sf((w||1)*m.a)}(P/6)^−${sf(m.b)}`
}
