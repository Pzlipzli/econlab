<script setup>
import {ref,computed,onMounted,nextTick,watch} from 'vue'
import {ArrowLeft,ArrowRight,ClipboardPenLine,CircleCheck,Download,MessagesSquare,X} from 'lucide-vue-next'
import {language,displayText,t} from '../i18n.js'
import {connection,openSettings,useModelRequest} from '../ai/session.js'
import {tutorMessage} from '../ai/messages.js'
import {providerFor} from '../ai/client.js'
import {reviewPrompt} from '../predictions/storyReasoning.js'

const props=defineProps({prompt:Object, response:Object, study:Boolean, action:String, error:String, task:String})
const emit=defineEmits(['submit','cancel','finish','update:response'])
const dialog=ref(null), tutorPanel=ref(null), tutorOpen=ref(false), reply=ref('')
const {busy,error:aiError,send,cancel}=useModelRequest()
const review=computed(()=>props.response.initial && (!props.study||props.response.revised))
const ready=computed(()=>props.response.option!==null && !!props.response.reason.trim())
const title=computed(()=>review.value?t('答案对照','Compare answers'):props.response.initial?t('看完剧情，再想一想','After the story'):t('先说说你的想法','Your prediction'))
function update(key,value){emit('update:response',{...props.response,[key]:value})}
function exportAnswers(){
 const data={task:props.task,language:language.value,context:displayText(props.prompt.context),
  question:displayText(props.prompt.question),options:props.prompt.options.map(displayText),
  initial:props.response.initial,afterStory:props.response.revised}
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
 const a=document.createElement('a')
 a.href=url
 a.download='EconTown-'+props.task+'.json'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(url),1000)
}
async function analyze(){
 if(!review.value||props.study||!connection.value||busy.value)return
 const result=await send(reviewPrompt(props.prompt,props.response,displayText,language.value==='en'))
 if(result)reply.value=result
}
watch([language,connection],()=>{cancel();reply.value=''})
watch([tutorOpen,reply,aiError],async()=>{
 await nextTick()
 if(tutorOpen.value)tutorPanel.value?.scrollIntoView({block:'nearest'})
})
watch(review,async()=>{await nextTick();dialog.value?.querySelector('h2')?.focus()})
onMounted(()=>dialog.value.showModal())
</script>
<template>
<dialog ref="dialog" class="et-sheet" :class="{wide:review}" aria-labelledby="eprompt" @cancel.prevent="emit('cancel')" @keydown.stop>
  <div class="et-ribbon"><ClipboardPenLine :size="19"/><strong>{{title}}</strong>
    <button @click="emit('cancel')" :aria-label="t('回看对话','Back to dialogue')"><X :size="20"/></button>
  </div>
  <div class="et-pad">
    <p class="et-context">{{prompt.context}}</p>
    <h2 id="eprompt" tabindex="-1" autofocus>{{prompt.question}}</h2>
    <form v-if="!review" @submit.prevent="ready && emit('submit')">
      <fieldset class="et-options"><legend class="sr-only">{{t('你的判断','Your choice')}}</legend>
        <label v-for="(option,i) in prompt.options" :key="i" :class="{picked:response.option===i}">
          <input type="radio" name="option" :checked="response.option===i" @change="update('option',i)"/><span>{{option}}</span>
        </label>
      </fieldset>
      <label class="et-label" for="elogic">{{response.initial?t('现在你是怎么想的？','What do you think now?'):t('你是怎么想的？','How did you reach your answer?')}}<small>{{response.reason.length}} / 240</small></label>
      <textarea id="elogic" :value="response.reason" @input="update('reason',$event.target.value)" :disabled="response.option===null" rows="3" maxlength="240" :placeholder="response.option===null?t('先选一个判断，提交前可以改选。','Select an option. You can change it before submitting.'):t('用自己的话写一两句就好。不确定也没关系。','Write a sentence or two. It’s fine to be unsure.')"></textarea>
      <div class="et-foot">
        <button type="button" class="et-link" @click="emit('cancel')"><ArrowLeft :size="16"/>{{t('回看对话','Back to dialogue')}}</button>
        <button type="submit" class="et-action" :disabled="!ready">{{response.initial?t('提交，查看答案','Submit and compare'):t('提交，继续剧情','Submit and continue')}}<ArrowRight :size="17"/></button>
      </div>
    </form>
    <template v-else>
      <div class="et-comparison">
        <div class="et-mine"><h3>{{t('你的初判','Your prediction')}}</h3><strong>{{prompt.options[response.initial.option]}}</strong>
          <p :textContent="response.initial.reason"></p>
          <template v-if="response.revised"><h3>{{t('看完剧情后','After the story')}}</h3><strong>{{prompt.options[response.revised.option]}}</strong><p :textContent="response.revised.reason"></p></template>
        </div>
        <div class="et-key"><h3><CircleCheck :size="17"/>{{t('参考答案','Reference answer')}}</h3><strong>{{prompt.options[prompt.answer]}}</strong><p>{{prompt.logic}}</p></div>
      </div>
      <details v-if="prompt.math" class="et-proof"><summary>{{t('查看计算过程','Show the calculation')}}</summary><p>{{prompt.math}}</p></details>
      <div class="et-foot">
        <button v-if="!study" class="et-link" :aria-expanded="tutorOpen" @click="tutorOpen=!tutorOpen"><MessagesSquare :size="17"/>{{t('请 AI 看看我的思路','Review my reasoning with AI')}}</button>
        <button v-else class="et-link" @click="exportAnswers"><Download :size="17"/>{{t('导出本次作答','Export responses')}}</button>
        <button class="et-action" @click="emit('finish',false)">{{action||t('继续剧情','Continue story')}}<ArrowRight :size="16"/></button>
      </div>
      <section v-if="tutorOpen&&!study" ref="tutorPanel" class="et-ai">
        <h3>{{t('复盘初判','Review prediction')}}<button class="et-link" @click="openSettings">{{connection?providerFor(connection.provider).name:t('配置助教','Set up AI')}}</button></h3>
        <p v-if="!connection">{{t('如需分析自己的推理，请先配置个人模型。','Configure a personal model to review your reasoning.')}}</p>
        <template v-else>
          <p class="et-disclosure">{{t('点击发送后，将把本题、初判原文、剧情证据与参考答案发送给 ','Sending shares this question, your response, story evidence and the answer with ')}}{{providerFor(connection.provider).name}}{{t('，可能计费。请勿填写个人信息。','. Charges may apply. Omit personal information.')}}</p>
          <p v-if="reply" aria-live="polite" :textContent="reply"></p>
          <small v-if="reply">{{t('AI 建议仅供参考，请对照题目条件核实。','Check AI feedback against the assumptions.')}}</small>
          <p v-if="aiError" role="alert">{{tutorMessage(aiError)}}</p>
          <button v-if="busy" class="et-action" @click="cancel">{{t('取消请求','Cancel request')}}</button>
          <button v-else class="et-action" @click="analyze">{{reply?t('重新分析','Analyze again'):t('发送并分析初判','Send for feedback')}}</button>
        </template>
      </section>
      <p v-if="error" role="alert">{{error}}</p>
      <div class="et-foot et-bottom">
        <button class="et-link" @click="emit('cancel')">{{t('回看剧情','Replay dialogue')}}</button>
        <button v-if="prompt.lab" class="et-link lab-shortcut" @click="emit('finish',true)">
          {{prompt.lab.kind==='cournot'?t('进入工作台 · 数量竞争','Open quantity competition lab'):t('进入工作台 · 投资与折旧','Open investment lab')}} <ArrowRight :size="16"/>
        </button>
      </div>
    </template>
  </div>
</dialog>
</template>
<style scoped src="./reasoning-check.css"></style>
