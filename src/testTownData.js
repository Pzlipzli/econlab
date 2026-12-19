import {personName} from './personNames.js'
import {configureExterior,streetNodes,streetEdges} from './townExterior.js'
// Isolated, immutable opening snapshot for the internal 32-resident town.
const person=(name,age,mbti,job,work,home,story)=>({id:name,name:personName(name),age,mbti,job,work,home,story})
export const townPeople=[
 person('Emma Carter',46,'ENFJ','镇长','hall','h1','返乡推动自治；希望修桥，但不愿依靠卖地。'),person('David Carter',45,'ISTJ','财政主管','hall','h1','原合作社会计，担心工程挤占医疗预算。'),
 person('Lucy Miller',29,'INFP','住房许可员','hall','h12','独居租房，发现新房审批文件有疑点。'),person('Jack Wilson',34,'ESTP','公共工程员','hall','h10','曾在外地施工，熟悉旧桥的实际状况。'),
 person('Sarah Brown',52,'INTJ','货币局局长','monetary','h2','参与建立货币制度，警惕房价超过工资增长。'),person('Michael Brown',50,'ISFJ','结算主管','monetary','h2','曾在银行工作，坚持准确记录机构间资金流。'),person('Emily Davis',27,'INTP','经济分析员','monetary','h13','刚回乡，正调查食品涨价原因。'),
 person('Alice',26,'ESFJ','银行柜员','bank','h14','现有故事人物；善于与客户沟通，正在学习资产负债表。'),person('Robert Taylor',55,'ENTJ','银行行长','bank','h3','曾帮助农场渡过歉收，现须决定开发商续贷。'),person('Anna Taylor',53,'ISTP','风险主管','bank','h3','认为房地产贷款过于集中。'),person('James Anderson',32,'ENTP','信贷员','bank','h4','负责农场贷款，也想购买新房。'),
 person('Olivia Green',31,'ESTJ','农场主','farm','h4','想借款建温室，担心歉收后还贷困难。'),person('Sophie White',24,'ISFP','种植员','farm','h15','从镇外搬来，租约每年重签。'),person('Thomas Clark',41,'ISTJ','养殖负责人','farm','h10','供养镇外读书的孩子，关注饲料价格。'),
 person('Maya',34,'ENFP','面包坊店主','bakery','h5','现有故事人物；想扩充烘焙业务，个人与店铺账分开。'),person('Henry Walker',44,'ISFJ','主面包师','bakery','h5','重视品质，对快速扩张持谨慎态度。'),person('Eric',23,'ESFP','面包坊店员','bakery','h16','现有故事人物；希望增加工时，存钱继续学习。'),
 person('Noah',38,'ISTP','维修工坊店主','workshop','h6','现有故事人物；经营维修与工具业务，想减少对建房订单的依赖。'),person('Laura Martin',47,'ESTJ','采购主管','workshop','h6','熟悉镇外钢材供应商，坚持产品质量。'),person('Ben Harris',26,'ISTP','工具技工','workshop','h17','擅长修机器，希望升任工坊主管。'),
 person('George Lee',39,'ESFJ','杂货店主','market','h7','接手旧店，正在申请短期周转贷款。'),person('Alice Lee',37,'INTJ','采购主管','market','h7','坚持供应平价必需品。'),person('Sam Evans',30,'ENFP','配送员','market','h18','旧桥维修将影响送货路线。'),
 person('Kate Morgan',36,'INFJ','诊所医生','clinic','h11','曾在城市医院任职，担心公共卫生采购减少。'),person('Nina Scott',33,'ISFJ','诊所护士','clinic','h8','熟悉镇民健康状况，希望增加预防保健。'),
 person('Adam Scott',38,'ENTJ','开发公司负责人','developer','h8','新房滞销，下一笔贷款还款将到期。'),person('Mark Turner',42,'ISTP','项目经理','developer','h9','主张先交付现有工程，发现成本超支。'),person('Rachel Turner',40,'INFP','建筑设计师','developer','h9','坚持节能设计和安全标准。'),person('Chris Parker',35,'ESTP','施工员','developer','h11','担心停工后工时减少。'),person('Megan Collins',33,'INTJ','租赁管理员','developer','h19','自己也租房，反对大幅涨租。'),
 person('Daniel Reed',41,'INTJ','新闻社编辑兼负责人','newsroom','h20','从区域报纸回到小镇创办溪湾新闻社；负责选题、编辑和订阅业务，重视连续追踪社区变化。'),
 person('Chloe Bennett',29,'ENFP','社区记者','newsroom','h21','负责居民、商户与公共事务采访，喜欢步行走访；正在整理小镇口述史。')]
export const townOrganizations=[
 {id:'Government',name:'镇政府',sector:'政府',place:'hall',description:'税收、公共服务、道路与土地管理。'},
 {id:'Central Bank',name:'溪湾货币局',sector:'央行',place:'monetary',description:'发行货币、设定利率、管理银行准备金。'},
 {id:'Maple Bank',name:'Maple Bank',sector:'商业银行',place:'bank',description:'吸收存款，发放经营、住房与开发贷款。'},
 {id:'Greenfield Farm',name:'Greenfield Farm',sector:'非房地产企业',place:'farm',description:'蔬菜与养殖；向面包坊和杂货店供货。'},
 {id:'Maple Bakery',name:'Maple Bakery',sector:'非房地产企业',place:'bakery',description:'Maya 的面包坊；Eric 与 Henry 在此工作。'},
 {id:'Noah’s Repairs',name:'Noah’s Repairs',sector:'非房地产企业',place:'workshop',description:'Noah 的维修与工具工坊。'},
 {id:'Main Street Market',name:'Main Street Market',sector:'非房地产企业',place:'market',description:'零售本地食品及镇外日用品。'},
 {id:'Oak Clinic',name:'Oak Clinic',sector:'非房地产企业',place:'clinic',description:'居民诊疗与政府购买的公共卫生服务。'},
 {id:'Creek Gazette',name:'溪湾新闻社 · Creek Gazette',sector:'非房地产企业',place:'newsroom',description:'服务小镇及周边地区的独立新闻机构；两人负责采访、编辑、广告与发行。'},
 {id:'Creek Homes',name:'Creek Homes',sector:'房地产企业',place:'developer',description:'建房、修缮、售房并管理十套出租房和新闻社办公室。'}]
const place=(id,name,type,x,y,description)=>({id,name,type,x,y,description})
const originalPlaces=[
 place('hall','市政厅','civic',230,170,'镇议事厅、财政办公室与土地窗口。'),place('monetary','货币局','civic',490,170,'利率公告与银行结算。'),place('bank','Maple Bank','bank',750,170,'存款、贷款与报表。'),place('clinic','Oak Clinic','clinic',1010,170,'靠近主路，方便步行就医。'),
 place('farm','Greenfield Farm','farm',170,460,'位于镇外缘，靠近灌溉渠。'),place('bakery','Maple Bakery','shop',440,460,'广场旁的日常食品店。'),place('square','中央广场','park',700,460,'步行街、公交站与公共集会空间。'),place('market','Main Street Market','shop',960,460,'临主路的零售与收货点。'),
 place('workshop','Noah’s Repairs','shop',170,750,'靠近货运道路，维修噪声远离住宅。'),place('developer','Creek Homes','office',440,750,'设计、施工与租赁办公室。'),place('newsroom','溪湾新闻社','office',1407,958,'滨河街8号，Creek Homes东侧的河岸编辑部。灰蓝色屋顶、柔和砖墙和报刊架；楼下接待采访，楼上整理稿件。'),place('school','社区教室','public',700,750,'成人教育与社区课程。'),place('water','水厂与泵站','utility',960,750,'供水设施，位于下游边缘。'),
 ...Array.from({length:21},(_,i)=>place(`h${i+1}`,`住宅 ${i+1}`,'home',130+(i%7)*160,1010+Math.floor(i/7)*180,'居民住所；住宅区由林荫步道连接。')),
 place('vacant','待售新房','home',1090,1370,'开发公司持有的待售存货。'),place('bridge','旧桥','public',1160,460,'连接镇外市场的主要通道。'),place('bus','公交站','public',700,600,'前往镇外的公共交通。')]

export const townPlaces=configureExterior(originalPlaces.filter(p=>!['bridge','bus'].includes(p.id)))
export const townRoads=streetEdges.map(([a,b],i)=>({name:'绿荫街道 '+(i+1),x1:streetNodes[a][0],y1:streetNodes[a][1],x2:streetNodes[b][0],y2:streetNodes[b][1]}))
