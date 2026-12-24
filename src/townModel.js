export const people={Alice:{age:26,education:'金融学本科',educationEn:'BSc Finance',role:'银行工作人员',roleEn:'Bank clerk',home:'aliceHome',work:'bank'},Eric:{age:23,education:'职业学院 · 烘焙专业',educationEn:'Vocational baking diploma',role:'面包店员工',roleEn:'Bakery employee',home:'ericHome',work:'bakery'},Maya:{age:34,education:'工商管理专科',educationEn:'Business diploma',role:'面包店店主',roleEn:'Bakery owner',home:'mayaHome',work:'bakery'},Noah:{age:38,education:'机械维修职业教育',educationEn:'Mechanical trade school',role:'维修店店主',roleEn:'Repair-shop owner',home:'noahHome',work:'workshop'}}
export const places=[
{id:'government',name:'市政厅',en:'Town Hall',x:160,y:110,type:'civic',address:'市政大道 1 号',description:'政府预算与早餐采购。可查看财政资产、国债负债和税收。',entity:'政府'},
{id:'centralBank',name:'央行办事处',en:'Central Bank',x:430,y:110,type:'civic',address:'市政大道 2 号',description:'发布货币政策，组织公开市场操作。可查看基础货币及准备金核对。',entity:'央行'},
{id:'bank',name:'Maple 银行',en:'Maple Bank',x:700,y:110,type:'bank',address:'市政大道 8 号',description:'Alice 工作的地方。居民办理金融业务，商店进行结算。',entity:'Maple Bank'},
{id:'bakery',name:'Maple 面包店',en:'Maple Bakery',x:160,y:300,type:'shop',address:'商业街 1 号',description:'Maya 经营，Eric 在这里工作。工资和经营付款在店内发起。',entity:'Maple Bakery'},
{id:'park',name:'中央广场',en:'Town Square',x:430,y:300,type:'park',address:'商业街与枫叶路交会处',description:'连接商业区、住宅区与市政区。'},
{id:'workshop',name:'Noah 维修店',en:'Noah’s Repairs',x:700,y:300,type:'shop',address:'商业街 9 号',description:'维修、设备项目咨询，居民在这里支付维修费。',entity:'Noah’s Repairs'},
{id:'aliceHome',name:'Alice 的家',en:'Alice’s Home',x:105,y:500,type:'home',address:'林荫巷 1 号',description:'Alice 的住所。',entity:'Alice'},
{id:'ericHome',name:'Eric 的家',en:'Eric’s Home',x:305,y:500,type:'home',address:'林荫巷 3 号',description:'Eric 的住所。',entity:'Eric'},
{id:'mayaHome',name:'Maya 的家',en:'Maya’s Home',x:555,y:500,type:'home',address:'林荫巷 5 号',description:'Maya 的住所，与面包店分开。',entity:'Maya'},
{id:'noahHome',name:'Noah 的家',en:'Noah’s Home',x:755,y:500,type:'home',address:'林荫巷 7 号',description:'Noah 的住所，与维修店分开。',entity:'Noah'}]
export const roads=[{name:'市政大道',d:'M30 190H850'},{name:'商业街',d:'M30 380H850'},{name:'林荫巷',d:'M30 580H850'},{name:'枫叶路',d:'M430 190V580'}]
export function routeBetween(from,to){
 const a=places.find(p=>p.id===from),b=places.find(p=>p.id===to)
 if(!a||!b)return []
 return [{x:a.x,y:a.y+80},{x:430,y:a.y+80},{x:430,y:b.y+80},{x:b.x,y:b.y+80}]
}
export function stageCast(l){if(l.cast)return l.cast;const host={bank:'Alice',bakery:'Maya',workshop:'Noah'}[l.scene];return [...new Set([host,'Alice',l.speaker,...(l.payment?[l.payment.from,l.payment.to].filter(n=>people[n]):[])])].filter(Boolean)}
