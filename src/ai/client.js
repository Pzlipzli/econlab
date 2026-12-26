import {tutorInstructions} from './teaching.js'

// Fixed destinations only. A model name is request data, never a URL.
export const providers = [
  {id:'deepseek', name:'DeepSeek', endpoint:'https://api.deepseek.com/chat/completions', model:'deepseek-flash'},
  {id:'openai', name:'OpenAI · GPT', endpoint:'https://api.openai.com/v1/responses', model:'gpt-5-mini'},
  {id:'anthropic', name:'Anthropic · Claude', endpoint:'https://api.anthropic.com/v1/messages', model:'claude-haiku-5-5'},
  {id:'gemini', name:'Google · Gemini', endpoint:'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', model:'gemini-3.8-flash'},
  {id:'qwen', name:'Qwen · DashScope', endpoint:'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', model:'qwen-plus'},
  {id:'openrouter', name:'OpenRouter', endpoint:'https://openrouter.ai/api/v1/chat/completions', model:'openai/gpt-5-mini'}
]

export const providerFor = id => providers.find(p => p.id === id)
export class TutorError extends Error {}

const keyPattern = /(?:\bsk-(?:or-|ant-|proj-)?[\w-]{10,}|\bAIza[\w-]{24,}|\bBearer\s+\S{10,})/i
export function validateConfig({provider, model, apiKey}) {
  if (!providerFor(provider)) throw new TutorError('provider')
  if (!/^[\x21-\x7e]{8,512}$/.test(apiKey || '')) throw new TutorError('key')
  // Catch common wrong-provider pastes before the credential leaves the browser.
  const expected = [['sk-ant-','anthropic'],['sk-or-v1-','openrouter'],['sk-proj-','openai'],['AIza','gemini']]
    .find(([prefix])=>apiKey.startsWith(prefix))?.[1]
  if (expected && provider !== expected) throw new TutorError('wrongKey')
  const valid = provider === 'openrouter'
    ? /^[\w.-]+\/[\w.-]+(?::[\w.-]+)*$/
    : /^[a-z0-9][\w.:-]*$/i
  if (!model || model.length > 160 || !valid.test(model) || keyPattern.test(model) || model.includes(apiKey))
    throw new TutorError('model')
}

function buildBody({provider,model}, system, messages) {
  if (provider === 'openai') return {model, instructions:system, input:messages, max_output_tokens:2000, store:false}
  if (provider === 'anthropic') return {model, system, messages, max_tokens:1200}
  return {
    model, messages:[{role:'system', content:system}, ...messages], max_tokens:2000,
    ...(provider === 'deepseek' && {thinking:{type:'disabled'}}),
    ...(provider === 'qwen' && {enable_thinking:false})
  }
}

function answerText(provider,data) {
  if (data?.error) throw responseError(Number(data.error.code))
  if (data?.status === 'incomplete' || data?.stop_reason === 'max_tokens' ||
      data?.choices?.[0]?.finish_reason === 'length') throw new TutorError('truncated')
  let answer
  if (provider === 'openai') {
    answer = data?.output?.flatMap(item => item.type === 'message' ? item.content : [])
      .filter(part => part.type === 'output_text').map(part => part.text).join('\n')
  } else if (provider === 'anthropic') {
    answer = data?.content?.filter(part => part.type === 'text').map(part => part.text).join('\n')
  } else answer = data?.choices?.[0]?.message?.content
  if (typeof answer !== 'string' || !answer.trim()) throw new TutorError('empty')
  return answer.trim()
}

function responseError(status) {
  const known = {400:'invalid',401:'auth',402:'balance',403:'forbidden',404:'model',413:'size',422:'invalid',429:'limit',451:'forbidden'}
  return new TutorError(known[status] || (status >= 500 ? 'service' : 'rejected'))
}

// Only send an explicit question or the fixed connection probe. No redirects or retries.
export async function requestModel(config, payload, signal, transport=fetch) {
  validateConfig(config)
  const {provider,apiKey} = config
  const headers = {'Content-Type':'application/json'}
  if (provider === 'anthropic') {
    headers['x-api-key'] = apiKey
    headers['anthropic-version'] = '2023-06-01'
    headers['anthropic-dangerous-direct-browser-access'] = 'true'
  } else headers.Authorization = 'Bearer ' + apiKey
  const body = JSON.stringify(buildBody(config,payload.system,payload.messages))
  if (body.includes(apiKey) || keyPattern.test(body)) throw new TutorError('secret')
  try {
    const response = await transport(providerFor(provider).endpoint,{
      method:'POST', headers, body, signal, credentials:'omit', cache:'no-store',
      redirect:'error', referrerPolicy:'no-referrer'
    })
    if (!response.ok) throw responseError(response.status)
    const answer = answerText(provider,await response.json())
    if (answer.includes(apiKey)) throw new TutorError('secret')
    return answer
  } catch (error) {
    if (signal?.aborted) throw new TutorError('cancelled')
    if (error instanceof TutorError) throw error
    // Do not echo raw provider errors: some include credentials or request contents.
    throw new TutorError(error instanceof TypeError ? 'network' : 'empty')
  }
}

export const probe = {
  system:'This is an API connection test. Respond with the single word OK.',
  messages:[{role:'user',content:'Ping'}]
}

export function lessonPrompt(language, context, question, history=[], stage='workbench') {
  const system = tutorInstructions(stage, language)
  const messages = history.slice(-2).flatMap(turn => [
    {role:'user', content:turn.question}, {role:'assistant', content:turn.answer}
  ])
  messages.push({role:'user',content:JSON.stringify({stage,lesson:context,question})})
  return {system, messages}
}

// Only the model's own fields are eligible. Never serialize the exploration object,
// account data, checkpoint labels, the whole story, a quiz, or any prior response.
function viewSettings(key, p) {
  const [id, step] = (key || '').split(':')
  if (id==='labor' && step!=='2') return {month:p.__month}
  if (id==='dynamics') return {period:p.__period}
  if (id==='fluctuations' && step!=='2') return {horizon:p.__horizon}
  if (id==='stabilization' && step==='1') return {evidence:p.__evidence}
  if (id==='stabilization' && step==='2') return {expectedExpansion:p.__aware,actualExpansion:p.__expand}
  if (id==='solow' || (id==='technology' && step!=='3') || (id==='inflation' && step==='2')) return {year:p.__year}
}

export function labSnapshot(lab, theory, {display=v=>v, comparison}={}) {
  const reference = comparison?.params ?? lab.reference.params
  const readings = result => (result?.metrics || []).slice(0,12).map(({label,value,unit,detail})=>({
    label:display(label),value:display(value),unit:display(unit),detail:display(detail)
  }))
  return {
    experiment:display(lab.title),
    assumptions:display(theory?.assumptions || theory?.definitions),
    referenceView:viewSettings(lab.key,reference),currentView:viewSettings(lab.key,lab.state),
    parameters:lab.controls.map(({key,label,unit,options,min,max,step})=>({
      key,label:display(label),unit:display(unit),min,max,step,
      initial:reference[key],current:lab.state[key],
      options:options?.map((name,value)=>({value,label:display(name)}))
    })),
    initial:readings(comparison?.result ?? lab.referenceResult),current:readings(lab.result),
    relationships:theory?.abstract, equations:theory?.numeric, method:display(theory?.brief),
    definitions:theory?.assumptions ? display(theory?.definitions) : undefined,
    interpretation:display(theory?.note || undefined)
  }
}
