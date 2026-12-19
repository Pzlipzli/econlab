import {townInteriors} from './townInteriors.js'
import {townPeople,townPlaces} from './testTownData.js'
import {streetRoute} from './townWalking.js'
const key=p=>`${p.x},${p.y}`
export const roomById=id=>townInteriors.find(r=>r.id===id)
export const placeById=id=>townPlaces.find(p=>p.id===id||p.homeIds?.includes(id))
export function roomFree(room,p){return p.x>=20&&p.x<=460&&p.y>=48&&p.y<=316&&![...room.objects.filter(o=>!o.passable&&!o.asset?.startsWith('rug-')).map(o=>[o.x,o.y,o.w,o.h]),...room.walls].some(([x,y,w,h])=>p.x+4>x&&p.x-4<x+w&&p.y+4>y&&p.y-4<y+h)}
// Reachable walking cells: furniture, walls and the room boundary are obstacles.
export function roomRoute(room,start,goal){
 const snap=p=>({x:Math.round(p.x/4)*4,y:Math.round(p.y/4)*4}),a=snap(start),queue=[a],prev=new Map([[key(a),null]]),points=new Map([[key(a),a]])
 if(!roomFree(room,a))throw Error('人物起点不在通道内')
 let best=a,bestD=Infinity
 for(let i=0;i<queue.length;i++){const p=queue[i],d=Math.hypot(p.x-goal.x,p.y-goal.y);if(d<bestD){best=p;bestD=d}if(d<2)break;for(const [dx,dy]of [[4,0],[-4,0],[0,4],[0,-4]]){const n={x:p.x+dx,y:p.y+dy},k=key(n);if(!prev.has(k)&&roomFree(room,n)){prev.set(k,key(p));points.set(k,n);queue.push(n)}}}
 const path=[];for(let k=key(best);k!==null;k=prev.get(k))path.unshift(points.get(k))
 return path
}
export function initialRoomPoint(room){return roomRoute(room,{x:240,y:316},{x:240,y:212}).at(-1)}
export function taskTarget(story,step){
 const room=roomById(step.place),other=step.lines.map(l=>l.speaker).find(id=>id!==story.hero&&townPeople.some(p=>p.id===id))
 if(other){const point=initialRoomPoint(room);return {kind:'person',id:other,label:townPeople.find(p=>p.id===other).name,point,stand:{x:point.x+26,y:point.y+8}}}
 const special=room.kind==='home'?room.objects.find(o=>/私人书桌|学习桌|共享书桌/.test(o.label)):room.id==='market'?room.objects.find(o=>/收银柜台/.test(o.label)):null
 const own=special||room.objects.find(o=>o.label.includes(story.hero.split(' ')[0])&&/桌|台|工位/.test(o.label)),obj=own||room.objects.find(o=>/记录|文件|桌|柜台|工作|台/.test(o.label))||room.objects[0]
 return {kind:'object',id:room.objects.indexOf(obj),label:obj.label,point:{x:obj.x+obj.w/2,y:obj.y+obj.h},stand:{x:obj.x+obj.w/2,y:obj.y+obj.h+12},object:obj}
}
export function taskStreetRoute(from,to){return streetRoute(placeById(from),placeById(to))}
export const routeLength=points=>points.slice(1).reduce((n,p,i)=>n+Math.hypot(p.x-points[i].x,p.y-points[i].y),0)
