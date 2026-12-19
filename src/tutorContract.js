import {scenarioChanges} from './islmScenarios.js'
export function validateTutorReply(reply){
 const keys=['kind','step','scenario','speaker','dialogue','explanation','channels']
 if(!reply||typeof reply!=='object'||Object.keys(reply).some(k=>!keys.includes(k))||keys.some(k=>!Object.hasOwn(reply,k)))throw Error('Invalid response fields')
 if(!['concept','shock','analysis','clarify'].includes(reply.kind))throw Error('Invalid response category')
 if(!Number.isInteger(reply.step)||reply.step<0||reply.step>2)throw Error('Invalid lesson step')
 if(reply.kind==='shock'){if(!Object.hasOwn(scenarioChanges,reply.scenario)||reply.step!==0)throw Error('Invalid scenario')}
 else if(reply.scenario!==null)throw Error('Only shock replies may change state')
 if(!['Noah','Maya','Eric','Alice'].includes(reply.speaker))throw Error('Invalid speaker')
 for(const k of ['dialogue','explanation'])if(typeof reply[k]!=='string'||!reply[k].trim()||reply[k].length>(k==='dialogue'?240:4000))throw Error('Invalid explanation')
 if(!Array.isArray(reply.channels)||reply.channels.length>5)throw Error('Invalid channels')
 if(reply.kind==='analysis'?reply.channels.length<2:reply.channels.length!==0)throw Error('Invalid channel count')
 for(const c of reply.channels){
  if(!c||Object.keys(c).length!==3||!['title','explanation','scenario'].every(k=>Object.hasOwn(c,k)))throw Error('Invalid channel fields')
  for(const k of ['title','explanation'])if(typeof c[k]!=='string'||!c[k].trim()||c[k].length>(k==='title'?120:1000))throw Error('Invalid channel text')
  if(c.scenario!==null&&(c.scenario==='baseline'||!Object.hasOwn(scenarioChanges,c.scenario)))throw Error('Invalid channel action')
 }
 return {...reply}
}
export async function askTutor(message,context,signal){
 const response=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message,context}),signal})
 if(!response.headers.get('content-type')?.includes('application/json'))throw Error('unavailable')
 const result=await response.json();if(!response.ok||result.error)throw Error(result.error||'unavailable');const reply=validateTutorReply(result);Object.defineProperty(reply,'historySaved',{value:response.headers.get('X-History-Saved')!=='false'});return reply
}
