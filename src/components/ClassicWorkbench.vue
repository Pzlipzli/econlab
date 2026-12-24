<script setup>
import {ArrowLeft,ArrowRight,ArrowUpRight,ChevronRight} from '../pixelArrows.js'
import {computed,ref,reactive,watch,onMounted,onBeforeUnmount} from 'vue'
import {Play,Pause,RotateCcw,BookOpen,FileText,Link,Library,X} from 'lucide-vue-next'
import {configs,clampState,changed,solve,fmt} from '../classicModels.js'
import {classicLessons,resources} from '../classicLessons.js'
import {t,text,language,readStored,writeStored} from '../i18n.js'
import {activeTerm,closeTerm} from '../glossary.js'
import MarketScene from './MarketScene.vue'
import ParameterSlider from './ParameterSlider.vue'
import ClassicChart from './ClassicChart.vue'
import EconText from './EconText.vue'
const props=defineProps({id:String})
const cfg=configs[props.id],saved=readStored(`econlab-${props.id}-v1`,{})
const params=reactive(clampState(props.id,saved.params||cfg.base)),regime=ref(saved.regime==='fixed'?'fixed':'floating')
const lesson=ref(0),playing=ref(false),progress=ref(0),scenario=ref('')
const allLessons=computed(()=>classicLessons(props.id,params,regime.value,language.value))
const lessonItems=computed(()=>props.id==='mm'||changed(props.id,params)?allLessons.value:allLessons.value.slice(0,3))
const content=computed(()=>allLessons.value[lesson.value])
const display=computed(()=>props.id==='mm'||lesson.value>=3?{...params}:{...cfg.base})
const result=computed(()=>solve(props.id,display.value,regime.value))
const before=computed(()=>solve(props.id,props.id==='mm'?{...params,leverage:0}:cfg.base,regime.value))
const comparison=computed(()=>props.id==='islm'?[['Y',before.value.y,result.value.y],['i (%)',before.value.i,result.value.i]]:props.id==='mf'?[['Y',before.value.y,result.value.y],['e',before.value.e,result.value.e],['M/P',before.value.money,result.value.money]]:[['V',before.value.v,result.value.v],['rE (%)',before.value.re,result.value.re],['WACC (%)',before.value.wacc,result.value.wacc]])
let timer,last=0
function stop(){playing.value=false}
function select(i){stop();lesson.value=Math.max(0,Math.min(i,lessonItems.value.length-1));progress.value=0}
function toggle(){if(playing.value){stop();return}if(lesson.value===lessonItems.value.length-1&&progress.value>=1){lesson.value=0;progress.value=0}playing.value=true}
function replay(){lesson.value=0;progress.value=0;playing.value=true}
watch(playing,yes=>{clearInterval(timer);if(yes){last=Date.now();timer=setInterval(()=>{const now=Date.now();progress.value+=(now-last)/5000;last=now;if(progress.value>=1){if(lesson.value<lessonItems.value.length-1){lesson.value++;progress.value=0}else{progress.value=1;stop()}}},50)}})
watch(activeTerm,value=>{if(value)stop()})
watch(()=>lessonItems.value.length,n=>{if(lesson.value>=n)select(n-1)})
watch([params,regime],()=>writeStored(`econlab-${props.id}-v1`,{params:{...params},regime:regime.value}),{deep:true})
function adjust(p,v){params[p.key]=v;scenario.value='';select(props.id==='mm'?(p.key==='tax'?4:p.key==='leverage'?2:3):changed(props.id,params)?3:0)}
function preset(p){Object.assign(params,cfg.base,p.values);scenario.value=p.id;select(props.id==='mm'?(p.id==='tax'?4:p.id==='risk'?3:2):3)}
function reset(){Object.assign(params,cfg.base);scenario.value='';select(0)}
function changeRegime(value){regime.value=value;select(changed(props.id,params)?3:0)}
function taxMode(value){params.tax=value;scenario.value='';select(4)}
const dialog=ref(null),detailTab=ref('assumptions')
const menus=computed(()=>[{id:'assumptions',label:t('模型假设','Assumptions'),icon:BookOpen},{id:'explanation',label:t('详细解释','Detailed explanation'),icon:FileText},{id:'related',label:t('相关模型','Related models'),icon:Link},{id:'references',label:t('参考文献','References'),icon:Library}])
function openDetail(id){stop();closeTerm();detailTab.value=id;dialog.value.showModal()}
function closeDetail(){closeTerm();dialog.value.close()}
function visibility(){if(document.hidden)stop()}
onMounted(()=>document.addEventListener('visibilitychange',visibility))
onBeforeUnmount(()=>{clearInterval(timer);document.removeEventListener('visibilitychange',visibility);closeTerm()})
</script>
<template>
 <div class="dashboard-grid classic-dashboard" :data-model="id">
  <section class="scene-column panel"><div class="column-heading"><span class="panel-index">01</span><h2>{{ text(cfg.scene) }}</h2><span class="panel-subtitle">{{ cfg.title }}</span></div>
   <MarketScene :lesson="lesson" :content="content" :background="`${id}-scene.png`" :scene-label="text(cfg.scene)"/>
   <div class="experiment-controls">
    <div v-if="id==='mf'" class="model-switch" :aria-label="t('汇率制度','Exchange-rate regime')"><button :aria-pressed="regime==='floating'" @click="changeRegime('floating')">{{ t('浮动汇率','Floating rate') }}</button><button :aria-pressed="regime==='fixed'" @click="changeRegime('fixed')">{{ t('固定汇率','Fixed rate') }}</button></div>
    <div v-if="id==='mm'" class="model-switch" :aria-label="t('公司税情境','Corporate tax scenario')"><button :aria-pressed="params.tax===0" @click="taxMode(0)">{{ t('无公司税','No corporate tax') }}</button><button :aria-pressed="params.tax>0" @click="taxMode(25)">{{ t('有公司税','With corporate tax') }}</button></div>
    <div class="controls-heading"><h3>{{ t('调整条件','Adjust conditions') }}</h3><small>{{ t('拖动参数，观察变化','Drag a slider to explore') }}</small><button class="icon-button" :aria-label="t('恢复初始状态','Reset experiment')" @click="reset"><RotateCcw :size="15"/></button></div>
    <div class="slider-grid"><ParameterSlider v-for="p in cfg.params" :key="p.key" :param="p" :label="text(p.label)" :value="params[p.key]" :selected="content.focus==='both'||content.focus===p.side" @change="adjust(p,$event)"/></div>
    <div class="shock-label"><EconText :text="t('施加冲击','Apply a shock')"/><small>{{ t('预设从初始参数出发','Presets start from baseline') }}</small></div>
    <div class="scenario-buttons"><button v-for="p in cfg.presets" :key="p.id" :data-preset="p.id" :aria-pressed="scenario===p.id" @click="preset(p)">{{ text(p.label) }}</button></div>
    <p v-if="id==='mf' && regime==='fixed'" class="control-note"><EconText :text="t(`守住 e=1 后，实际货币余额为 ${fmt(solve(id,params,regime).money)}；滑条为投放目标。`,`After defending e=1, real money balances are ${fmt(solve(id,params,regime).money)}; the slider sets the attempted target.`)"/></p>
   </div>
  </section>
  <section class="chart-column panel"><div class="column-heading"><span class="panel-index">02</span><h2><EconText :text="text(cfg.chart)"/></h2></div><ClassicChart :id="id" :params="display" :regime="regime" :lesson="lesson" :focus="content.focus"/></section>
  <aside class="explanation-column panel"><div class="column-heading"><span class="panel-index">03</span><h2>{{ t('理解变化','Understand the change') }}</h2></div><div class="brief-description"><EconText :text="text(cfg.intro)"/></div>
   <div class="lesson-player"><button class="primary-button" :aria-label="playing?t('暂停讲解','Pause lesson'):t('播放讲解','Play lesson')" @click="toggle"><Pause v-if="playing" :size="14"/><Play v-else :size="14"/>{{ playing?t('暂停','Pause'):t('自动播放','Auto-play') }}</button><span>{{ t('每步 5 秒','5 seconds per step') }}</span><button class="icon-button" :aria-label="t('从头播放','Replay lesson')" @click="replay"><RotateCcw :size="14"/></button></div>
   <div class="lesson-progress"><span :style="{width:`${Math.min(1,progress)*100}%`}"/></div>
   <div class="mechanism-tabs lesson-tabs"><button v-for="(item,i) in lessonItems" :key="i" :data-lesson="i" :aria-pressed="lesson===i" @click="select(i)"><span>{{ i+1 }}</span>{{ item.label }}</button></div>
   <p class="explanation-text" aria-live="polite"><EconText :text="content.explanation"/></p>
   <table v-if="id==='mm'?lesson>=3:lesson===2||lesson===5" class="equilibrium-comparison"><caption>{{ id==='mm'?t('同一税制下的价值与回报','Value & returns under the same tax regime'):t('均衡对照','Equilibrium comparison') }}</caption><thead><tr><th>{{ t('变量','Variable') }}</th><th>{{ id==='mm'?t('无债务','Unlevered'):t('初始','Before') }}</th><th>{{ id==='mm'?t('当前','Current'):lesson===2?t('当前','Current'):t('冲击后','After') }}</th></tr></thead><tbody><tr v-for="row in comparison" :key="row[0]"><th>{{ row[0] }}</th><td>{{ fmt(row[1]) }}</td><td :data-result="row[0]">{{ fmt(row[2]) }}</td></tr></tbody></table>
   <div class="step-navigation"><button class="quiet-button" :disabled="lesson===0" :aria-label="t('上一步','Previous step')" @click="select(lesson-1)"><ArrowLeft :size="14"/></button><span>{{ lesson+1 }} / {{ lessonItems.length }}</span><button class="primary-button" :disabled="lesson===lessonItems.length-1" @click="select(lesson+1)">{{ t('下一步','Next step') }}<ArrowRight :size="14"/></button></div>
   <div class="resource-menus"><button v-for="item in menus" :key="item.id" @click="openDetail(item.id)"><component :is="item.icon" :size="16"/><span>{{ item.label }}</span><ChevronRight :size="14"/></button></div><p class="term-hint">{{ t('带下划线的术语可点击查看解释','Select an underlined term for its definition') }}</p>
  </aside>
 </div>
 <dialog ref="dialog" class="model-detail-dialog" @click="e=>{if(e.target===dialog)closeDetail()}" @close="closeTerm()">
  <header><h2>{{ cfg.title }} · {{ menus.find(m=>m.id===detailTab)?.label }}</h2><button class="icon-button" :aria-label="t('关闭阅读窗','Close reading panel')" @click="closeDetail"><X :size="20"/></button></header>
  <nav class="detail-nav"><button v-for="item in menus" :key="item.id" :aria-pressed="detailTab===item.id" @click="detailTab=item.id;closeTerm()">{{ item.label }}</button></nav>
  <div class="detail-content"><template v-if="detailTab==='assumptions'"><ul><li v-for="(item,i) in resources[id].assumptions" :key="i"><EconText :text="text(item)"/></li></ul><p>{{ t('说明由模型方程和规则生成，尚未接入 LLM。','Explanations follow model equations and rules; no LLM is connected.') }}</p></template>
   <template v-else-if="detailTab==='explanation'"><p>{{ t('以下说明随当前参数更新；步骤表示解释顺序。','These explanations update with current parameters; steps show the explanatory sequence.') }}</p><ol><li v-for="(item,i) in allLessons" :key="i"><strong>{{ item.label }}</strong><p><EconText :text="item.explanation"/></p></li></ol></template>
   <template v-else-if="detailTab==='related'"><a v-for="item in resources[id].related" :key="item[0]" :href="item[0]" class="related-card" @click="closeDetail"><strong>{{ item[0]==='#/micro/supply'?t('供需均衡','Supply & demand'):item[1] }}</strong><span>{{ t('进入实验工作台','Open model workbench') }} <ArrowRight :size="16"/></span></a></template>
   <template v-else><p>{{ t('模型使用教学参数；以下教材和研究提供理论依据。部分论文全文可能需要访问权限。','Parameters are illustrative. These academic sources support the theory; some full texts may require access.') }}</p><a v-for="item in resources[id].references" :key="item[1]" :href="item[1]" class="reference-card" target="_blank" rel="noopener noreferrer"><strong>{{ item[0] }} <ArrowUpRight :size="14"/></strong></a><h3>{{ t('场景素材','Scene credits') }}</h3><p>Modern Exteriors · <a href="https://limezu.itch.io/" target="_blank" rel="noopener noreferrer">LimeZu <ArrowUpRight :size="14"/></a></p></template>
  </div>
 </dialog>
</template>
