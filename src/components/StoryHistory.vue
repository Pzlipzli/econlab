<script setup>
import {ArrowRight} from '../pixelArrows.js'
import {ref,nextTick} from 'vue'
import {language,t} from '../i18n.js'
import StoryText from './StoryText.vue'
const props=defineProps({entries:{type:Array,default:()=>[]}})
const emit=defineEmits(['jump','close'])
const dialog=ref(null),body=ref(null)
async function open(){dialog.value.showModal();await nextTick();body.value.scrollTop=body.value.scrollHeight;body.value.focus()}
function close(){dialog.value?.close()}
function jump(i){close();emit('jump',i)}
defineExpose({open,close})
</script>
<template><dialog ref="dialog" class="story-history" aria-labelledby="story-history-title" @close="emit('close')" @click="$event.target===dialog && close()"><header><div><small>STORY LOG</small><h2 id="story-history-title">剧情记录</h2></div><button @click="close" aria-label="关闭剧情记录">关闭 ×</button></header><p class="history-instruction">按剧情时间回看台词与选择。跳转后从该处继续，后续任务、选择和账本会恢复到当时的状态。</p><div ref="body" class="story-history-body" tabindex="0"><p v-if="!entries.length" class="history-empty">开始交谈后，台词与选择会记录在这里。</p><ol><li v-for="(entry,i) in entries" :key="i" :class="entry.kind"><div class="history-meta"><time>{{entry.time}}</time><span>{{entry.place}}</span><small>{{entry.kind==='choice'?'选择 / 业务处理':'对话'}}</small></div><strong>{{entry.speaker}}</strong><p><StoryText :text="language==='en'&&entry.textEn?entry.textEn:entry.text"/></p><template v-if="entry.studentReason"><p class="history-answer">{{t('初判','First prediction')}}　{{entry.answer}}</p><p class="history-reason" :textContent="entry.studentReason"></p></template><p v-else-if="entry.answer" class="history-answer">你的选择：{{language==='en'&&entry.answerEn?entry.answerEn:entry.answer}}</p><p v-if="entry.feedback" class="history-feedback">{{language==='en'&&entry.feedbackEn?entry.feedbackEn:entry.feedback}}</p><button @click="jump(i)">{{entry.kind==='choice'?'回到这里重新选择':'跳到这句对话'}} <ArrowRight :size="16"/></button></li></ol></div></dialog></template>
<style>
.story-history{width:min(820px,calc(100vw - 32px));max-height:calc(100dvh - 40px);box-sizing:border-box;padding:0;border:1px solid #a9b99e;border-radius:14px;background:#fffaf0;color:#345b46;box-shadow:0 18px 70px #183b3555}.story-history[open]{display:flex;flex-direction:column}.story-history::backdrop{background:#193c3177;backdrop-filter:blur(3px)}.story-history>header{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:18px 24px;border-bottom:1px solid #d5dfcc;flex:none}.story-history h2{font-size:22px;margin:3px 0}.story-history header small{font-size:11px;letter-spacing:1px}.story-history button{font:inherit;font-size:13px;padding:8px 12px;border:1px solid #b5c8ac;border-radius:7px;background:#edf3e6;color:#315d48;cursor:pointer}.story-history .history-instruction{font-size:13px;line-height:1.7;margin:0;padding:12px 24px;flex:none;color:#71806b}.story-history-body{overflow:auto;min-height:0;padding:0 24px 24px;overscroll-behavior:contain}.story-history-body:focus-visible{outline:2px solid #6e9474;outline-offset:-2px}.story-history ol{list-style:none;margin:0;padding:0}.story-history li{padding:18px 0;border-top:1px solid #d9e0d1}.history-meta{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:12px;color:#6c8066;margin-bottom:10px}.history-meta small{margin-left:auto}.history-meta time{font-variant-numeric:tabular-nums}.story-history li>strong{font-size:16px}.story-history li p{font-size:16px;line-height:1.8;margin:8px 0;white-space:pre-line}.story-history .history-answer{background:#edf2e3;padding:10px 12px;border-radius:6px}.story-history .history-feedback{font-size:14px;color:#667b60}.story-history li>button{display:block;margin-left:auto;margin-top:12px}.history-empty{padding:28px 0;color:#74806b}
</style>

<style scoped>
.history-reason{overflow-wrap:anywhere;white-space:pre-wrap}
</style>
