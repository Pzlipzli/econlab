// Each coordinate pair is read from the same experiment as the verdict.
const output='产出 Y|Output Y',rate='汇率 E|Exchange rate E'
const ddAA=(i)=>({
 labels:['DD','AA'],x:output,y:rate,
 domain:[80,120,.8,1.3],point:([y,e])=>[y,e],
 curves:(y,v)=>[(y-60-(i===0?v:0))/40,(i===1?v:1)+.005*(100-y)],
 moving:i,grip:i?88:94
})
const mf=i=>({
 labels:['IS*','LM*'],x:rate,y:output,
 domain:[.5,1.75,80,140],point:([y,e])=>[e,y],
 curves:(e,v)=>[100+(i===0?v:0)+40*(e-1),i===1?v:100],
 moving:i,grip:i?1.35:.9
})
export const intersections={
 'money-rates-1':{
  labels:['债券需求|Bond demand','债券供给|Bond supply'],x:'数量 Q|Quantity Q',y:'债券价格|Bond price',
  domain:[0,50,60,120],point:([p])=>[110-p,p],curves:(x,c)=>[110-x,c+x],moving:1,grip:38
 },
 'intl-17-0':ddAA(0),'intl-17-1':ddAA(1),'mf-1':mf(0),'mf-2':mf(1)
}
