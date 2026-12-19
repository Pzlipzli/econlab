export const CONSUMER_BASE={p1:2,p2:2,w:24,alpha:.5}
export const CONSUMER_PARAMS=[
 {key:'w',symbol:'w',min:0,max:32,step:1,zh:'财富',en:'Wealth'},
 {key:'p1',symbol:'p₁',min:2,max:6,step:.5,zh:'面包价格',en:'Bread price'},
 {key:'p2',symbol:'p₂',min:2,max:6,step:.5,zh:'牛奶价格',en:'Milk price'},
 {key:'alpha',symbol:'α',min:.2,max:.8,step:.05,zh:'面包偏好权重',en:'Bread preference weight'}
]
export const cf=n=>Number(n.toFixed(2)).toString()
export function consumerUtility(x,y,a){return x<=0||y<=0?0:x**a*y**(1-a)}
export function consumerSolve(m){const x=m.alpha*m.w/m.p1,y=(1-m.alpha)*m.w/m.p2;return {x,y,u:consumerUtility(x,y,m.alpha)}}
export function consumerCost(b,m){return m.p1*b.x+m.p2*b.y}
export function consumerAffordable(b,m){return b.x>=0&&b.y>=0&&consumerCost(b,m)<=m.w+1e-8}
export function consumerBundle(m,share=.2,spend=1){return {x:share*spend*m.w/m.p1,y:(1-share)*spend*m.w/m.p2}}
export function consumerScaled(m,t){return {...m,p1:m.p1*t,p2:m.p2*t,w:m.w*t}}
export function cleanConsumer(saved={}){return Object.fromEntries(CONSUMER_PARAMS.map(p=>[p.key,Number.isFinite(saved?.[p.key])?Math.max(p.min,Math.min(p.max,saved[p.key])):CONSUMER_BASE[p.key]]))}
export function consumerContour(u,x,a){return u<=0?0:(u/x**a)**(1/(1-a))}
