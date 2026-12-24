<script setup>
import {ArrowUpRight} from '../pixelArrows.js'
import {tutorMessage} from '../ai/messages.js'
import {computed,ref,watch,onMounted,onBeforeUnmount} from 'vue'
import {X, KeyRound, Trash2, Check, LoaderCircle} from 'lucide-vue-next'
import {providers,providerFor,probe,validateConfig} from '../ai/client.js'
import {configuring,connection,useConnection,disconnect,useModelRequest} from '../ai/session.js'
import {dismissBackdrop} from '../dialogDismiss.js'
import {t} from '../i18n.js'

const dialog=ref(null), secret=ref(null)
const choice=ref(connection.value?.provider || 'deepseek')
const provider=computed(()=>providerFor(choice.value))
const host=computed(()=>new URL(provider.value.endpoint).hostname)
const model=ref(connection.value?.model || provider.value.model)
const verified=ref(false)
const {busy,error,send,cancel}=useModelRequest()
const routed=computed(()=>choice.value==='openrouter')
function resetTest(){ cancel(); verified.value=false }
watch(choice,()=>{
  secret.value.value=''
  model.value=provider.value.model
  resetTest()
})
watch(model,resetTest)
function readConfig() {
  const config={provider:choice.value,model:model.value.trim(),apiKey:secret.value.value.trim()}
  try { validateConfig(config); return config }
  catch(e){error.value=e.message}
}
function apply(){
  if(busy.value)return
  const config=readConfig()
  if(!config)return
  useConnection(config)
  close()
}
async function test(){
  const config=readConfig()
  verified.value=false
  if(config && await send(probe,config)) verified.value=true
}
function close(){ configuring.value=false }
onMounted(()=>dialog.value.showModal())
onBeforeUnmount(()=>{secret.value.value=''; dialog.value.close()})
</script>

<template>
<dialog ref="dialog" class="tutor-settings" aria-labelledby="api-heading" @cancel.prevent="close" @click="dismissBackdrop($event,close)" @keydown.stop>
  <header><KeyRound :size="21"/><h2 id="api-heading">{{t('AI 助教','AI tutor')}}</h2>
    <button class="api-close" @click="close" :aria-label="t('关闭','Close')"><X :size="19"/></button>
  </header>
  <div class="api-body">
    <div class="api-active" v-if="connection">
      <div><small>{{t('当前使用','Using now')}}</small><strong>{{providerFor(connection.provider).name}} · {{connection.model}}</strong></div>
      <button @click="disconnect();close()"><Trash2 :size="15"/>{{t('断开并清除','Disconnect')}}</button>
    </div>
    <label>{{t('服务商','Provider')}}
      <select v-model="choice" :disabled="busy">
        <option v-for="p in providers" :key="p.id" :value="p.id">{{p.name}}</option>
      </select>
    </label>
    <label>{{t('模型 ID','Model ID')}}
      <input v-model="model" :disabled="busy" type="text" maxlength="160" autocapitalize="off" spellcheck="false" autocomplete="off" :placeholder="provider.model">
    </label>
    <label>{{routed?'OpenRouter':provider.name}} {{t('API 密钥','API key')}}
      <input ref="secret" type="password" autocomplete="off" spellcheck="false" autocapitalize="off" :disabled="busy" maxlength="512"
        :placeholder="connection?t('更换配置需重新填写密钥','Re-enter key to change settings'):t('填写个人密钥','Enter your own key')" @input="resetTest" @keydown.enter.prevent="apply">
    </label>
    <div class="api-notice">
      <strong>{{t('浏览器直连','Direct from your browser')}} · {{host}}</strong>
      <p v-if="routed"><a href="https://openrouter.ai/models" target="_blank" rel="noopener noreferrer">{{t('查看模型 ID','Find model IDs')}} <ArrowUpRight :size="14"/></a> · {{t('OpenRouter 会将内容交给下游服务商。','OpenRouter forwards content to its upstream providers.')}}</p>
      <p v-if="choice==='qwen'">{{t('使用阿里云百炼北京地域的密钥。','Use a DashScope key for the Beijing region.')}}</p>
      <p>{{t('密钥只在本页内存中使用，刷新即清除。请在可信设备上使用限额密钥。','Keys stay in page memory until reload. Use a limited key on a trusted device.')}}</p>
      <p>{{t('测试与提问可能计费，须遵守服务商的地区和账户条款。','Tests and questions may incur charges. Provider region and account terms apply.')}}</p>
    </div>
    <div class="api-status" role="status">
      <span v-if="error" class="api-error">{{tutorMessage(error)}}</span>
      <span v-else-if="verified"><Check :size="16"/>{{t('已收到模型回复','Model responded')}}</span>
    </div>
    <footer>
      <button v-if="busy" @click="cancel"><LoaderCircle :size="16"/>{{t('停止测试','Stop test')}}</button>
      <button v-else @click="test">{{t('测试连接','Test connection')}}</button>
      <button class="api-primary" :disabled="busy" @click="apply">{{t('在本页使用','Use on this page')}}</button>
    </footer>
  </div>
</dialog>
</template>

<style scoped>
.tutor-settings{width:min(478px,calc(100vw - 30px));max-height:calc(100dvh - 40px);padding:0;border:2px solid #f1d497;border-radius:1px;background:var(--surface);color:var(--ink);box-shadow:var(--frame);font:16px/1.35 var(--pixel)}
.tutor-settings::backdrop{background:#0b2926a6}
header,footer,.api-active,button,.api-status span{display:flex;align-items:center;gap:9px}
header{padding:12px 18px;background:var(--pine);color:var(--paper);border-bottom:3px solid #d5aa64}
header h2{margin:0;font-size:21px}
.api-body{padding:16px 20px 20px}
label{display:block;margin:0 0 13px}
input,select,button{font:inherit;box-sizing:border-box;border:1px solid var(--edge);border-radius:3px;background:var(--paper);color:var(--ink);padding:8px 12px}
input,select{display:block;width:100%;margin-top:4px;background:#fffef9}
input[type=password]{font-family:var(--reading)}
input::placeholder{font-family:var(--pixel)}
button{cursor:pointer;box-shadow:var(--key);justify-content:center;flex:none}
button:hover{background:#ffefbc}
.api-close{margin-left:auto;padding:5px}
.api-notice,.api-active{padding:10px 12px;background:var(--soft);font-size:14px;color:var(--muted);overflow-wrap:anywhere}
.api-active{margin-bottom:12px;justify-content:space-between}
.api-active strong{display:block;color:var(--pine)}
.api-notice a{color:var(--pine)}
.api-notice p{margin:5px 0 0}
.api-status{font-size:14px;color:var(--green);min-height:26px;padding:6px 0}
.api-error{color:#a13424}
footer{justify-content:space-between}
.api-primary{background:var(--green);box-shadow:var(--press);color:white}
.api-primary:hover{background:var(--deep)}
button:disabled{opacity:.5;cursor:wait}
@media(max-width:420px){.api-body{padding:12px}button{padding:8px;font-size:14px}}
</style>
