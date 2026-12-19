const KEY='econlab-guide-progress-v1'
let memory={}
function read(){try{return JSON.parse(localStorage.getItem(KEY))||memory}catch{return memory}}
export function guideRecord(model,phase){return read()[`${model}:${phase}`]||null}
export function needsGuide(model,phase){return !['completed','skipped'].includes(guideRecord(model,phase)?.status)}
export function recordGuide(model,phase,status){const records=read();records[`${model}:${phase}`]={status,updatedAt:new Date().toISOString()};memory=records;try{localStorage.setItem(KEY,JSON.stringify(records))}catch{/* Retain this session if browser storage is unavailable. */}}
export const parameterStep=key=>key==='m'?1:0

const AUTO_KEY='econlab-workbench-intro-seen-v1'
let autoSeen=false
export function needsWorkbenchIntro(){
 if(autoSeen)return false
 try{if(localStorage.getItem(AUTO_KEY)==='1')return false}catch{}
 return !Object.entries(read()).some(([key,value])=>key.endsWith(':lab')&&['completed','skipped'].includes(value?.status))
}
export function markWorkbenchIntroSeen(){autoSeen=true;try{localStorage.setItem(AUTO_KEY,'1')}catch{}}
