<script setup>
import {ref} from 'vue'
import {MessagesSquare,X} from 'lucide-vue-next'
import {t} from '../i18n.js'
import {dismissBackdrop} from '../dialogDismiss.js'
import TutorPanel from './TutorPanel.vue'
defineProps({lesson:{type:Object,required:true}})
const dialog=ref(null)
</script>

<template>
<button class="story-ask" @click="dialog.showModal()"><MessagesSquare :size="16"/>{{t('问 AI','Ask AI')}}</button>
<Teleport to="body">
  <dialog class="story-tutor-dialog" ref="dialog" @keydown.stop @click="dismissBackdrop($event,()=>dialog.close())" aria-labelledby="ask-title">
    <header><h2 id="ask-title">{{t('AI 助教','AI tutor')}}</h2>
      <button @click="dialog.close()" :aria-label="t('关闭','Close')"><X :size="18"/></button>
    </header>
    <p>{{lesson.task}}</p>
    <TutorPanel :lesson="lesson" story/>
  </dialog>
</Teleport>
</template>

<style scoped>
body .bread-choice button.story-ask{flex:none;margin-left:auto;background:var(--paper);color:var(--pine);font-size:16px}
.story-tutor-dialog{width:min(488px,calc(100vw - 30px));height:min(620px,calc(100dvh - 42px));background:var(--surface);border:2px solid #f1d497;box-shadow:var(--frame);color:var(--ink);padding:0;box-sizing:border-box}
.story-tutor-dialog[open]{display:flex;flex-direction:column}
.story-tutor-dialog::backdrop{background:#0b2926a6}
.story-tutor-dialog>header{display:flex;align-items:center;justify-content:space-between;padding:11px 18px;background:var(--pine);color:var(--paper);border-bottom:3px solid #d5aa64}
h2{font-size:20px;margin:0}
header button{background:var(--paper);color:var(--ink);display:flex;padding:5px;cursor:pointer;border:1px solid var(--edge);border-radius:3px}
p{background:var(--soft);padding:10px 16px;margin:0;font:16px/1.45 var(--pixel);overflow:auto;max-height:22%}
.story-tutor-dialog>.tutor-panel{flex:1;padding:14px}
</style>
