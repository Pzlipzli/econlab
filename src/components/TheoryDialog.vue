<script setup>
import {ref,nextTick,watch} from 'vue'
import FitEquation from './FitEquation.vue'
const props=defineProps({theory:Object})
const dialog=ref(null),body=ref(null)
async function open(){dialog.value.showModal();await nextTick();body.value.scrollTop=0;body.value.focus()}
function close(){dialog.value?.close()}
watch(()=>props.theory.key,close)
defineExpose({open})
</script>
<template><Teleport to="body"><dialog ref="dialog" class="theory-dialog" aria-labelledby="theory-dialog-title" @click="$event.target===dialog && close()"><header><div><small>{{theory.title}}</small><h2 id="theory-dialog-title">理论推导与计算过程</h2></div><button @click="close" aria-label="关闭理论推导">关闭 ×</button></header><div ref="body" class="theory-dialog-body" tabindex="0">
<section><h3>{{theory.qualitative?'理论框架':'一般模型'}}</h3><FitEquation v-for="(tex,i) in theory.abstract" :key="i" :tex="tex"/><p>{{theory.definitions}}</p><p v-if="theory.assumptions">{{theory.assumptions}}</p></section>
<section><h3>推导步骤</h3><ol><li v-for="(step,i) in theory.steps" :key="i"><p>{{step.text}}</p><FitEquation v-if="step.tex" :tex="step.tex"/></li></ol></section>
<section v-if="theory.numeric.length" class="theory-dialog-current"><h3>当前实验的数字代入</h3><FitEquation v-for="(tex,i) in theory.numeric" :key="i" :tex="tex"/><p v-if="theory.note">{{theory.note}}</p></section>
<section><h3>教材依据</h3><p>{{theory.source}}</p><p>以上按教材机制整理；具体函数、固定系数与单位以本实验的符号说明为准。</p></section>
<details class="theory-supplement"><summary>本实验的补充说明</summary><slot/></details>
</div></dialog></Teleport></template>
<style>
.theory-dialog{box-sizing:border-box;width:min(880px,calc(100vw - 36px));max-height:calc(100dvh - 48px);padding:0;border:1px solid #aebfa9;border-radius:14px;background:#fffdf5;color:#294b3b;box-shadow:0 20px 90px #18382b55}.theory-dialog[open]{display:flex;flex-direction:column}.theory-dialog::backdrop{background:#173c3277;backdrop-filter:blur(3px)}.theory-dialog>header{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:18px 26px;border-bottom:1px solid #d4decf;flex:none}.theory-dialog h2{font-size:22px;margin:4px 0}.theory-dialog header small{font-size:12px;color:#6f816d}.theory-dialog button{font:inherit;font-size:14px;padding:8px 12px;border:1px solid #c6d4bd;border-radius:7px;color:#315f49;background:#f2f4e7;cursor:pointer}.theory-dialog-body{min-height:0;overflow-y:auto;overflow-x:hidden;padding:6px 30px 30px;line-height:1.8;font-size:16px;overscroll-behavior:contain;scrollbar-gutter:stable}.theory-dialog-body:focus-visible{outline:2px solid #6f9478;outline-offset:-2px}.theory-dialog-body section{padding:20px 0;border-bottom:1px solid #dce4d6}.theory-dialog h3{font-size:18px;margin:0 0 12px}.theory-dialog p{margin:10px 0}.theory-dialog li{padding-left:8px;margin-bottom:18px}.theory-dialog ol{padding-left:24px}.theory-dialog-current{background:#eff4e9;margin:18px -12px 0;padding:18px 12px!important;border:1px solid #c6d8bd!important;border-radius:9px}.theory-supplement{margin-top:20px}.theory-supplement summary{cursor:pointer;font-weight:600}.theory-dialog .fit-equation-body .math-formula{font-size:18px!important}
</style>
