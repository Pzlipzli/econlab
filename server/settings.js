import {providerRequest,providers} from './providers.js'
const enc=new TextEncoder(),dec=new TextDecoder()
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b)))
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
async function objectKey(uid){return 'model-settings/'+Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(uid)))).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function cipherKey(env){return crypto.subtle.importKey('raw',bytes(env.SETTINGS_ENCRYPTION_KEY),'AES-GCM',false,['encrypt','decrypt'])}
export async function readConfig(uid,env){
 const obj=env.BUCKET&&await env.BUCKET.get(await objectKey(uid));if(!obj)return {provider:'deepseek',model:'deepseek-flash',apiKey:env.DEEPSEEK_API_KEY,custom:false}
 const record=await obj.json(),key=await cipherKey(env)
 const payload=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(record.iv),additionalData:enc.encode(uid)},key,bytes(record.data))))
 return {provider:'deepseek',...payload,custom:true}
}
export function validateSettings(body){
 if(!body||typeof body.model!=='string'||! /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,119}$/.test(body.model)||!providers.includes(body.provider||'deepseek')||typeof body.apiKey!=='string'||body.apiKey.length>512||/[\s\x00-\x1f]/.test(body.apiKey))throw Error('invalid')
 if(body.apiKey&&body.apiKey.length<16)throw Error('invalid')
 return {provider:body.provider||'deepseek',model:body.model,apiKey:body.apiKey}
}
export async function handleSettings(request,env){
 const uid=request.headers.get('oai-authenticated-user-id');if(!uid)return json({error:'sign_in_required'},401)
 if(!['GET','PUT','POST','DELETE'].includes(request.method))return json({error:'method_not_allowed'},405)
 if(request.method!=='GET'&&request.headers.get('origin')!==new URL(request.url).origin)return json({error:'forbidden'},403)
 if(!env.BUCKET||!env.SETTINGS_ENCRYPTION_KEY)return json({error:'storage_unavailable'},503)
 try{
  const current=await readConfig(uid,env)
  if(request.method==='GET')return json({provider:current.provider,model:current.model,configured:!!current.apiKey,custom:current.custom})
  if(request.method==='DELETE'){await env.BUCKET.delete(await objectKey(uid));return json({saved:true})}
  if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'invalid_request'},415)
  const reader=request.body.getReader();let size=0,parts=[];for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096){await reader.cancel();return json({error:'invalid_request'},413)}parts.push(value)}
  const all=new Uint8Array(size);let offset=0;for(const p of parts){all.set(p,offset);offset+=p.byteLength}
  const config=validateSettings(JSON.parse(dec.decode(all)));config.apiKey=config.apiKey||(current.custom&&current.provider===config.provider?current.apiKey:undefined)
  if(!config.apiKey)return json({error:'key_required'},400)
  if(request.method==='POST'){
   const r=await providerRequest(config,{messages:[{role:'user',content:'Reply OK.'}],thinking:{type:'disabled'},max_tokens:256},fetch,AbortSignal.timeout(15000))
   if(!r.ok)return json({error:r.status===402?'insufficient_balance':r.status===401?'invalid_key':r.status===429?'rate_limited':'connection_failed'},400)
   const data=await r.json();if(!data.choices?.[0]?.message?.content)return json({error:'connection_failed'},400)
   return json({connected:true})
  }
  const iv=crypto.getRandomValues(new Uint8Array(12)),key=await cipherKey(env)
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(uid)},key,enc.encode(JSON.stringify(config)))
  await env.BUCKET.put(await objectKey(uid),JSON.stringify({iv:b64(iv),data:b64(data)}),{httpMetadata:{contentType:'application/json'}})
  return json({saved:true,provider:config.provider,model:config.model,configured:true,custom:true})
 }catch{return json({error:'settings_failed'},400)}
}
