import {enrichInteriors} from './townInteriorFurnishing.js'
import {townPeople} from './testTownData.js'
const S={ 'sofa-blue':[64,32],'sofa-cream':[64,32],'sofa-ochre':[48,32],armchair:[20,32],bookcase:[32,48],'bookcase-wide':[32,48],desk:[40,36],'desk-wood':[40,36],wardrobe:[32,48],'wardrobe-white':[32,32],plant:[16,32],palm:[24,40],'coffee-table':[40,24],table:[40,40],chair:[16,24],'chair-green':[16,16],'dining-chair':[16,28],'rug-red':[96,64],'rug-blue':[40,64],'shelf-food':[32,40],'fridge-shop':[64,48],mailboxes:[64,32],bench:[48,24],window:[40,32],'window-curtain':[48,32],painting:[32,16],map:[48,32],'school-desk':[32,32],'school-chair':[16,16],blackboard:[64,40],globe:[16,32],filing:[16,32],cabinet:[32,32],lamp:[16,40],tv:[32,32]}
const o=(asset,x,y,label,detail='',w,h)=>({asset,x,y,w:w??S[asset]?.[0]??48,h:h??S[asset]?.[1]??48,label,detail})
const z=(id,label,rect,floor='floor-wood')=>({id,label,rect,floor})
const actor=(p,x,y,activity,span=16)=>({id:p.id,x,y,activity,route:[{x,y},{x:x+span,y}]})
const peopleFor=(field,id)=>townPeople.filter(p=>p[field]===id)
const shell=(id,name,kind='work')=>({id,placeId:id,name,kind,width:480,height:336,wall:'#d6dfcd',zones:[z('back','工作区',[16,46,448,126],'floor-carpet'),z('front','接待与交流',[16,172,448,148],'floor-light')],walls:[],objects:[o('window',44,12,'采光窗'),o('window',392,12,'采光窗'),o('palm',433,275,'室内绿植')],actors:[],description:'',note:''})
const homes=[
 ['h1','Carter 家','家庭住宅','公共事务占据两人的日常，书柜保存社区资料，餐桌留给下班后的交流。','bookcase','社区资料与阅读角'],
 ['h2','Brown 家','家庭住宅','Sarah 的经济书籍与 Michael 的收藏分区存放；两个独立阅读位置保持安静。','globe','经济阅读角'],
 ['h3','Taylor 家','家庭住宅','Robert 与 Anna 各有书桌，起居区用于休息，工作文件收入柜中。','filing','私人文件柜'],
 ['h4','James 与 Olivia 的家','河东住宅','临河住宅拥有宽敞的阅读起居区；James 的书桌与 Olivia 的育苗角各有位置。','seed-tray','Olivia 的育苗角'],
 ['h5','Maya 与 Henry 的家','河东住宅','厨房与餐桌是两人交流食谱的地方；卧室与起居空间分开。','bookcase','烘焙与食谱收藏'],
 ['h6','Noah 与 Laura 的家','河东住宅','收藏与工具保养角靠近书桌，生活区留出宽敞通道，不作为营业工坊。','tools','私人工具保养角'],
 ['h7','Lee 家','家庭住宅','George 与 Alice Lee 用餐桌规划日常生活，书柜与电视组成安静的休息区。','tv','家庭起居角'],
 ['h8','Nina 与 Adam 的家','家庭住宅','两人的工作节奏不同，独立床位与阅读角兼顾休息和阅读。','lamp','安静阅读角'],
 ['h9','Turner 家','家庭住宅','Mark 与 Rachel 收藏建筑书籍与设计草图，起居区有一张共享设计桌。','plan-table','设计草图桌'],
 ['h10','Jack 与 Thomas 的家','家庭住宅','耐用的家具、充足的收纳和可供家人来访的餐桌组成务实的生活空间。','wardrobe-white','生活用品收纳'],
 ['h11','Kate 与 Chris 的家','家庭住宅','工作服与书籍分别收纳；柔和的起居区供忙碌一天后休息。','bookcase','阅读与学习角'],
 ['h12','Lucy 的家','单人租住','以阅读和写作为主的小套间，独立书桌、床位、厨房和卫浴。','bookcase','Lucy 的阅读收藏'],
 ['h13','Emily 的家','单人租住','经济分析员的书桌靠近书柜，生活用品保持简洁，留出学习空间。','globe','Emily 的经济阅读角'],
 ['h14','Alice 的家','单人租住','温暖的单人套间，书桌用于下班后学习财务，沙发供朋友短坐。','bookcase','Alice 的财务学习角'],
 ['h15','Sophie 的家','单人租住','窗边植物与育苗托盘体现种植兴趣，紧凑家具保留生活通道。','seed-tray','Sophie 的植物角'],
 ['h16','Eric 的家','单人租住','把学习桌放在采光处，给继续学习的计划留出专门空间。','school-desk','Eric 的学习桌'],
 ['h17','Ben 的家','单人租住','工具收藏与生活区分开，小书桌用来阅读维修手册。','tools','Ben 的工具收藏'],
 ['h18','Sam 的家','单人租住','便于收纳的紧凑住所，地图和书桌用于安排日常出行。','map','Sam 的路线阅读角'],
 ['h19','Megan 的家','单人租住','整洁的文件收纳、阅读灯和独立书桌，适合安静居住。','filing','Megan 的个人资料柜'],
 ['h20','Daniel Reed 的家 · 西楼201室','单人租住','编辑的独立套间；书柜留着旧报纸和地方史，工作资料在书桌边分类存放。','bookcase','Daniel 的报纸与地方史'],
 ['h21','Chloe Bennett 的家 · 西楼202室','单人租住','记者的独立套间；书桌用来整理采访笔记，地图上标出日常走访地点。','map','Chloe 的采访路线']
]
function homeRoom([id,name,theme,description,accent,accentLabel],empty=false){
 const residents=empty?[]:peopleFor('home',id),index=Number(id.slice(1))||20,single=residents.length<=1,room=shell(id,name,'home');room.theme=theme;room.description=description;room.householdId=empty?null:id;room.placeId=/^h1[2-7]$/.test(id)?'apartment':['h18','h19','h20','h21'].includes(id)?'apartment-west':id;room.tenure=index>=12?'rental_only':'owner_occupied';if(empty)room.tenure='for_sale';room.wall=['#e1d9c3','#d1dfd1','#d7dae5','#ded6c9'][index%4];room.note=empty?'待售空置房，无常住居民。':room.tenure==='rental_only'?'仅出租住宅；住户财务与房东财务分别查看。':'私人住所；展示登记居住者的生活环境。';
 room.zones=[z('living','起居与阅读',[16,46,236,178],index%2?'floor-light':'floor-wood'),z('sleep','睡眠与收纳',[260,46,204,146],'floor-carpet'),z('kitchen','厨房与用餐',[16,232,236,88],'floor-light'),z('bath','独立卫浴',[260,200,204,120],'floor-tile')];
 room.walls=[[252,46,8,100],[252,202,8,62],[16,224,176,8],[288,192,176,8]];
 room.objects=[o('window-curtain',42,12,'起居室窗户'),o('window',340,12,'卧室窗户'),o('kitchen',30,252,'厨房水槽与橱柜'),o('stove',80,252,'灶台与烤箱'),o('fridge',132,252,'冰箱'),o('table',188,266,'餐桌','供日常用餐和交流。',40,34),o('sink',278,220,'洗手台'),o('toilet',337,220,'卫生间'),o('shower',401,220,'淋浴间'),o('plant',441,276,'室内绿植')];
 if(!empty){room.objects.push(o(index%2?'sofa-cream':'sofa-blue',38,72,'沙发'),o('rug-red',32,112,'起居地毯','',104,58),o('coffee-table',65,123,'茶几'),o('bookcase',188,65,'书柜'),o('bed',278,67,'独立床位'),o(single?'desk':'bed',350,67,single?'私人书桌':'独立床位'),o('wardrobe',417,65,'衣物收纳'),o(accent,164,135,accentLabel,description,32,32),o('plant',28,178,'绿植'));if(!single)room.objects.push(o('desk',350,132,'共享书桌','个人学习与整理资料。',36,32));if(theme==='河东住宅')room.objects.push(o('armchair',130,72,'临窗休闲椅'),o('painting',153,14,'装饰画'),o('lamp',225,70,'阅读落地灯'));room.actors=residents.map((p,i)=>actor(p,i?188:78,i?210:195,i?'整理个人物品':'在起居区休息',i?25:30))}
 return room
}
const rooms=homes.map(h=>homeRoom(h))
function workplace(id,name,description,zones,objects,spots){const r=shell(id,name);r.description=description;r.zones=zones;r.objects.push(...objects);r.actors=peopleFor('work',id).map((p,i)=>actor(p,spots[i][0],spots[i][1],`${p.job} · ${spots[i][2]}`,spots[i][3]??16));if(['hall','monetary','bank','developer'].includes(id))r.walls=[[16,182,169,7],[300,182,164,7]];if(id==='clinic')r.walls=[[260,46,7,110],[16,182,85,7],[300,182,164,7]];r.note='展示该机构的工作人员与岗位空间；点击人物查看资料和财务。';rooms.push(r);return r}
const two=(a,b,back='floor-carpet')=>[z('back',a,[16,46,448,126],back),z('front',b,[16,172,448,148],'floor-light')]
workplace('hall','市政厅 · 公共服务大厅','财政、许可、工程与镇务各有工位；前厅保留居民等候和议事空间。',two('镇务与财政','许可窗口与公共议事'),[
 o('desk-wood',54,80,'Emma · 镇务办公桌'),o('desk',165,80,'David · 财政工位'),o('filing',229,78,'财政档案柜'),o('map',290,65,'公共工程图'),o('plan-table',335,94,'Jack · 公共工程桌'),o('counter',45,242,'Lucy · 住房许可窗口'),o('mailboxes',125,246,'公共文件收纳'),o('table',304,238,'议事桌','居民与工作人员交流的公共桌。',72,48),o('bench',350,283,'等候座椅')],[[70,151,'处理镇务'],[181,151,'核对预算'],[68,223,'办理许可'],[347,176,'查看工程图']])
workplace('monetary','溪湾货币局 · 结算与研究','政策研究、准备金结算与档案保管分区布置。',two('政策研究与银行结算','会议与资料保管'),[
 o('desk-wood',50,85,'Sarah · 政策工位'),o('desk',178,85,'Michael · 结算工位'),o('desk',320,85,'Emily · 研究工位'),o('bookcase',390,76,'经济资料'),o('vault',55,246,'结算档案保管柜'),o('filing',122,246,'账簿归档'),o('table',248,235,'政策讨论桌','',96,48),o('globe',369,235,'国际经济参考')],[[66,155,'研究政策'],[194,155,'核对结算'],[337,155,'分析经济数据']])
workplace('bank','Maple Bank · 营业厅','柜台办理存取款，信贷桌接待借款人；行长与风险主管有独立工位。',two('经营与风险管理','柜台与信贷接待'),[
 o('desk-wood',65,83,'Robert · 行长办公桌'),o('desk',205,83,'Anna · 风险工位'),o('vault',362,78,'保管区'),o('counter',48,246,'Alice · 业务柜台'),o('bench',143,260,'客户等候区'),o('desk',315,244,'James · 信贷接待桌'),o('filing',386,240,'贷款资料柜')],[[69,223,'办理柜台业务'],[81,157,'管理银行经营'],[221,157,'审核风险'],[332,220,'接待贷款申请']])
workplace('farm','Greenfield Farm · 农场工作室','农务管理、育苗和饲料准备在室内完成，种植与养殖区仍位于室外。',two('育苗与农务记录','饲料与物资准备','floor-light'),[
 o('desk-wood',48,83,'Olivia · 农务记录桌'),o('seed-tray',191,91,'Sophie · 育苗台'),o('seed-tray',250,91,'育苗托盘'),o('crate',365,83,'农用物资'),o('crate',45,246,'饲料储存'),o('crate',105,246,'饲料储存'),o('workbench',291,244,'Thomas · 养殖准备台'),o('sink',359,244,'清洁水槽'),o('map',300,10,'农田分区图')],[[66,159,'记录农务'],[211,174,'照看育苗'],[306,223,'准备养殖物资']])
workplace('bakery','Maple Bakery · 烘焙与零售','后场烘焙、备料与清洁，前场陈列、收银和顾客用餐；Maya、Henry、Eric 各有岗位。',two('烘焙与备料','面包陈列与零售','floor-tile'),[
 o('oven',42,83,'Henry · 烘焙炉'),o('workbench',111,83,'面团操作台'),o('sink',176,83,'清洁水槽'),o('fridge',242,83,'原料冷藏'),o('desk-wood',353,83,'Maya · 经营记录桌'),o('bread-rack',39,248,'面包陈列'),o('bread-rack',105,248,'每日面包'),o('counter',196,248,'Eric · 收银与包装台'),o('table',341,248,'顾客用餐桌'),o('chair',323,256,'座椅'),o('chair',388,256,'座椅')],[[369,158,'安排经营'],[83,166,'准备烘焙'],[213,225,'接待顾客']])
workplace('workshop','Noah’s Repairs · 维修工坊','三组工位分别用于诊断维修、物料采购和工具操作，工具与备件集中存放。',two('维修与工具操作','采购接待与备件','floor-light'),[
 o('tools',43,51,'维修工具墙'),o('workbench',42,105,'Noah · 维修台'),o('tools',215,51,'常用工具墙'),o('workbench',214,105,'Ben · 工具台'),o('cabinet',365,93,'安全收纳柜'),o('desk',58,246,'Laura · 采购工位'),o('crate',185,245,'待用零件'),o('crate',246,245,'维修配件'),o('filing',350,246,'订单与采购记录')],[[60,187,'检查维修件'],[74,223,'整理采购单'],[231,187,'整理工具']])
workplace('market','Main Street Market · 杂货与配送','货架、冷藏、采购和配送准备各自分区；中央通道留给顾客选购。',two('食品与日用品陈列','结账与配送准备','floor-light'),[
 o('shelf-food',42,83,'食品货架'),o('shelf-food',100,83,'日用品货架'),o('fridge-shop',173,83,'冷藏陈列柜'),o('desk',337,83,'Alice Lee · 采购桌'),o('counter',48,246,'George · 收银柜台'),o('crate',270,246,'配送周转箱'),o('plan-table',337,246,'Sam · 配送分拣台')],[[65,223,'接待顾客'],[353,162,'整理采购'],[351,223,'准备配送']])
workplace('clinic','Oak Clinic · 诊疗与护理','诊疗床与药品柜位于后区，前区安排登记、护理与等候座椅。',two('诊疗与药品保管','护理登记与等候','floor-tile'),[
 o('exam-bed',46,80,'诊疗床'),o('desk',150,83,'Kate · 诊疗记录桌'),o('medicine',295,80,'药品保管柜'),o('sink',370,80,'诊疗洗手台'),o('counter',46,246,'Nina · 护理登记台'),o('bench',198,254,'等候座椅'),o('bench',280,254,'等候座椅')],[[166,161,'查看诊疗记录'],[64,223,'安排护理登记']])
workplace('developer','Creek Homes · 设计施工与租赁','负责人、项目经理、设计师、施工员和租赁管理员各有工位，下方设图纸讨论区和租赁接待区。',two('项目团队工位','图纸讨论与租赁接待'),[
 ...['Adam · 管理','Mark · 项目','Rachel · 设计','Chris · 施工','Megan · 租赁'].map((name,i)=>o(i===0?'desk-wood':'desk',37+i*85,83,name+'工位')),
 o('plan-table',58,242,'共享图纸桌','图纸与工程安排的讨论空间。',96,54),o('bookcase',185,244,'设计与工程规范'),o('table',300,246,'租赁接待桌'),o('filing',392,245,'租约档案')],[[53,161,'管理项目'],[138,161,'核对进度'],[223,161,'修改设计'],[308,161,'整理施工计划'],[393,161,'管理租约']])
workplace('newsroom','溪湾新闻社 · 编辑部','编辑、采访与档案工作集中在这里；前厅接待读者和受访者，墙上的选题板记录正在跟进的社区新闻。',two('编辑与采访资料','读者接待与报刊陈列','floor-light'),[
 o('desk-wood',60,82,'Daniel · 编辑桌','整理稿件、安排采访与发行计划。'),o('desk',240,82,'Chloe · 记者工位','整理走访笔记、录音和照片。'),o('filing',360,78,'新闻档案柜'),o('bookcase',405,76,'地方史与资料'),o('blackboard',156,14,'本周选题板','社区人物、商户经营和公共事务。',64,30),o('counter',48,245,'读者服务台','订阅、广告咨询与来信接收。'),o('books-papers',140,248,'本期报纸','印刷由镇外印刷商承担。',32,24),o('table',300,244,'采访会客桌'),o('bench',353,267,'受访者座椅'),o('cabinet',216,248,'采访器材柜')],[[76,158,'编辑稿件'],[256,158,'整理采访笔记']])
const school=shell('school','社区教室 · 成人学习','public');school.description='社区课程、居民自学与小组讨论共用的教室。';school.zones=two('教学与阅读','小组学习','floor-light');school.objects.push(o('blackboard',208,57,'教学黑板'),o('globe',75,57,'教学地球仪'),o('bookcase',392,65,'共享书籍'));for(let y of [136,218])for(let x of [56,156,272,372])school.objects.push(o('school-desk',x,y,'学习桌'),o('school-chair',x+8,y+34,'学习椅'));school.note='公共设施，无新增固定员工。';rooms.push(school)
const water=shell('water','水厂 · 泵站与值班间','public');water.description='设备间布置水泵和控制记录台，值班区保留清洁与备品储存。';water.zones=two('泵组与设备检查','值班与备品','floor-tile');water.objects.push(o('pump',60,92,'一号泵组'),o('pump',170,92,'二号泵组'),o('pump',280,92,'备用泵组'),o('desk',53,245,'公共工程巡检桌'),o('tools',180,242,'检修工具'),o('cabinet',288,245,'备品柜'),o('sink',362,245,'清洁水槽'));water.note='由现有公共工程岗位巡检，不新增居民或独立财务主体。';rooms.push(water)
const lobby=shell('apartment-lobby','Willow Court · 公共门厅','lobby');lobby.placeId='apartment';lobby.description='三层六套独立出租住房，共用信箱、门厅与楼梯。选择房号进入对应住户的家。';lobby.zones=two('信箱与楼梯','住户公共门厅','floor-light');lobby.objects.push(o('mailboxes',80,90,'六户共用信箱'),o('stairs',340,70,'楼梯','连接三层独立套间。',64,94),o('bench',70,249,'等候座椅'),o('plant',170,245,'门厅绿植'));lobby.tenure='rental_only';lobby.note='整栋仅出租；六户保持独立居住与独立记账。';rooms.push(lobby)
rooms.push(homeRoom(['vacant','待售新房 · 空置室内','待售新房','已配备基础厨卫，生活家具尚未入住。','plant','绿植'],true))
export const townInteriors=enrichInteriors(rooms)
export const roomsForPlace=(placeId,list=townInteriors)=>list.filter(r=>r.placeId===placeId)
export function interiorActorPosition(a,time){const phase=(time*.16)%2,t=phase<=1?phase:2-phase,start=a.route[0],end=a.route[1];return {x:start.x+(end.x-start.x)*t,y:start.y+(end.y-start.y)*t,direction:phase<=1?0:12,frame:Math.floor(time*5)%6}}
