<script setup>
import {ref,computed} from 'vue'
import {dismissBackdrop} from '../dialogDismiss.js'
import {History,X} from 'lucide-vue-next'
import {t,language} from '../i18n.js'
import {validateTutorReply} from '../tutorContract.js'
import TutorAnswer from './TutorAnswer.vue'
const emit=defineEmits(['view'])
const dialog=ref(null),items=ref([]),cursor=ref(null),busy=ref(false),error=ref(''),signIn=ref(false)
const visibleItems=computed(()=>items.value.filter(item=>item.language===language.value))
function date(s){return new Date(s).toLocaleString(language.value==='zh'?'zh-CN':'en-GB',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}
async function load(more=false){if(busy.value)return;busy.value=true;error.value='';signIn.value=false;try{const res=await fetch('/api/tutor-history'+(more&&cursor.value?'?cursor='+encodeURIComponent(cursor.value):''));const data=await res.json();if(!res.ok){signIn.value=data.error==='sign_in_required';throw Error()}const entries=data.items.map(e=>({...e,reply:validateTutorReply(e.reply)}));items.value=more?[...items.value,...entries]:entries;cursor.value=data.cursor}catch{error.value=signIn.value?t('请登录后查看自己的历史记录。','Sign in to view your history.'):t('历史记录加载失败，请重试。','Could not load history. Please retry.')}finally{busy.value=false}}
function open(){items.value=[];cursor.value=null;dialog.value.showModal();load()}
function view(record,index){emit('view',{record,index});dialog.value.close()}
</script>
<template>
<button type="button" class="tutor-history-trigger" @click="open"><History :size="16"/><span>{{t('历史记录','History')}}</span></button>
<dialog ref="dialog" class="tutor-history-dialog" aria-labelledby="tutor-history-title" @click="dismissBackdrop($event,()=>dialog.close())"><header><div><h2 id="tutor-history-title">{{t('问答历史','Question history')}}</h2><p>{{t('按时间倒序 · 仅自己可见','Newest first · Only visible to you')}}</p></div><button type="button" @click="dialog.close()" :aria-label="t('关闭历史记录','Close history')"><X :size="20"/></button></header>
<p v-if="error" role="alert">{{error}} <a v-if="signIn" href="/signin-with-chatgpt?return_to=%2F%23%2Fmacro%2Fislm" target="_top">{{t('登录','Sign in')}}</a><button type="button" v-else @click="load()">{{t('重试','Retry')}}</button></p>
<p v-if="busy" role="status">{{t('正在加载…','Loading…')}}</p><p v-else-if="!error&&!visibleItems.length" class="history-empty">{{t('暂无记录。此功能启用后的问题与成功回复会自动保存在这里。','No history yet. Questions and successful replies are saved here from now on.')}}</p>
<details v-for="(item,i) in visibleItems" :key="item.id" :open="i===0" class="history-entry"><summary><time :datetime="item.createdAt">{{date(item.createdAt)}}</time><strong>{{item.question}}</strong></summary><div class="history-reply"><p class="history-dialogue"><b>{{item.reply.speaker}}</b> · {{item.reply.dialogue}}</p><TutorAnswer :reply="item.reply" :selected="null" @view="view(item,$event)"/><button type="button" v-if="item.reply.kind==='shock'" class="history-shock-link" @click="view(item,null)">— {{t('查看对应变化','View corresponding change')}}</button></div></details>
<button type="button" v-if="cursor" :disabled="busy" class="history-more" @click="load(true)">{{t('加载更早记录','Load earlier history')}}</button>
</dialog>
</template>
<style>
.islm-module-lab .tutor-history-trigger{flex:none;background:transparent;color:#718677;border:0;padding:2px 4px;gap:5px;font-size:13px;white-space:nowrap}.islm-module-lab .tutor-history-trigger:hover{color:#32644f;background:#edf2e9}.tutor-history-dialog{width:min(760px,calc(100vw - 28px));max-height:85dvh;overflow:auto;box-sizing:border-box;border:1px solid #d2ddcc;border-radius:12px;padding:20px 24px;background:#fffdf7;color:#294b39;--lab-text:17px}.tutor-history-dialog::backdrop{background:#29443980}.tutor-history-dialog>header{display:flex;align-items:start;justify-content:space-between;gap:16px}.tutor-history-dialog h2{font-size:23px;margin:0}.tutor-history-dialog header p,.history-empty{font-size:14px;color:#71816d;line-height:1.6}.history-entry{border-top:1px solid #e0e6d9;padding:14px 0}.history-entry summary{cursor:pointer;line-height:1.6}.history-entry time{color:#788574;font-size:12px;margin-right:12px}.history-entry strong{font-size:17px;overflow-wrap:anywhere}.history-reply{padding:4px 4px 0 20px}.history-dialogue{background:#f0f3e9;padding:10px;border-radius:7px;font-size:15px;line-height:1.6}.history-reply .lab-explanation-text{font-size:17px!important;line-height:1.7!important;min-height:0;margin:10px 0}.islm-module-lab .history-shock-link{border:0;background:transparent;color:#206655;text-decoration:underline;font-size:16px;padding:0}.history-more{width:100%;margin-top:10px}.history-entry .tutor-channels{font-size:16px}.history-entry p{overflow-wrap:anywhere}
.tutor-history-dialog{padding-top:0}.tutor-history-dialog>header{position:sticky;top:0;z-index:1;background:#fffdf7;padding:16px 0;border-bottom:1px solid #dce3d5}
</style>
