<script setup>
import {computed,ref,onMounted,onBeforeUnmount} from 'vue'
import {ArrowRight,X,ArrowUp,ArrowDown,Minus} from 'lucide-vue-next'
import {t} from '../i18n.js'
import {marketPoint,predictionLabel} from '../marketDay.js'
import ReasoningChart from './ReasoningChart.vue'

const props=defineProps({step:Object,error:String})
const emit=defineEmits(['cancel','finish'])
const dialog=ref(null),guess=ref({price:null,quantity:null}),amount=ref(0),tested=ref(false),revealed=ref(false)
const fair=computed(()=>props.step.id==='fair')
const ready=computed(()=>guess.value.price!==null&&guess.value.quantity!==null)
const initial=computed(()=>marketPoint(props.step)),result=computed(()=>marketPoint(props.step,props.step.max))
const actual=computed(()=>({price:Math.sign(result.value.price-initial.value.price),quantity:Math.sign(result.value.quantity-initial.value.quantity)}))
const matches=computed(()=>['price','quantity'].every(k=>guess.value[k]===actual.value[k]))
const verdict=computed(()=>{
 if(matches.value)return t('猜对了','You got it')
 if(guess.value.price===actual.value.price)return t('价格猜对了，再看销量','Right about price. Check sales.')
 if(guess.value.quantity===actual.value.quantity)return t('销量猜对了，再看价格','Right about sales. Check the price.')
 return t('再看交点','Look at the intersection')
})
const axes=computed(()=>[{id:'price',name:t('价格','Price')},{id:'quantity',name:t('销量','Sales')}])
const picks=computed(()=>[
 {v:1,icon:ArrowUp,label:t('上升','Up')},
 {v:0,icon:Minus,label:t('不变','Same')},
 {v:-1,icon:ArrowDown,label:t('下降','Down')}])
function adjust(raw){
 if(!ready.value||revealed.value)return
 const {increment,max}=props.step
 const value=Math.round(raw/increment)*increment
 amount.value=Math.min(max,Math.max(0,Number(value.toFixed(2))))
 if(amount.value>0)tested.value=true
}
function reveal(){
 if(!ready.value||!tested.value)return
 amount.value=props.step.max
 revealed.value=true
}
function cancel(){emit('cancel')}
const fmt=n=>Number(n.toFixed(2))
const scaled=ref(1)
function fit(){
 const box=window.visualViewport
 scaled.value=Math.min(1,((box?.width||innerWidth)-24)/945,((box?.height||innerHeight)-30)/548)
}
onMounted(()=>{fit();dialog.value.showModal();window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit)})
onBeforeUnmount(()=>{dialog.value?.close();window.removeEventListener('resize',fit);window.visualViewport?.removeEventListener('resize',fit)})
</script>
<template>
<dialog class="bread-choice" ref="dialog" aria-labelledby="bread-question" @cancel.prevent="cancel" :style="{'--card-scale':scaled}">
 <header><h2 id="bread-question" tabindex="-1" autofocus>{{step.question}}</h2>
  <button class="bread-close" :aria-label="t('回看对话','Back to dialogue')" @click="cancel"><X :size="20"/></button>
 </header>
 <div class="bread-body">
  <section class="bread-model">
   <div class="bread-legend">
    <span>{{t('需求','Demand')}}</span><span>{{t('供给','Supply')}}</span>
    <span :style="{visibility:amount?'visible':'hidden'}">{{t('原来','Before')}}</span>
   </div>
   <div class="bread-figure"><ReasoningChart :step="step" :amount="amount" :enabled="ready&&!revealed" @adjust="adjust"/></div>
   <div v-if="!revealed" class="bread-adjust" :class="{inactive:!ready}">
    <label for="bread-change">{{step.control}} <b>{{fair?t(amount+' 份',amount+' portions'):t(amount.toFixed(2)+' 元','$'+amount.toFixed(2))}}</b></label>
    <div><button :disabled="!ready" @click="adjust(0)">{{t('原来','Before')}}</button><input id="bread-change" type="range" :min="0" :max="step.max" :step="step.increment" :value="amount" :disabled="!ready" @input="adjust(Number($event.target.value))"/><button :disabled="!ready" @click="adjust(step.max)">{{fair?t('集市当天','Fair day'):t('新进价','New cost')}}</button></div>
   </div>
   <div v-else class="bread-totals">
    <div><span>{{t('每份价格','Price per portion')}}</span><b>{{fmt(initial.price)}} → {{fmt(result.price)}} {{t('元','dollars')}}</b></div>
    <div><span>{{t('全镇销量','Town sales')}}</span><b>{{fmt(initial.quantity)}} → {{fmt(result.quantity)}} {{t('份','portions')}}</b></div>
   </div>
  </section>
  <section class="bread-guess" v-if="!revealed">
   <h3>{{t('你的预测','Your prediction')}}</h3>
   <fieldset v-for="axis in axes" :key="axis.id" :disabled="tested">
    <legend>{{axis.name}}</legend>
    <div><button v-for="pick in picks" :key="pick.v" :aria-pressed="guess[axis.id]===pick.v" @click="guess[axis.id]=pick.v">
     <component :is="pick.icon" :size="18"/>{{pick.label}}
    </button></div>
   </fieldset>
   <p class="bread-prompt" role="status">{{!ready?t('各选一个方向。','Choose a direction for each.'):!tested?t('拖动曲线或滑杆，看看交点怎么变。','Drag the curve or slider to move the intersection.'):t('虚线是变化前的位置。','The dashed line shows the original curve.')}}</p>
   <button class="bread-next" :disabled="!tested" @click="reveal">{{t('看答案','Show answer')}}<ArrowRight :size="18"/></button>
  </section>
  <section v-else class="bread-guess bread-answer" aria-live="polite">
   <div class="bread-original">{{t('你猜','You predicted')}} · {{predictionLabel(guess)}}</div>
   <div><span class="bread-verdict">{{verdict}}</span>
    <h3>{{step.answer}}</h3>
   </div>
   <p>{{step.reason}}</p>
   <p v-if="error" class="bread-error" role="alert">{{error}}</p>
   <button class="bread-next" @click="emit('finish',{...guess})">{{step.payments?t('收货并支付 52 元','Collect and pay $52'):t('继续剧情','Continue')}}<ArrowRight :size="18"/></button>
  </section>
 </div>
</dialog>
</template>
<style scoped src="./prediction-card.css"></style>
