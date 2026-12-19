<script setup>
import {t,language} from '../i18n.js'
import {scenarioNames} from '../islmScenarios.js'
defineProps({reply:Object,selected:Number})
defineEmits(['view'])
</script>
<template>
<div class="tutor-answer"><p class="lab-explanation-text">{{reply.explanation}}</p>
<ol v-if="reply.channels.length" class="tutor-channels"><li v-for="(channel,index) in reply.channels" :key="index" :class="{selected:selected===index}"><strong>{{channel.title}}</strong><p>{{channel.explanation}} <template v-if="channel.scenario">— <button type="button" class="channel-link" :aria-label="t('查看对应变化：','View change: ')+channel.title" :aria-pressed="selected===index" @click="$emit('view',index)">{{t('查看对应变化','View corresponding change')}}</button></template><span v-else class="channel-limit"> — {{t('当前模型不模拟此渠道','Outside this simulator')}}</span></p><small v-if="selected===index" role="status">{{t('正在查看：','Viewing: ')}}{{scenarioNames[channel.scenario][language==='zh'?0:1]}}</small></li></ol>
<p v-if="reply.channels.length" class="channel-note">{{t('各渠道分别与初始状态比较，不叠加；多个渠道同时发生时，总体结果取决于各自强度。','Each channel is compared separately with baseline. Combined outcomes depend on the strength of each channel.')}}</p>
</div>
</template>
<style>
.tutor-channels{padding-left:25px;margin:12px 0;font-size:var(--lab-text,17px);line-height:1.65}.tutor-channels li{padding:7px 9px;margin-bottom:10px;border-radius:7px;border-left:3px solid transparent}.tutor-channels li::marker{font-weight:700;color:#32644f}.tutor-channels li.selected{background:#edf2e6;border-left-color:#528472}.tutor-channels p{margin:4px 0;white-space:pre-wrap}.islm-module-lab .tutor-channels .channel-link{display:inline;padding:0;border:0;border-radius:0;background:transparent;color:#206655;text-decoration:underline;text-underline-offset:3px;font:inherit;text-align:left;cursor:pointer}.channel-link:focus-visible{outline:2px solid #32644f;outline-offset:3px}.channel-note,.channel-limit,.tutor-channels small{color:#667365;font-size:13px;line-height:1.6}
</style>
