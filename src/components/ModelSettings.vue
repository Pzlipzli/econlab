<script setup>
import {ref} from 'vue'
import {Settings,X,HelpCircle,ArrowRight} from 'lucide-vue-next'
import {t} from '../i18n.js'
import HoverMenu from './HoverMenu.vue'
import {guideRecord} from '../guideProgress.js'
import {dismissBackdrop} from '../dialogDismiss.js'
const props=defineProps({guideAvailable:Boolean,guideModel:String})
const emit=defineEmits(['guide']),guides=ref(null),guideStates=ref({})
const guidePhases=['lab']
function openGuides(){guideStates.value=Object.fromEntries(guidePhases.map(key=>[key,guideRecord(props.guideModel,key)?.status]));guides.value.showModal()}
function launchGuide(key){guides.value.close();emit('guide',key)}

</script>
<template>
<HoverMenu class="settings-menu" :label="t('设置','Settings')" align="right"><template #trigger><Settings :size="17"/><span>{{t('设置','Settings')}}</span></template><button @click="openGuides"><HelpCircle :size="17"/>{{t('引导','Tutorials')}}</button></HoverMenu>
<dialog ref="guides" class="guide-picker" @click="dismissBackdrop($event,()=>guides.close())"><header><h2>{{t('引导','Tutorials')}}</h2><button @click="guides.close()" :aria-label="t('关闭','Close')"><X :size="20"/></button></header><p>{{t('在这个浏览器中，只有首次进入工作台时会自动显示引导。可在这里重看当前工作台引导。','The tour opens once per browser. Replay the current workbench tour here.')}}</p><p v-if="!guideAvailable">{{t('请先进入工作台，再打开引导。','Open a workbench to view its tutorial.')}}</p><button v-for="(key,i) in guidePhases" :key="key" class="guide-choice" :disabled="!guideAvailable" @click="launchGuide(key)"><span>{{t('工作台引导','Workbench tutorial')}}</span><small>{{guideStates[key]==='completed'?t('已完成','Completed'):guideStates[key]==='skipped'?t('已跳过','Skipped'):t('尚未查看','Not viewed')}}</small><ArrowRight :size="17"/></button></dialog>
</template>
<style>
.model-settings-trigger{display:flex;gap:5px;align-items:center;margin-left:auto;margin-right:10px;background:transparent;border:0;color:inherit;cursor:pointer;font:inherit;font-size:13px}.model-settings{width:min(470px,calc(100vw - 32px));box-sizing:border-box;max-height:90dvh;overflow:auto;padding:24px;border:1px solid #cbd7c8;border-radius:14px;background:#fffdf7;color:#294b39}.model-settings::backdrop{background:#233f4380}.model-settings header{display:flex;justify-content:space-between;align-items:center}.model-settings h2{font-size:23px;margin:0}.model-settings p{font-size:15px;line-height:1.6}.model-settings fieldset{border:0;padding:0;margin:0}.model-settings label{display:block;font-size:16px;margin:17px 0 10px}.model-settings label span{font-size:12px;color:#68756a;margin-left:8px}.model-settings input,.model-settings select{display:block;box-sizing:border-box;width:100%;margin-top:7px;padding:10px;border:1px solid #b9c9bc;border-radius:7px;font:inherit;background:#fff;color:#294b39}.model-settings small{display:block;line-height:1.6;color:#64766a}.model-settings button{padding:8px 12px;border:1px solid #bbcdbc;border-radius:7px;color:#294b39;background:#f6f7ee;cursor:pointer}.model-settings footer{display:flex;gap:8px;justify-content:flex-end;margin:20px 0 12px}.model-settings .save{background:#32644f;color:white}.model-settings .restore{font-size:12px;background:none;border:0;padding:0}.model-settings .failed{color:#a04031}.model-settings button:disabled{opacity:.5;cursor:default}
.settings-menu{margin-left:auto;margin-right:10px}.guide-picker{width:min(450px,calc(100vw - 28px));max-height:85dvh;box-sizing:border-box;overflow:auto;padding:22px;border:1px solid #cbd7c8;border-radius:14px;background:#fffdf7;color:#294b39}.guide-picker::backdrop{background:#33483a99}.guide-picker header{display:flex;align-items:center;justify-content:space-between}.guide-picker h2{font-size:23px;margin:0}.guide-picker p{font-size:15px;line-height:1.65;color:#68796a}.guide-picker button{cursor:pointer;background:#f2f5ec;border:1px solid #cbd7c8;border-radius:8px;color:#315c4a;padding:9px;display:flex;align-items:center}.guide-picker .guide-choice{width:100%;gap:12px;margin:10px 0;font-size:17px;padding:14px}.guide-choice small{margin-left:auto;color:#7c8b78;font-size:13px}.guide-choice:disabled{opacity:.5;cursor:default}.model-settings{padding-top:0}.model-settings>header{position:sticky;top:0;z-index:1;background:#fffdf7;padding:18px 0;border-bottom:1px solid #dce3d5}
</style>
