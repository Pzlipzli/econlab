// Authored furniture groups use the user's Modern Interiors pack. The passable
// flag belongs only to rugs, wall decor and objects resting on another surface.
const sizes={armchair:[24,36],bookcase:[32,48],'bookcase-wide':[32,48],'bookcase-oak':[32,48],sideboard:[48,28],'sideboard-cream':[48,28],nightstand:[18,24],'table-lamp':[12,20],plant:[16,32],'pot-plant':[20,32],'fruit-basket':[20,24],'vegetable-basket':[20,24],'flower-basket':[20,24],basket:[20,20],wastebasket:[16,20],mirror:[20,32],'noticeboard':[48,24],'wall-art':[18,18],'books-papers':[22,18],cup:[10,10],plate:[14,12],chair:[16,24],'chair-green':[18,18],bench:[48,24],filing:[18,36],cabinet:[32,32],'shelf-food':[32,40],'fridge-shop':[64,48],'display-cabinet':[32,48],lamp:[16,40],tv:[36,32],globe:[16,32]}
const item=(asset,x,y,label,w,h)=>({asset,x,y,w:w??sizes[asset]?.[0]??32,h:h??sizes[asset]?.[1]??32,label,detail:''})
const top=(asset,x,y,label,w,h)=>({...item(asset,x,y,label,w,h),layer:2,passable:true})
const rug=(asset,x,y,w,h,label)=>({...item(asset,x,y,label,w,h),layer:0,passable:true})
const add=(r,...objects)=>r.objects.push(...objects)
function home(r){
 if(!r.householdId)return // The unsold house remains unoccupied, not staged as someone's home.
 const n=Number(r.householdId.slice(1)),single=r.actors.length===1,luxury=r.theme==='河东住宅'
 // Join seating, book storage, lamps and tabletop details into a living area.
 add(r,item('sideboard',143,72,'起居收纳柜',36,28),top(n%2?'books-papers':'tv',145,n%2?76:52,n%2?'随手阅读的书籍':'电视与影音设备',32,n%2?16:30),
 item('armchair',120,119,'沙发旁休闲椅',26,36),item('lamp',20,80,'起居阅读灯'),
 top('cup',80,124,'茶几上的杯子'),top('books-papers',66,133,'茶几上的读物',18,12),
 item('sideboard-cream',135,187,'玄关生活用品柜',30,28),top('basket',140,189,'钥匙与随身物品篮',18,14),
 top('wall-art',111,16,'起居装饰画'),top('noticeboard',168,15,'家庭备忘板',40,22))
 if(!luxury)add(r,item('plant',224,73,'书柜旁绿植'))
 // A sleeping area with real storage and bedside groups, not just a bed on the floor.
 add(r,rug(n%2?'rug-green':'rug-gold',277,122,169,52,'卧室地毯'),item('nightstand',328,76,'床头柜'),top('table-lamp',330,62,'床头阅读灯'),
 item('sideboard',278,137,'卧室衣物抽屉柜'),top('books-papers',286,136,'私人读物',22,16),item('sideboard-cream',414,140,'换季用品收纳',34,28),
 top('mirror',448,69,'穿衣镜',12,39),top('wall-art',291,14,'卧室挂画'))
 if(single)add(r,item('chair-green',362,117,'书桌座椅'),top('cup',377,77,'学习桌水杯'))
 else add(r,top('books-papers',357,136,'共享书桌资料',19,14))
 // Kitchen wall storage, tableware and bathroom supplies keep the doorway clear.
 add(r,top('cabinet',30,234,'厨房吊柜',46,18),top('noticeboard',89,235,'食谱与采购清单',33,15),
 top('plate',196,268,'餐桌餐盘'),top('cup',215,270,'餐桌杯子'),item('chair',194,300,'餐椅',18,18),
 item('basket',23,301,'厨房杂物篮',20,17),top('fruit-basket',136,247,'当季水果',20,20),
 top('mirror',287,201,'盥洗镜',28,18),item('cabinet',280,278,'洗浴用品收纳',31,33),
 item('basket',405,282,'衣物篮',24,28),rug('rug-green',327,283,57,22,'浴室防滑垫'))
 r.description+=' 家具按起居、睡眠、备餐与洗浴成组布置，并补充日常收纳和桌面用品。'
}
const extras={
 hall:[item('bookcase-wide',18,74,'公共事务档案'),item('filing',263,83,'工程档案'),item('filing',286,111,'许可文件'),
 item('sideboard',111,207,'窗口资料架',44,28),top('books-papers',120,207,'申请表与宣传册'),
 rug('rug-green',287,210,111,96,'议事区地毯'),item('chair',284,245,'议事座椅'),item('chair',383,245,'议事座椅'),
 item('bench',112,291,'居民等候座椅'),item('plant',190,280,'等候区绿植'),top('noticeboard',160,15,'公共告示栏'),item('wastebasket',24,289,'废纸回收桶')],
 monetary:[item('bookcase-wide',116,78,'经济统计档案'),item('filing',252,86,'结算凭证柜'),
 item('sideboard',158,246,'资料整理柜',56,32),top('books-papers',172,248,'统计资料'),
 rug('rug-gold',233,212,126,88,'政策讨论区地毯'),item('chair',230,244,'会议座椅'),item('chair',348,244,'会议座椅'),
 item('bench',258,287,'会议座椅'),top('books-papers',274,241,'政策会议资料'),top('cup',319,245,'会议水杯'),
 item('bookcase-oak',395,226,'研究资料柜'),top('noticeboard',169,14,'政策与结算日程'),item('plant',172,286,'资料区绿植')],
 bank:[item('filing',135,84,'经营档案'),item('filing',270,83,'贷款风险档案'),item('filing',310,83,'客户资料柜'),
 item('sideboard',112,207,'业务单据填写台'),top('books-papers',122,207,'存取款与贷款表格'),
 rug('rug-green',126,247,122,61,'客户等候区地毯'),item('bench',198,260,'客户等候座椅'),
 item('plant',266,265,'等候区绿植'),item('chair',361,253,'信贷咨询椅'),item('wastebasket',103,273,'废纸回收桶'),
 top('noticeboard',164,14,'营业与业务公告'),top('plate',167,269,'等候区小托盘')],
 farm:[item('cabinet',110,80,'农务资料柜'),item('crate',311,89,'种植用具箱',40,40),
 item('sideboard',167,211,'分拣台',72,34),top('vegetable-basket',174,211,'新收蔬菜'),top('fruit-basket',207,211,'待分拣果品'),
 item('crate',179,269,'周转箱',40,40),item('basket',254,261,'饲料量具篮'),item('cabinet',414,87,'清洁工具柜'),
 top('noticeboard',150,14,'种植和养殖计划'),item('plant',28,290,'试种盆栽'),item('seed-tray',315,52,'育苗准备托盘',42,28)],
 bakery:[item('cabinet',301,82,'烘焙器具柜'),item('sideboard',26,190,'出炉冷却架',51,28),
 top('plate',35,189,'面包试吃盘'),top('cup',58,195,'试吃配饮'),item('sideboard',107,190,'包装备料台',48,30),
 top('basket',113,188,'包装材料篮'),item('shelf-food',270,245,'烘焙产品陈列'),
 rug('rug-gold',317,232,102,76,'用餐区地毯'),top('plate',348,255,'顾客餐盘'),top('cup',370,255,'热饮'),
 item('sideboard-cream',341,195,'饮品与餐具台',58,30),top('cup',353,195,'备用杯具'),top('basket',374,197,'餐巾收纳'),
 top('noticeboard',165,14,'当日烘焙安排'),top('books-papers',123,89,'配方记录'),item('wastebasket',284,96,'分类收纳桶')],
 workshop:[item('cabinet',118,99,'精密工具柜'),item('filing',301,100,'配件目录柜'),
 item('sideboard',319,200,'零件分拣柜',67,30),top('basket',328,201,'小零件盒'),top('books-papers',355,201,'零件清单'),
 item('crate',410,207,'回收零件箱',34,34),item('cabinet',117,247,'采购资料柜'),
 item('bench',26,289,'工坊更衣长凳'),item('wastebasket',404,256,'废料桶'),top('noticeboard',142,15,'维修排期板'),
 top('books-papers',59,111,'设备检修手册'),top('basket',230,112,'常用零件篮',17,15)],
 market:[item('shelf-food',262,83,'日用品陈列架'),item('shelf-food',397,83,'季节商品货架'),
 item('shelf-food',134,175,'中央货架 · 日常食品'),item('shelf-food',190,175,'中央货架 · 清洁用品'),
 item('sideboard',134,228,'生鲜陈列台',89,32),top('vegetable-basket',144,228,'新鲜蔬菜'),top('fruit-basket',179,228,'当季水果'),
 item('basket',106,276,'购物篮'),item('basket',128,276,'备用购物篮'),item('crate',397,228,'待配送商品',34,34),
 top('noticeboard',160,14,'营业和到货公告'),top('books-papers',350,249,'配送地址与装箱单')],
 clinic:[item('cabinet',105,80,'诊疗用品柜'),item('medicine',414,80,'护理耗材柜',32,44),
 item('sideboard-cream',295,137,'护理准备台',98,30),top('basket',310,138,'清洁护理用品'),top('books-papers',348,138,'护理记录'),
 item('sideboard',114,233,'健康资料台',50,30),top('books-papers',124,234,'健康宣传册'),
 rug('rug-green',184,238,151,62,'候诊区地毯'),item('plant',354,258,'候诊区绿植'),item('wastebasket',30,136,'诊疗区收纳桶'),
 top('noticeboard',170,14,'门诊信息'),item('filing',400,233,'病历资料柜')],
 developer:[item('filing',84,80,'管理资料'),item('filing',169,80,'进度资料'),item('filing',254,80,'设计资料'),item('filing',339,80,'施工资料'),item('filing',423,80,'租赁资料'),
 item('bookcase-wide',18,241,'工程规范'),rug('rug-green',47,226,123,78,'图纸讨论区地毯'),
 item('sideboard',300,205,'租赁资料展示台',70,28),top('books-papers',310,205,'户型和租赁资料'),
 item('chair',281,251,'来访座椅'),item('chair',345,251,'来访座椅'),top('noticeboard',168,14,'项目安排'),
 item('plant',418,206,'接待区绿植'),top('books-papers',81,246,'施工图与设计稿'),item('bench',297,292,'租赁等候座椅')],
 school:[item('bookcase-wide',20,61,'社区共享书籍'),item('cabinet',118,65,'教学用品柜'),
 item('sideboard',286,64,'课堂演示台',70,30),top('books-papers',300,65,'课堂教材'),
 top('noticeboard',160,14,'社区课程公告'),item('bookcase-oak',436,142,'补充读物'),
 item('sideboard-cream',20,282,'学员用品柜',80,28),item('sideboard',345,282,'课堂资料柜',69,28)],
 water:[item('cabinet',382,79,'设备配件柜'),item('filing',424,85,'检修资料柜'),
 item('sideboard',129,195,'工具准备台',82,30),top('basket',141,195,'巡检工具篮'),top('books-papers',171,196,'巡检记录'),
 item('crate',281,194,'备用零件箱',38,38),item('crate',330,194,'备用管件箱',38,38),
 item('bench',36,289,'值班休息长凳'),top('noticeboard',164,14,'设备巡检安排')],
 'apartment-lobby':[item('mailboxes',157,90,'住户信件与通知',64,32),item('sideboard',77,145,'快递暂存柜',90,32),top('basket',87,144,'小件物品篮'),
 top('noticeboard',170,14,'公寓公告板'),rug('rug-green',48,225,148,74,'门厅会客区地毯'),
 item('bench',128,249,'会客座椅'),item('coffee-table',94,281,'门厅茶几',45,23),
 item('bookcase',294,235,'共享书架'),item('sideboard',344,252,'便民用品柜',54,30),top('plant',365,238,'门厅盆栽'),
 item('wastebasket',419,233,'公共回收桶')]
}
export function enrichInteriors(rooms){for(const r of rooms){if(r.kind==='home'){home(r);continue}
 // Every staffed desk has a chair, a lamp and working papers. Floor mats anchor
 // the furniture groups without occupying circulation space.
 const desks=r.objects.filter(o=>['desk','desk-wood'].includes(o.asset))
 for(const desk of desks){add(r,rug('rug-gold',desk.x-7,desk.y-4,desk.w+14,desk.h+17,'工位地垫'),item('chair-green',desk.x+10,desk.y-(desk.y>200?15:23),'办公座椅'),top('books-papers',desk.x+3,desk.y+6,'正在处理的资料',18,13),top('table-lamp',desk.x+desk.w-13,desk.y-1,'桌面工作灯',10,17))}
 add(r,...(extras[r.id]||[]))
 if(r.id==='school')for(const desk of r.objects.filter(o=>o.asset==='school-desk'))add(r,top('books-papers',desk.x+6,desk.y+5,'课本与笔记',20,13))
 }return rooms}
