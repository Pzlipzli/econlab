<script setup>
import MacroComparison from './MacroComparison.vue'
import MacroPlans from './MacroPlans.vue'
import {ArrowRight} from '../pixelArrows.js'
import {ref,computed,onBeforeUnmount,nextTick} from 'vue'
import SolowComparison from './SolowComparison.vue'
import {townBase,solowCases,hiringPlan,populationReference} from '../solowComparison.js'
import {t} from '../i18n.js'
import {useExploration} from '../useExploration.js'
import {growthExploration} from '../explorationAdapters.js'
import WorkbenchFrame from './WorkbenchFrame.vue'
import ParameterSlider from './ParameterSlider.vue'
import MathFormula from './MathFormula.vue'
import {growthBase,growthModel,researchModel,growthAccounting,growthNotes} from '../growthModels.js'
const props=defineProps({id:String,storyPreset:Object}),emit=defineEmits(['test','story']),tech=props.id==='technology'
const step=ref(props.storyPreset?.step??0),year=ref(0),playing=ref(false),prediction=ref(''),revealed=ref(false),detail=ref(''),dialog=ref(null),referenceSaving=ref(tech?20:step.value===0?30:20),neighborSaving=ref(null),claim=ref(''),claimResult=ref(false)
const initial=()=>({...growthBase,...tech?{s:30,g:2,k0:6.25}:step.value===0?townBase:step.value===2?hiringPlan:{s:50}})
const startup=()=>tech?{}:step.value===(props.storyPreset?.step??0)?(props.storyPreset?.params??solowCases.saving):{}
const v=ref({...initial(),...startup()}),names=tech?['技术与口径','两镇对照','研发权衡','增长证据']:['投资与折旧','黄金律与消费','人口增长']
const research=computed(()=>tech&&step.value===2),evidence=computed(()=>tech&&step.value===3),m=computed(()=>research.value?researchModel(v.value,year.value):growthModel(v.value,year.value)),acct=computed(()=>growthAccounting(v.value)),fmt=x=>x===null?'无有限稳态':Number(x.toFixed(2)).toLocaleString('zh-CN')
const hiring=computed(()=>!tech&&step.value===2)
const reference=computed(()=>hiring.value?populationReference(v.value):{...v.value,s:referenceSaving.value,n:0})
// The dashed line compares both economies in the selected year, even when
// the saved exploration reference is the opening year.
const solowReference=computed(()=>step.value===0?townBase:reference.value)
const comparisonParams=computed(()=>research.value?{...v.value,u:10}:!tech?solowReference.value:
 step.value===1?{...v.value,k0:1,s:neighborSaving.value??v.value.s}:{...v.value,g:0})
const baseSeries=computed(()=>(research.value?researchModel:growthModel)(comparisonParams.value,80).series)
const chartComparison=computed(()=>{
 if(evidence.value)return undefined
 const params={...comparisonParams.value,__year:year.value}
 return {params,result:growthExploration(tech,step.value,params)}
})
const series=computed(()=>research.value?researchModel(v.value,80).series:growthModel(v.value,80).series)
const metric=computed(()=>tech&&step.value===1?'k':!tech&&step.value===1?'c':'perWorker')
const yLabel=computed(()=>metric.value==='k'?'资本／有效劳动':metric.value==='c'?'消费／劳动者':'产出／劳动者')
const yMax=computed(()=>Math.max(1,Math.ceil(Math.max(...series.value.map(r=>r[metric.value]),...baseSeries.value.map(r=>r[metric.value]))*1.15)))
const x=t=>55+t/80*500,y=z=>255-z/yMax.value*215,path=rows=>rows.map((r,i)=>`${i?'L':'M'}${x(r.t)} ${y(r[metric.value])}`).join(' ')
const now=computed(()=>series.value[year.value]),then=computed(()=>baseSeries.value[year.value]),comparison=computed(()=>tech?(step.value===1?`邻镇：k₀=1，s=${neighborSaving.value??v.value.s}%`:research.value?'对照：研发劳动10%':'对照：技术不进步（g=0）'):`对照：s=${reference.value.s}%，n=0；其余条件相同`)
const param=(key,label,min,max,increment=1)=>({key,label,min,max,step:increment,symbol:key==='k0'?'k₀':key})
const controls=computed(()=>evidence.value?[param('gy','产出增长率（%）',-5,10,.5),param('gk','资本增长率（%）',-5,10,.5),param('gl','劳动增长率（%）',-5,5,.5)]:research.value?[param('u','研发劳动占比（%）',0,60,5),param('beta','研发效率 β（%）',0,40,5),param('s','储蓄率（%）',5,80,5)]:tech?[param('g','效率增长率（%）',0,5,.5),param('s','储蓄率（%）',5,80,5),param('k0','初始有效劳动人均资本',1,16,.25)]:[param('s','储蓄率（%）',0,90,5),param('delta','年折旧率（%）',5,20,1),...(step.value===2?[param('n','劳动人口年增长（%）',0,5,.5)]:[param('k0','初始人均资本',1,64,1)])])
function stop(){playing.value=false}
function reset(){stop();v.value={...initial(),...startup()};year.value=0;neighborSaving.value=null;referenceSaving.value=!tech&&step.value===0?30:20;revealed.value=false;prediction.value='';claim.value='';claimResult.value=false}
function sample(which){reset();v.value={...initial(),...solowCases[which]}}
function jumpYear(n){stop();year.value=n}
function select(i){step.value=i;reset();if(tech&&props.storyPreset?.step===i)applyPlan(props.storyPreset.params)}
const planValues=computed(()=>step.value===1?{...v.value,__neighbor:neighborSaving.value??-1}:v.value)
function applyPlan(p,keepYear=false){
 const {__neighbor,...params}=p,selected=year.value
 reset()
 v.value=params
 neighborSaving.value=__neighbor>0?__neighbor:null
 if(keepYear)year.value=selected
 exploration.compare('s0')
}
function change(key,val){stop();year.value=0;v.value={...v.value,[key]:val};revealed.value=false}
function preset(kind){reset();if(step.value===1){v.value={...v.value,s:50,k0:kind==='main'?4:64};referenceSaving.value=kind==='main'?20:80}else if(step.value===2){v.value.n=kind==='main'?2:5}else v.value.s=kind==='main'?30:0}
const presetNames=computed(()=>tech?(evidence.value?['换一组数据','负残差']:step.value===1?['不同起点','邻镇储蓄20%']:research.value?['研发劳动20%','不投入研发']:['效率年增4%','没有技术进步']):(step.value===1?['资本不足 → 黄金律','过度积累 → 黄金律']:step.value===2?['人口年增2%','人口年增5%']:['储蓄提高到30%','停止投资']))
const timer=setInterval(()=>{if(playing.value){year.value=Math.min(80,year.value+1);if(year.value===80)stop()}},650)
onBeforeUnmount(()=>clearInterval(timer))
async function open(name){stop();detail.value=name;await nextTick();dialog.value?.showModal()}
function close(){dialog.value?.close();detail.value=''}

const speaker=computed(()=>tech?'Eric':'Olivia Green')
const dialogue=computed(()=>tech?(evidence.value?'我把核算贡献和因果结论分开报告。残差不是“我的发明成果”的同义词。':research.value?'调更多人去研发，今天生产的人就少了。未来收益要看知识增长条件。':step.value===1?'两镇的起点可以不同。要比较终点，先核对储蓄和技术条件。':'别把“每单位有效劳动”与“每位劳动者”的产出写在同一栏。'):(step.value===1?'设备不是越多越好。我要同时看今天的消费和未来能维持的消费。':step.value===2?'资本总量增加了，也要看看劳动人数是否增加得更快。':'储蓄、折旧和设备损失，哪些改变增长路径，哪些改变长期产出？'))
const question=computed(()=>tech?(evidence.value?'正的TFP残差是否证明补贴造成了创新？':research.value?'多投入研发，人均产出会立即增加吗？':step.value===1?'只要起点落后，就一定追上邻镇吗？':'有效劳动口径不变，人均生活水平还能提高吗？'):(step.value===1?'从资本过多与资本不足出发，转向黄金律的当期代价一样吗？':step.value===2?'更多劳动者加入后，总资本增长是否足够？':'提高储蓄率之后，今天的消费和明年的资本各怎么变？'))
const formula=computed(()=>evidence.value?String.raw`g_Y\approx0.3g_K+0.7g_L+g_{TFP}`:research.value?String.raw`Y=\sqrt{K(1-u)LE},\quad g(u)=\beta u`:String.raw`k_{t+1}=\frac{(1-\delta)k_t+s\sqrt{k_t}}{(1+n)(1+g)}`)
const secondaryFormula=computed(()=>evidence.value?String.raw`g_{TFP}\approx g_Y-0.3g_K-0.7g_L`:research.value?String.raw`E_{t+1}=(1+\beta u)E_t`:tech?String.raw`Y/L=E\sqrt{k},\quad k=K/(LE)`:String.raw`c=(1-s)\sqrt{k},\quad i=s\sqrt{k}`)
const explanation=computed(()=>{const z=m.value;if(evidence.value)return `资本贡献${fmt(acct.value.capital)}、劳动贡献${fmt(acct.value.labor)}，剩余${fmt(acct.value.residual)}个百分点。这里是近似增长核算；利用率、测量误差和遗漏因素也可能进入残差。`;if(research.value)return `第${year.value}年，研发占用${v.value.u}%劳动，生产占${100-v.value.u}%。人均产出${fmt(z.perWorker)}，人均消费${fmt(z.c)}；假设的知识年增率${fmt(z.g*100)}%。β固定是教学条件，不代表已测得研发回报或最优研发比例。`;if(tech&&step.value===1)return `本镇稳态有效劳动人均资本${fmt(z.steady)}；邻镇为${fmt(growthModel({...v.value,s:neighborSaving.value??v.value.s}).steady)}。条件相同才能比较共同目标；两条路径使用同一纵轴。即使接近共同稳态，也不能由此保证真实国家无条件收敛。`;if(tech)return `第${year.value}年：E=${fmt(z.E)}，k=${fmt(z.k)}，每单位有效劳动产出${fmt(z.y)}，每位劳动者产出${fmt(z.perWorker)}。平衡增长时k与y不变，人均产出按g增长。提高储蓄不会改变这里外生给定的g。`;if(step.value===1)return `当前人均消费${fmt(z.c)}；该储蓄率的稳态消费${fmt(z.steadyC)}。当前条件的黄金律资本${fmt(z.golden)}、黄金律稳态消费${fmt(z.goldenC)}，对应s=50%。从资本不足出发需先牺牲消费；过度积累时减少储蓄则可立即增加消费。`;return `当期人均资本${fmt(z.k)}，产出${fmt(z.perWorker)}，投资${fmt(z.investment)}。折旧损失${fmt(v.value.delta/100*z.k)}，维持人均资本所需投资${fmt(z.replacement)}。${step.value===2?'人口增长需要把资本分给新增劳动者。':''}稳态资本${fmt(z.steady)}；第80年只是路径上的一点，并非自动等于稳态。`})
const claims=[{id:'association',title:'相关性记录',body:'得到补贴的企业平均增长更快；补贴由评审优先给技术基础较好的企业。',answer:'证据不足以识别因果',why:'企业不是随机入选，已有技术基础会同时影响补贴和增长。'}, {id:'residual',title:'增长核算记录',body:'总产出增长减去资本与劳动的加权贡献，得到正的TFP残差。',answer:'证据不足以识别因果',why:'这是核算分解，不会自动排除测量误差、利用率或遗漏投入。'}, {id:'trial',title:'试验设计记录',body:'先随机分配研发支持，再比较可比组的变化，并追踪外溢、退出与实施情况。',answer:'提供更可信的因果识别设计',why:'随机分配增强可比性；仍须核查执行、外溢和样本范围，不能保证所有地区复制效果。'}]
const evidenceCard=ref(0),card=computed(()=>claims[evidenceCard.value])
const exploration=useExploration({key:()=>props.id+':'+step.value,title:()=>names[step.value],controls:()=>controls.value,read:()=>({...v.value,__year:year.value,__reference:hiring.value?v.value.s:referenceSaving.value,__neighbor:neighborSaving.value??-1}),initial:()=>({...initial(),__year:0,__reference:hiring.value?hiringPlan.s:!tech&&step.value===0?30:20,__neighbor:-1}),apply:p=>{stop();const {__year,__reference,__neighbor,...params}=p;v.value=params;year.value=__year;referenceSaving.value=__reference;neighborSaving.value=__neighbor===-1?null:__neighbor;revealed.value=false},solve:p=>growthExploration(tech,step.value,p),context:()=>evidence.value?'增长核算':'第 '+year.value+' 年 · 条件预测'})
if(tech&&props.storyPreset)applyPlan(props.storyPreset.params)
</script>
<template><WorkbenchFrame :chart-comparison="chartComparison" :speaker="speaker" :dialogue="dialogue" class="growth-lab">
<template #steps><div class="lab-steps"><nav aria-label="章内实验"><button v-for="(name,i) in names" :key="name" :aria-current="step===i?'step':undefined" @click="select(i)">{{i+1}} · {{name}}</button></nav></div></template>
<template #chart>
<SolowComparison v-if="!tech" :key="step" :step="step" :reference="solowReference" :params="v" :year="year" :playing="playing" @year="jumpYear" @play="playing=!playing"/>
<section v-else class="lab-main-chart growth-chart"><header><strong>{{names[step]}}</strong><small>{{evidence?'年增长贡献 · 百分点':'实际资源指数 · 一步一年'}}</small></header>
<MacroComparison :id="id" :step="step" :values="planValues" :controls="controls" :period="year" :story="storyPreset" @opening="stop" @apply="applyPlan($event,true)"/>
<template v-if="!evidence"><div class="growth-stats"><div><small>第 {{year}} 年 · {{yLabel}}</small><strong>{{fmt(now[metric])}}</strong></div><div><small>{{research?'知识年增长率':tech?'每位劳动者消费':'人均资本'}}</small><strong>{{research?fmt(m.g*100)+'%':fmt(tech?m.c:m.k)}}</strong></div><div><small>{{research?'生产劳动比例':tech?'效率 E':'稳态人均资本'}}</small><strong>{{research?(100-v.u)+'%':tech?fmt(m.E):fmt(m.steady)}}</strong></div></div>
<div class="growth-plot"><svg viewBox="0 0 620 305" role="img" :aria-label="yLabel+'的80年路径对照'"><path d="M55 35V255H555" fill="none" stroke="#9cae9a"/><path :d="path(baseSeries)" class="growth-base"/><path :d="path(series)" class="growth-line"/><circle :cx="x(year)" :cy="y(now[metric])" r="7" fill="#b28649"/><circle :cx="x(year)" :cy="y(then[metric])" r="5" fill="#a2aa9e"/><text x="55" y="22">{{yLabel}}</text><text x="530" y="298">年 →</text><text v-for="t in [0,20,40,60,80]" :key="t" :x="x(t)" y="277" text-anchor="middle">{{t}}</text><text v-for="a in [0,yMax/2,yMax]" :key="a" x="47" :y="y(a)+5" text-anchor="end">{{fmt(a)}}</text></svg></div>
<p class="growth-legend">━━ 当前方案　┄┄ {{comparison}}</p><p class="growth-note">圆点为当前年份；两方案同轴，参数变化时纵轴共同缩放。曲线是条件预测，不是观测数据。</p>
<div class="growth-controls"><button :disabled="year===80" @click="playing=!playing">{{playing?'暂停':'播放年份'}}</button><button :disabled="year===80" @click="stop();year++">下一年</button><button @click="stop();year=0">回到第0年</button><label>年份 <input type="range" min="0" max="80" :value="year" aria-label="年份" @input="stop();year=+$event.target.value"/></label></div>
<div class="growth-allocation" v-if="!research"><span :style="{flex:1-v.s/100}">消费 {{fmt(m.c)}}</span><span :style="{flex:Math.max(.01,v.s/100)}">投资 {{fmt(m.I/m.L)}}</span></div><p v-if="!research" class="growth-note">当期产出分配（每位劳动者）：消费＋投资＝{{fmt(m.perWorker)}}；折旧从资本存量扣除，不再从消费重复扣。</p>
</template>
<template v-else><div class="growth-stats"><div><small>资本贡献</small><strong>{{fmt(acct.capital)}}</strong></div><div><small>劳动贡献</small><strong>{{fmt(acct.labor)}}</strong></div><div><small>TFP残差</small><strong>{{fmt(acct.residual)}}</strong></div></div><section class="growth-evidence"><h3>这份证据能说明什么？</h3><nav><button v-for="(c,i) in claims" :key="c.id" :aria-pressed="evidenceCard===i" @click="evidenceCard=i;claim='';claimResult=false">{{c.title}}</button></nav><p>{{card.body}}</p><label for="evidence-claim">判断证据强度</label><select id="evidence-claim" v-model="claim" @change="claimResult=false"><option value="" disabled>选择结论</option><option>证据不足以识别因果</option><option>提供更可信的因果识别设计</option><option>已经证明任何地方都能复制效果</option></select><button :disabled="!claim" @click="claimResult=true">核对证据判断</button><p v-if="claimResult" role="status">{{claim===card.answer?'判断正确。':'需要修正。'}}{{card.why}}</p></section><p class="growth-note">前三个增长数字可在下方修改。证据卡为教学情境，不是现实研究报告。</p></template>
<MathFormula :tex="formula"/></section></template>
<template #parameters><section class="lab-parameters"><header><strong>改变条件</strong><button @click="reset">重置</button></header><div class="lab-slider-grid"><ParameterSlider v-for="p in controls" :key="p.key" :param="p" :label="p.label" :value="v[p.key]" @change="change(p.key,$event)"/></div><MacroPlans v-if="tech" :id="id" :step="step" :values="planValues" @apply="applyPlan"/><div v-else-if="step===0" class="lab-presets">
<button @click="sample('base')">{{t('原方案','Original')}}</button>
<button @click="sample('saving')">{{t('储蓄率升至 50%','Save 50%')}}</button>
<button @click="sample('loss')">{{t('一次损失设备','One-time loss')}}</button>
<button @click="sample('wear')">{{t('折旧率升至 10%','Wear at 10%')}}</button>
</div><div v-else class="lab-presets"><button @click="reset">{{hiring?t('招聘计划','Hiring plan'):t('共同基准','Baseline')}}</button><button @click="preset('main')">{{presetNames[0]}}</button><button @click="preset('contrast')">{{presetNames[1]}}</button></div></section></template>
<template #chat><section class="lab-chat"><label for="growth-prediction">先预测，再核对</label><p class="growth-question">{{question}}</p><div><textarea id="growth-prediction" v-model="prediction" placeholder="写下你的预测与理由（保留在当前实验）"/><button @click="revealed=!revealed">{{revealed?'收起解析':'核对机制'}}</button></div></section></template>
<template #explanation><section class="lab-explanation"><header><h2>从变化追到机制</h2></header><div class="lab-explanation-text"><p>{{revealed?explanation:'选择一个预设、拖动参数并推进年份，比较实线与虚线。先记下预测，再核对当前条件下的机制。'}}</p></div><div class="lab-derivation"><MathFormula :tex="secondaryFormula"/><p class="lab-scope">{{evidence?'核算与因果判断分开。':research?'总劳动固定，研发占用生产人力；β为假设。':tech?'基准n=0、δ=10%；技术与资本变化分别核算。':'封闭经济，无政府购买、无技术进步；y=√k。'}}</p></div></section></template>
<template #resources><div class="lab-resources"><button @click="stop();emit('story')">返回故事</button><button @click="open('模型设定')">原始设定</button><button @click="open('教材与边界')">教材与边界</button><button @click="open('机制推导')">机制推导</button></div></template>
<template #test><button class="lab-test-button" @click="stop();emit('test')">进入本章练习 · 5题 <ArrowRight :size="16"/></button></template>
<dialog ref="dialog" class="lab-detail" @cancel.prevent="close"><header><h2>{{detail}}</h2><button @click="close" aria-label="关闭资料">关闭</button></header><div class="lab-detail-body" tabindex="0"><template v-if="detail==='玩法'"><p>左侧选择实验，先预测，再拖动参数或选择共同基准与对照。点击“下一年”、播放或拖动年份观察同一方案的路径。改变参数会回到第0年；切换实验会恢复共同基准。</p><p>第9章“增长证据”同时提供增长核算和证据判断。返回故事保留本次角色任务进度。</p></template><template v-else-if="detail==='教材与边界'"><p v-if="!tech">{{t('曼昆《宏观经济学》第 8 版。第 8.1 节比较资本损失与储蓄变化，第 8.2 节比较两种转向黄金律的路径，第 8.3 节讨论劳动力增长。这里的产出和资本按实际资源指数计算，农场付的货款另记。','Mankiw, Macroeconomics, 8th ed. Section 8.1 covers capital losses and saving. Section 8.2 compares paths to the Golden Rule. Section 8.3 covers labor force growth. Output and capital are real resource indices. The farm’s payments are recorded separately.')}}</p><p v-else>{{growthNotes[id]}}</p><p>这里的人均指每位劳动者，固定劳动参与口径；不混同全部人口的人均福利。消费、分配、休闲和转型损失不由单一产出数字概括。</p><p v-if="tech">制度、产权、教育、基础设施和研发激励可能影响资源配置与知识传播；模型没有估计这些政策的真实效应。创造性破坏会产生受益者与受损者。自由贸易和人口理论的教材案例可延伸阅读，不以虚构政策系数模拟。</p><p v-else>黄金律比较稳态消费；过渡期的代际权衡与福利权重须另行判断。马尔萨斯与人口促进创新等替代视角见§8-3末尾，本实验不假定人口自动改变技术。</p></template><template v-else-if="detail==='模型设定'"><p>生产函数Y=√K√(LE)，k=K/(LE)。第8章E恒为1。K为资本存量，L为劳动人数，E为劳动效率；s、δ、n、g分别是储蓄率、折旧率、劳动增长率与效率增长率。</p><p>按年精确结账：K′=(1−δ)K+sY，L′=(1+n)L，E′=(1+g)E。初始L=E=1，所以初始K=k₀。投资与消费使用同一期产出，所有值为资源指数，不写入小镇的元（dollar）账本。</p><p>教材用连续时间／小增长率表达Δk=sf(k)−(δ+n+g)k。这里按整年精确更新，维持投资率d=δ+n+g+ng；当n或g为0时交叉项消失。该差异不会被伪装成教材的原公式。</p><p v-if="tech">研发页另起一套两部门情景：Y=√K√[(1−u)LE]，E′=(1+βu)E，L固定。βu为给定知识生产函数的教学实例。增长核算使用另一种常见Cobb–Douglas份额0.3／0.7，不沿用前图0.5／0.5；它是一份独立数据练习。</p></template><template v-else><MathFormula :tex="formula"/><p>{{explanation}}</p><MathFormula v-if="!research&&!evidence" tex="d=\delta+n+g+ng,\quad k^*=(s/d)^2,\quad k_{GR}=(0.5/d)^2"/><p v-if="!research&&!evidence">对平方根生产函数，最大稳态消费对应s=50%。生产率和储蓄的变化不会使资本瞬间跳至稳态。界面显示的是80年路径，最终年份不是无限期目标。</p><template v-if="tech"><h3>为什么还需要内生增长理论？</h3><p>Solow给定g，不解释它从何而来。两部门模型让研发劳动影响知识生产。教材还介绍AK模型：Y=AK，资本包含广义知识时不必有传统物质资本的边际收益递减。</p><MathFormula tex="\Delta K/K=sA-\delta"/><p>例如s=30%、A=0.2、δ=5%，年资本和产出增长率为1%。在这些假设下储蓄可改变持续增长率；不能把这一结论直接移植回Solow。知识外溢、研发竞争和创新激励决定政策讨论为何需要更多证据。</p></template></template></div></dialog>
</WorkbenchFrame></template>
<style>
.growth-chart{display:flex;flex-direction:column;min-width:0}.growth-chart>header{display:flex;justify-content:space-between;gap:12px}.growth-chart small,.growth-note{font-size:12px;color:#70816b}.growth-stats{display:flex;gap:12px;justify-content:space-around;padding:12px 0;flex-wrap:wrap}.growth-stats>div{display:flex;flex-direction:column;gap:5px}.growth-stats strong{font-size:25px;color:#35654f;font-variant-numeric:tabular-nums}.growth-plot{min-height:180px;flex:1;display:flex;align-items:center}.growth-plot svg{width:100%;height:100%;max-height:320px;min-height:180px}.growth-plot text{font-size:13px;fill:#536c55}.growth-line{stroke:#378774;stroke-width:3;fill:none}.growth-base{stroke:#98a292;stroke-width:2.5;stroke-dasharray:7 5;fill:none}.growth-legend{font-size:12px;color:#496c54;margin:3px 0}.growth-note{line-height:1.5;margin:4px 0}.growth-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:6px 0}.growth-controls label{font-size:12px;display:flex;align-items:center;gap:6px;flex:1;min-width:100px}.growth-controls input{min-width:40px;width:100%;accent-color:#398069}.growth-allocation{display:flex;gap:2px;margin:5px 0;font-size:12px}.growth-allocation span{padding:7px;background:#e5d3ae;border-radius:4px;text-align:center;min-width:65px;transition:flex .25s}.growth-allocation span+span{background:#c5dfcc}.growth-lab .lab-explanation-text p{font-size:16px;line-height:1.8;margin:5px 0}.growth-question{font-size:14px;line-height:1.6;margin:4px 0 7px}.growth-lab .lab-chat textarea{font-size:15px}.growth-lab .lab-derivation .math-formula{font-size:17px}.growth-lab .lab-scope{font-size:12px;line-height:1.6}.growth-evidence{background:#edf1e3;border-radius:10px;padding:14px;margin:10px 0;flex:1;overflow:auto}.growth-evidence h3{font-size:19px;margin:5px 0 12px}.growth-evidence p{font-size:16px;line-height:1.8}.growth-evidence nav{display:flex;flex-wrap:wrap;gap:6px}.growth-evidence nav [aria-pressed=true]{background:#32644f;color:white}.growth-evidence label{font-size:14px;display:block;margin:12px 0 6px}.growth-evidence select{display:block;width:100%;font:inherit;font-size:15px;padding:9px;border:1px solid #bacbb1;border-radius:6px;background:#fffdf6;margin-bottom:10px;color:#31553d}
@media(min-width:1000px) and (min-height:740px){.growth-lab .growth-plot{min-height:120px;position:relative}.growth-lab .growth-plot svg{min-height:120px;position:absolute;inset:0}.growth-lab .growth-stats{padding:6px 0}.growth-lab .growth-stats strong{font-size:22px}.growth-lab .growth-evidence{min-height:0}.growth-lab .growth-note{font-size:11px}.growth-lab .growth-chart{overflow:auto}}
@media(max-width:700px){.growth-lab .lab-slider-grid{grid-template-columns:1fr}.growth-lab .lab-steps nav{flex-basis:100%}.growth-stats strong{font-size:20px}.growth-chart>header{flex-wrap:wrap}.growth-plot{min-height:210px}.growth-chart .math-formula{font-size:16px}.growth-controls button{flex:auto}}
@media(prefers-reduced-motion:reduce){.growth-allocation span{transition:none}}
</style>
<style>.growth-controls label{white-space:nowrap}.growth-plot text{font-size:17px}</style>
