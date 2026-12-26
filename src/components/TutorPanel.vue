<script setup>
import {tutorMessage} from '../ai/messages.js'
import {computed,ref,watch,nextTick} from 'vue'
import {SendHorizontal, SlidersHorizontal, Trash2, Square, MessagesSquare} from 'lucide-vue-next'
import {language,t} from '../i18n.js'
import {connection,openSettings,useModelRequest} from '../ai/session.js'
import {lessonPrompt,providerFor} from '../ai/client.js'

const props=defineProps({lesson:{type:Object,required:true},story:Boolean})
const thread=ref([]), draft=ref(''), question=ref(''), log=ref(null), input=ref(null)
const {busy,error,send,cancel}=useModelRequest()
const suggestions=computed(()=>props.story?[
  t('我的预测和实际结果有什么区别？','How did my prediction compare with the outcome?'),
  t('换一个生活中的例子，结果还一样吗？','Would the same result hold in another everyday example?')
]:[
  t('图里的结果是怎么算出来的？','How is the result in the chart calculated?'),
  t('调哪个参数最容易看出变化？','Which parameter should I adjust first, and why?')
])
function reset(){
  cancel()
  thread.value=[]
  draft.value=''
  question.value=''
}
watch([connection,language],reset)
watch(()=>JSON.stringify(props.lesson),()=>{
  const unsent=draft.value
  reset()
  draft.value=unsent
})
function suggest(text){ draft.value=text; input.value.focus() }
async function scrollEnd(){
  await nextTick()
  if(log.value) log.value.scrollTop=log.value.scrollHeight
}
async function ask(){
  const text=draft.value.trim()
  if(!text || busy.value || !connection.value)return
  question.value=text
  const response=send(lessonPrompt(language.value,props.lesson,text,thread.value,props.story?'prediction':'workbench'))
  scrollEnd()
  const answer=await response
  if(answer){
    thread.value=[...thread.value.slice(-9),{question:text,answer}]
    draft.value=''
    question.value=''
    scrollEnd()
  }
}
function enter(e){
  if(e.isComposing || e.keyCode===229 || e.shiftKey)return
  e.preventDefault()
  ask()
}
</script>
<template>
<section class="tutor-panel" :aria-label="t('AI 助教','AI tutor')">
  <template v-if="connection">
    <header>
      <button class="ai-provider" @click="openSettings" :title="connection.model">
        <SlidersHorizontal :size="15"/><span>{{providerFor(connection.provider).name}} · {{connection.model}}</span>
      </button>
      <button v-if="thread.length" @click="reset" :aria-label="t('清空对话','Clear conversation')"><Trash2 :size="16"/></button>
    </header>
    <div ref="log" role="log" class="ai-log" aria-live="polite">
      <div v-if="!thread.length && !busy" class="ai-suggestions">
        <strong>{{story?t('回看这次预测','Explore this prediction'):t('问问当前实验','Explore this experiment')}}</strong>
        <button v-for="s in suggestions" :key="s" @click="suggest(s)">{{s}}</button>
      </div>
      <div v-for="(turn,i) in thread" :key="i" class="ai-turn">
        <p class="ai-question" :textContent="turn.question"></p>
        <small>{{t('AI 生成 · 请核对','AI-generated · Verify results')}}</small>
        <p :textContent="turn.answer"></p>
      </div>
      <div v-if="busy"><p class="ai-question" :textContent="question"></p>{{t('正在思考…','Thinking…')}}</div>
    </div>
    <div>
      <p v-if="error" class="ai-error" role="alert">{{tutorMessage(error)}}</p>
      <small>{{story?t('发送教学目标、本题、预测与最近两轮对话，勿填个人信息。','Shares the objective, prediction and two recent turns. Omit personal data.'):t('发送教学目标、实验数据与最近两轮对话，勿填个人信息。','Shares the objective, experiment and two recent turns. Omit personal data.')}}</small>
      <div class="ai-compose">
        <textarea ref="input" rows="2" v-model="draft" :disabled="busy" maxlength="1200" :aria-label="t('向助教提问','Ask the tutor')" :placeholder="t('输入问题…','Ask a question…')" @keydown.enter="enter"></textarea>
        <button v-if="busy" @click="cancel" :aria-label="t('停止','Stop')"><Square :size="16"/></button>
        <button v-else class="ai-send" :disabled="!draft.trim()" @click="ask" :aria-label="t('发送','Send')"><SendHorizontal :size="19"/></button>
      </div>
    </div>
  </template>
  <div class="ai-empty" v-else>
    <MessagesSquare :size="38"/>
    <strong>{{story?t('想再问问这次预测？','Want to discuss your prediction?'):t('想再问问这个实验？','Have a question about this experiment?')}}</strong>
    <button class="ai-send" @click="openSettings">{{t('连接个人 API','Connect your API key')}}</button>
  </div>
</section>
</template>
<style scoped>
.tutor-panel{display:flex;flex-direction:column;min-height:0;height:100%;gap:10px;color:var(--ink);font:16px/1.5 var(--pixel)}
header,.ai-compose{display:flex;align-items:center;gap:8px}
header{justify-content:space-between;min-width:0}
.tutor-panel button{min-width:0;display:flex;align-items:center;gap:8px;justify-content:center;padding:7px 10px;line-height:1.4;cursor:pointer;color:var(--ink);border:1px solid #97a38a;background:var(--paper);border-radius:3px;box-shadow:var(--key);font-family:var(--pixel);font-size:15px}
.tutor-panel button:hover:enabled{background:#ffefbc}
.tutor-panel button svg{flex:none}
.ai-provider span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ai-log{flex:1;overflow:auto;min-height:0;padding-right:5px;overscroll-behavior:contain}
.ai-empty,.ai-suggestions{margin:auto;display:grid;gap:14px}
.ai-empty{justify-items:center;text-align:center}
.ai-empty strong,.ai-suggestions strong{font-size:19px;font-weight:400}
.ai-empty svg{color:var(--green)}
.ai-suggestions{margin:18px 2px}
.ai-suggestions button{text-align:left;justify-content:flex-start;padding:11px 12px}
.tutor-panel p{margin:5px 0 12px;white-space:pre-wrap;overflow-wrap:anywhere}
.tutor-panel .ai-question{margin-left:22px;padding:10px 12px;background:var(--soft);border-left:3px solid var(--green)}
.tutor-panel small{font-size:13px;line-height:1.4;color:var(--muted);display:block}
.tutor-panel .ai-error{color:#9b3524;margin:0 0 5px}
.ai-compose{margin-top:6px;padding:6px;background:#fffef8;border:1px solid var(--edge);border-radius:3px}
.ai-compose:focus-within{outline:2px solid var(--green)}
.ai-compose textarea{font:inherit;background:transparent;border:0;outline:none;flex:1;resize:none;min-width:0;padding:2px;color:inherit}
.tutor-panel .ai-send{background:var(--green);color:white;box-shadow:var(--press);border-color:var(--deep)}
.tutor-panel .ai-send:hover:enabled{background:var(--pine)}
.tutor-panel button:disabled{opacity:.5;cursor:default}
</style>
