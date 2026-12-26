<script setup>
import MacroComparison from './MacroComparison.vue'
import {ArrowLeft,ArrowRight} from '../pixelArrows.js'
import {ref,reactive,computed,onBeforeUnmount,nextTick,watch} from 'vue'
import {Send,RotateCcw,BookOpen,X,Maximize} from 'lucide-vue-next'
import {configs,solveISLM,fmt} from '../classicModels.js'
import {resources} from '../classicLessons.js'
import {t,text,language} from '../i18n.js'
import {askTutor} from '../tutorContract.js'
import {useExploration} from '../useExploration.js'
import WorkbenchFrame from './WorkbenchFrame.vue'
import ClassicChart from './ClassicChart.vue'
import TutorHistory from './TutorHistory.vue'
import TutorAnswer from './TutorAnswer.vue'
import ISLMTheory from './ISLMTheory.vue'
import {islmSteps,scenarioParams,scenarioFor,scenarioNames} from '../islmScenarios.js'
import ParameterSlider from './ParameterSlider.vue'
import MathFormula from './MathFormula.vue'
import {parameterStep} from '../guideProgress.js'
import {dismissBackdrop} from '../dialogDismiss.js'
const props=defineProps({storyPreset:Object})
const emit=defineEmits(['test'])
const cfg=configs.islm,params=reactive({...cfg.base,...props.storyPreset?.params}),step=ref(props.storyPreset?.step??0),message=ref(''),busy=ref(false),error=ref(''),reply=ref(null),question=ref(''),needsSignIn=ref(false),details=ref(null),detailKind=ref('assumptions')
const lessons=computed(()=>islmSteps(params,language.value)),content=computed(()=>lessons.value[step.value]),result=computed(()=>solveISLM(params))
const selectedChannel=ref(null)
const dialogue=computed(()=>selectedChannel.value!==null?content.value.dialogue:reply.value?.dialogue||content.value.dialogue),speaker=computed(()=>selectedChannel.value!==null?content.value.speaker:reply.value?.speaker||content.value.speaker)
const activeScenario=computed(()=>scenarioFor(params)),scenarioLabel=computed(()=>{const names=scenarioNames[activeScenario.value];return names?names[language.value==='zh'?0:1]:t('自定义条件','Custom conditions')})
function select(i){step.value=i;if(reply.value?.kind!=='analysis'){reply.value=null;question.value=''}error.value=''}
function clearAnswer(){reply.value=null;question.value='';selectedChannel.value=null}
function viewChannel(index){const c=reply.value?.channels[index];if(!c?.scenario)return;cancelRequest();Object.assign(params,scenarioParams(c.scenario));step.value=0;selectedChannel.value=index;error.value=''}
function viewHistory({record,index}){cancelRequest();reply.value=record.reply;question.value=record.question;selectedChannel.value=null;error.value='';if(index!==null)viewChannel(index);else if(record.reply.kind==='shock'){Object.assign(params,scenarioParams(record.reply.scenario));step.value=0}}
function adjust(p,v){cancelRequest();clearAnswer();params[p.key]=v;select(step.value===2?2:parameterStep(p.key))}
function reset(){cancelRequest();clearAnswer();Object.assign(params,cfg.base);select(0)}
function applyPlan(p){cancelRequest();clearAnswer();Object.assign(params,p);exploration.compare('s0');select(step.value)}
function preset(id){applyPlan(scenarioParams(id))}
let controller,timeout
function cancelRequest(){controller?.abort();controller=null;clearTimeout(timeout);busy.value=false}

function openDetails(kind){detailKind.value=kind;details.value.showModal();nextTick(()=>{const body=details.value.querySelector('.lab-detail-body');if(body)body.scrollTop=0})}
const equations=computed(()=>[
 String.raw`Y=0.6(Y-T)+I_0-10i+G`,
 String.raw`\frac{M}{P}=Y-20i`,
 String.raw`Y^{*}=${fmt(result.value.y)},\quad i^{*}=${fmt(result.value.i)}\%`
])
onBeforeUnmount(cancelRequest)
watch(language,()=>{cancelRequest();clearAnswer();error.value=''})
const exploration=useExploration({key:()=> 'islm',title:()=> 'IS–LM · '+content.value.label,controls:()=>cfg.params,read:()=>({...params}),initial:()=>({...cfg.base}),apply:p=>{cancelRequest();clearAnswer();Object.assign(params,p);step.value=2},solve:p=>{const r=solveISLM(p);return {metrics:[{label:'产出',value:r.y,unit:'教学单位'},{label:'利率',value:r.i,unit:'%'},{label:'消费',value:r.c,unit:'教学单位'},{label:'投资',value:r.investment,unit:'教学单位'}]}}})
watch(()=>exploration.reference.id,()=>{cancelRequest();clearAnswer()})
</script>
<template>
<WorkbenchFrame :experiment-index="step" :speaker="speaker" :dialogue="dialogue"><template #steps>
 <div class="lab-steps"><nav :aria-label="t('模型步骤','Model steps')"><button v-for="(l,i) in lessons" :key="i" :aria-current="step===i?'step':undefined" @click="cancelRequest();select(i)">{{i+1}} {{l.label}}</button></nav></div>
 </template><template #chart><div class="lab-main-chart"><header class="chart-toolbar"><span>{{scenarioLabel}}</span><div><button @click="reset"><RotateCcw :size="15"/>{{t('初始状态','Reset')}}</button><button @click="cancelRequest();select((step+1)%3)">{{step===2?t('重新构建','Build again'):t('下一步','Next')}}<ArrowRight :size="15"/></button></div></header>
 <MacroComparison id="islm" :step="step" :controls="cfg.params" :values="params" :story="storyPreset" @apply="applyPlan"/>
 <ClassicChart :three-step="true" :comparison="exploration.reference.params" id="islm" :params="params" regime="floating" :lesson="step" :focus="content.focus"/></div></template><template #parameters><div class="lab-parameters"><header><strong>{{t('调整条件','Change conditions')}}</strong></header><div class="lab-slider-grid"><ParameterSlider v-for="p in cfg.params" :key="p.key" :param="{...p,step:0.1}" :value="params[p.key]" :label="text(p.label)" @change="adjust(p,$event)"/></div><div class="lab-presets"><button v-for="id in ['fiscal_expansion','fiscal_contraction','monetary_expansion','monetary_contraction','investment_decline','tax_cut']" :key="id" :aria-pressed="activeScenario===id" @click="preset(id)">{{scenarioNames[id][language==='zh'?0:1]}}</button></div></div></template><template #explanation><section class="lab-explanation" tabindex="0" :aria-label="t('模型解释与公式','Model explanation and formulas')"><header><h2>{{content.label}}</h2><button @click="openDetails('explanation')" :aria-label="t('放大解释','Expand explanation')"><Maximize :size="17"/></button></header><p class="lab-explanation-text">{{content.explanation}}</p><div class="lab-derivation"><MathFormula v-for="eq in equations" :key="eq" :tex="eq"/></div><p class="lab-scope">{{t('短期 · 固定物价 · 封闭经济 · 教学参数','Short run · Fixed prices · Closed economy · Teaching parameters')}}</p></section>
 </template><template #resources><nav class="lab-resources"><button @click="openDetails('assumptions')">{{t('模型假设','Assumptions')}}</button><button @click="openDetails('explanation')">{{t('详细推导','Derivation')}}</button><button @click="openDetails('related')">{{t('相关模型','Related models')}}</button><button @click="openDetails('references')">{{t('参考文献','References')}}</button></nav></template><template #test><button class="lab-test-button" @click="emit('test')">{{t('进入测试','Continue to test')}}<ArrowRight :size="18"/></button>
 </template>
 <dialog ref="details" class="lab-detail" @click="dismissBackdrop($event,()=>details.close())"><header><h2>{{t('模型说明','Model details')}}</h2><button @click="details.close()" :aria-label="t('关闭','Close')"><X/></button></header><div class="lab-detail-body" tabindex="0"><TutorAnswer v-if="reply && detailKind==='explanation'" :reply="reply" :selected="selectedChannel" @view="viewChannel"/><ISLMTheory v-if="['assumptions','explanation'].includes(detailKind)" :kind="detailKind" :params="params"/><template v-else-if="detailKind==='references'"><p v-for="r in resources.islm.references" :key="r[1]"><a :href="r[1]" target="_blank" rel="noopener">{{r[0]}}</a></p></template><template v-else><p v-for="r in resources.islm.related" :key="r[0]"><a :href="r[0]">{{r[1]}}</a></p></template></div></dialog>
</WorkbenchFrame>
</template>
