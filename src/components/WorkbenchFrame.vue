<script setup>
import {ArrowUpRight} from '../pixelArrows.js'
import TutorPanel from './TutorPanel.vue'
import {workbenchLesson} from '../ai/curriculum.js'
import {language,t} from '../i18n.js'
import {inject,ref,computed,onMounted,onBeforeUnmount} from 'vue'
import TheoryExplanation from './TheoryExplanation.vue'
import TheoryDialog from './TheoryDialog.vue'
import {workbenchTheory} from '../workbenchTheory.js'
import '../exploration.css'
import WorkbenchPages from './WorkbenchPages.vue'
const exploration=inject('workbenchExploration',null)
const rightTab=ref('explanation'),host=ref(null),scale=ref(0),designWidth=ref(1440),theoryDialog=ref(null)
const theory=computed(()=>exploration?workbenchTheory(exploration.key,exploration.state,exploration.result):null)
let resizeObserver,frame
function fitStage(){
 const el=host.value;if(!el)return
 const box=el.getBoundingClientRect(),view=window.visualViewport
 // Browser chrome, zoom, fullscreen and the keyboard can reduce the visible area.
 const width=Math.min(el.clientWidth,(view?.width||innerWidth)-Math.max(0,box.left-(view?.offsetLeft||0)))
 const height=Math.min(el.clientHeight,(view?.height||innerHeight)-Math.max(0,box.top-(view?.offsetTop||0)))
 scale.value=Math.max(0,Math.min((width-2)/1440,(height-2)/800))
 if(scale.value)designWidth.value=Math.max(1440,(width-2)/scale.value)
}
function scheduleFit(){cancelAnimationFrame(frame);frame=requestAnimationFrame(fitStage)}
onMounted(()=>{
 fitStage();resizeObserver=new ResizeObserver(scheduleFit);resizeObserver.observe(host.value)
 window.addEventListener('resize',scheduleFit);window.visualViewport?.addEventListener('resize',scheduleFit);window.visualViewport?.addEventListener('scroll',scheduleFit);document.addEventListener('fullscreenchange',scheduleFit)
})
onBeforeUnmount(()=>{resizeObserver?.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',scheduleFit);window.visualViewport?.removeEventListener('resize',scheduleFit);window.visualViewport?.removeEventListener('scroll',scheduleFit);document.removeEventListener('fullscreenchange',scheduleFit)})
function revealGuideTarget(){rightTab.value='explanation'}
const lesson=computed(()=>exploration && workbenchLesson(exploration,theory.value,language.value,props.experimentIndex,props.chartComparison))
const navigation=inject('moduleNavigation',null)

const props=defineProps({speaker:String,dialogue:String,experimentIndex:Number,chartComparison:Object})
</script>
<template><div ref="host" class="workbench-stage-host"><div class="islm-module-lab adaptive-workbench fixed-workbench" :style="{transform:`scale(${scale})`,visibility:scale?'visible':'hidden','--workbench-width':designWidth+'px'}" @workbench-guide-target="revealGuideTarget">
<header class="workbench-toolbar" :class="{'with-stage-tools':navigation}"><slot name="steps"/><div class="workbench-tools-end" aria-hidden="true"></div></header>
<div class="islm-lab-grid"><section class="lab-left"><div class="workbench-chart-region" aria-label="可视化"><slot name="chart"/></div><div class="workbench-parameter-region" aria-label="参数调节"><slot name="parameters"/></div></section>
<aside class="lab-right"><nav class="workbench-right-tabs" :aria-label="t('学习工具','Learning tools')"><button :aria-pressed="rightTab==='explanation'" @click="rightTab='explanation'">解读</button><button :aria-pressed="rightTab==='resources'" @click="rightTab='resources'">参考资料</button><button :aria-pressed="rightTab==='conversation'" @click="rightTab='conversation'">{{t('AI 解答','AI tutor')}}</button></nav>
<div class="workbench-right-scroll">
<TheoryExplanation v-if="theory" v-show="rightTab==='explanation'" :theory="theory"/>
<WorkbenchPages v-else v-show="rightTab==='explanation'" :active="rightTab==='explanation'" label="解读"><slot name="explanation"/></WorkbenchPages>
<WorkbenchPages v-show="rightTab==='resources'" :active="rightTab==='resources'" label="参考资料"><slot name="resources"/></WorkbenchPages>
<TutorPanel v-if="lesson" v-show="rightTab==='conversation'" :key="exploration?.key" :lesson="lesson"/>

</div><div class="workbench-test"><button v-if="theory" class="theory-open" @click="theoryDialog.open()">理论推导与计算过程 <ArrowUpRight :size="14"/></button><slot name="test"/></div></aside></div>
<TheoryDialog v-if="theory" ref="theoryDialog" :theory="theory"><slot name="explanation"/></TheoryDialog><slot/></div></div></template>
<style>
.tutor-chat-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:3px}.compact-islm-lab .tutor-chat-heading label{margin:0}.tutor-chat-heading .tutor-history-trigger{padding-top:0;padding-bottom:0}

.islm-module-lab{padding:10px}.islm-module-lab button{border:1px solid #d3dece;border-radius:7px;background:#fffdf5;color:#315c4a;padding:8px 11px;display:inline-flex;gap:7px;align-items:center;justify-content:center}.islm-module-lab button:disabled{opacity:.5;cursor:default}.lab-steps{display:flex;gap:10px;margin-bottom:12px;align-items:center}.lab-steps nav{display:flex;gap:6px;flex:1;flex-wrap:wrap}.lab-steps button[aria-current]{background:#32644f;color:white}.islm-lab-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}.lab-left,.lab-right{min-width:0}.lab-main-chart,.lab-parameters,.lab-explanation{background:#fffdf7;border:1px solid #dce3d5;border-radius:10px;padding:14px}.lab-main-chart .classic-plot{height:clamp(340px,49vh,620px)!important;flex:none}.lab-main-chart .classic-formulas{margin-top:8px;min-height:115px}.lab-parameters{margin-top:12px}.lab-parameters header,.lab-explanation header{display:flex;align-items:center;justify-content:space-between}.lab-slider-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}.lab-presets{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}.lab-pixel-strip{height:88px;display:flex;justify-content:space-evenly;background:repeating-linear-gradient(90deg,#e6ddc8 0 30px,#e1d5bc 30px 31px);border:1px solid #c8d1be;border-radius:10px 10px 0 0}.lab-pixel-strip>div{display:flex;align-items:center;gap:8px;opacity:.5}.lab-pixel-strip>div.active{opacity:1}.lab-pixel-strip img{height:64px;image-rendering:pixelated;animation:module-idle 2s infinite}.lab-pixel-strip span{font-size:13px}.lab-bubble{height:125px;overflow:auto;padding:12px 16px;box-sizing:border-box;background:#f7f4e7;border:1px solid #d6dccb;border-radius:0 0 10px 10px}.lab-bubble strong{color:#327354;font-size:16px}.lab-bubble p{font-size:18px;line-height:1.65;margin:4px 0}.lab-chat{margin:14px 0}.lab-chat label{display:block;font-weight:600;font-size:17px;margin-bottom:8px}.lab-chat>div{display:flex;align-items:stretch;gap:8px}.lab-chat textarea{width:100%;height:80px;resize:vertical;padding:12px;border:1px solid #bfcfbe;border-radius:8px;background:#fffef9;font-family:inherit;font-size:17px;line-height:1.5;color:#243e31;box-sizing:border-box}.lab-chat button{flex:0 0 80px;background:#32644f;color:white}.lab-error{padding:10px;background:#fff0db;color:#86552e;font-size:15px}.lab-explanation h2{font-size:20px;margin:0}.lab-explanation-text{white-space:pre-wrap;font-size:19px;line-height:1.85;min-height:105px}.lab-query{font-size:14px;color:#6c7e68}.lab-derivation{background:#eff3e8;border-radius:7px;padding:10px 15px;font-size:18px}.lab-derivation p{margin:7px 0}.lab-scope{font-size:13px;color:#73806c}.lab-resources{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:12px 0}.islm-module-lab .lab-test-button{background:#32644f;color:white;width:100%;padding:12px}.lab-detail{max-height:85dvh;overflow:auto;max-width:800px;width:calc(100% - 40px);border:1px solid #ccd7c6;border-radius:12px;padding:24px;font-size:20px;line-height:1.8;background:#fffdf6}.lab-detail header{display:flex;justify-content:space-between}.lab-detail::backdrop{background:#33483a99}.lab-tour{position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:hidden}.lab-tour::backdrop{background:transparent}.tour-highlight{position:fixed;box-shadow:0 0 0 9999px #657063ad;border:3px solid #e4c477;border-radius:9px;pointer-events:none;box-sizing:border-box}.tour-card{position:fixed;width:min(360px,calc(100vw - 24px));box-sizing:border-box;padding:20px;background:#fffdf4;box-shadow:0 12px 50px #1b382d38;border-radius:12px;border:1px solid #dedfcf;color:#294b39}.tour-card h3{font-size:21px;margin:8px 0}.tour-card p{font-size:17px;line-height:1.65}.tour-card span{font-size:13px;color:#71866c}.tour-card footer{display:flex;justify-content:space-between;gap:10px}.tour-card footer button:last-child{background:#32644f;color:white}@media(max-width:900px){.islm-lab-grid{grid-template-columns:1fr}.lab-main-chart .classic-plot{height:380px!important}.lab-steps{flex-wrap:wrap}.lab-pixel-strip span{font-size:12px}.lab-resources{grid-template-columns:1fr 1fr}}@media(prefers-reduced-motion:reduce){.lab-pixel-strip img{animation:none}}
.tour-card{max-height:calc(100dvh - 24px);overflow:auto}.lab-test-button{flex-shrink:0}.lab-main-chart .classic-plot>svg{height:100%}.lab-derivation .math-formula{font-size:1.1rem}.lab-detail .math-formula{font-size:1.2rem}.lab-right{padding-bottom:12px}

.lab-detail{box-sizing:border-box;padding:0;overflow:hidden}.lab-detail[open]{display:flex;flex-direction:column}.lab-detail>header{flex:none;padding:16px 24px;align-items:center;border-bottom:1px solid #dce3d5;background:#fffdf6}.lab-detail>header h2{margin:0;font-size:23px}.lab-detail-body{padding:8px 24px 24px;min-height:0;overflow:auto;overscroll-behavior:contain}.lab-detail-body:focus-visible{outline:2px solid #648575;outline-offset:-2px}
</style>

<style>
.workbench-toolbar{flex:none;position:relative;z-index:41;margin-bottom:8px;min-width:0}
.workbench-toolbar.with-stage-tools{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px 12px;min-height:32px}
.workbench-toolbar.with-stage-tools>.lab-steps{display:contents}
.workbench-toolbar.with-stage-tools>.lab-steps>nav{grid-column:1;grid-row:1;min-width:0;margin:0;align-items:center}
.workbench-toolbar.with-stage-tools>.workbench-guide-trigger{grid-column:3;grid-row:1;justify-self:end}
.workbench-toolbar.with-stage-tools>.module-tool-host{grid-column:2;grid-row:1}
@media(max-width:1100px){
.workbench-toolbar.with-stage-tools>.lab-steps>nav{grid-column:1/-1;grid-row:2;flex-wrap:nowrap;overflow-x:auto;padding:2px 0;scrollbar-width:thin}
.workbench-toolbar.with-stage-tools>.lab-steps>nav>button{flex:none;white-space:nowrap}
}
</style>
