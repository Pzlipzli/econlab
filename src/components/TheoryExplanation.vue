<script setup>
import FitEquation from './FitEquation.vue'
defineProps({theory:Object})
</script>
<template><section class="theory-explanation" aria-label="一般公式与当前参数">
<header><small>{{theory.title}}</small><h3>{{theory.qualitative?'判断依据':'一般关系'}}</h3></header>
<div v-if="theory.abstract.length" class="theory-general"><FitEquation v-for="(tex,i) in theory.abstract.slice(0,2)" :key="i" :tex="tex"/></div>
<div v-if="theory.numeric.length" class="theory-numeric" aria-label="当前参数代入公式"><h4>代入当前参数</h4><FitEquation v-for="(tex,i) in theory.numeric.slice(0,2)" :key="i" :tex="tex"/><dl class="theory-results"><div v-for="m in theory.results" :key="m.label"><dt>{{m.label}}</dt><dd>{{m.display}} <small>{{m.unit}}</small></dd></div></dl></div>
<div class="theory-method"><h4>{{theory.qualitative?'如何判断':'求解思路'}}</h4><p>{{theory.brief}}</p></div>
<ol v-if="theory.qualitative" class="theory-logic"><li v-for="(step,i) in theory.steps.slice(0,2)" :key="i">{{step.text}}</li></ol>
</section></template>
<style>
.theory-explanation{display:flex;flex-direction:column;gap:10px;height:100%;min-height:0;overflow:hidden;color:#294b3b}.theory-explanation header small{font-size:11px;color:#6d8072;display:block;margin-bottom:3px}.learning-module .fixed-workbench .theory-explanation h3{font-size:17px}.learning-module .fixed-workbench .theory-explanation h4{font-size:13px;margin:0 0 4px}.theory-numeric{padding:10px 12px;background:#eef4e9;border:1px solid #b8cbb4;border-radius:9px}.theory-results{display:flex;flex-wrap:wrap;gap:8px 20px;margin:8px 0 0;padding-top:7px;border-top:1px solid #ccd9c6}.theory-results dt{font-size:11px;color:#60765f}.theory-results dd{font-size:17px;font-weight:650;margin:2px 0}.theory-results dd small{font-size:11px;font-weight:400}.learning-module .fixed-workbench .theory-method p{font-size:14px;line-height:1.7;margin:4px 0}.learning-module .fixed-workbench .theory-more{margin-top:auto;font-size:11px;line-height:1.5;color:#748271}.theory-logic{padding-left:20px;margin:0;font-size:14px;line-height:1.8}.theory-logic li+li{margin-top:10px}
</style>
