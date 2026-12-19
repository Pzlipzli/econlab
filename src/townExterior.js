import {exteriorLayout,apartmentBlocks,exteriorGreenery} from './townExteriorLayout.js'
export const terrainColor='#b8c99d'
export const mapSize={width:2000,height:1600}
export const riverBanks={west:1500,east:1590}
// The user's plan: hall / park / monetary authority on one civic axis,
// shops on either side, bank and rentals on the west bank, estates across one bridge.
export const roadSegments=[
 {a:[80,350],b:[1440,350]}, {a:[80,1220],b:[1440,1220]},
 {a:[0,800],b:[610,800],main:true}, {a:[1030,800],b:[2000,800],main:true,bridge:true},
 {a:[610,650],b:[1030,650]}, {a:[610,950],b:[1030,950]},
 {a:[80,350],b:[80,1220]}, {a:[610,100],b:[610,1500]},
 {a:[1030,100],b:[1030,1500]}, {a:[1920,160],b:[1920,1470]}
]
export const houseAssets=['house-cottage','house-townhouse','house-garden','house-cottage-blue','house-townhouse-burgundy','house-garden-ochre']
// Use boulevard sidewalks, not the planted median; crossings stay inside junctions.
export const walkingSegments=roadSegments.flatMap(s=>s.main?[734,866].map(y=>({...s,a:[s.a[0],y],b:[s.b[0],y]})):[s])
// The walking graph includes junctions and frontage access points. No paths are painted.
export const streetNodes={},streetEdges=[]
const key=(x,y)=>`n${x}_${y}`
for(const s of walkingSegments){const pts=[s.a,s.b];for(const t of walkingSegments){const v=s.a[0]===s.b[0],w=t.a[0]===t.b[0];if(v===w)continue;const x=v?s.a[0]:t.a[0],y=v?t.a[1]:s.a[1];if(x>=Math.min(s.a[0],s.b[0])&&x<=Math.max(s.a[0],s.b[0])&&y>=Math.min(s.a[1],s.b[1])&&y<=Math.max(s.a[1],s.b[1])&&x>=Math.min(t.a[0],t.b[0])&&x<=Math.max(t.a[0],t.b[0])&&y>=Math.min(t.a[1],t.b[1])&&y<=Math.max(t.a[1],t.b[1]))pts.push([x,y])}
 for(const c of Object.values(exteriorLayout)){const [x,y]=c.access;if((s.a[0]===s.b[0]?x===s.a[0]&&y>=s.a[1]&&y<=s.b[1]:y===s.a[1]&&x>=s.a[0]&&x<=s.b[0]))pts.push([x,y])}
 const sorted=[...new Map(pts.map(p=>[key(...p),p])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);sorted.forEach((p,i)=>{streetNodes[key(...p)]=p;if(i)streetEdges.push([key(...sorted[i-1]),key(...p)])})
}
export function exteriorPlace(p){
 const c=exteriorLayout[p.id];if(!c)return p
 const [left,top,right,bottom]=c.box,x=(left+right)/2,y=(top+bottom)/2,width=right-left,height=bottom-top,[ax,ay]=c.access
 const door=c.door||{x,y:bottom};let path=[door]
 // North-facing street access goes round a building, never through its interior.
 if(ay<top){const side=p.id==='apartment'?right+10:left-12;path.push({x:side,y:door.y},{x:side,y:ay})}
 else if(ay!==door.y&&ax!==door.x)path.push({x:door.x,y:ay})
 path.push({x:ax,y:ay})
 return {...p,x,y,width,height,artworkBox:c.artworkBox,artworkOrder:c.artworkOrder,asset:c.asset,overlay:c.overlay||false,access:key(ax,ay),door,path,...(['h4','h5','h6','vacant'].includes(p.id)?{district:'河东住宅区'}:{})}
}
export function configureExterior(places){
 const grouped=new Set(apartmentBlocks.flatMap(b=>b.homeIds))
 return places.filter(p=>!grouped.has(p.id)).map(exteriorPlace).concat(apartmentBlocks.map(b=>exteriorPlace({...b,type:'home',tenure:'rental_only',forSale:false,owner:'Creek Homes'})))
}
export function exteriorImage(p){return p.asset?.startsWith('licensed:')?`/assets/town/${p.asset.slice(9)}.png`:`/assets/town-v3/${p.asset||'greenery-planter'}.png`}
// Main boulevard: eastbound uses the south sidewalk, westbound the north.
// Changing sides is only possible on the existing junction connections.
function permittedDirection(a,b){
 const [x,y]=streetNodes[a],[nx,ny]=streetNodes[b]
 if(y===ny&&(y===734||y===866))return nx>x?y===866:y===734
 return true
}
export function roadRoute(from,to){const costs={[from]:0},prev={},done=new Set();while(!done.has(to)){const a=Object.keys(costs).filter(k=>!done.has(k)).sort((a,b)=>costs[a]-costs[b])[0];if(!a)throw Error('街道不连通');done.add(a);for(const [u,v] of streetEdges){const b=u===a?v:v===a?u:null;if(!b||!permittedDirection(a,b))continue;const n=costs[a]+Math.hypot(streetNodes[a][0]-streetNodes[b][0],streetNodes[a][1]-streetNodes[b][1]);if(n<(costs[b]??Infinity)){costs[b]=n;prev[b]=a}}}const ids=[to];while(ids[0]!==from)ids.unshift(prev[ids[0]]);return ids.map(k=>({x:streetNodes[k][0],y:streetNodes[k][1]}))}
export const plantings=exteriorGreenery
