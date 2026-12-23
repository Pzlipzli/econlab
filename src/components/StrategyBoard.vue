<script setup>
import {computed,ref} from 'vue'
import {t} from '../i18n.js'

const props=defineProps({result:Object,fee:Number})
const emit=defineEmits(['move'])
const plan=computed(()=>props.result.plan)
const grid=computed(()=>props.result.matrix)
const cell=ref([0,0])
const selected=computed(()=>grid.value[cell.value[0]][cell.value[1]])
const names=['George','Maya']
const fmt=x=>Number(x.toFixed(2)).toLocaleString('en-US')
const cash=x=>t(fmt(x)+' 元','$'+fmt(x))
const scale=computed(()=>Math.max(...plan.value.players.map(p=>p.quantity),3*plan.value.eq))
const x=q=>51+362*q/scale.value
const y=q=>241-205*q/scale.value
const line=points=>points.map(([m,g])=>[x(m),y(g)].join(',')).join(' ')
// A profitable deviation is enough to disprove equilibrium. Keep the
// story's example distinct from the maximizer shown on the other button.
const example=computed(()=>{
 const p=plan.value
 if(!p||p.eq!==20)return null
 const [g,m]=p.players.map(player=>player.quantity)
 if(g===25&&m===10)return {actor:1,to:15}
 if(g===15&&m===15)return {actor:0,to:20}
 if(g===20&&m===20)return {actor:0,to:15}
 return null
})
const title=computed(()=>{
 const p=plan.value
 if(p.stable)return t('谁都不愿单独改量。试试「合计利润最高」，两家会更赚钱吗？','Neither can gain alone. Could they both earn more? Try “Max joint profit”.')
 if(Math.abs(p.peak-p.combined)<1e-6)return t('合计利润已最高。试让一家单独改量，看另一家的利润。','Joint profit is maximal. Change one order and watch the other shop’s profit.')
 return t('固定一家，看另一家有没有更赚钱的备货量。两家都要检查。','Hold one shop fixed. Can the other earn more? Check both directions.')
})
function swap(i){
 const next=[...cell.value]
 next[i]=1-next[i]
 cell.value=next
}
const action=i=>i?t('发券','Offer'):t('不发','No coupon')
const matrixHint=computed(()=>{
 const fee=props.fee
 if(fee<50)return t('发券是双方的严格占优策略。都不发能让双方多赚，却没人愿意单独停发。这就是囚徒困境。','Both strictly prefer to offer against either choice. Both would earn more without coupons. This is a prisoner’s dilemma.')
 if(fee===50||fee===100)return t('有一方改选后利润相同。打平也属于最佳反应，检查所有没有人能多赚的格子。','At least one switch is a tie. Ties count as best replies. Look for every cell with no profitable switch.')
 if(fee<100)return t('对方不发，自己就发。对方发，自己就不发。两个不对称的组合都能稳定下来。','Offer only when the rival stays out. Either shop can be the sole issuer in equilibrium.')
 return t('现在无论对方怎么选，自己都更愿意不发。费用改变了双方的最佳反应。','With the higher fee, each shop prefers to stay out against either choice.')
})
</script>
<template>
<section class="strategy-board" v-if="plan">
  <header><strong>{{t('谁还想改备货单？','Who would change an order?')}}</strong><span>{{t('市价','Price')}} {{cash(plan.unitPrice)}}　{{t('合计利润','Joint profit')}} {{cash(plan.combined)}}</span></header>
  <div class="quantity-body">
    <svg viewBox="0 0 445 290" role="img" :aria-label="t('横轴 Maya，纵轴 George，圆点是当前计划，菱形是古诺均衡。','Maya on x, George on y. The dot is the plan, the diamond the Cournot equilibrium.')">
      <g v-for="z in [0,1,2,3,4]" :key="z" fill="#465f56" font-size="12">
        <path :d="'M51 '+y(z*scale/4)+'H413 M'+x(z*scale/4)+' 36V241'" stroke="#dce5d8"/>
        <text x="44" :y="y(z*scale/4)+4" text-anchor="end">{{fmt(z*scale/4)}}</text>
        <text :x="x(z*scale/4)" y="258" text-anchor="middle">{{fmt(z*scale/4)}}</text>
      </g>
      <text x="48" y="22" font-size="13" fill="#235f88">George ↑　{{t('蓝线为他的最佳反应','Blue best reply')}}</text>
      <text x="412" y="281" font-size="13" text-anchor="end" fill="#ac5627">{{t('橙线为她的最佳反应','Orange best reply')}}　Maya →</text>
      <polyline v-for="(curve,i) in plan.curves" :key="i" :points="line(curve)" fill="none" stroke-width="3" :stroke="i?'#b6612b':'#256e98'"/>
      <path :d="'M'+x(plan.players[1].quantity)+' '+y(plan.players[0].reply)+' V'+y(plan.players[0].quantity)+' H'+x(plan.players[1].reply)" fill="none" stroke="#344d43" stroke-width="2.3" stroke-dasharray="4 3"/>
      <circle v-for="(player,i) in plan.players" :key="i" :cx="x(i?player.reply:plan.players[1].quantity)" :cy="y(i?plan.players[0].quantity:player.reply)" r="5" fill="white" :stroke="i?'#b6612b':'#256e98'" stroke-width="2"/>
      <path :transform="'translate('+x(plan.eq)+' '+y(plan.eq)+')'" d="M0 -10L10 0L0 10L-10 0Z" fill="#fff0a5" stroke="#986016" stroke-width="2"/>
      <circle :cx="x(plan.players[1].quantity)" :cy="y(plan.players[0].quantity)" r="5.7" fill="#193d32" stroke="white" stroke-width="1.5"/>
      <text x="408" y="22" text-anchor="end" fill="#795526" font-size="13">{{t('◆ 均衡','◆ Equilibrium')}} ({{fmt(plan.eq)}}, {{fmt(plan.eq)}})</text>
      <text x="51" y="281" fill="#314d41" font-size="13">{{t('● 计划    ○ 最佳反应','● Plan    ○ Best replies')}}</text>
    </svg>
    <div class="response-list">
      <article v-for="(player,i) in plan.players" :key="i" :class="{maya:i}">
        <b>{{names[i]}}　{{fmt(player.quantity)}} {{t('份','units')}} · {{cash(player.profit)}}</b>
        <span>{{t('固定','Hold')}} {{names[1-i]}} {{t('在','at')}} {{fmt(plan.players[1-i].quantity)}}　{{t('最佳','Best')}} {{fmt(player.reply)}}</span>
        <button :disabled="!player.gain" @click="emit('move',i?'rival':'own',player.reply)">{{player.gain?t('最佳反应 ','Best reply ')+fmt(player.reply)+'　+'+cash(player.gain):t('已是最佳反应','Already a best reply')}}</button>
        <button v-if="example?.actor===i" class="story-switch" @click="emit('move',i?'rival':'own',example.to)">{{t('重现剧情 · 单独改到 ','Replay story · Switch alone to ')}}{{example.to}}</button>
      </article>
    </div>
  </div>
  <footer aria-live="polite"><b>{{plan.stable?t('古诺均衡','Cournot equilibrium'):t('尚未均衡','Not in equilibrium')}}</b>　{{title}}</footer>
</section>
<section class="strategy-board" v-else>
  <header><strong>{{t('从备货量到优惠券','From quantities to coupons')}}</strong><span>{{t('单次、同时决策 · 数字依次为 George / Maya 的利润','One simultaneous choice. Profits in order: George / Maya')}}</span></header>
  <p>{{t('现在只能选发券或不发。选一格，固定一家的选择，再试另一家单独改选。','Choose a cell. The actions are now offer or stay out. Keep one shop fixed and switch the other.')}}</p>
  <div class="quantity-body">
    <table class="offer-table">
      <thead><tr><th>George ↓　Maya →</th><th v-for="j in [0,1]" :key="j">{{action(j)}}</th></tr></thead>
      <tbody><tr v-for="(row,i) in grid" :key="i"><th>{{action(i)}}</th>
        <td v-for="(v,j) in row" :key="j"><button :class="{nash:v.bestA&&v.bestB}" :aria-pressed="cell[0]===i&&cell[1]===j" @click="cell=[i,j]">
          <b>{{v.pay[0]}} / {{v.pay[1]}}</b>
          <small>{{v.bestA&&v.bestB?t('纳什均衡','Nash equilibrium'):t('有人想改选','Profitable switch')}}</small>
        </button></td>
      </tr></tbody>
    </table>
    <div class="response-list">
      <article v-for="(gain,i) in selected.gains" :key="i" :class="{maya:i}">
        <b>{{names[i]}} · {{action(cell[i])}}　{{cash(selected.pay[i])}}</b>
        <button @click="swap(i)">{{t('改为','Switch to')}} {{action(1-cell[i])}}　{{gain>0?'+':''}}{{cash(gain)}}</button>
      </article>
    </div>
  </div>
  <footer aria-live="polite">{{matrixHint}}</footer>
</section>
</template>
<style scoped>
.strategy-board{display:flex;flex-direction:column;gap:8px;padding:14px 20px;box-sizing:border-box;height:100%;font-size:16px;line-height:1.35;color:#25473d}
.strategy-board header{display:flex;align-items:center;justify-content:space-between;gap:10px}
.strategy-board header strong{font-size:21px}
.strategy-board p{margin:0}
.quantity-body{display:grid;flex:1;min-height:0;grid-template-columns:1.25fr 1fr;align-items:center;gap:12px}
.quantity-body svg{width:100%;height:100%;min-height:0;display:block}
.response-list{display:grid;gap:10px}
.response-list article{display:grid;gap:5px;background:#eff6fa;border-left:4px solid #256e98;color:#205875;padding:10px 14px;border-radius:7px}
.response-list article.maya{background:#fff1df;border-color:#b6612b;color:#864416}
.response-list article span{font-size:15px}
.strategy-board button{font-size:15px;line-height:1.22;min-height:34px;padding:6px 8px}
.strategy-board button.story-switch{font-weight:600;background:#f9f3d8;border-color:#cdb97c;color:#594218}
.strategy-board button:disabled{opacity:1;color:#5d7169;background:transparent}
.strategy-board footer{padding:9px 12px;background:#edf3e7;border-radius:7px;font-size:16px}
.offer-table{width:100%;font-size:15px;text-align:center;table-layout:fixed}
.offer-table td button{width:100%;display:grid;gap:4px;min-height:78px}
.offer-table td button b{font-size:19px}
.offer-table button.nash{background:#e4f2db;border-color:#7ba378}
.offer-table button[aria-pressed=true]{box-shadow:inset 0 0 0 3px #25583c}
.offer-table small{font-size:13px}
</style>
