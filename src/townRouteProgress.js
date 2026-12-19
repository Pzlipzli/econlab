// Distances follow the existing paved polyline, never a straight-line shortcut.
export const pathLength=points=>points.slice(1).reduce((n,b,i)=>n+Math.hypot(b.x-points[i].x,b.y-points[i].y),0)
// Read the exact last vertex; repeatedly subtracting floating-point segment
// lengths can leave a tiny remainder and make an endpoint sampler return null.
export function routeEndpoint(points){
 const end=points.at(-1)
 if(!end)return null
 const previous=points.slice(0,-1).findLast(p=>p.x!==end.x||p.y!==end.y)
 return previous?{...end,angle:Math.atan2(end.y-previous.y,end.x-previous.x)*180/Math.PI}:null
}
export function routeSlice(points,start=0,end=Infinity){
 if(!points.length)return []
 const total=pathLength(points),lo=Math.max(0,Math.min(total,start)),hi=Math.max(lo,Math.min(total,end)),out=[]
 const add=p=>{const last=out.at(-1);if(!last||last.x!==p.x||last.y!==p.y)out.push(p)}
 let distance=0
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],length=Math.hypot(b.x-a.x,b.y-a.y)
  if(length&&distance+length>=lo&&distance<=hi){
   for(const d of [Math.max(lo,distance),Math.min(hi,distance+length)]){const t=(d-distance)/length;add(d===distance?{...a}:d===distance+length?{...b}:{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t})}
  }
  distance+=length
 }
 return out.length?out:[{...points.at(-1)}]
}
export function projectToRoute(points,point){
 let travelled=0,best=null
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy)
  if(!length)continue
  const t=Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)*dy)/(length*length))),p={x:a.x+t*dx,y:a.y+t*dy},gap=Math.hypot(point.x-p.x,point.y-p.y)
  if(!best||gap<best.gap)best={point:p,distance:travelled+t*length,gap}
  travelled+=length
 }
 return best
}
