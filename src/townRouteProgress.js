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

// Merge straight grid cells without cutting across bends or doubling back.
function corners(points){
 const out=[]
 for(const p of points){
  const a=out.at(-2),b=out.at(-1)
  if(b&&b.x===p.x&&b.y===p.y)continue
  if(a&&((a.x===b.x&&b.x===p.x&&(p.y-b.y)*(b.y-a.y)>0)||
         (a.y===b.y&&b.y===p.y&&(p.x-b.x)*(b.x-a.x)>0)))out.pop()
  out.push(p)
 }
 return out
}
const svgPath=points=>points.map((p,i)=>(i?'L':'M')+p.x+','+p.y).join(' ')

export function guideGeometry(points,width){
 const line=corners(points),end=routeEndpoint(line),arrows=[]
 if(!end||width<=0)return null
 const length=pathLength(line)
 // Count from fixed corners toward the actor. Trimming the travelled path
 // leaves the position, Vue key and pulse phase of every visible arrow intact.
 let tail=0
 for(let i=line.length-1;i>0;i--){
  const a=line[i-1],b=line[i],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)
  const angle=Math.atan2(dy,dx)*180/Math.PI
  const leg=line.length-1-i
  for(let slot=0;;slot++){
   const d=width*((leg?1.45:2.55)+slot*4.5)
   if(d+width*.85>=len)break
   const ahead=length-tail-d
   // Let the nearest mark disappear under the actor, not above their head.
   const clearance=dy<0?3.4:1.3
   const opacity=Math.min(1,Math.max(0,ahead/width-clearance))
   if(opacity>0)arrows.push({key:leg+'-'+slot,x:b.x-d*(dx/len),y:b.y-d*(dy/len),angle,opacity,toEnd:tail+d})
  }
  tail+=len
 }
 const trim=Math.min(width,Math.hypot(end.x-line.at(-2).x,end.y-line.at(-2).y))
 return {path:svgPath(line),ribbon:svgPath(routeSlice(line,0,length-trim)),end,arrows}
}
