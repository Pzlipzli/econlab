// Fixed official origins: personal credentials never follow a user-supplied URL.
export const providers=['deepseek','openai','anthropic']
export async function providerRequest(config,payload,fetchImpl=fetch,signal){
 const provider=config.provider||'deepseek';if(!providers.includes(provider))throw Error('invalid_provider')
 let url,headers={'Content-Type':'application/json'},body={...payload,model:config.model}
 if(provider==='anthropic'){
  url='https://api.anthropic.com/v1/messages';headers['x-api-key']=config.apiKey;headers['anthropic-version']='2023-06-01'
  const messages=[]
  for(const m of payload.messages.filter(m=>m.role!=='system')){
   const role=m.role==='tool'?'user':m.role,content=[]
   if(m.role==='tool')content.push({type:'tool_result',tool_use_id:m.tool_call_id,content:m.content})
   else {if(m.content)content.push({type:'text',text:m.content});for(const c of m.tool_calls||[])content.push({type:'tool_use',id:c.id,name:c.function.name,input:JSON.parse(c.function.arguments)})}
   if(messages.at(-1)?.role===role)messages.at(-1).content.push(...content);else messages.push({role,content})
  }
  body={model:config.model,max_tokens:payload.max_tokens||2800,system:payload.messages.filter(m=>m.role==='system').map(m=>m.content).join('\n'),messages}
  if(payload.tools){body.tools=payload.tools.map(t=>({name:t.function.name,description:t.function.description,input_schema:t.function.parameters}));body.tool_choice={type:payload.tool_choice==='none'?'none':'auto'}}
 }else{
  url=provider==='openai'?'https://api.openai.com/v1/chat/completions':'https://api.deepseek.com/chat/completions';headers.Authorization=`Bearer ${config.apiKey}`
  if(provider==='openai'){delete body.thinking;body.max_completion_tokens=body.max_tokens||2800;delete body.max_tokens;body.store=false}
 }
 const r=await fetchImpl(url,{method:'POST',headers,body:JSON.stringify(body),signal})
 if(provider!=='anthropic'||!r.ok)return r
 const data=await r.json(),calls=(data.content||[]).filter(c=>c.type==='tool_use').map(c=>({id:c.id,type:'function',function:{name:c.name,arguments:JSON.stringify(c.input)}}))
 return Response.json({choices:[{finish_reason:data.stop_reason==='tool_use'?'tool_calls':data.stop_reason==='end_turn'?'stop':'length',message:{content:(data.content||[]).filter(c=>c.type==='text').map(c=>c.text).join('\n'),...(calls.length?{tool_calls:calls}:{})}}]})
}
