import {townInteriors} from './townInteriors.js'
import {townPeople} from './testTownData.js'
export function storyRoom(story,step){
 const base=townInteriors.find(r=>r.id===step.place)
 const actors=base.actors.map(a=>({...a}))
 const visitors=[...new Set([story.hero,...step.lines.map(l=>l.speaker)])].filter(id=>townPeople.some(p=>p.id===id)&&!actors.some(a=>a.id===id))
 const blocked=[...base.objects.filter(o=>!o.asset.startsWith('rug-')).map(o=>[o.x,o.y,o.w,o.h]),...base.walls]
 const safe=(x,y)=>!blocked.some(([a,b,w,h])=>x+6>a&&x-6<a+w&&y>b&&y-29<b+h)&&actors.every(a=>Math.hypot(a.x-x,a.y-y)>23)
 const candidates=[];for(let y=208;y<=316;y+=6)for(let x=28;x<=450;x+=6)candidates.push({x,y})
 candidates.sort((a,b)=>Math.hypot(a.x-240,a.y-220)-Math.hypot(b.x-240,b.y-220))
 for(const id of visitors){const p=candidates.find(p=>safe(p.x,p.y)&&safe(p.x+6,p.y));if(!p)throw Error('No safe visitor position');actors.push({id,...p,activity:'处理当前工作',route:[p,{x:p.x+6,y:p.y}]})}
 return {...base,actors}
}
