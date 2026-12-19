import {townPeople} from './testTownData.js'
import {newsAgency,newsBudget,newResidentBudgets,supplyExpansion} from './newsAgency.js'
export const moneyLabel='元（dollar）'
export const calibrationNote='参照新西兰统计的量级，取整构造的虚拟小镇；居民为虚构人物，也不是新西兰的缩小样本。收入、财富与企业基准的年份分别保留。'
export const sourceLinks=[
 {id:'journalist',title:'记者职业收入区间 · Tahatū / TEC',url:'https://tahatu.govt.nz/work/explore-career-ideas/occupation/T00412-Journalist',detail:'政府职业导航的记者税前年收入常见范围为63,000–110,000，是估计区间而非中位数。Daniel合同工资88,400、Chloe合同工资72,800为区间内的模拟设定；新闻社岗位工资、企业资产及经营预算单独列明。'},
 {id:'income',title:'2024 年职业组税前周薪中位数',url:'https://www.stats.govt.nz/assets/Research/Evaluating-the-use-of-admin-data-as-a-substitute-for-Household-Labour-Force-Survey-income-variables/evaluating-the-use-of-admin-data-as-a-substitute-for-household-labour-force-survey-income-variables.pdf',detail:'Stats NZ 2026研究报告表7、图7中的2024 HLFS列：管理/专业人员1,726；技师及技工1,283；文书1,247；销售959；服务及体力劳动1,000；司机/操作员1,260。含全职和兼职。这里只引用HLFS列，未采用报告试算的行政数据替代值。'},
 {id:'wealth',title:'2024 年家庭与个人净财富统计',url:'https://www.stats.govt.nz/information-releases/household-net-worth-statistics-year-ended-june-2024/',detail:'表7.01：15–24、25–34、35–44、45–54、55–64岁个人存款中位数分别1,000、3,000、4,000、3,000、6,000，养老金分别1,000、10,000、11,000、25,000、25,000；包含零值。表1.01：持有自住房家庭的房产中位数765,000；持有自住房贷款家庭的贷款中位数312,000。分母不同，不能相减称为中位住房净值。'},
 {id:'tenure',title:'2024 年财富：按住房占有方式',url:'https://www.stats.govt.nz/information-releases/household-net-worth-statistics-year-ended-june-2024/',detail:'表5.01：非自有住房家庭净财富中位数57,000；自有且正在还房贷727,000；自有且未还房贷1,287,000。表7.01：25–34/35–44/45–54岁个人净财富中位数47,000/132,000/314,000。只作量级对照，不把家庭总额复制给每位住户。'},
 {id:'rent',title:'2023 年人口普查：按卧室数的周租',url:'https://www.stats.govt.nz/assets/Reports/Housing-in-Aotearoa-New-Zealand-2025/Housing-in-aotearoa-new-zealand-2025.pdf',detail:'Housing in Aotearoa New Zealand 2025，图2.14，第50页：一卧室310、两卧室410、三卧室500。包括不同房东类型，不能称为私人市场新租约报价。小镇十套单人租房均设每周310。'},
 {id:'business',title:'2025 年小企业财务基准',url:'https://www.stats.govt.nz/assets/Uploads/Business-performance-benchmarker/benchmark_ratios_all_industries-2025-anzsic-class.csv',detail:'按行业和营业额组发布财务比率的四分位数与中位数。采用面包烘焙、维修、杂货零售、蔬菜种植、全科医疗及住宅建造的相近组。营业额、现金、设备和贷款绝对额是模拟值，不能从比率中位数反推为统计中位数。'}
]
const groups={
 managers:{weekly:1700,anchor:1726,label:'管理人员'},professional:{weekly:1700,anchor:1726,label:'专业人员'},trades:{weekly:1300,anchor:1283,label:'技师及技工'},clerical:{weekly:1250,anchor:1247,label:'文书及行政'},sales:{weekly:1000,anchor:959,label:'销售'},labour:{weekly:1000,anchor:1000,label:'体力劳动'},driver:{weekly:1250,anchor:1260,label:'司机及操作员'}
}
const occupations={ 'Daniel Reed':'professional','Chloe Bennett':'professional', 'Emma Carter':'managers','David Carter':'professional','Lucy Miller':'clerical','Jack Wilson':'trades','Sarah Brown':'managers','Michael Brown':'professional','Emily Davis':'professional','Alice':'clerical','Robert Taylor':'managers','Anna Taylor':'professional','James Anderson':'professional','Olivia Green':'managers','Sophie White':'labour','Thomas Clark':'trades','Maya':'managers','Henry Walker':'trades','Eric':'sales','Noah':'trades','Laura Martin':'clerical','Ben Harris':'trades','George Lee':'managers','Alice Lee':'clerical','Sam Evans':'driver','Kate Morgan':'professional','Nina Scott':'professional','Adam Scott':'managers','Mark Turner':'managers','Rachel Turner':'professional','Chris Parker':'trades','Megan Collins':'clerical'}
export const firmOwnership={'Daniel Reed':'Creek Gazette','Maya':'Maple Bakery','Noah':'Noah’s Repairs','Olivia Green':'Greenfield Farm','George Lee':'Main Street Market','Kate Morgan':'Oak Clinic','Adam Scott':'Creek Homes','Robert Taylor':'Maple Bank'}
export const personFinance=Object.fromEntries(townPeople.map(p=>{const g=groups[occupations[p.id]],band=p.age<25?0:p.age<35?1:p.age<45?2:p.age<55?3:4;return[p.id,{group:g.label,weekly:g.weekly,annual:g.weekly*52,incomeType:firmOwnership[p.id]?'业主提取计划（模拟，尚未分红）':'税前合同工资（模拟）',incomeBasis:firmOwnership[p.id]?'借用同类岗位工资量级设定生活预算，不是业主利润中位数，也不是已经分红。':`参照2024年${g.label}税前周薪中位数${g.anchor.toLocaleString()}，取整为${g.weekly}；年额按52周换算。`,deposit:[1000,3000,4000,3000,6000][band],pension:[1000,10000,11000,25000,25000][band],rent:Number(p.home.slice(1))>=12?310:0,wealthBasis:'存款与养老金分别参照2024年年龄组中位数；房产登记、股权及债务为模拟安排。各项中位数拼接不代表真实中位家庭。'}]}))
for(const [id,r] of Object.entries(newResidentBudgets)){
 Object.assign(personFinance[id],r,{annual:r.weekly*52,ownerSalary:id==='Daniel Reed',incomeType:'税前合同工资（模拟）',incomeBasis:`参考Tahatū记者税前年收入估计区间63,000–110,000，合同设为每周${r.weekly.toLocaleString()}元、每年${(r.weekly*52).toLocaleString()}元。${id==='Daniel Reed'?'编辑岗位领取工资，另持有新闻社股权，本期不分红。':'按52周换算；职业区间不作为年龄岗位交叉中位数。'}`})
}
export const firmFinance={
 'Creek Gazette':{turnover:newsBudget().revenue,grossMargin:null,wageRatio:null,band:'小型区域新闻社；未取得可直接使用的新闻出版行业比率，全部企业绝对额与经营预算为模拟',deposit:newsAgency.deposit,equipment:newsAgency.equipment,stock:newsAgency.stock,loan:newsAgency.loan},
 'Maple Bakery':{turnover:750000,grossMargin:.58,wageRatio:.22,band:'面包制造，中组527,001–962,000',deposit:35000,equipment:90000,stock:15000,loan:60000},
 'Noah’s Repairs':{turnover:800000,grossMargin:null,wageRatio:.19,band:'汽车维修，中组400,001–856,000；作为一般维修的近似参照',deposit:40000,equipment:110000,stock:20000,loan:70000},
 'Main Street Market':{turnover:2000000,grossMargin:.23,wageRatio:.09,band:'杂货零售，大组1,640,001–10,000,000',deposit:70000,equipment:70000,stock:150000,loan:100000},
 'Greenfield Farm':{turnover:1000000,grossMargin:null,wageRatio:.15,band:'露天蔬菜，中组453,001–1,426,000；兼营养殖部分另为模拟',deposit:50000,equipment:400000,stock:50000,loan:200000},
 'Oak Clinic':{turnover:700000,grossMargin:null,wageRatio:.25,band:'全科医疗，大组625,001–10,000,000',deposit:35000,equipment:120000,stock:10000,loan:50000},
 'Creek Homes':{turnover:4000000,grossMargin:null,wageRatio:.08,band:'住宅建造，大组786,001–10,000,000；出租业务另列',deposit:200000,equipment:180000,stock:750000,loan:3000000}
}
for(const [id,plan] of Object.entries(supplyExpansion)){firmFinance[id].baseTurnover=firmFinance[id].turnover;firmFinance[id].turnover+=plan.annual;firmFinance[id].expansion=plan}
firmFinance['Creek Homes'].stock-=200000
firmFinance['Creek Homes'].rentalOffice=200000
export const rentalProperty={count:10,value:4000000,label:'两栋出租公寓（十套，按楼宇整体估值）',note:'东楼六套、西楼四套。西楼新增两套使用既有楼宇闲置空间；原住户住所保留。两栋公寓整体期初账面价值合计400万元，与扩展前相同；不按套数重复增加楼宇资产。套间启用为本次期初场景设定。新闻社办公楼由Creek Homes持有，账面20万元从已完工开发存货转为出租办公房；其总资产与负债保持不变。'}
export const financeLimits='原始统计以新西兰元计；小镇单位叫元（dollar），只沿用量级，没有汇率换算。工资用2024年，租金用2023年，企业比率用2025年，不解释为同年联合调查。具体岗位/年龄的交叉中位数未取得。机构规模、企业现金与债务、资产所有权均为模拟。银行与政府按对手方闭合设定，不能冒充典型央行或银行。养老金机构集中持有政府债券也是闭合假设，不代表真实退休基金的投资组合。'
