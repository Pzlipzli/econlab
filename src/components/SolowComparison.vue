<script setup>
import {computed,ref} from 'vue'
import {t} from '../i18n.js'
import {solowPath} from '../solowComparison.js'
const props=defineProps({params:Object,step:Number,reference:Object,year:Number,playing:Boolean})
defineEmits(['year','play'])
// The parent remounts this figure on tab changes. Each tab isolates a
// different mechanism and starts on the outcome targeted by the story.
const golden=props.step===1,hiring=props.step===2
const mode=ref(golden?'c':hiring?'k':'y')
const path=computed(()=>solowPath(props.params)),base=computed(()=>solowPath(props.reference))
const baseline=computed(()=>base.value.rows[props.year])
const heading=computed(()=>golden?t('谁要先少消费？','Who consumes less first?'):hiring?t('设备够新工人用吗？','Enough for new workers?'):t('产出更高，还是增长更快？','Higher output or faster growth?'))
const views=computed(()=>golden?
 {c:t('人均消费','Consumption'),y:t('人均产出','Output'),k:t('人均资本','Capital')}:
 hiring?{k:t('人均资本','Per worker'),K:t('资本总量','Total capital'),y:t('人均产出','Output')}:
 {y:t('产出水平','Output'),growth:t('增长率','Growth rate'),capital:t('投资与折旧','Investment & wear')})
const yTitle=computed(()=>({
 y:t('人均产出','Output per worker'),k:t('人均资本','Capital per worker'),K:t('资本总量','Total capital'),
 c:t('人均消费','Consumption per worker'),growth:t('人均产出增长率 (%)','Output growth per worker (%)'),capital:t('每年每人','Annual flow per worker')
})[mode.value])
const legend=computed(()=>golden?t('┄ 对照储蓄率 ','┄ Comparison saving rate ')+props.reference.s+'%':
 hiring?t('┄ 工人数不变，储蓄率同为 ','┄ Fixed workforce, both save ')+props.params.s+'%':
 t('┄ 原方案：储蓄 30%，折旧 6%，初始资本 25','┄ Original: save 30%, wear 6%, initial capital 25'))
const now=computed(()=>path.value.rows[props.year])
const gap=computed(()=>now.value.net)
const fmt=(n,d=2)=>Number(n.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})
const sign=(n,d=2)=>Math.abs(n)<1e-9?'0':Math.abs(n)<.5*10**-d?(n>0?'+<0.01':'−<0.01'):(n>0?'+':'')+fmt(n,d)
const curves=computed(()=>{
 const v=props.params
 if(mode.value==='capital'){
   const maxK=Math.max(v.k0,path.value.steady,4)*1.25
   const points=Array.from({length:151},(_,i)=>maxK*(i/150)**2)
   return {maxX:maxK,cursor:now.value.k,values:points.map(k=>[k,v.s/100*Math.sqrt(k),v.delta/100*k]),dots:[now.value.investment,now.value.depreciation]}
 }
 const field=mode.value
 return {maxX:80,cursor:props.year,values:path.value.rows.map(r=>[r.t,r[field],base.value.rows[r.t][field]]),dots:[now.value[field],baseline.value[field]]}
})
const bounds=computed(()=>{
 const ys=curves.value.values.flatMap(r=>r.slice(1))
 const min=Math.min(0,...ys),max=Math.max(0,...ys)
 const pad=Math.max(.06,(max-min)*.14)
 return [min<0?min-pad:0,max+pad]
})
const sx=k=>55+k/curves.value.maxX*433
const sy=v=>202-167*(v-bounds.value[0])/(bounds.value[1]-bounds.value[0])
const points=i=>curves.value.values.map(row=>[sx(row[0]),sy(row[i])].join(',')).join(' ')
const unit=computed(()=>mode.value==='capital'?t('人均资本','Capital per worker'):t('年','Year'))
const direction=computed(()=>{
 if(hiring)return t('先补足折旧，还要给新增工人配备资本。比较人均资本和资本总量。','Replace worn capital and equip new workers. Compare total capital and capital per worker.')
 if(golden)return t('对照第 0 年和稳态消费。切换两种起点，看看当期的代价是否相同。','Compare consumption now and in steady state. Do both starting points require an initial sacrifice?')
 if(Math.abs(gap.value)<1e-9)return t('投资恰好补足折旧，人均资本不变。','Investment replaces wear exactly. Capital per worker holds steady.')
 return gap.value>0?t('投资大于折旧，下一年人均资本上升。','Investment exceeds wear. Capital per worker rises next year.'):t('投资小于折旧，下一年人均资本下降。','Wear exceeds investment. Capital per worker falls next year.')
})
</script>
<template>
<section class="solow-path">
  <header><strong>{{heading}}</strong>
    <nav><button v-for="(label,key) in views" :key="key" :aria-pressed="mode===key" @click="mode=key">{{label}}</button></nav>
  </header>
  <div class="solow-body">
    <div class="solow-figure">
      <p v-if="mode==='capital'"><b>{{t('━ 人均投资','━ Investment')}}</b>　{{t('┄ 人均折旧　◆ 稳态','┄ Wear    ◆ Steady state')}}</p>
      <p v-else><b>{{t('━ 当前方案','━ Current')}}</b>　{{legend}}</p>
      <svg viewBox="0 0 512 250" role="img" :aria-label="mode==='capital'?t('投资与折旧的交点','Investment and depreciation'):t('当前和原方案的时间路径','Current and original paths')">
        <text x="57" y="19">{{yTitle}}</text>
        <g v-for="z in [0,1,2,3,4]" :key="z">
          <path :d="'M55 '+(202-z*167/4)+'H488'" stroke="#dae3d7"/>
          <text x="48" :y="207-z*167/4" text-anchor="end">{{fmt(bounds[0]+z*(bounds[1]-bounds[0])/4)}}</text>
          <text :x="55+z*433/4" y="221" text-anchor="middle">{{fmt(curves.maxX*z/4,1)}}</text>
        </g>
        <path d="M55 35V202H488" fill="none" stroke="#96a390"/>
        <text x="488" y="242" text-anchor="end">{{unit}}</text>
        <polyline :points="points(1)" fill="none" stroke="#226950" stroke-width="3.5"/>
        <polyline :points="points(2)" fill="none" stroke="#b25729" stroke-width="2.6" stroke-dasharray="7 5"/>
        <path :d="'M'+sx(curves.cursor)+' 35V202'" stroke="#314e46" stroke-dasharray="3 3"/>
        <circle v-for="(dot,i) in curves.dots" :key="i" :cx="sx(curves.cursor)" :cy="sy(dot)" :r="i?4:6" :fill="i?'#b25729':'#226950'" stroke="#fff" stroke-width="1"/>
        <path v-if="mode==='capital'" :transform="'translate('+sx(path.steady)+' '+sy(params.delta/100*path.steady)+')'" d="M0 -8L8 0L0 8L-8 0Z" stroke="#795624" fill="#ffe398"/>
      </svg>
    </div>
    <div v-if="hiring" class="solow-readout">
      <b>{{t('第 ','Year ')}}{{year}}{{t(' 年 → 下一年',' → Next year')}}</b>
      <div><span>{{t('资本总量','Total capital')}}</span><strong>{{fmt(now.K)}} → {{fmt(now.nextK)}}</strong></div>
      <div><span>{{t('劳动力指数','Labor index')}}</span><strong>{{fmt(now.L)}} → {{fmt(now.L*(1+params.n/100))}}</strong></div>
      <div class="long-run"><span>{{t('人均资本','Capital per worker')}}</span><strong>{{fmt(now.k)}} → {{fmt(now.nextPerWorker)}}</strong></div>
      <div><span>{{t('人均产出','Output per worker')}}</span><strong>{{fmt(now.y)}} → {{fmt(Math.sqrt(now.nextPerWorker))}}</strong></div>
      <small>{{t('人均投资 / 维持原人均资本所需','Investment / break-even per worker')}}　{{fmt(now.investment)}} / {{fmt(now.replacement)}}</small>
    </div>
    <div v-else-if="golden" class="solow-readout">
      <b>{{t('人均消费 · 第 ','Consumption · Year ')}}{{year}}{{t(' 年','')}}</b>
      <div><span>{{t('当前方案','Current')}}</span><strong>{{fmt(now.c)}}</strong></div>
      <div><span>{{t('对照方案','Comparison')}}</span><strong>{{fmt(baseline.c)}}</strong></div>
      <div><span>{{t('第 0 年差额','Gap at year 0')}}</span><strong>{{sign(path.rows[0].c-base.rows[0].c)}}</strong></div>
      <div class="long-run"><span>{{t('稳态差额','Steady-state gap')}}</span><strong>{{sign(path.steadyC-base.steadyC)}}</strong></div>
      <small>{{t('稳态消费 · 当前 / 对照','Steady consumption · current / comparison')}}　{{fmt(path.steadyC)}} / {{fmt(base.steadyC)}}</small>
    </div>
    <div v-else class="solow-readout">
      <b>{{t('第 ','Year ')}}{{year}}{{t(' 年 · 每位劳动者','  /  per worker')}}</b>
      <div><span>{{t('产出 / 消费','Output / consumption')}}</span><strong>{{fmt(now.y)}} / {{fmt(now.c)}}</strong></div>
      <div><span>{{t('投资 / 折旧','Investment / wear')}}</span><strong>{{fmt(now.investment)}} / {{fmt(now.depreciation)}}</strong></div>
      <div><span>{{t('一年内资本净变化','Net capital change')}}</span><strong>{{sign(gap)}}</strong></div>
      <div><span>{{t('至次年产出增长率','Growth to next year')}}</span><strong>{{sign(now.growth)}}%</strong></div>
      <div class="long-run"><span>{{t('稳态产出 / 增长率','Steady output / growth')}}</span><strong>{{fmt(path.output)}} / {{params.s?'0%':t('无定义','n/a')}}</strong></div>
      <small>{{t('原方案稳态产出 5，增长率 0%。','Original steady output 5, growth 0%.')}}</small>
    </div>
  </div>
  <div class="solow-time">
    <button :disabled="year===80" @click="$emit('play')">{{playing?t('暂停','Pause'):t('播放年份','Play')}}</button>
    <button :disabled="year===80" @click="$emit('year',year+1)">{{t('下一年','Next year')}}</button>
    <input type="range" :aria-label="t('年份','Year')" min="0" max="80" :value="year" @input="$emit('year',+$event.target.value)">
    <button v-for="n in [0,20,80]" :key="n" :aria-pressed="year===n" @click="$emit('year',n)">{{t('第 ','Year ')}}{{n}}{{t(' 年','')}}</button>
  </div>
  <footer>{{direction}} {{step!==0?'':params.s===0?t('储蓄为零时，产出趋近零，没有正稳态。','Zero saving gives no positive steady state.'):year===80?t('第 80 年仍是路径上的一点。','Year 80 need not equal the steady state.'):t('切换图表，比较过渡期与稳态。','Compare the transition with the steady state.')}}</footer>
</section>
</template>
<style scoped>
.solow-path{height:100%;box-sizing:border-box;display:flex;flex-direction:column;padding:14px 18px;gap:8px;color:#28483e;line-height:1.3}
.solow-path header,.solow-time,.solow-readout div,.solow-path nav{display:flex;align-items:center;justify-content:space-between;gap:7px}
.solow-path header strong{font-size:20px}
.solow-path button{transition:none;font-size:14px;padding:6px 10px;min-height:32px}
.solow-path button[aria-pressed=true]{background:#245d48;color:#fff}
.solow-time input{flex:1;min-width:60px;accent-color:#286c54}
.solow-body{display:grid;grid-template-columns:1.55fr 1fr;align-items:stretch;min-height:0;flex:1;gap:16px}
.solow-figure{display:flex;flex-direction:column;min-height:0}
.solow-figure p{margin:4px 0 0;font-size:14px;color:#a04a22}
.solow-figure p b{color:#226950}
.solow-figure svg{flex:1;width:100%;min-height:0}
.solow-figure text{font-size:13px;fill:#3e594b}
.solow-readout{display:flex;flex-direction:column;justify-content:space-evenly;padding:2px 14px;background:#f4f5e9;border-radius:9px;font-size:15px}
.solow-readout b{font-size:17px}
.solow-readout small{font-size:13px}
.solow-readout div{border-top:1px solid #dce3d2;padding:4px 0}
.solow-readout strong{white-space:nowrap}
.long-run{color:#086148}
.solow-path footer{background:#e8f1e6;padding:8px 12px;border-radius:8px;font-size:15px}
</style>
