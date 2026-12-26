<script setup>
import {ArrowLeft,ArrowRight} from '../pixelArrows.js'
import CorporateLab from './CorporateLab.vue'
import {corporateIds} from '../corporateUnits.js'
import InvestmentLab from './InvestmentLab.vue'
import {investmentIds} from '../investmentUnits.js'
import {ref,computed,onMounted,onBeforeUnmount,watch,nextTick,provide} from 'vue'
import {Play,Pause} from 'lucide-vue-next'
import {microIds} from '../microUnits.js'
import {microExperiments} from '../microModels.js'
import MicroLab from './MicroLab.vue'
import InternationalLab from './InternationalLab.vue'
import {internationalIds} from '../internationalUnits.js'
import {moneyIds} from '../moneyUnits.js'
import MoneyLab from './MoneyLab.vue'
import {modules} from '../moduleContent.js'
import {macroCases} from '../macroCases.js'
import {t,text} from '../i18n.js'
import ModuleAssessment from './ModuleAssessment.vue'
import {markLearningVisit} from '../learningProgress.js'
import WorkbenchGuide from './WorkbenchGuide.vue'
import {needsWorkbenchIntro,markWorkbenchIntroSeen} from '../guideProgress.js'
import BankGame from './BankGame.vue'
import TownStory from './TownStory.vue'
import ModuleStageTools from './ModuleStageTools.vue'
import {townStories} from '../townStories.js'
import ISLMLab from './ISLMLab.vue'
import ClassicWorkbench from './ClassicWorkbench.vue'
import ConsumerWorkbench from './ConsumerWorkbench.vue'
import AdvancedMacroLab from './AdvancedMacroLab.vue'
import CycleLab from './CycleLab.vue'
import GrowthLab from './GrowthLab.vue'
import LongRunLab from './LongRunLab.vue'
import MacroDataLab from './MacroDataLab.vue'
import SupplyWorkbench from './SupplyWorkbench.vue'
const jumpOpen=ref(false),internationalProgress=ref(null)
provide('internationalProgress',internationalProgress)
const framedLab=computed(()=>corporateIds.includes(props.id)||investmentIds.includes(props.id)||internationalIds.includes(props.id)||moneyIds.includes(props.id)||microIds.includes(props.id)||['islm','data','income','labor','solow','technology','fluctuations','inflation','dynamics','consumption','investment','stabilization'].includes(props.id))
const moduleRoot=ref(null),workbenchGuide=ref(null),labRef=ref(null),storyRef=ref(null)
const emit=defineEmits(['phase-change','catalog'])
const props=defineProps({id:String,demoStory:Object,initialPhase:{type:Number,default:0}})
const cfg=computed(()=>modules[props.id]),phase=ref(props.initialPhase),line=ref(0),playing=ref(false),answers=ref({}),submitted=ref(false)
const hasFullStory=computed(()=>corporateIds.includes(props.id)||investmentIds.includes(props.id)||internationalIds.includes(props.id)||moneyIds.includes(props.id)||microIds.includes(props.id)||['data','islm','income','labor','solow','technology','fluctuations','inflation','dynamics','consumption','investment','stabilization'].includes(props.id)),storyVisited=ref(props.initialPhase===0),storyVersion=ref(0)
let timer=setInterval(()=>{if(playing.value){if(line.value<cfg.value.story.length-1)line.value++;else playing.value=false}},6000)
onBeforeUnmount(()=>clearInterval(timer))
async function initialGuide(){await nextTick();if(phase.value===1&&workbenchGuide.value&&needsWorkbenchIntro()){workbenchGuide.value.open();markWorkbenchIntroSeen()}}
watch(phase,async()=>{await nextTick();if(moduleRoot.value)moduleRoot.value.scrollTop=0;initialGuide()})
onMounted(()=>{initialGuide();if(!props.demoStory)markLearningVisit(props.id,phase.value);emit('phase-change',phase.value)})
watch(phase,value=>{if(!props.demoStory)markLearningVisit(props.id,value);emit('phase-change',value)})
function openGuide(key='lab'){if(key==='lab'&&phase.value===1)workbenchGuide.value?.open()}
defineExpose({openGuide,phase})
function switchPhase(target){jumpOpen.value=false;if(target===phase.value)return;playing.value=false;storyRef.value?.pause();if(target===0)storyVisited.value=true;phase.value=target}
function returnToStory(){playing.value=false;storyVisited.value=true;phase.value=0}

const storyLab=ref(null)
function toLab(preset){
 const kinds=(investmentIds.includes(props.id)||corporateIds.includes(props.id)||internationalIds.includes(props.id)||moneyIds.includes(props.id)||macroCases[props.id]||['solow','data','income','labor'].includes(props.id))?[props.id]:microExperiments[props.id]?.map(t=>t.kind)
 storyLab.value=kinds?.includes(preset?.kind) ? preset : null
 switchPhase(1)
}
provide('moduleNavigation',{phase,jumpOpen,switchPhase,openGuide})
</script>
<template>
<section ref="moduleRoot" class="learning-module" :class="{'bank-story':id==='islm'&&phase===0,'full-town-story':townStories[id]&&phase===0,'compact-islm-lab':framedLab&&phase===1,'assessment-mode':phase===2}">
 <ModuleStageTools/>
 <TownStory :demo-story="demoStory" v-if="hasFullStory&&id!=='islm'&&storyVisited" v-show="phase===0" ref="storyRef" :key="storyVersion" :curriculum="id" :active="phase===0" @progress="internationalProgress=$event" @complete="toLab"/><BankGame v-if="id==='islm'&&storyVisited" v-show="phase===0" ref="storyRef" :key="storyVersion" :curriculum="id" :active="phase===0" @complete="toLab"/><template v-if="phase===0&&!hasFullStory"><section class="module-short-story"><div class="short-stage"><div v-for="name in ['Noah','Maya','Eric','Alice']" :key="name" :class="{speaking:cfg.story[line][0]===name}"><img :src="`/assets/shop-interior/${name==='Alice'?'olivia':name.toLowerCase()}.png`" alt=""/><strong>{{name}}</strong></div></div><blockquote><strong>{{cfg.story[line][0]}}</strong><p>{{text(cfg.story[line][1])}}</p></blockquote><footer><button :disabled="line===0" @click="playing=false;line--"><ArrowLeft/></button><button @click="playing=!playing"><Pause v-if="playing"/><Play v-else/></button><button v-if="line<cfg.story.length-1" @click="playing=false;line++">{{t('下一句','Next')}}<ArrowRight/></button><button v-else @click="toLab">{{t('进入实验台','Enter lab')}}<ArrowRight/></button></footer></section></template>
 <template v-if="phase===1"><ISLMLab :story-preset="storyLab" ref="labRef" v-if="id==='islm'" @test="phase=2"/><template v-else><CorporateLab :story-preset="storyLab" v-if="corporateIds.includes(id)" :id="id" @test="phase=2"/><InvestmentLab :story-preset="storyLab" v-else-if="investmentIds.includes(id)" :id="id" @test="phase=2"/><InternationalLab :story-preset="storyLab" v-else-if="internationalIds.includes(id)" :id="id" @test="phase=2"/><MoneyLab :story-preset="storyLab" v-else-if="moneyIds.includes(id)" :id="id" @test="phase=2"/><MicroLab :story-preset="storyLab" v-else-if="microIds.includes(id)" :id="id" @test="phase=2"/><AdvancedMacroLab :story-preset="storyLab" v-else-if="['dynamics','consumption','investment','stabilization'].includes(id)" ref="labRef" :id="id" @test="phase=2" @story="returnToStory"/><CycleLab :story-preset="storyLab" v-else-if="['fluctuations','inflation'].includes(id)" ref="labRef" :id="id" @test="phase=2" @story="returnToStory"/><GrowthLab :story-preset="storyLab" v-else-if="['solow','technology'].includes(id)" ref="labRef" :id="id" @test="phase=2" @story="returnToStory"/><LongRunLab :story-preset="storyLab" v-else-if="['income','labor'].includes(id)" ref="labRef" :id="id" @test="phase=2" @story="returnToStory"/><MacroDataLab :story-preset="storyLab" v-else-if="id==='data'" @test="phase=2" @story="returnToStory"/><SupplyWorkbench v-else-if="id==='supply'"/><ConsumerWorkbench v-else-if="id==='consumer'"/><ClassicWorkbench v-else :id="id"/><div v-if="!corporateIds.includes(id)&&!investmentIds.includes(id)&&!internationalIds.includes(id)&&!moneyIds.includes(id)&&!microIds.includes(id)&&!['data','income','labor','solow','technology','fluctuations','inflation','dynamics','consumption','investment','stabilization'].includes(id)" class="module-next"><button @click="phase=2">{{t('进入学习测试','Check your understanding')}}<ArrowRight :size="18"/></button></div></template></template>
 <ModuleAssessment :preview="!!demoStory" v-if="phase===2" :id="id" :cfg="cfg" v-model:answers="answers" v-model:submitted="submitted" @lab="$event ? toLab($event) : switchPhase(1)" @story="switchPhase(0)" @catalog="emit('catalog')"/>
<WorkbenchGuide v-if="phase===1" ref="workbenchGuide" :model="id" :root="moduleRoot"/>
</section>
</template>
<style>
.learning-module{width:100%;min-width:0;min-height:0;height:100%;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-gutter:stable;padding-bottom:16px}.module-flow{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:12px 16px;border-bottom:1px solid #dce3d9}.module-flow strong{font-size:17px}.module-flow ol{display:flex;gap:9px;list-style:none;margin:0;padding:0}.module-flow li{padding:8px 15px;color:#8c958c;border-radius:30px;background:#f0f2eb;font-size:15px}.module-flow li.active{background:#2e6554;color:white}.module-flow li.complete{color:#286451}.learning-module button{cursor:pointer}.module-flow button,.module-test button,.module-next button,.module-short-story button{border:1px solid #ced9cc;background:#fffdf6;color:#275342;border-radius:8px;padding:10px 16px;display:inline-flex;align-items:center;gap:8px}.module-test{max-width:850px;margin:28px auto;padding:26px;background:#fffdf7;border:1px solid #dbe2d6;border-radius:14px}.module-test h2{font-size:28px}.module-test fieldset{border:0;padding:18px 0;margin-bottom:16px;border-bottom:1px solid #e1e5d9}.module-test legend{font-size:21px;font-weight:600}.module-test label{display:flex;gap:12px;padding:12px;margin:8px 0;background:#f0f3eb;border-radius:8px;font-size:18px}.module-test input{width:19px;height:19px;accent-color:#38755c}.module-test button{margin:5px}.module-test button:disabled{opacity:.4;cursor:not-allowed}.answer-correct{color:#286650}.answer-wrong{color:#965f37}.module-eyebrow{font-size:12px;letter-spacing:2px;color:#778c78}.takeaway{font-size:25px;line-height:1.8}.module-next{text-align:right;padding:18px}.module-short-story{max-width:1000px;margin:24px auto;border:1px solid #d7dece;border-radius:12px;overflow:hidden}.short-stage{background:repeating-linear-gradient(0deg,#d6c4a3 0 30px,#c8b795 30px 31px);display:flex;justify-content:space-evenly;padding:60px 20px;border-top:80px solid #e7ddc7}.short-stage>div{display:flex;flex-direction:column;align-items:center;gap:10px;opacity:.6}.short-stage .speaking{opacity:1}.short-stage img{height:110px;image-rendering:pixelated;animation:module-idle 2s ease-in-out infinite}.module-short-story blockquote{margin:0;padding:25px;min-height:180px;background:#fffdf3;font-size:23px}.module-short-story footer{padding:15px;display:flex;justify-content:space-between}@keyframes module-idle{50%{transform:translateY(-3px)}}@media(max-width:700px){.module-flow{flex-wrap:wrap}.module-flow strong{flex-basis:80%}.module-flow ol{order:3;width:100%;justify-content:center}.module-test{margin:12px;padding:16px}}@media(prefers-reduced-motion:reduce){.short-stage img{animation:none}}

</style>

<style>
.module-flow{position:sticky;top:0;z-index:20;background:#f8faf5}.module-flow li{padding:0}.module-flow .phase-jump{border:0;background:transparent;color:inherit;border-radius:30px;padding:8px 15px}.module-flow .phase-jump:focus-visible{outline:3px solid #c69b46;outline-offset:2px}.learning-module.full-town-story{display:flex;flex-direction:column;overflow:hidden;padding-bottom:0}.full-town-story>.module-flow{flex:none}.full-town-story>.town-story{flex:1;min-height:0}.module-flow ol{flex-wrap:nowrap}@media(max-width:700px){.module-flow{padding:8px}.module-flow .phase-jump{padding:8px 13px}.full-town-story .module-flow strong{font-size:14px}}
</style>
<style>
.module-flow li:not(.active){color:#4c6858}.module-flow .phase-jump:hover{background:#dfe9d8}
@media(max-width:900px){.learning-module.full-town-story{height:calc(100dvh - 78px);min-height:0;flex:none}.full-town-story .town-story{height:auto}}
</style>

<style>
.learning-module.full-town-story>.walk-game{flex:1;min-height:0;height:auto}
.learning-module>.compact-tools{margin:6px auto}
</style>

<style>.learning-module:fullscreen{height:100dvh!important;min-height:0!important;background:#f7f8f0}</style>
