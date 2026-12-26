<script setup>
import {ArrowDown,ArrowRight,ArrowUp} from '../pixelArrows.js'
import {computed,ref,onMounted,onBeforeUnmount} from 'vue'
import {X,Minus} from 'lucide-vue-next'
import {language,displayText,t} from '../i18n.js'
import {predictionContext} from '../ai/curriculum.js'
import {pair,format,options,correct,responseParts,question} from '../predictions/experiment.js'
import StoryTutorButton from './StoryTutorButton.vue'
import PredictionVerdict from './PredictionVerdict.vue'
import PredictionPlot from './PredictionPlot.vue'
const props=defineProps({moduleId:String,beat:Number,scene:String,spec:{type:Object,required:true},reason:String,action:String,error:String})
const emit=defineEmits(['finish','cancel'])
const dialog=ref(null),position=ref(0),tested=ref(false),revealed=ref(false),scale=ref(1)
const guesses=ref(props.spec.metrics.map(()=>null))
const en=computed(()=>language.value==='en')
const ready=computed(()=>!guesses.value.includes(null))
const name=v=>pair(v,en.value)
const amount=i=>format(props.spec.value(i),props.spec.control,en.value)
const explanation=computed(()=>props.spec.reason?name(props.spec.reason):displayText(props.reason))
const outcome=computed(()=>props.spec.metrics.map((m,k)=>props.spec.qualitative?name(props.spec.read(1)[0]):name(m)+' '+(['↓','→','↑'][1+correct(props.spec,k)])).join(' · '))
const predictions=computed(()=>responseParts(props.spec,guesses.value,en.value).map((label,k)=>({
 label,correct:guesses.value[k]===correct(props.spec,k)
})))
function pick(k,v){
 if(tested.value)return
 guesses.value[k]=v
}
function adjust(i){
 if(!ready.value||revealed.value)return
 position.value=Math.min(props.spec.count,Math.max(0,i))
 if(position.value>0)tested.value=true
}
function reveal(){
 if(!tested.value)return
 position.value=props.spec.count
 revealed.value=true
}
function resize(){
 const b=window.visualViewport
 scale.value=Math.max(.1,Math.min(1,((b?.width||innerWidth)-24)/960,((b?.height||innerHeight)-24)/568))
}
onMounted(()=>{resize();dialog.value.showModal();window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize)})
onBeforeUnmount(()=>{dialog.value?.close();window.removeEventListener('resize',resize);window.visualViewport?.removeEventListener('resize',resize)})
const lesson=computed(()=>({
 ...predictionContext(props.moduleId,props.beat,language.value),
 scene:displayText(props.scene),task:question(props.spec,en.value),prediction:predictions.value,outcome:outcome.value,reasoning:explanation.value,
 change:{parameter:name(props.spec.control),before:amount(0),after:amount(props.spec.count)},
 results:props.spec.metrics.map((m,i)=>({label:name(m),before:format(props.spec.read(0)[i],m,en.value),after:format(props.spec.read(props.spec.count)[i],m,en.value)}))
}))
</script>
<template>
<dialog class="bread-choice prediction-card" ref="dialog" aria-labelledby="prediction-question" @cancel.prevent="emit('cancel')" @keydown.stop :style="{'--card-scale':scale}">
 <header>
  <h2 id="prediction-question" autofocus tabindex="-1">{{question(spec,en)}}</h2>
  <StoryTutorButton v-if="revealed" :lesson="lesson"/>
  <button class="bread-close" :aria-label="t('回看对话','Back to dialogue')" @click="emit('cancel')"><X :size="20"/></button>
 </header>
 <div class="bread-body">
  <section class="bread-model">
   <PredictionPlot :spec="spec" :position="position" :enabled="ready&&!revealed" :explored="tested" @adjust="adjust"/>
   <div v-if="!revealed" class="bread-adjust" :class="{inactive:!ready}">
    <label for="experiment-input">{{name(spec.control)}}<b>{{amount(position)}}</b></label>
    <div>
     <button :disabled="!ready" @click="adjust(0)">{{t('原来','Before')}}</button>
     <input id="experiment-input" type="range" :min="0" :max="spec.count" step="1" :value="position" :aria-valuetext="amount(position)" :disabled="!ready" @input="adjust(Number($event.target.value))"/>
     <button :disabled="!ready" @click="adjust(spec.count)">{{t('题中情形','Story case')}}</button>
    </div>
   </div>
   <div v-else class="bread-totals">
    <div v-for="(metric,k) in spec.metrics" :key="metric"><span>{{name(metric)}}</span>
     <b>{{format(spec.read(0)[k],metric,en)}} → {{format(spec.read(spec.count)[k],metric,en)}}</b>
    </div>
   </div>
  </section>
  <section v-if="!revealed" class="bread-guess">
   <h3>{{t('你的预测','Your prediction')}}</h3>
   <fieldset v-for="(m,k) in spec.metrics" :key="m" :disabled="tested" :class="{verbal:spec.qualitative}">
    <legend>{{name(m)}}</legend>
    <div><button v-for="pickOption in options(spec,k,en)" :key="pickOption.key" :aria-pressed="guesses[k]===pickOption.key" @click="pick(k,pickOption.key)">
      <component v-if="!spec.qualitative" :is="pickOption.key===1?ArrowUp:pickOption.key===-1?ArrowDown:Minus" :size="16"/>{{pickOption.label}}
    </button></div>
   </fieldset>
   <p role="status" class="bread-prompt">{{!ready?(spec.metrics.length===2?t('各选一个方向。','Choose a direction for each.'):t('先做个预测。','Make your prediction.')):tested?t('可以来回比较两种情况。','Compare the two cases.'):spec.qualitative?t('点击另一条路径。','Select the other path.'):spec.graph?t('拖动曲线或滑杆，观察交点。','Drag the curve or slider to move the intersection.'):spec.discrete?t('切换到另一种情况。','Switch to the other case.'):t('拖动图里的圆点或滑杆。','Drag the point or slider.')}}</p>
   <button class="bread-next" :disabled="!tested" @click="reveal">{{t('看答案','Show answer')}}<ArrowRight :size="18"/></button>
  </section>
  <section v-else class="bread-guess bread-answer" aria-live="polite">
   <PredictionVerdict :items="predictions"/>
   <h3>{{outcome}}</h3>
   <p>{{explanation}}</p>
   <p v-if="error" class="bread-error" role="alert">{{error}}</p>
   <button class="bread-next" @click="emit('finish',[...guesses])">{{action||t('继续剧情','Continue')}}<ArrowRight :size="18"/></button>
  </section>
 </div>
</dialog>
</template>
<style scoped src="./prediction-card.css"></style>
<style scoped>
.prediction-card{width:960px;height:568px}
.prediction-card>header{height:87px;min-height:87px;box-sizing:border-box;padding-block:8px}
.prediction-card h2{font-size:20px;text-wrap:balance;line-height:1.42}
.prediction-card .bread-model{grid-template-rows:minmax(0,1fr) 84px;padding:19px 20px 10px;gap:12px}
.prediction-card .bread-guess{gap:19px;padding:23px 22px 22px}
.prediction-card .bread-adjust input{cursor:ew-resize;height:26px}
.prediction-card fieldset.verbal>div{grid-template-columns:1fr}
.prediction-card fieldset.verbal button{white-space:normal;height:auto;min-height:45px}
.prediction-card .bread-adjust button{padding:4px 6px;font-weight:550}
.prediction-card .bread-answer h3{font-size:20px;outline:none;line-height:1.4}
.prediction-card .bread-answer p{font-size:17px;line-height:1.65;overflow-wrap:anywhere}
.prediction-card .bread-totals{align-items:start}
.prediction-card .bread-totals>div{padding:0;gap:4px}
.prediction-card .bread-totals b{font-size:16px;line-height:1.3}
.prediction-card .bread-totals span{font-size:14px}
.prediction-card .bread-answer{gap:13px}
.prediction-card .bread-guess .bread-next{white-space:normal;flex-shrink:0}
</style>
