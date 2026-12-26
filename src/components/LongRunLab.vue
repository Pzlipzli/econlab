<script setup>
import {ArrowRight} from '../pixelArrows.js'
import {longRunCases} from '../longRunComparisons.js'
import CaseComparison from './CaseComparison.vue'
import {t,displayText} from '../i18n.js'
import {ref,computed,watch,onBeforeUnmount,nextTick} from 'vue'
import {useExploration} from '../useExploration.js'
import {longRunExploration} from '../explorationAdapters.js'
import WorkbenchFrame from './WorkbenchFrame.vue'
import ParameterSlider from './ParameterSlider.vue'
import MathFormula from './MathFormula.vue'
import {incomeBase,incomeModel,laborBase,laborModel,chapterNotes} from '../longRunModels.js'
const props=defineProps({id:String,storyPreset:Object}),emit=defineEmits(['test','story'])
const income=props.id==='income',step=ref(props.storyPreset?.step??0),v=ref({...initial()}),month=ref(0),playing=ref(false),prediction=ref(''),revealed=ref(false),detail=ref(''),dialog=ref(null)
const designs=longRunCases[props.id]
const names=designs.map(x=>x.tab)
const design=computed(()=>designs[step.value])
function initial(){
 return props.storyPreset?.step===step.value?props.storyPreset.params:(props.id==='income'?incomeBase:laborBase)
}
function compareResult(params){
 const result=longRunExploration(income,step.value,{...params,__month:month.value})
 if(income){
  const m=incomeModel(params)
  if(step.value===0)result.metrics.push({label:t('人均产出','Output per worker'),value:m.Y/m.L})
  if(step.value===1)result.metrics=[
   {label:t('私人储蓄','Private saving'),value:m.privateSaving},
   {label:t('公共储蓄','Public saving'),value:m.publicSaving},...result.metrics]
 }else if(step.value<2){
  const m=laborModel(params,month.value)
  result.metrics.push({label:t('下月失业人数','Next month unemployed'),value:m.U+m.separations-m.hires})
  if(step.value===1)result.metrics.push({label:t('平均求职月数','Mean months to a job'),value:params.f>0?100/params.f:'∞'})
 }
 return result
}
function applyCase(params,keepMonth=false){
 stop()
 v.value={...params}
 if(!keepMonth)month.value=0
 prediction.value=''
 revealed.value=false
 exploration.compare('s0')
}
const matches=params=>Object.keys(params).every(k=>params[k]===v.value[k])
const m=computed(()=>income?incomeModel(v.value):laborModel(v.value,month.value)),baseline=income?incomeModel():laborModel(),fmt=n=>n===null?'无唯一值':Number(n.toFixed(2)).toLocaleString('zh-CN')
const param=(key,label,min,max,step=1,symbol=key)=>({key,label,min,max,step,symbol})
const controls=computed(()=>income?(step.value===0?[param('K','资本投入',60,160),param('L','劳动投入',60,160),param('A','技术水平',8,12,.1)]:[param('G','政府购买',100,300),param('T','税收',100,300),...(step.value===2?[param('I0','投资需求截距',320,420,10,'I₀')]:[])]):(step.value===2?[param('w','最低实际工资',0,9,.5,'w下限')]:[param('s','月离职率',0,10,.5,'s（%）'),param('f','月找工率',0,60,1,'f（%）'),param('U0','月初失业人数',0,300,10,'U₀')]))
function stop(){playing.value=false}
function reset(){applyCase(initial())}
function select(i){step.value=i;reset()}
function change(k,val){stop();v.value={...v.value,[k]:val};month.value=0;revealed.value=false}

const timer=setInterval(()=>{if(playing.value){if(month.value<60)month.value++;else stop()}},900)
onBeforeUnmount(()=>clearInterval(timer))
function advance(){stop();month.value=Math.min(60,month.value+1)}
watch(month,n=>{if(n===60)stop()})
async function open(which){stop();detail.value=which;await nextTick();dialog.value?.showModal()}
function close(){dialog.value?.close();detail.value=''}

const context=computed(()=>income?(step.value===0?'设备和工时已经排满。先看产能，再看谁获得收入。':step.value===1?'把同一份产出分给居民、公共用途和设备投资。': '原报价下的项目还做得成吗？看看储蓄与投资如何对上。'):(step.value===0?'这月录用了多少人？别忘记同时离开岗位的人。':step.value===1?'新稳态不是下一月。按月走一遍，看看距离如何缩小。':'把工资下限和实际成交工资分开；下限低于出清工资时不约束。'))
const question=computed(()=>income?(step.value===0?'只增加资本，劳动报酬和总产出会怎样变？':step.value===1?'政府多购买100时，哪一块会缩小？':'如果减税100，投资是否也会减少100？'):(step.value===0?'失业人数不变，是否意味着没有人换工作？':step.value===1?'找工率提高后，下月就能达到新稳态吗？':'最低工资从5降到4，实际工资会降到4吗？'))
const explanation=computed(()=>{const x=m.value;if(income){if(step.value===0)return `产出为${fmt(x.Y)}，劳动总报酬${fmt(x.laborIncome)}，资本总报酬${fmt(x.capitalIncome)}。保持其他投入不变时，增加资本的边际贡献递减；同时增加资本和劳动则体现规模报酬不变。这里的资本收入不是经济利润。`;if(step.value===1)return `居民消费${fmt(x.C)}、政府购买${fmt(x.G)}，剩余${fmt(x.S)}用于均衡投资。私人储蓄${fmt(x.privateSaving)}，公共储蓄${fmt(x.publicSaving)}，合计${fmt(x.S)}。财政赤字意味着公共储蓄为负，不等于国民储蓄必为负。`;return `国民储蓄${fmt(x.S)}与投资需求相等时，实际利率为${fmt(x.r)}%。相对基准，投资变化${fmt(x.I-baseline.I)}，产出仍为1000。I₀右移提高投资需求；在这里固定储蓄下，利率调整，均衡投资不增加。`}
if(step.value===2)return `出清工资为5、就业70。下限${fmt(x.w)}对应实际工资${fmt(x.wage)}，企业需求${fmt(x.demand)}、劳动供给${fmt(x.supply)}，差额${fmt(x.gap)}。这是独立竞争性局部市场，生产率不随工资变；效率工资、议价与政策福利需要更丰富的模型。`;return `第${month.value}月，失业${fmt(x.U)}、就业${fmt(x.E)}。按本月初人数，下一月预计离职${fmt(x.separations)}、录用${fmt(x.hires)}。${x.steady===null?'两个比率都为0：人数保持初值，没有唯一的稳态目标。':`若比率长期不变，失业趋向${fmt(x.steady)}人（${fmt(x.steady/10)}%）。`} 固定劳动力，不模拟退出求职；参数变化会从第0月重新计算。`})
const formula=computed(()=>income?(step.value===0?String.raw`Y=AK^{0.3}L^{0.7},\quad wL=0.7Y,\quad R K=0.3Y`:step.value===1?String.raw`S=(Y-T-C)+(T-G)=Y-C-G`:String.raw`S=I(r)=I_0-20r`):(step.value===2?String.raw`L_D=120-10w,\quad L_S=20+10w`:String.raw`U_{t+1}=U_t+s(L-U_t)-fU_t`))
const px=(v,min,max)=>65+(v-min)/(max-min)*500,py=(v,min,max)=>175-(v-min)/(max-min)*144
const productionPath=computed(()=>Array.from({length:51},(_,i)=>{const K=20+i*4,y=incomeModel({...v.value,K}).Y;return `${i?'L':'M'}${px(K,0,220)} ${py(y,0,2200)}`}).join(' '))
const trajectoryMax=computed(()=>Math.min(1000,Math.max(100,Math.ceil(Math.max(v.value.U0,m.value.steady||0)*1.15/50)*50)))
const path=computed(()=>laborModel(v.value,60).series.map((u,i)=>`${i?'L':'M'}${px(i,0,60)} ${py(u,0,trajectoryMax.value)}`).join(' '))
const incomeRows=computed(()=>[['消费 C',m.value.C,'#976321'],['投资 I',m.value.I,'#326e60'],['政府购买 G',m.value.G,'#596594']])
const docs={income:['同一期资源规划','假设封闭经济、价格灵活、K和L充分利用；消费C=100+0.6(Y−T)，投资I=I₀−20r。r使用实际利率百分点，允许为负；它不是原故事贷款合同的名义报价。','生产页只比较技术和要素投入，不将其参数带入财政页。后两页固定Y=1000。切换实验均回到共同基准；所有数值均为教学设计。'],labor:['月度名册与局部用工市场','固定L=1000。s和f由本月期初人数分别计算，下一月同时净额更新；曲线为确定性的期望路径，不是1000个随机个体。','稳态条件sE=fU。只有s+f>0时u*=s/(s+f)。工资页是另一个市场；工资下限低于5时不约束，高于5时按需求量雇佣。找工率变化的效果不是某项招聘政策的实证估计。']}
const exploration=useExploration({key:()=>props.id+':'+step.value,title:()=>names[step.value],controls:()=>controls.value,read:()=>({...v.value,__month:month.value}),initial:()=>({...income?incomeBase:laborBase,__month:0}),apply:p=>{stop();const {__month,...params}=p;v.value=params;month.value=__month;revealed.value=false},solve:p=>longRunExploration(income,step.value,p),context:()=>!income&&step.value<2?'第 '+month.value+' 月 · 条件预测':'独立试算'})
const chartComparison=computed(()=>{
 if(income||step.value===2)return undefined
 const params={...exploration.reference.params,__month:month.value}
 return {params,result:longRunExploration(false,step.value,params)}
})
</script>
<template><WorkbenchFrame :chart-comparison="chartComparison" speaker="Emily Davis" :dialogue="context" class="long-run-lab">
<template #steps><div class="lab-steps"><nav aria-label="章内实验"><button v-for="(name,i) in names" :key="name" :aria-current="step===i?'step':undefined" @click="select(i)">{{i+1}} · {{name}}</button></nav></div></template>
<template #chart><section class="lab-main-chart"><header class="lr-chart-title"><strong>{{names[step]}}</strong><span>{{income?'实际产出指数／期':step===2?'局部市场 · 独立样本':'固定劳动力 1000 人'}}</span></header>
<CaseComparison :config="{kind:id,name:names[step],controls:controls.map(c=>({...c,value:design.plans[0].params[c.key]}))}" :values="v" :design="design" :story="storyPreset" :solve="compareResult" :period="!income&&step<2?month:undefined" @opening="stop" @apply="applyCase($event,true)"/>
<div class="lr-visual">
<template v-if="income&&step===0"><div class="lr-metrics"><div><small>总产出 Y</small><strong>{{fmt(m.Y)}}</strong></div><div><small>劳动收入 70%</small><strong>{{fmt(m.laborIncome)}}</strong></div><div><small>资本收入 30%</small><strong>{{fmt(m.capitalIncome)}}</strong></div></div><svg viewBox="0 0 620 220" role="img" aria-label="固定劳动与技术时的资本和产出关系"><path d="M65 31V175H565" class="lr-axis"/><text x="15" y="23">产出 Y</text><text x="570" y="216" text-anchor="end">资本 K →</text><path :d="productionPath" class="lr-line"/><circle :cx="px(m.K,0,220)" :cy="py(m.Y,0,2200)" r="7" fill="#a4743b"/><text v-for="k in [0,100,200]" :key="k" :x="px(k,0,220)" y="195" text-anchor="middle">{{k}}</text><text v-for="y in [0,1000,2000]" :key="y" x="57" :y="py(y,0,2200)+5" text-anchor="end">{{y}}</text></svg></template>
<template v-else-if="income&&step===1"><div class="lr-big"><small>同一份产出</small><strong>1000</strong><span>消费 + 投资 + 政府购买</span></div><div class="lr-uses" aria-hidden="true">
 <strong v-for="[label,value,color] in incomeRows" :key="label" :style="{width:value/10+'%',background:color}">{{fmt(value)}}</strong>
</div><div class="lr-legend"><span v-for="row in incomeRows" :key="row[0]"><i :style="{background:row[2]}"/>{{row[0]}} {{fmt(row[1])}}</span></div><div class="lr-metrics"><div><small>私人储蓄</small><strong>{{fmt(m.privateSaving)}}</strong></div><div><small>公共储蓄</small><strong>{{fmt(m.publicSaving)}}</strong></div><div><small>国民储蓄 S</small><strong>{{fmt(m.S)}}</strong></div></div></template>
<template v-else-if="income"><div class="lr-metrics"><div><small>国民储蓄 = 投资</small><strong>{{fmt(m.S)}}</strong></div><div><small>实际利率 r</small><strong>{{fmt(m.r)}}%</strong></div><div><small>基准 I / r</small><strong>220 / 5%</strong></div></div><svg viewBox="0 0 620 220" role="img" aria-label="国民储蓄与投资需求决定实际利率"><path d="M65 31V175H565" class="lr-axis"/><text x="10" y="23">r（%）</text><text x="570" y="216" text-anchor="end">储蓄 / 投资 →</text><path :d="`M${px(220,0,500)} 31V175 M${px(420,0,500)} 175L${px(0,0,500)} ${py(16,-5,20)}`" class="lr-baseline"/><path :d="`M${px(m.S,0,500)} 31V175`" class="lr-line"/><path :d="`M${px(Math.min(500,m.I0+100),0,500)} ${py((m.I0-Math.min(500,m.I0+100))/20,-5,20)}L${px(Math.max(0,m.I0-400),0,500)} ${py(Math.min(20,m.I0/20),-5,20)}`" class="lr-investment"/><circle :cx="px(m.S,0,500)" :cy="py(m.r,-5,20)" r="7" fill="#294f40"/><text :x="px(m.S,0,500)+8" y="50">S</text><text x="525" y="132">I(r)</text><text v-for="x in [0,220,500]" :key="x" :x="px(x,0,500)" y="195" text-anchor="middle">{{x}}</text><text v-for="r in [-5,0,5,10,20]" :key="r" x="57" :y="py(r,-5,20)+4" text-anchor="end">{{r}}</text></svg><p class="lr-caption">虚线为共同基准；横轴是实际资源流量。利率用百分点，负实际利率不被截成零。</p></template>
<template v-else-if="step===0"><div class="lr-flow" :class="{animating:playing}"><div class="lr-pop employed"><small>就业 E</small><strong>{{fmt(m.E)}}</strong><div class="lr-dots"><i v-for="n in 50" :key="n" :class="{lit:n<=Math.round(m.E/20)}"/></div></div><div class="lr-arrows"><span>离职 {{fmt(m.separations)}} →</span><b class="moving-dot"/><span>← 录用 {{fmt(m.hires)}}</span></div><div class="lr-pop unemployed"><small>失业 U</small><strong>{{fmt(m.U)}}</strong><div class="lr-dots"><i v-for="n in 50" :key="n" :class="{lit:n<=Math.round(m.U/20)}"/></div></div></div><p class="lr-caption">每个亮点约20人，精确期望人数见上方；箭头是下一月流量，两组同时计算。</p><div class="lr-steady">长期失业：<strong>{{m.steady===null?'无唯一稳态':fmt(m.steady)+' 人 · '+fmt(m.steady/10)+'%'}}</strong></div></template>
<template v-else-if="step===1"><div class="lr-metrics"><div><small>第 {{month}} 月失业</small><strong>{{fmt(m.U)}} 人</strong></div><div><small>新稳态</small><strong>{{fmt(m.steady)}}</strong></div></div><svg viewBox="0 0 620 220" role="img" aria-label="60个月失业人数的期望调整路径"><path d="M65 31V175H565" class="lr-axis"/><text x="10" y="23">失业人数</text><text x="570" y="216" text-anchor="end">月份 →</text><path v-if="m.steady!==null" :d="`M65 ${py(m.steady,0,trajectoryMax)}H565`" class="lr-baseline"/><path :d="path" class="lr-line"/><circle :cx="px(month,0,60)" :cy="py(m.U,0,trajectoryMax)" r="7" fill="#b38446"/><text v-for="x in [0,12,24,36,48,60]" :key="x" :x="px(x,0,60)" y="195" text-anchor="middle">{{x}}</text><text v-for="u in [0,trajectoryMax/2,trajectoryMax]" :key="u" x="57" :y="py(u,0,trajectoryMax)+5" text-anchor="end">{{u}}</text></svg><p class="lr-caption">实线为整条条件预测路径，圆点为播放月份；虚线是新稳态，不是第一月结果。纵轴按本组条件缩放。</p></template>
<template v-else><div class="lr-metrics"><div><small>实际工资</small><strong>{{fmt(m.wage)}}</strong></div><div><small>企业需求 / 求职供给</small><strong>{{fmt(m.demand)}} / {{fmt(m.supply)}}</strong></div><div><small>岗位缺口</small><strong>{{fmt(m.gap)}}</strong></div></div><svg viewBox="0 0 620 220" role="img" aria-label="工资下限与岗位配给"><path d="M65 31V175H565" class="lr-axis"/><text x="10" y="23">实际工资</text><text x="570" y="216" text-anchor="end">人数 →</text><path :d="`M${px(20,0,140)} ${py(0,0,10)}L${px(120,0,140)} ${py(10,0,10)}`" class="lr-line"/><path :d="`M${px(120,0,140)} ${py(0,0,10)}L${px(20,0,140)} ${py(10,0,10)}`" class="lr-investment"/><path :d="`M65 ${py(m.w,0,10)}H565`" class="lr-baseline"/><path :d="`M${px(m.demand,0,140)} ${py(m.wage,0,10)}H${px(m.supply,0,140)}`" stroke="#b95c43" stroke-width="7"/><circle :cx="px(70,0,140)" :cy="py(5,0,10)" r="6" fill="#294f40"/><text x="510" y="49">供给</text><text x="510" y="157">需求</text><text v-for="x in [0,50,70,90,140]" :key="x" :x="px(x,0,140)" y="195" text-anchor="middle">{{x}}</text><text v-for="w in [0,5,7,10]" :key="w" x="57" :y="py(w,0,10)+5" text-anchor="end">{{w}}</text></svg><p class="lr-caption">虚线为工资下限；红段为供需缺口。低于5的下限不约束，实际工资仍为5。</p></template>
</div><div v-if="!income&&step<2" class="lr-playback"><button @click="playing=!playing" :disabled="month>=60">{{playing?'暂停':'播放逐月变化'}}</button><button @click="advance" :disabled="month>=60">下一月</button><button @click="stop();month=0">回到第0月</button><output>第 {{month}} / 60 月</output></div><MathFormula :tex="formula"/></section></template>
<template #parameters><section class="lab-parameters"><header><strong>改变条件，观察结果</strong><button @click="reset">重置</button></header><div class="lab-slider-grid"><ParameterSlider v-for="p in controls" :key="p.key" :param="p" :label="p.label" :value="v[p.key]" @change="change(p.key,$event)"/></div><div class="lab-presets"><button v-for="plan in design.plans" :key="plan.label" class="case-apply" :aria-pressed="matches(plan.params)" @click="applyCase(plan.params)">{{displayText(plan.label)}}</button></div></section></template>
<template #chat><section class="lab-chat lr-prediction"><label for="lr-prediction">先预测，再核对</label><p>{{question}}</p><div><textarea id="lr-prediction" v-model="prediction" placeholder="写下你的预测与理由（仅保留在本页）"/><button @click="revealed=!revealed">{{revealed?'收起解析':'核对机制'}}</button></div></section></template>
<template #explanation><section class="lab-explanation"><header><h2>当前结果怎样产生？</h2></header><div class="lab-explanation-text"><p>{{revealed?explanation:'拖动左侧参数或选择预设，先观察图和数字，再点击“核对机制”查看当前条件下的解释。'}}</p></div><div class="lab-derivation"><MathFormula v-if="income" :tex="step===0?'MPL=0.7Y/L,\\quad MPK=0.3Y/K':'C=100+0.6(Y-T),\\quad Y=C+I+G'"/><MathFormula v-else :tex="step===2?'w^*=5,\\quad L^*=70':'s+f>0:\\quad u^*=s/(s+f)'"/><p class="lab-scope">{{income?(step===0?'本页只改变生产能力；下一实验回到共同基准。':'保持Y=1000，封闭经济与充分就业；不是短期IS–LM。'):(step===2?'独立市场，生产率固定；不推断真实政策的全部效果。':'月度比率；固定劳动力，参数改变会从第0月重算。')}}</p></div></section></template>
<template #resources><div class="lab-resources"><button @click="emit('story')">返回故事</button><button @click="open('资料')">原始设定</button><button @click="open('教材')">教材与边界</button><button @click="open('机制')">机制推导</button></div></template>
<template #test><button class="lab-test-button" @click="stop();emit('test')">进入本章练习 · 5题 <ArrowRight :size="16"/></button></template>
<dialog ref="dialog" class="lab-detail" @cancel.prevent="close"><header><h2>{{detail}}</h2><button @click="close" aria-label="关闭资料">关闭</button></header><div class="lab-detail-body" tabindex="0"><template v-if="detail==='玩法'"><p>左边选择实验、拖动参数，或使用共同基准和对照方案。右边写预测，再核对计算机制。</p><p>每个实验从共同基准开始；第七章可播放逐月变化、单步前进或回到第0月。返回故事会保留本次角色任务进度。</p></template><template v-else-if="detail==='资料'"><h3>{{docs[id][0]}}</h3><p>{{docs[id][1]}}</p><p>{{docs[id][2]}}</p></template><template v-else-if="detail==='教材'"><p>{{chapterNotes[id]}}</p><p v-if="income">第2章问“如何测量”；本章问“什么决定产出、分配和使用”。不把会计恒等式单独当成因果结论。</p><p v-else>搜寻摩擦、工资下限、工会议价和效率工资提供不同解释。本模块聚焦§7-1—7-3；本章后续关于失业持续时间与群体差异的经验讨论，不能由这张总量图代替。</p></template><template v-else><MathFormula :tex="formula"/><p>{{explanation}}</p><p v-if="!income&&step<2">令下一月失业与本月相同：s(L−U)=fU，整理为(s+f)U=sL。仅在s+f大于零时可除以它求出唯一稳态。</p><p v-if="income&&step===2">储蓄不随r变化，所以图上是竖线；投资需求随r升高而下降。均衡r=(I₀−S)/20。政府购买挤出投资的结论还依赖Y与消费条件保持不变。</p></template></div></dialog>
</WorkbenchFrame></template>
<style>
.long-run-lab .lab-presets .case-apply{transition:none!important}
.long-run-lab .lab-presets .case-apply[aria-pressed=true]{background:#335b43!important;color:#fffcef!important;border-color:#335b43!important}

.long-run-lab .lr-chart-title{display:flex;justify-content:space-between;gap:12px;align-items:center}.lr-chart-title span,.lr-caption{font-size:12px;color:#71806b}.lr-visual{min-height:290px;display:flex;flex-direction:column;justify-content:center;flex:1;min-width:0}.lr-visual svg{display:block;width:100%;max-height:300px;min-height:160px;flex:1;overflow:visible}.lr-visual svg text{font-size:14px;font-family:inherit}.lr-axis{fill:none;stroke:#a7b1a1;stroke-width:1.5}.lr-line{fill:none;stroke:#428b78;stroke-width:3}.lr-investment{fill:none;stroke:#bc8b4d;stroke-width:3}.lr-baseline{fill:none;stroke:#a4aaa0;stroke-dasharray:5 5;stroke-width:2}.lr-metrics{display:flex;justify-content:space-around;gap:10px;margin:10px 0}.lr-metrics>div{display:flex;flex-direction:column;gap:3px}.lr-metrics small{font-size:12px;color:#7b846e}.lr-metrics strong{font-size:clamp(17px,2vw,25px);color:#315d4b;font-variant-numeric:tabular-nums}.lr-big{display:flex;flex-direction:column;align-items:center;gap:5px;margin:15px}.lr-big strong{font-size:48px;color:#315d4b}.lr-big small,.lr-big span{font-size:14px;color:#7b846e}.lr-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;font-size:14px}.lr-legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px}.lr-playback{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0}.lr-playback output{font-size:12px;margin-left:auto}.lr-flow{display:flex;align-items:center;gap:12px;min-height:240px}.lr-pop{width:37%;padding:20px 12px;border-radius:14px;background:#e4eee2;border:1px solid #c1d1b6;display:flex;flex-direction:column;align-items:center;gap:12px}.lr-pop.unemployed{background:#f3e8d5;border-color:#d8c6a8}.lr-pop>strong{font-size:30px;font-variant-numeric:tabular-nums}.lr-pop small{font-size:16px}.lr-dots{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;width:100%}.lr-dots i{aspect-ratio:1;background:#cfd7c9;border-radius:50%}.lr-dots .lit{background:#4d8974}.unemployed .lit{background:#ba8847}.lr-arrows{flex:1;display:flex;flex-direction:column;gap:15px;font-size:12px;position:relative;text-align:center}.moving-dot{width:7px;height:7px;background:#50816b;border-radius:50%;display:none}.animating .moving-dot{display:block;animation:lr-transfer .9s linear infinite}@keyframes lr-transfer{from{transform:translateX(0)}to{transform:translateX(70px)}}.lr-steady{text-align:center;padding:10px;background:#f0f2e7;border-radius:8px;font-size:16px}.long-run-lab .lr-prediction p{font-size:14px;margin:5px 0 8px}.long-run-lab .lab-explanation-text p{margin:6px 0;font-size:16px;line-height:1.8}.long-run-lab .lab-scope{font-size:12px;line-height:1.6}.long-run-lab .lab-main-chart{display:flex;flex-direction:column;min-width:0}.long-run-lab .lab-presets{flex-wrap:wrap}.long-run-lab .lab-chat textarea{font-size:15px}.long-run-lab .lab-derivation .math-formula{font-size:16px}
@media(min-width:1000px) and (min-height:740px){.compact-islm-lab .long-run-lab .lr-visual{min-height:0;overflow:auto}.compact-islm-lab .long-run-lab .lab-main-chart{min-height:300px}.compact-islm-lab .long-run-lab .lr-visual svg{min-height:140px}.compact-islm-lab .long-run-lab .lr-flow{min-height:200px}.compact-islm-lab .long-run-lab .lab-explanation-text{overflow:auto;min-height:65px}}
@media(max-width:700px){.long-run-lab .lab-slider-grid{grid-template-columns:1fr}.lr-visual{min-height:280px}.lr-flow{gap:6px}.lr-pop{padding:12px 7px;gap:10px}.lr-pop>strong{font-size:25px}.lr-dots{grid-template-columns:repeat(5,1fr);gap:3px}.lr-chart-title{flex-wrap:wrap}.lr-metrics{flex-wrap:wrap}.lr-metrics strong{font-size:19px}.lr-arrows{font-size:11px}.long-run-lab .lab-presets button{flex:auto}.lr-visual svg{min-height:155px}.long-run-lab .lab-steps nav{flex-basis:100%}}
@media(prefers-reduced-motion:reduce){.animating .moving-dot{animation:none}}
/* Fit both 50-dot populations above the month controls on the fixed stage. */
.learning-module .long-run-lab .fixed-workbench .lr-flow{min-height:0;flex:1 0 auto}
.learning-module .long-run-lab .fixed-workbench .lr-pop{padding:8px 12px;gap:4px;display:grid;grid-template-columns:auto auto;align-items:center;justify-content:center;column-gap:16px}
.learning-module .long-run-lab .fixed-workbench .lr-pop>small{text-align:right}
.learning-module .long-run-lab .fixed-workbench .lr-pop>strong{font-size:22px}
.learning-module .long-run-lab .fixed-workbench .lr-dots{grid-column:1/-1;grid-template-columns:repeat(10,14px);gap:4px;justify-content:center}
.learning-module .long-run-lab .fixed-workbench .lr-caption{font-size:14px;line-height:1.4;margin:5px 0}
.learning-module .long-run-lab .fixed-workbench .lr-steady{padding:6px}
.long-run-lab .lr-uses{display:flex;width:90%;margin:10px auto 14px}
.long-run-lab .lr-uses strong{font-size:20px;line-height:48px;text-align:center;color:#fffdf4}
.long-run-lab .lr-big{margin:4px;gap:0}
.long-run-lab .lr-big strong{line-height:1.15;font-size:36px}
.long-run-lab .lr-visual svg text{font-size:17px;fill:#203e36}
.long-run-lab .lr-metrics{margin:4px 0;gap:12px}
.long-run-lab .lr-metrics>div{flex-direction:row;gap:9px;align-items:center}
.long-run-lab .lr-metrics small{font-size:15px;color:#486450}
.long-run-lab .lr-visual .lr-metrics strong{font-size:21px}
</style>
