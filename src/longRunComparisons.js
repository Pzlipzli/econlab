import {incomeBase,laborBase} from './longRunModels.js'
import {say} from './predictions/guidedText.js'

function plan(zh,en,patch){return {label:say(zh,en),patch}}
function cases(tab,zh,en,...plans){
 return {tab,question:say(zh,en),plans:[plan('起点','Start',{}),...plans]}
}
export const longRunCases={
 income:[
  cases('生产与分配','多一成设备或两种投入都多一成，人均产出分别怎样变？','Compare 10% more capital with 10% more of both inputs. What happens to output per worker?',
   plan('设备 +10%','Capital +10%',{K:110}),plan('两者 +10%','Both +10%',{K:110,L:110}),plan('技术 +20%','Efficiency +20%',{A:12})),
  cases('产出的使用','增购 100 和减税 100 对消费和公共储蓄的影响一样吗？','Compare a spending increase of 100 with a tax cut of 100. What happens to consumption and public saving?',
   plan('购买 +100','Purchases +100',{G:300}),plan('减税 100','Tax cut 100',{T:100}),plan('税购同增','Both rise',{T:300,G:300})),
  cases('储蓄与投资','公共购买和投资意愿都能推高利率。均衡投资也相同吗？','Higher spending and stronger investment demand can both raise rates. Compare investment.',
   plan('购买 +100','Purchases +100',{G:300}),plan('意愿 +100','Demand +100',{I0:420}),plan('减税 100','Tax cut 100',{T:100}))
 ],
 labor:[
  cases('月度流动','同样的月末人数，会掩盖多少次入职与离职？','How many hires and separations can an unchanged headcount hide?',
   plan('流动翻倍','Double flows',{s:4,f:36}),plan('停止流动','No flows',{s:0,f:0}),plan('找工率 20%','Finding 20%',{f:20})),
  cases('逐月调整','哪些变化只改变起点？哪些变化会改变长期失业人数？','Which change moves only the starting point? Which changes long-run unemployment?',
   plan('找工率 38%','Finding 38%',{f:38}),plan('起始 200 人','Start at 200',{U0:200}),plan('离职率 1%','Separation 1%',{s:1})),
  cases('工资与岗位','比较工资下限和实际工资，哪次调整会限制就业？','Compare the wage floor with pay. Which change limits employment?',
   plan('下限 4','Floor 4',{w:4}),plan('下限 7','Floor 7',{w:7}),plan('下限 9','Floor 9',{w:9}))
 ]
}
for(const [id,items] of Object.entries(longRunCases)){
 items.forEach((item,step)=>{
  item.kind=id
  item.step=step
  item.plans=item.plans.map(({label,patch})=>({label,params:{...(id==='income'?incomeBase:laborBase),...patch}}))
 })
}
export function longRunCase(kind,step,planIndex=0){
 const {tab,plans}=longRunCases[kind][step]
 return {kind,step,tab,params:{...plans[planIndex].params}}
}
