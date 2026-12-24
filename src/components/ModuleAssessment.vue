<script setup>
import {ref,computed,watch} from 'vue'
import {CircleCheck,BookOpen} from 'lucide-vue-next'
import {t,text,displayText} from '../i18n.js'
import {learningProgress,isLearningComplete,submitLearningScore} from '../learningProgress.js'
import LearningCanvas from './LearningCanvas.vue'
import QuizQuestion from './QuizQuestion.vue'
import WorkbenchPages from './WorkbenchPages.vue'
const props=defineProps({id:String,preview:Boolean,cfg:Object,answers:Object,submitted:Boolean})
const emit=defineEmits(['update:answers','update:submitted','lab','story','catalog'])
const index=ref(0),review=ref(false)
const total=computed(()=>props.cfg.quiz.length),correct=computed(()=>props.cfg.quiz.filter((q,i)=>props.answers[i]===q.answer).length)
const score=computed(()=>Math.round(correct.value/total.value*100)),answered=computed(()=>props.cfg.quiz.filter((_,i)=>Number.isInteger(props.answers[i])).length)
const complete=computed(()=>!props.preview&&isLearningComplete(learningProgress.value[props.id]))
const reviewLab=computed(()=>props.submitted&&review.value?props.cfg.quiz[index.value]?.reviewLab:null)
const result=computed(()=>props.submitted&&!review.value)
const layout=ref(null)
watch([index,review,result],()=>{if(layout.value)layout.value.scrollTop=0},{flush:'post'})
function choose(value){emit('update:answers',{...props.answers,[index.value]:value})}
function submit(){if(answered.value!==total.value)return;if(!props.preview)submitLearningScore(props.id,correct.value,total.value);emit('update:submitted',true);review.value=false}
function retry(){emit('update:answers',{});emit('update:submitted',false);index.value=0;review.value=false}
function inspect(i){index.value=i;if(props.submitted)review.value=true}
</script>
<template><LearningCanvas><section ref="layout" class="assessment-layout">
 <header class="assessment-toolbar"><strong>{{t('练习','Practice')}}</strong></header>
 <main class="assessment-main" :class="{'assessment-result':result}">
  <template v-if="result"><component :is="score>=80?CircleCheck:BookOpen" :size="44" :stroke-width="1.5"/><div class="assessment-score">{{score}}<span>{{t('分','points')}}</span></div><h2>{{score>=80?(complete?t('恭喜完成这个学习！','Congratulations on completing this module!'):t('本次答题已达标','Your answers reached the target')):t('建议继续学习','Keep learning')}}</h2><p>{{score>=80?(complete?t('这枚完成章，已经留在你的学习目录里。','Your completion stamp is now in the module directory.'):t('继续探索故事与工作台。','Continue exploring the story and workbench.')):t('掌握牢固后重新尝试。','Try again when your understanding feels secure.')}}</p><div class="assessment-result-actions"><button @click="emit('catalog')">{{t('返回模块目录','Module directory')}}</button><button class="assessment-primary" @click="retry">{{t('重新尝试','Try again')}}</button></div><button v-if="score>=80&&!complete" @click="emit(!learningProgress[id]?.storyVisited?'story':'lab')">{{!learningProgress[id]?.storyVisited?t('进入故事','Open story'):t('进入工作台','Open workbench')}}</button></template>
  <template v-else><div class="assessment-question-number">{{t('题目','Question')}} {{index+1}} / {{total}}</div><div class="assessment-question-body" :class="{'rich-question':cfg.quiz[index].context||cfg.quiz[index].equations}"><QuizQuestion :q="cfg.quiz[index]" :index="index" :answer="answers[index]" :submitted="submitted" mode="question" @answer="choose"/></div><footer class="assessment-actions"><button :disabled="index===0" @click="index--">{{t('上一题','Previous')}}</button><button v-if="index<total-1" class="assessment-primary" @click="index++">{{t('下一题','Next')}}</button><button v-else-if="!submitted" class="assessment-primary" :disabled="answered!==total" @click="submit">{{t('完成答题','Finish practice')}}</button><button v-else class="assessment-primary" @click="review=false">{{t('查看结果','View result')}}</button></footer></template>
 </main>
 <aside class="assessment-sidebar"><h2>{{submitted?t('答题结果','Results'):t('答题进度','Your progress')}}</h2><nav class="assessment-dots" :aria-label="t('选择题目','Choose a question')"><button v-for="(q,i) in cfg.quiz" :key="q.id||i" :aria-current="index===i&&!result?'step':undefined" :class="{'question-correct':submitted&&answers[i]===q.answer,'question-wrong':submitted&&answers[i]!==q.answer,'question-answered':!submitted&&Number.isInteger(answers[i])}" @click="inspect(i)">{{i+1}}<span class="sr-only">{{submitted?(answers[i]===q.answer?t('回答正确','Correct'):t('回答有误','Incorrect')):t('题','question')}}</span></button></nav>
 <div v-if="!submitted" class="assessment-guidance"><p>{{t('已作答','Answered')}} {{answered}} / {{total}}</p></div>
 <WorkbenchPages v-else :active="true" :label="t('解题思路','Explanation')"><template v-if="result"><p>{{t('答对','Correct')}} {{correct}} / {{total}}</p><h3>{{t('这次学习带走什么','What to take with you')}}</h3><p>{{text(cfg.takeaway)}}</p><p>{{t('点击题号，可以回看题目与完整解析。','Select a question to review its answer and explanation.')}}</p></template><QuizQuestion v-else :q="cfg.quiz[index]" :index="index" :answer="answers[index]" :submitted="true" mode="feedback"/></WorkbenchPages>
 <button class="assessment-back" @click="emit('lab',reviewLab)">{{reviewLab?t('复习 · ','Review · ')+displayText(reviewLab.tab):t('回到工作台','Return to workbench')}}</button></aside>
 </section></LearningCanvas></template>
