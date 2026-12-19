<script setup>
import {computed,onMounted,ref} from 'vue'
import {Check,X} from 'lucide-vue-next'
import {t} from '../i18n.js'

const props=defineProps({items:{type:Array,required:true}})
const heading=ref(null)
const passed=computed(()=>props.items.every(item=>item.correct))
const mixed=computed(()=>!passed.value&&props.items.some(item=>item.correct))
onMounted(()=>heading.value?.focus({preventScroll:true}))
</script>

<template>
 <div class="prediction-result">
  <h3 ref="heading" tabindex="-1" class="bread-verdict" :class="passed?'correct':'incorrect'">
   <span><component :is="passed?Check:X" :size="22" :stroke-width="3.2" aria-hidden="true"/></span>
   {{passed?t('回答正确','Correct'):t('回答错误','Incorrect')}}
  </h3>
  <div class="bread-original">
   <span>{{t('你的预测','Your prediction')}}</span>
   <span v-for="(item,i) in items" :key="i" class="prediction-item" :class="mixed?(item.correct?'correct':'incorrect'):''">
    <component v-if="mixed" :is="item.correct?Check:X" :size="16" :stroke-width="3" role="img" :aria-label="item.correct?t('正确','Correct'):t('错误','Incorrect')"/>
    {{item.label}}
   </span>
  </div>
 </div>
</template>

<style scoped>
.prediction-result{padding-bottom:12px;border-bottom:1px solid #d1ded1}
.prediction-result .correct{color:#087541}
.prediction-result .incorrect{color:#be2532}
.prediction-result .bread-verdict{display:flex;align-items:center;gap:10px;margin:0 0 10px;font-size:30px;font-weight:800;line-height:1.24;outline:none}
.bread-verdict>span{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:currentColor}
.bread-verdict svg{color:white}
.bread-original{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 13px;font-size:15px;line-height:1.45;color:#51675c}
.prediction-item{display:inline-flex;align-items:center;gap:4px;font-weight:600;overflow-wrap:anywhere}
.prediction-item svg{flex:none}
</style>
