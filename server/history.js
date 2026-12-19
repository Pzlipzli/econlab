import {validateTutorReply} from '../src/tutorContract.js'
const enc=new TextEncoder(),dec=new TextDecoder(),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
async function prefix(uid){const hash=await crypto.subtle.digest('SHA-256',enc.encode(uid));return 'tutor-history/'+Array.from(new Uint8Array(hash)).map(b=>b.toString(16).padStart(2,'0')).join('')+'/'}
async function key(env){return crypto.subtle.importKey('raw',bytes(env.SETTINGS_ENCRYPTION_KEY),'AES-GCM',false,['encrypt','decrypt'])}
export async function saveHistory(uid,env,input,reply){
 if(!env.BUCKET||!env.SETTINGS_ENCRYPTION_KEY)throw Error('storage_unavailable')
 const id=crypto.randomUUID(),createdAt=new Date().toISOString(),record={id,createdAt,question:input.message,language:input.context.language,params:input.context.params,step:input.context.step,reply:validateTutorReply(reply)}
 const iv=crypto.getRandomValues(new Uint8Array(12)),data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode('tutor-history:'+uid)},await key(env),enc.encode(JSON.stringify(record)))
 await env.BUCKET.put((await prefix(uid))+String(9999999999999-Date.parse(createdAt)).padStart(13,'0')+'-'+id,JSON.stringify({iv:b64(iv),data:b64(data)}),{httpMetadata:{contentType:'application/json'}})
}
export async function handleHistory(request,env){
 if(request.method!=='GET')return json({error:'method_not_allowed'},405)
 const uid=request.headers.get('oai-authenticated-user-id');if(!uid)return json({error:'sign_in_required'},401)
 if(!env.BUCKET||!env.SETTINGS_ENCRYPTION_KEY)return json({error:'storage_unavailable'},503)
 const cursor=new URL(request.url).searchParams.get('cursor');if(cursor&&cursor.length>4096)return json({error:'invalid_cursor'},400)
 try{
  const p=await prefix(uid),page=await env.BUCKET.list({prefix:p,limit:20,...(cursor?{cursor}:{})}),k=await key(env)
  const items=await Promise.all(page.objects.filter(o=>o.key.startsWith(p)).map(async o=>{const obj=await env.BUCKET.get(o.key);if(!obj)return null;const c=await obj.json(),record=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(c.iv),additionalData:enc.encode('tutor-history:'+uid)},k,bytes(c.data))));record.reply=validateTutorReply(record.reply);return record}))
  return json({items:items.filter(Boolean),cursor:page.truncated?page.cursor:null})
 }catch{return json({error:'history_unavailable'},503)}
}
