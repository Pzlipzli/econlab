<script setup>
import {ArrowRight} from '../pixelArrows.js'
import {t,displayText} from '../i18n.js'
import {dataCases} from '../dataComparisons.js'
import CaseComparison from './CaseComparison.vue'
import {ref,reactive,computed} from 'vue'
import {RotateCcw,BookOpen,X} from 'lucide-vue-next'
import {baselineData,reportModel,reportNotes} from '../dataChapter.js'
import {useExploration} from '../useExploration.js'
import {dataExploration} from '../explorationAdapters.js'
import WorkbenchFrame from './WorkbenchFrame.vue'
import ParameterSlider from './ParameterSlider.vue'
import MathFormula from './MathFormula.vue'
const emit=defineEmits(['test','story'])
const props=defineProps({storyPreset:Object})
const step=ref(props.storyPreset?.step??0)
const design=computed(()=>dataCases[step.value])
const matches=params=>Object.keys(params).every(k=>params[k]===s[k])
function initial(){return props.storyPreset?.step===step.value?props.storyPreset.params:design.value.plans[0].params}
const s=reactive({...initial()}),selectedItem=ref(''),detail=ref(null),detailKind=ref('scope')
const scenario=computed(()=>displayText(design.value.plans.find(plan=>matches(plan.params))?.label??'你的对照'))
const m=computed(()=>reportModel(s)),f=n=>n===null?t('无定义','Undefined'):Number(n).toLocaleString('zh-CN',{maximumFractionDigits:2})
const titles=dataCases.map(d=>d.tab)
const equations=computed(()=>step.value===0?['Y=C+I+G+NX',`${m.value.nominal}=${m.value.c}+${m.value.i}+${m.value.g}+0`,'VA=200+(500-200)+80=580']:step.value===1?['Y_N=p_bq_b+p_rq_r,\\quad Y_R=8q_b+40q_r','D=100Y_N/Y_R,\\quad CPI=100(4p_b+p_t)/42']:['LF=E+U,\\quad u=100U/LF','LFPR=100LF/100'])
const commentary=computed(()=>step.value===0?`学校收到 ${Math.min(s.delivered,50)} 份，冷柜留下 ${50-Math.min(s.delivered,50)} 份。按每份10元，政府购买 ${m.value.g} 元，库存投资 ${m.value.i} 元。这批东西的去向变了，生产总值变了吗？`:step.value===1?`把今天的数量按以前价格重新算，得到实际产出 ${f(m.value.real)} 元；今天的价格计算是 ${f(m.value.nominal)} 元。你改变的是份数，还是价签？`:`现在就业 ${m.value.e} 人、失业 ${m.value.u} 人。失业率 ${f(m.value.unemployment)}%，但有没有新增工作，要看就业人数。`)
const explanation=computed(()=>step.value===0?`这一天的生产链：面粉增加值200、面包店增加值300、维修店增加值80，共580元。当前消费80、库存投资${m.value.i}、政府购买${m.value.g}也等于580。工资是增加值的分配，不是在最终产出之外再加一遍。改变学校收货份数，只重新分配G和库存I；本实验不自动重新安排生产。`:step.value===1?'上个可比工作日和独立核算样本都生产50份早餐、提供2次维修。只有早餐价格从8元变10元，名义产出由480变580，实际产出仍为480。进口茶进入固定消费篮子、不进入本地产出；所以CPI和GDP平减指数覆盖范围不同。使用固定基期，指数基期=100。': '基准同一100名成人：60就业、10失业、30非劳动力。5人停止求职后，失业率由14.29%降到7.69%，就业仍60。若5人找到工作，失业率为7.14%，就业65、参与率仍70%。比率变化本身不能替代对人数和状态的检查。')
function applyCase(params){
 Object.assign(s,params)
 selectedItem.value=''
 exploration.compare('s0')
}
function reset(){applyCase(initial())}
function select(i){step.value=i;reset()}
function openDetail(kind){detailKind.value=kind;detail.value.showModal()}
function comparisonResult(p){
 const result=dataExploration(step.value,p)
 if(step.value===1){
  for(const metric of result.metrics)if(metric.value===null)metric.value=t('无定义','Undefined')
 }
 if(step.value===0){
  const {i}=reportModel(p)
  result.metrics.push({label:t('次日清库时消费','Next-day consumption'),value:i},
   {label:t('次日库存投资','Next-day inventory investment'),value:-i||0})
 }
 return result
}
const sliders=computed(()=>step.value===0?[{key:'delivered',label:'学校收货份数',min:0,max:50,step:1}]:step.value===1?[{key:'breadP',label:'早餐价格（元/份）',min:5,max:12,step:1},{key:'breadQ',label:'早餐产量（份/日）',min:0,max:80,step:1},{key:'teaP',label:'进口茶价（元/包）',min:5,max:25,step:1},{key:'repairQ',label:t('维修次数','Repairs'),min:0,max:4,step:1}]:[{key:'exit',label:'停止求职人数',min:0,max:10-s.hire,step:1},{key:'hire',label:'找到工作人数',min:0,max:10-s.exit,step:1}])
const items=computed(()=>step.value===0?[['消费 C',m.value.c,'示例家庭购买维修服务；不是工资转账。'],['库存 I',m.value.i,'已生产但未交付的早餐，按本实验产出价格计值。'],['政府购买 G',m.value.g,'学校已收货的早餐。付款本身不额外创造产出。']]:step.value===1?[['名义产出',m.value.nominal,'今天数量 × 今天价格。'],['实际产出',m.value.real,'今天数量 × 基期价格；进口茶不进入本地产出。'],['固定篮子',m.value.basket,'4份早餐 + 1包进口茶；基期成本42元。']]:[['就业 E',m.value.e,'有工作的人数；退出求职不会增加这一栏。'],['失业 U',m.value.u,'没有工作、可工作且积极寻找工作。'],['非劳动力',m.value.outside,'没有就业且未在积极求职；不进入失业率的分母。']])
const selectedEvidence=computed(()=>items.value.find(x=>x[0]===selectedItem.value)?.[2]||'点击图下的数据标签，追踪每一项的口径与来源。')
const exploration=useExploration({key:()=> 'data:'+step.value,title:()=>titles[step.value],controls:()=>sliders.value,read:()=>({...s}),initial:()=>({...design.value.plans[0].params}),apply:p=>{Object.assign(s,p);selectedItem.value=''},solve:p=>dataExploration(step.value,p)})
</script>
<template><WorkbenchFrame speaker="Emily Davis" :dialogue="commentary">
<template #steps><div class="lab-steps"><nav aria-label="模型步骤"><button v-for="(title,i) in titles" :key="title" :aria-current="step===i?'step':undefined" @click="select(i)">{{i+1}} {{title}}</button></nav></div></template>
<template #chart><div class="lab-main-chart data-chart"><header class="chart-toolbar"><span>{{scenario}}</span><div><button @click="reset"><RotateCcw :size="15"/>初始状态</button><button @click="select((step+1)%3)">{{step===2?'重新核对':'下一步'}}<ArrowRight :size="15"/></button></div></header>
<CaseComparison :config="{kind:'data',name:titles[step],controls:sliders.map(c=>({...c,value:design.plans[0].params[c.key]}))}" :values="s" :design="design" :story="storyPreset" :solve="comparisonResult" @apply="applyCase"/>
<div class="data-chart-canvas"><svg v-if="step===0" viewBox="0 0 650 350" role="img" aria-label="生产增加值与支出构成的对照，两者均为580元"><text x="35" y="30" class="axis-title">同一批产出 · 元 / 日</text><text x="35" y="80">支出去向</text><g transform="translate(35,100)"><rect width="80" height="64" fill="#579782"/><rect x="80" :width="m.i" height="64" fill="#cead69"/><rect :x="80+m.i" :width="m.g" height="64" fill="#7a92b2"/><text x="40" y="36" text-anchor="middle">C 80</text><text v-if="m.i>40" :x="80+m.i/2" y="36" text-anchor="middle">I {{m.i}}</text><text v-if="m.g>40" :x="80+m.i+m.g/2" y="36" text-anchor="middle">G {{m.g}}</text></g><text x="35" y="211">增加值来源</text><g transform="translate(35,230)"><rect width="200" height="64" fill="#cead69"/><rect x="200" width="300" height="64" fill="#579782"/><rect x="500" width="80" height="64" fill="#7a92b2"/><text x="100" y="36" text-anchor="middle">面粉 200</text><text x="350" y="36" text-anchor="middle">面包店 300</text><text x="540" y="36" text-anchor="middle">维修 80</text></g><text x="35" y="330">0</text><text x="570" y="330">580 元</text><path d="M35 310H615" stroke="#9cae9c"/></svg>
<svg v-else-if="step===1" viewBox="0 0 650 350" role="img" aria-label="名义与实际产出，固定0到1200元刻度；虚线为上个可比日480元"><text x="30" y="30" class="axis-title">产出比较 · 固定刻度 0–1200 元 / 日</text><text x="30" y="80">名义产出</text><rect x="30" y="95" :width="m.nominal/1200*580" height="65" fill="#579782"/><rect x="30" y="95" width="232" height="65" fill="none" stroke="#3c5546" stroke-dasharray="6 4" stroke-width="2"/><text :x="Math.min(560,40+m.nominal/1200*580)" y="133">{{f(m.nominal)}}</text><text x="30" y="210">实际产出（基期价格）</text><rect x="30" y="225" :width="m.real/1200*580" height="65" fill="#cead69"/><rect x="30" y="225" width="232" height="65" fill="none" stroke="#3c5546" stroke-dasharray="6 4" stroke-width="2"/><text :x="Math.min(560,40+m.real/1200*580)" y="264">{{f(m.real)}}</text><text x="30" y="330">0</text><text x="235" y="330">480 · 虚线基准</text><text x="565" y="330">1200</text></svg>
<svg v-else viewBox="0 0 650 350" role="img" aria-label="同一100名成人，基准与当前就业状态比较"><text x="30" y="30" class="axis-title">同一调查样本 · 100 名成人</text><text x="30" y="78">原始调查：就业60 / 失业10 / 非劳动力30</text><g transform="translate(30,95)"><rect width="348" height="60" fill="#579782"/><rect x="348" width="58" height="60" fill="#cead69"/><rect x="406" width="174" height="60" fill="#9aa9ac"/></g><text x="30" y="210">当前：就业{{m.e}} / 失业{{m.u}} / 非劳动力{{m.outside}}</text><g transform="translate(30,225)"><rect :width="m.e*5.8" height="60" fill="#579782"/><rect :x="m.e*5.8" :width="m.u*5.8" height="60" fill="#cead69"/><rect :x="(m.e+m.u)*5.8" :width="m.outside*5.8" height="60" fill="#9aa9ac"/></g><text x="30" y="330">0 人</text><text x="280" y="330">50</text><text x="560" y="330">100 人</text></svg>
</div><div class="measure-values" v-if="step===0"><div><small>消费 C</small><strong>80</strong></div><div><small>库存 I</small><strong>{{m.i}}</strong></div><div><small>政府 G</small><strong>{{m.g}}</strong></div><div><small>合计 GDP</small><strong>580</strong></div></div><div class="measure-values" v-else-if="step===1"><div><small>名义 / 实际（元）</small><strong>{{f(m.nominal)}} / {{f(m.real)}}</strong></div><div><small>平减指数</small><strong>{{f(m.deflator)}}</strong></div><div><small>CPI</small><strong>{{f(m.cpi)}}</strong></div></div><div class="measure-values" v-else><div><small>就业人数</small><strong>{{m.e}}</strong></div><div><small>失业率</small><strong>{{f(m.unemployment)}}%</strong></div><div><small>参与率</small><strong>{{m.participation}}%</strong></div></div>
<div class="data-lenses"><button v-for="item in items" :key="item[0]" :aria-pressed="selectedItem===item[0]" @click="selectedItem=item[0]">{{item[0]}} · {{f(item[1])}}</button></div><p class="data-evidence" aria-live="polite">{{selectedEvidence}}</p></div></template>
<template #parameters><div class="lab-parameters"><header><strong>调整条件</strong><button v-if="step===0" @click="openDetail('inventory')">次日只清库存</button>
 <div v-if="step===1" class="data-extra">
  <button @click="applyCase({...baselineData,breadP:8,teaP:10})">{{t('上个可比日','Base day')}}</button>
  <button @click="applyCase({...baselineData,breadQ:0,repairQ:0})">{{t('本地产出为零','Zero output')}}</button>
 </div></header><div class="lab-slider-grid"><ParameterSlider v-for="param in sliders" :key="param.key" :param="param" :label="param.label" :value="s[param.key]" @change="s[param.key]=$event"/></div><div class="lab-presets"><button v-for="plan in design.plans" :key="plan.label" class="case-apply" :aria-pressed="matches(plan.params)" @click="applyCase(plan.params)">{{displayText(plan.label)}}</button></div></div></template>

<template #explanation><section class="lab-explanation" tabindex="0" aria-label="模型解释与公式"><header><h2>{{titles[step]}}</h2><button aria-label="放大解释" @click="openDetail('explanation')"><BookOpen :size="17"/></button></header><p class="lab-explanation-text">{{explanation}}</p><div class="lab-derivation"><MathFormula v-for="eq in equations" :key="eq" :tex="eq"/></div><p class="lab-scope">{{step===0?'本组生产链 · 元/日 · 库存按产出价计值':step===1?'固定基期 · 进口茶仅进入消费篮子':'同一100名成人 · 人数守恒'}}</p></section></template>
<template #resources><nav class="lab-resources"><button @click="openDetail('scope')">模型假设</button><button @click="openDetail('explanation')">详细推导</button><button @click="openDetail('related')">相关模型</button><button @click="openDetail('source')">参考文献</button></nav></template>
<template #test><button class="lab-test-button" @click="emit('test')">进入测试<ArrowRight :size="18"/></button></template>
<dialog ref="detail" class="lab-detail"><header><h2>{{detailKind==='inventory'?'库存的下一天':detailKind==='source'?'教材定位与延伸':'本章的核算边界'}}</h2><button @click="detail.close()" aria-label="关闭"><X/></button></header><div class="lab-detail-body"><template v-if="detailKind==='inventory'"><p>当前存下 {{50-s.delivered}} 份，价值 {{m.i}} 元。若次日没有新生产、只按原价卖给家庭：</p><MathFormula :tex="`C=+${m.i},\\quad I=-${m.i},\\quad \\Delta Y=0`"/><p>消费增加被库存减少抵消。若原材料在本期额外生产后立即腐坏，没有形成可用存货，就不能当成完好库存投资。这里不模拟价格变动下的库存持有收益。</p></template><template v-else-if="detailKind==='source'"><p>{{reportNotes}}</p><p>§2-1：最终产品、增加值、库存、C+I+G+NX（18–28页）；名义与实际GDP、平减指数、链式权重（23–26页）。§2-2：CPI、替代偏差、新品与质量（32–36页）。§2-3：就业与劳动力参与（36–41页）。</p><details><summary>本章延伸：收入、估算与统计局限</summary><p>GNP=GDP+来自境外的净要素收入；NNP=GNP−折旧。扣除统计差异得到国民收入后，还需调整公司利润、间接税、社保缴费、利息、股息与转移支付，再扣个人税及非税缴款，才能得到可支配个人收入。</p><p>自住房有估算租金；政府非市场服务通常按成本计值。旧资产换手本身、转移支付本身不构成新生产；新设备、新住宅属于投资。进口消费同时进入C与进口扣除。无酬家务与收入分配使GDP无法等同全部福利。</p><p>季节调整移除可预期季节模式；链式实际GDP逐年更新权重，本工作台为固定基期。CPI固定篮子不能充分反映替代、新品与质量变化。核心通胀剔除食品能源；PPI面向生产者购入品。家庭调查数人，工资名册数岗位，自雇及多份工作可造成口径差异。</p></details></template><template v-else-if="detailKind==='explanation'"><p>{{explanation}}</p><MathFormula v-for="eq in equations" :key="eq" :tex="eq"/></template><template v-else-if="detailKind==='related'"><p>故事先用20份早餐说明价格与数量；这里扩大为含早餐、维修和存货的独立核算样本。两组金额不相加，也不改写小镇账本。</p><button @click="detail.close();emit('story')">回到小镇完整故事 <ArrowRight :size="16"/></button><p><a href="#/macro/islm/lab">IS–LM：固定物价下的需求与均衡 <ArrowRight :size="16"/></a></p></template><template v-else><p>这是独立核算练习，不是重演Emily已核实的220元订单。三步分别核对支出去向、价格和就业；每次从共同基准开始。</p><p>面粉全部在本地当日生产并使用；其供应商无其他中间投入或工资。维修没有中间投入。本组交易不计税、折旧、利息与进出口。政府用已有资金付款；工资100是面包店增加值的分配，不能与GDP再次相加。</p><p>价格实验只重算指标，不声称价格变化会怎样影响需求或产能。就业实验是同一100名成人的状态转换。它们是测量规则，不是IS–LM政策均衡；IS–LM的固定物价假设不能用于解释本章的涨价。</p></template></div></dialog></WorkbenchFrame></template>
<style>
.data-chart-canvas{flex:1;min-height:120px;position:relative}.data-chart-canvas svg{width:100%;height:100%;min-height:170px;display:block}.data-chart svg text{font:14px system-ui;fill:#344e3c}.data-chart svg rect{transition:width .35s,x .35s}.data-chart .axis-title{font-weight:600}.measure-values{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid #dce3d5;flex:none}.measure-values small{display:block;font-size:12px}.measure-values strong{font-size:20px}.data-lenses{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;flex:none}.data-lenses button[aria-pressed=true]{background:#32644f;color:white}.data-evidence{font-size:13px;line-height:1.5;min-height:40px;margin:6px 0 0;flex:none}.data-chart{min-height:0}.lab-detail button{cursor:pointer}.lab-detail a{color:#32644f}@media(min-width:1000px) and (min-height:740px){.data-chart-canvas svg{position:absolute;inset:0;min-height:0}}@media(max-width:999px),(max-height:739px){.data-chart-canvas{height:300px}}@media(prefers-reduced-motion:reduce){.data-chart svg rect{transition:none}}
.learning-module .fixed-workbench .data-chart .data-evidence{font-size:14px;line-height:1.4;min-height:36px;margin:3px 0}
.learning-module .fixed-workbench .data-chart .measure-values{justify-content:space-around;align-items:center}
.learning-module .fixed-workbench .data-chart .measure-values>div{display:flex;align-items:center;gap:10px}
.learning-module .fixed-workbench .data-chart .measure-values small{font-size:14px}
.learning-module .fixed-workbench .data-chart .data-lenses{justify-content:center}
.learning-module .fixed-workbench .data-chart .data-chart-canvas svg text{font-size:18px;fill:#172e26}
.learning-module .fixed-workbench .data-chart .chart-toolbar{justify-content:space-between}
.learning-module .fixed-workbench .data-extra{display:flex;gap:4px}
.learning-module .fixed-workbench .data-extra button{font-size:12px;white-space:nowrap;padding:4px 8px}
.learning-module .fixed-workbench .lab-presets .case-apply{transition:none!important}
.learning-module .fixed-workbench .lab-presets .case-apply[aria-pressed=true]{background:#335b43!important;color:#fffcef!important;border-color:#335b43!important}
</style>
