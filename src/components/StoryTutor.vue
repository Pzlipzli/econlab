<script setup>
import {ref,toRefs,onBeforeUnmount,computed,watch} from 'vue'
import {t,language} from '../i18n.js'
import MathFormula from './MathFormula.vue'
import ModelSettings from './ModelSettings.vue'
import {simulateTown} from '../townTutorModel.js'
const props=defineProps({chapter:String,index:Number,session:Object})
const {question,entries}=toRefs(props.session)
const busy=ref(false),error=ref(''),signIn=ref(false),base=simulateTown('baseline')
const visibleEntries=computed(()=>entries.value.filter(e=>(e.language||(/[\u3400-\u9fff]/.test(e.answer)?'zh':'en'))===language.value))
watch(language,()=>{controller?.abort();error.value=''})
let controller
const fmt=n=>new Intl.NumberFormat(language.value==='zh'?'zh-CN':'en-US',{maximumFractionDigits:2}).format(n)
async function send(){
 if(busy.value||!question.value.trim())return
 busy.value=true;error.value='';signIn.value=false;controller=new AbortController();const timer=setTimeout(()=>controller.abort(),60000)
 const requestLanguage=language.value,q=question.value.trim(),history=visibleEntries.value.slice(-3).flatMap(e=>[{role:'user',content:e.question},{role:'assistant',content:e.answer}])
 try{
 const r=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,history,context:{mode:'story',chapter:props.chapter,index:props.index,language:requestLanguage}}),signal:controller.signal})
 const data=await r.json();if(!r.ok)throw Error(data.error)
 entries.value.push({...data,language:requestLanguage,question:q,location:props.chapter,step:props.index});question.value=''
 }catch(e){if(e.name==='AbortError')error.value=t('请求已取消或超时，问题已保留。','Request cancelled or timed out. Your question is preserved.');else{signIn.value=e.message==='sign_in_required';error.value=signIn.value?t('请先登录，再使用个人 API 设置。','Sign in to use your personal API settings.'):e.message==='not_configured'?t('请在上方设置中保存你的模型名称和 API Key。','Save your model and API key in Settings above.'):e.message==='rate_limited'?t('提问次数已达本小时上限，请稍后重试。','Hourly limit reached. Please try later.'):t('教师暂时无法回答，请检查设置或稍后重试。','The teacher is unavailable. Check settings or retry later.')}}finally{clearTimeout(timer);busy.value=false}
}
onBeforeUnmount(()=>controller?.abort())
</script>
<template>
<div class="story-tutor">
<header><p>{{t('结合当前剧情与小镇数据，解释概念或探索其他冲击。','Ask about concepts or shocks using the current story and town data.')}}</p><ModelSettings/></header>
<form @submit.prevent="send"><label for="story-question">{{t('你想了解什么？','What would you like to understand?')}}</label><textarea id="story-question" v-model="question" maxlength="2000" rows="2" :placeholder="t('例如：为什么卖债券会使利率上升？如果居民更想持有现金呢？','Why do bond sales raise interest rates? What if residents want more cash?')" @keydown.ctrl.enter.prevent="send" @keydown.meta.enter.prevent="send"/><div><button class="game-primary" :disabled="busy||!question.trim()" type="submit">{{busy?t('教师正在思考…','Thinking…'):t('询问 AI 教师','Ask teacher')}}</button><button v-if="busy" type="button" @click="controller?.abort()">{{t('取消','Cancel')}}</button></div></form>
<p v-if="error" role="alert" class="teacher-error">{{error}}</p><a v-if="signIn" :href="'/signin-with-chatgpt?return_to='+encodeURIComponent('/#/macro/islm')">{{t('登录','Sign in')}}</a>
<div v-if="!visibleEntries.length" class="teacher-empty"><strong>{{t('可以从这些问题开始','Try a question')}}</strong><button v-for="q in [t('IS 和 LM 的交点是什么意思？','What does the IS–LM intersection mean?'),t('如果居民突然更想持有现金，会怎样？','What if residents want to hold more money?'),t('疫情可能通过哪些渠道影响小镇？','How could a pandemic affect this town?')]" :key="q" @click="question=q">{{q}}</button></div>
<article v-for="(entry,n) in [...visibleEntries].reverse()" :key="entries.length-n" class="teacher-reply"><h3>{{entry.question}}</h3><p class="teacher-prose">{{entry.answer}}</p><MathFormula v-for="(formula,j) in entry.formulas" :key="j" :tex="formula"/>
<section v-for="(chart,j) in entry.charts" :key="j" class="teacher-simulation"><h4>{{chart.label[language==='zh'?0:1]}}</h4><p>{{t('与共同起点比较 · 独立模拟 · 不改动剧情与账本','Compared with baseline · Separate simulation · Story and accounts unchanged')}}</p><svg viewBox="0 0 600 330" role="img" :aria-label="chart.label[0]+' IS–LM'"><defs><clipPath :id="`tutor-clip-${n}-${j}`"><rect x="70" y="30" width="490" height="250"/></clipPath></defs><path d="M70 30V280H560" fill="none" stroke="#82928a" stroke-width="2"/><text x="15" y="24">i (%)</text><text x="36" y="36">10</text><text x="43" y="280">1</text><g :clip-path="`url(#tutor-clip-${n}-${j})`"><g fill="none" stroke="#a7afa9" stroke-width="3" stroke-dasharray="7 6"><path :d="base.is"/><path :d="base.lm"/></g><path :d="chart.is" fill="none" stroke="#bc8038" stroke-width="4"/><path :d="chart.lm" fill="none" stroke="#25887c" stroke-width="4"/><circle :cx="base.point.x" :cy="base.point.y" r="5" fill="#9aa49f"/><circle :cx="chart.point.x" :cy="chart.point.y" r="7" fill="#304e40"/></g><text x="70" y="300" text-anchor="middle">800</text><text x="288" y="300" text-anchor="middle">1,000</text><text x="560" y="300" text-anchor="middle">1,250</text><text x="210" y="325">{{t('月度产出 Y（万元）','Monthly output Y (¥10,000)')}}</text></svg><div class="teacher-legend"><span>🟠 IS</span><span>🟢 LM</span><span>{{t('灰色虚线：共同起点','Grey dashes: baseline')}}</span></div><p><b>Y: ¥{{fmt(base.equilibrium.y)}} → ¥{{fmt(chart.equilibrium.y)}}</b><br/><b>i: 5% → {{fmt(chart.equilibrium.i*100)}}%</b></p><details><summary>{{t('查看本次模拟条件','Simulation conditions')}}</summary><p>ΔG = ¥{{fmt(chart.changes.government)}}; ΔH = ¥{{fmt(chart.changes.baseMoney)}}; ΔI₀ = ¥{{fmt(chart.changes.autonomousInvestment)}}; ΔC₀ = ¥{{fmt(chart.changes.autonomousConsumption)}}; L × {{chart.changes.moneyDemandFactor}}</p><p>{{t('其他条件不变；结果为短期月度均衡目标，不表示产出立即实现。','Other conditions held fixed. Results are short-run monthly equilibrium targets, not instantaneous production.')}}</p></details></section></article>
</div>
</template>
<style>
.game-feature.teacher-feature{width:min(1080px,94vw)}.story-tutor{color:#304a3b}.story-tutor>header{display:flex;align-items:center;gap:16px}.story-tutor>header>p{flex:1;margin:0;font-size:15px}.story-tutor form{margin:15px 0}.story-tutor label{font-size:20px;font-weight:650}.story-tutor textarea{display:block;width:100%;resize:vertical;min-height:80px;max-height:180px;padding:12px;margin:8px 0;border:1px solid #a8bcaf;border-radius:9px;background:#fffef9;font:inherit;color:#304a3b}.story-tutor form>div{display:flex;gap:10px}.teacher-empty{display:grid;gap:9px;padding:18px 0}.bank-game .teacher-empty button{text-align:left;justify-content:flex-start;background:#e9efe5;color:#385842}.teacher-reply{border-top:1px solid #d5dfce;padding:12px 0}.teacher-prose{white-space:pre-wrap;font-size:18px;line-height:1.8}.teacher-simulation{background:#eff3ea;border:1px solid #d6dfd1;border-radius:12px;padding:16px;margin:18px 0}.teacher-simulation h4{font-size:21px;margin:0}.teacher-simulation>p:first-of-type{font-size:13px;color:#657a68}.teacher-simulation svg{display:block;width:100%;max-height:400px}.teacher-simulation svg text{font:13px system-ui;fill:#506655}.teacher-legend{display:flex;gap:20px;font-size:14px}.teacher-error{color:#a23931}.teacher-simulation details{font-size:15px}.teacher-simulation summary{cursor:pointer}.story-tutor .model-settings{font-size:16px}.game-tools{max-height:calc(100dvh - var(--speech-height) - 160px);overflow-y:auto;overflow-x:visible;padding:12px;margin:-12px;scrollbar-width:thin}.game-tools button{flex-shrink:0}
</style>
