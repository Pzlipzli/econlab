import {gameChapters} from './bankGame.js'
// Explicit blocking and payments keep animation tied to events, not prop labels.
export const spriteNames={Noah:'noah',Maya:'maya',Eric:'eric',Alice:'olivia'}
export const hosts={bakery:'Maya',workshop:'Noah',bank:'Alice'}
export function visibleCast(chapter,index,line){return line.cast}
export function entryPlan(chapter,index,lines){
 const line=lines[index],previous=lines[index-1],changed=!previous||previous.scene!==line.scene
 const cast=visibleCast(chapter,index,line),before=previous?visibleCast(chapter,index-1,previous):[]
 return {changed,entrants:cast.filter(n=>n!==hosts[line.scene]&&(changed||!before.includes(n)))}
}
export function destination(scene,name){
 if(scene==='bakery')return name==='Maya'?{x:610,y:180}:{x:460,y:292}
 if(scene==='bank')return name==='Alice'?{x:600,y:180}:name==='Eric'?{x:470,y:286}:{x:335,y:292}
 return name==='Noah'?{x:410,y:280}:{x:540,y:294}
}
export function walkPosition(target,progress){
 const path=[{x:110,y:410},{x:110,y:310},{x:target.x,y:310},target]
 const lengths=path.slice(1).map((p,i)=>Math.hypot(p.x-path[i].x,p.y-path[i].y));let distance=lengths.reduce((a,b)=>a+b,0)*Math.max(0,Math.min(1,progress))
 for(let i=0;i<lengths.length;i++){if(distance<=lengths[i]){const f=lengths[i]?distance/lengths[i]:1;return{x:path[i].x+(path[i+1].x-path[i].x)*f,y:path[i].y+(path[i+1].y-path[i].y)*f,direction:i===1?0:6}}distance-=lengths[i]}
 return {...target,direction:18}
}
export function paymentEvent(chapter,index,line){if(line)return line.payment||null;return gameChapters[chapter==='background'?'intro':chapter]?.[index]?.payment||null}
