// Choose a free rectangle around the highlighted target, never clamp over it.
export function placeTourCard(r,v,w,h){
 const gap=16,pad=12,clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
 const x=clamp(r.left,pad,v.width-w-pad),y=clamp(r.top,pad,v.height-h-pad)
 const candidates=[{left:x,top:r.top-h-gap},{left:r.left+r.width+gap,top:y},{left:r.left-w-gap,top:y},{left:x,top:r.top+r.height+gap}]
 return candidates.find(p=>p.left>=pad&&p.top>=pad&&p.left+w<=v.width-pad&&p.top+h<=v.height-pad)||{left:pad,top:v.height-h-pad,docked:true}
}
