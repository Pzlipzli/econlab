<script setup>
import {computed} from 'vue'
const props=defineProps({loading:Boolean,loaded:Number,total:Number,error:Boolean,label:String})
defineEmits(['retry'])
const percent=computed(()=>props.total?Math.floor(props.loaded/props.total*100):0)
</script>
<template><div v-if="loading" class="scene-loader" role="status" aria-live="polite"><section><span class="scene-loading-brand">EconLab · 小镇故事</span><h2>{{error?'场景暂未加载完成':'正在准备场景'}}</h2><p>{{label}}</p><div class="scene-progress-heading"><span>{{error?'请检查网络后重试':'加载场景与人物'}}</span><strong>{{percent}}%</strong></div><div class="scene-progress-track" role="progressbar" aria-label="场景素材加载进度" :aria-valuenow="percent" :aria-valuemin="0" :aria-valuemax="100"><div :style="{width:percent+'%'}"/></div><small>{{loaded}} / {{total}} 项素材已就绪</small><button v-if="error" @click="$emit('retry')">重新加载</button></section></div></template>
<style>
.scene-loading>:not(.scene-loader){visibility:hidden!important;pointer-events:none!important}
.scene-loader{position:absolute;inset:0;z-index:75;display:grid;place-items:center;padding:24px;background:#e8eee3;color:#315b47;isolation:isolate}
.scene-loader>section{width:min(420px,100%);padding:30px;border:1px solid #c3d0bc;border-radius:16px;background:#fffdf5;box-shadow:0 12px 40px #25452c15}
.scene-loading-brand{display:block;font-size:14px;color:#64806d;margin-bottom:18px}.scene-loader h2{font-size:24px;line-height:1.5;margin:0 0 8px}.scene-loader p{font-size:16px;line-height:1.6;margin:0 0 26px}.scene-progress-heading{display:flex;justify-content:space-between;gap:16px;font-size:14px;margin-bottom:9px}.scene-progress-heading strong{font-variant-numeric:tabular-nums}.scene-progress-track{height:12px;border-radius:8px;background:#dce6d5;overflow:hidden}.scene-progress-track>div{height:100%;background:#357553;border-radius:8px;transition:width .15s ease-out}.scene-loader small{display:block;font-size:14px;color:#647b66;margin-top:10px}.scene-loader button{margin-top:22px;padding:10px 16px;background:#356c51;border:0;border-radius:8px;color:#fff;font:inherit;font-size:16px;cursor:pointer}@media(prefers-reduced-motion:reduce){.scene-progress-track>div{transition:none}}
</style>
