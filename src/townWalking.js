import {roadRoute,exteriorImage} from './townExterior.js'
export const RIGHT_LANE_OFFSET=16
// Screen y grows downward: a traveller's right is (-dy, dx).
// Keep door/frontage paths intact; offset only the paved road network.
export function rightLaneRoute(points){
 const clean=points.filter((p,i)=>!i||p.x!==points[i-1].x||p.y!==points[i-1].y)
 if(clean.length<2)return clean
 const segments=clean.slice(1).map((b,i)=>{
  const a=clean[i],dx=Math.sign(b.x-a.x),dy=Math.sign(b.y-a.y)
  const offset=dy===0&&(a.y===734||a.y===866)?0:RIGHT_LANE_OFFSET
  return {a:{x:a.x-dy*offset,y:a.y+dx*offset},b:{x:b.x-dy*offset,y:b.y+dx*offset},vertical:!!dy}
 })
 const out=[clean[0],segments[0].a]
 for(let i=1;i<segments.length;i++){
  const prev=segments[i-1],next=segments[i]
  if(prev.vertical===next.vertical)out.push(prev.b,next.a)
  else out.push({x:prev.vertical?prev.b.x:next.a.x,y:prev.vertical?next.a.y:prev.b.y})
 }
 out.push(segments.at(-1).b,clean.at(-1))
 return out.filter((p,i)=>!i||p.x!==out[i-1].x||p.y!==out[i-1].y)
}
export function streetRoute(a,b){
 if(a.id===b.id)return [{...a.door}]
 return [...a.path,...rightLaneRoute(roadRoute(a.access,b.access)).slice(1),...b.path.slice(0,-1).reverse()]
}
export function alongRoute(points,distance){for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],length=Math.hypot(b.x-a.x,b.y-a.y);if(distance<=length&&length){const t=distance/length;return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,direction:b.x>a.x?0:b.x<a.x?12:b.y<a.y?6:18}}distance-=length}return {...points.at(-1),direction:18}}
export function walker(person,index,places,time){
 const a=places.find(p=>p.id===person.home||p.homeIds?.includes(person.home)),b=places.find(p=>p.id===person.work)
 const outbound=streetRoute(a,b),inbound=streetRoute(b,a)
 const length=points=>points.slice(1).reduce((n,p,i)=>n+Math.hypot(p.x-points[i].x,p.y-points[i].y),0)
 const outLength=length(outbound),backLength=length(inbound),total=outLength+backLength
 const progress=total?(time*32+index*193)%total:0
 const position=progress<outLength?alongRoute(outbound,progress):alongRoute(inbound,progress-outLength)
 return {...person,...position,frame:Math.floor(time*8)%6}
}
export function actorImage(name,index){const original={Alice:'olivia',Eric:'eric',Maya:'maya',Noah:'noah'};return original[name]?`/assets/shop-interior/${original[name]}-walk.png`:`/assets/town/actor${index%9}.png`}
export const placeImage=exteriorImage
