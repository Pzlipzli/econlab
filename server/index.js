import assets from '../.generated/site-assets.js'
import {townPeople,townOrganizations,townPlaces,townRoads} from '../src/testTownData.js'
import {townInteriors} from '../src/townInteriors.js'
import {townAccounts,auditTownAccounts} from '../src/testTownLedger.js'
import {handleSettings} from './settings.js'
import {handleHistory} from './history.js'
import {handleTutor} from './tutor.js'
export default {async fetch(request,env){
 const path=new URL(request.url).pathname
 if(path==='/api/internal-town'){auditTownAccounts();return new Response(JSON.stringify({people:townPeople,organizations:townOrganizations,places:townPlaces,roads:townRoads,accounts:townAccounts,interiors:townInteriors}),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}})}
 if(path==='/api/model-settings')return handleSettings(request,env)
 if(path==='/api/tutor-history')return handleHistory(request,env)
 if(path==='/api/tutor')return handleTutor(request,env)
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405})
 const asset=assets[path==='/'?'/index.html':path]
 if(!asset)return new Response('Not found',{status:404})
 const bytes=Uint8Array.from(atob(asset.data),c=>c.charCodeAt(0))
 return new Response(request.method==='HEAD'?null:bytes,{headers:{'Content-Type':asset.type,'Cache-Control':path.startsWith('/assets/index-')||path.includes('/KaTeX_')?'public, max-age=31536000, immutable':'no-cache','X-Content-Type-Options':'nosniff'}})
}}
