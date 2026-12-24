import {initialMicro,microExperiments} from './microModels.js'

// Presets are independent changes from the tab's defaults. The story and
// the workbench share the same complete parameter objects, never saved edits.
export const comparisonEnglish={}
function name(zh,en){comparisonEnglish[zh]=en; return zh}
const variant=(zh,en,patch)=>({label:name(zh,en),patch})
const set=(zh,en,...variants)=>({question:name(zh,en),variants})
const designs={
 market:set('同样涨价，看成交量能分辨哪条曲线移动了吗？','Same price rise. Which change can the volume distinguish?',
  variant('需求增加','More demand',{a:28}),variant('供应成本上升','Higher supply cost',{cost:8}),variant('两者同变','Both shifts',{a:24,cost:8})),
 elasticity:set('都从 8 元涨到 10 元。换一批对价格反应不同的顾客，收入会怎样？','Raise the price from 8 to 10. How does revenue depend on how buyers respond?',
  variant('不敏感','Less elastic',{price:10,e:.5}),variant('单位弹性','Unit elastic',{price:10,e:1}),variant('敏感','More elastic',{price:10,e:2})),
 choice:set('餐食涨价与削减预算，哪一种会同时改变两个截距？','Which changes both intercepts, a meal price increase or a budget cut?',
  variant('餐价 12','Price 12',{px:12}),variant('预算 100','Budget 100',{income:100}),variant('偏好改变','New tastes',{alpha:.7})),
 compensation:set('先找到原组合，再看补偿预算线上会选哪一点。','Find the original basket. Where is the new optimum with compensation?',
  variant('原价 10','Old price 10',{px:10}),variant('涨至 15','Price 15',{px:15}),variant('餐食比重高','Larger meal share',{alpha:.7})),
 production:set('同一台烤箱，比较最后一人带来的增量，再单独换设备。','Compare the last worker’s contribution with one oven. Then change equipment alone.',
  variant('两人','Two workers',{workers:2}),variant('四人','Four workers',{workers:4}),variant('三人换设备','Upgrade for three',{capacity:1.5})),
 inputs:set('保持产量不变，把工资或租金翻倍。两种投入怎样替换？','Hold output fixed. How does the mix respond to doubling wages or rent?',
  variant('工资翻倍','Double wages',{wage:80}),variant('租金翻倍','Double rent',{rent:160}),variant('两价翻倍','Double both',{wage:80,rent:160})),
 shutdown:set('比较接单与停产的损益差。哪项成本能改变决定？','Compare the profit gap between operating and closing. Which cost can reverse the decision?',
  variant('固定费翻倍','Double fixed cost',{fixed:1600}),variant('报价 14','Offer 14',{price:14}),variant('报价 12','Offer 12',{price:12})),
 policy:set('谁承担税费？最低价生效后，愿意卖的量能全部成交吗？','Who bears the tax? Can sellers find buyers for every box at the price floor?',
  variant('每箱税 4','Tax 4',{tax:4}),variant('限价 10','Floor 10',{floor:10}),variant('限价 16','Floor 16',{floor:16})),
 monopoly:set('缩减服务量能抬高单价。比较每次利润与总利润。','Serving fewer customers raises price. What happens to the margin and total profit?',
  variant('服务 8 次','8 visits',{q:8}),variant('服务 16 次','16 visits',{q:16}),variant('成本升至 80','Cost 80',{cost:80})),
 tariff:set('年费什么时候值得付？改变次数，再试一次提高年费。','When does membership pay? Vary the number of visits, then raise the fee.',
  variant('两次','Two visits',{n:2}),variant('三次','Three visits',{n:3}),variant('年费 200','Fee 200',{fee:200})),
 work:set('把每小时净贡献和本人可用时间分开看。是哪一个限制了排班？','Check each hour’s net contribution and available time. Which limits the shift?',
  variant('可做四小时','Four available',{available:4}),variant('只能做两小时','Two available',{available:2}),variant('订单减半','Half the demand',{demand:.5})),
 laborMarket:set('时薪同样上升，比较总工时能排除哪个解释？','Wages rise in both cases. Which explanation fits the hours worked?',
  variant('岗位需求增加','More hiring',{demand:120}),variant('工人减少','Less labor supply',{supply:40}),variant('两者同变','Both shifts',{demand:120,supply:40})),
 risk:set('比较平均损失、确定性等价损失与保费，哪个差额影响投保？','Compare expected loss, certainty equivalent and premium. Which gap matters?',
  variant('风险中性','Risk neutral',{aversion:0}),variant('保费 950','Premium 950',{premium:950}),variant('确定故障','Certain failure',{prob:100})),
 care:set('保费固定。改变自付比例，谁能从维护中省下维修费？','Hold the premium fixed. Who saves on repairs as the deductible share changes?',
  variant('自付一半','Pay half',{cover:50}),variant('全额自付','Self-pay',{cover:0}),variant('维护费 500','Care costs 500',{careCost:500})),
 externality:set('收费改变企业选择。比较有效产量、实际损害和收费收入。','Compare efficient output, damage and fee receipts as the charge changes.',
  variant('收费 20','Fee 20',{fee:20}),variant('收费 40','Fee 40',{fee:40}),variant('无外部损害','No spillover',{damage:0})),
 commons:set('比较路灯的净收益与筹资缺口，再检查水池够不够用。','Compare the lighting benefit and funding gap. Then check the water supply.',
  variant('20 户出资','20 pledges',{pledges:20}),variant('低估值','Lower values',{benefit:20}),variant('每户三桶','3 buckets each',{water:3})),
 allocation:set('比较两人各自的效用与原来的 4。落在契约曲线上就都愿意换吗？','Compare each utility with 4. Would both accept every point on the contract curve?',
  variant('各得一半','Equal split',{x:5,y:5}),variant('A 各得 7','7 each for A',{x:7,y:7}),variant('A 得 7 和 3','A gets 7 and 3',{x:7,y:3})),
 feedback:set('只冲击市场一。比较固定市场二价格与允许它回应的结果。','Shock market one. Compare fixing the second price with letting it adjust.',
  variant('无联动','No link',{shock:20,coupling:0}),variant('有联动','Linked',{shock:20}),variant('强联动','Stronger link',{shock:20,coupling:.8})),
 framing:set('比较首页标价与最终总价。两种写法提供的服务相同。','Compare the headline and the final total for identical services.',
  variant('全包 120','All-in 120',{base:120,extra:0}),variant('60 另加 60','60 plus 60',{base:60,extra:60}),variant('另收费提高','Higher add-on',{extra:40}))
}
export const comparisons={}
for(const [id,tabs] of Object.entries(microExperiments)){
 tabs.forEach(({kind,name:tab},i)=>{
  const design=designs[kind]
  if(!design)return
  const initial=initialMicro(id,i)
  comparisons[kind]={id,tab,question:design.question,
   plans:[variant('起点','Start',{}),...design.variants].map(({label,patch})=>({label,params:{...initial,...patch}}))}
 })
}
export function storyCase(kind,number=0){
 const {tab,plans}=comparisons[kind]
 return {kind,tab,params:{...plans[number].params}}
}
