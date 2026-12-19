// Authored opening scenario and annual plans, in dollars. Plans do not post payments.
export const localAdvertisers=['Maple Bakery','Main Street Market','Noah’s Repairs','Creek Homes','Maple Bank']
export const newsAgency={
 id:'Creek Gazette',place:'newsroom',name:'溪湾新闻社 · Creek Gazette',owner:'Daniel Reed',
 address:'滨河街 8 号 · Creek Homes 东侧',staff:['Daniel Reed','Chloe Bennett'],
 scope:'以小镇为编辑基地，服务周边地区的独立地方新闻机构。采访、编辑和发行已经有岗位与场所；消息传播及居民预期模型留待后续接入。',
 deposit:33000,equipment:45000,stock:2000,loan:40000,
 income:[
  {label:'小镇家庭订阅',counterparty:'小镇21户，每户15元/月',annual:3780},
  {label:'周边家庭订阅',counterparty:'镇外179户，每户15元/月',annual:32220},
  {label:'本地商户广告',counterparty:'Maple Bakery、Main Street Market、Noah’s Repairs、Creek Homes、Maple Bank，各200元/月',annual:12000},
  {label:'区域商户广告',counterparty:'镇外20家商户，各400元/月',annual:96000},
  {label:'编辑与摄影服务',counterparty:'镇外客户，每月合计6000元',annual:72000}
 ],
 costs:[
  {label:'编辑合同工资',counterparty:'Daniel Reed',annual:88400},
  {label:'记者合同工资',counterparty:'Chloe Bennett',annual:72800},
  {label:'编辑部租金',counterparty:'Creek Homes',annual:12000},
  {label:'印刷与区域发行',counterparty:'镇外印刷及投递服务商',annual:18000},
  {label:'通信与软件',counterparty:'镇外服务商',annual:6000},
  {label:'保险及行政服务',counterparty:'镇外服务商',annual:2400},
  {label:'经营贷款利息',counterparty:'Maple Bank；本金40000、模拟年利率4%',annual:1600},
  {label:'设备折旧',counterparty:'45000元设备，模拟5年直线折旧；当期非现金支出',annual:9000}
 ],
 taxRate:.15,
 note:'年度合同与经营预算，采用模拟15%税率；尚未自动执行月度经营、融资到期及传播行为。编辑领取岗位工资，本期不另提取利润或分红。'
}
const sum=rows=>rows.reduce((n,r)=>n+r.annual,0)
export const newsBudget=()=>{const revenue=sum(newsAgency.income),cost=sum(newsAgency.costs),profit=revenue-cost,tax=Math.max(0,profit)*newsAgency.taxRate;return {revenue,cost,profit,tax,retained:profit-tax,operatingCash:profit-tax+9000,replacementReserve:9000}}
export const newResidentBudgets={
 'Daniel Reed':{weekly:1700,deposit:4000,pension:11000,rent:310,address:'Willow Court 西楼 · 201室'},
 'Chloe Bennett':{weekly:1400,deposit:3000,pension:10000,rent:310,address:'Willow Court 西楼 · 202室'}
}
export const livingBasket=[
 {label:'食品与日用品',payee:'Main Street Market',monthly:550},
 {label:'面包与简餐',payee:'Maple Bakery',monthly:100},
 {label:'医疗与护理预算',payee:'Oak Clinic',monthly:50},
 {label:'供水与公共服务',payee:'Government',monthly:40},
 {label:'电力与能源',payee:'镇外能源供应商',monthly:60},
 {label:'交通',payee:'镇外交通服务商',monthly:150},
 {label:'通信',payee:'镇外通信服务商',monthly:60},
 {label:'衣物及其他日常消费',payee:'镇外零售商',monthly:300},
 {label:'新闻订阅',payee:'Creek Gazette',monthly:15}
]
export function residentBudget(id){const r=newResidentBudgets[id];if(!r)return null;const gross=r.weekly*52,tax=gross*.15,rent=r.rent*52,consumption=sum(livingBasket.map(x=>({annual:x.monthly*12}))),pensionContribution=2400;return {gross,tax,rent,consumption,pensionContribution,saving:gross-tax-rent-consumption-pensionContribution}}
export const supplyExpansion={
 'Main Street Market':{annual:13200,action:'两位新居民合计每月1100元食品与日用品采购。增加补货批次和配送量；现有15万元库存作为周转基础，暂不增设门店或固定员工。'},
 'Maple Bakery':{annual:2400,action:'两位新居民合计每月200元面包和简餐。提高日常备料与烘焙计划，沿用现有烤炉和人员。'},
 'Greenfield Farm':{annual:3960,action:'模拟杂货店新增采购中30%用于本地农产品，每月330元。作为杂货店的中间采购，另列于最终消费；沿用现有农场与人员。'},
 'Oak Clinic':{annual:1200,action:'两位新居民各预留每月50元医疗预算；沿用现有诊疗与护理团队。实际就诊发生后再形成服务与付款。'},
 'Creek Homes':{annual:44240,action:'西楼现有闲置空间增设201、202两个独立套间，每套周租310元；新闻社编辑部年租12000元。两项合计新增年租金计划44240元。'}
}
export const supplyNote='居民由30人增至32人；同等人均需求下，居民生活需求指标由100变为106.67。这是规划假设，营业额还包含镇外业务，不能将全部销售额统一乘以32/30。门店暂无产能测量，先扩补货和服务安排，后续按利用率决定设备与招聘。'
