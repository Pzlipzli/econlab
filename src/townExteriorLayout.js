import artwork from './townArtworkLayout.json' with {type:'json'}
// Ground-level navigation bounds, independent of the approved PDF artwork.
// Roof/canopy overlap is intentional; these bounds must never resize the artwork.
// [left, top, right, bottom], followed by the street access coordinate.
const site=(asset,box,access)=>({asset,box,access})
export const exteriorLayout={
 farm:site('greenfield-farm',[685,142,970,313],[828,350]),
 hall:site('town-hall',[684,386,965,615],[825,650]),
 square:site('park-square',[646,686,994,914],[820,950]),
 monetary:site('central-bank',[689,985,952,1186],[821,1220]),
 newsroom:{...site('creek-gazette',[1338,894,1467,1021],[1326,866]),overlay:true},
 workshop:site('noah-workshop',[234,535,552,721],[393,734]),
 bank:site('maple-bank',[1071,555,1327,721],[1199,734]),
 apartment:site('rental-apartment',[1187,386,1475,545],[1440,350]),
 clinic:site('oak-clinic',[306,886,568,1022],[610,1022]),
 'apartment-west':site('rental-apartment',[116,1034,408,1186],[262,1220]),
 developer:site('creek-homes',[1074,886,1314,1021],[1030,1021]),
 market:site('main-street-market',[1072,1037,1424,1173],[1248,1220]),
 school:site('licensed:office',[374,1255,572,1452],[473,1220]),
 water:site('licensed:water',[649,1255,772,1385],[711,1220]),
 bakery:site('maple-bakery',[814,1255,994,1410],[904,1220]),
 h1:site('house-cottage-blue',[137,175,348,312],[243,350]),
 h2:site('house-cottage',[371,177,567,314],[469,350]),
 h3:site('house-cottage',[1068,177,1252,314],[1160,350]),
 h7:site('house-cottage-blue',[1267,175,1475,312],[1371,350]),
 h10:site('house-cottage',[237,388,431,505],[80,505]),
 h8:site('house-townhouse-burgundy',[115,1255,280,1417],[198,1220]),
 h9:site('house-townhouse-burgundy',[1082,1255,1247,1415],[1165,1220]),
 h11:site('house-townhouse',[1306,1255,1452,1417],[1379,1220]),
 h4:site('house-garden-ochre',[1630,296,1885,495],[1920,495]),
 h5:site('house-garden',[1630,560,1885,720],[1920,720]),
 h6:site('house-garden-ochre',[1630,885,1885,1058],[1920,1058]),
 vacant:site('house-garden',[1630,1124,1885,1290],[1920,1290])
}
// The six-unit east block and the four-unit west block provide ten rental homes.
export const apartmentBlocks=[
 {id:'apartment',name:'Willow Court · 东楼',homeIds:['h12','h13','h14','h15','h16','h17'],unitCount:6,description:'河西北侧的六套出租住房，共用入口、信箱与楼梯；每户独立居住和记账。'},
 {id:'apartment-west',name:'Willow Court · 西楼',homeIds:['h18','h19','h20','h21'],unitCount:4,description:'西南侧四套独立出租住房：101室Sam、102室Megan、201室Daniel、202室Chloe。新增两户使用原楼宇闲置空间，各自独立厨卫与记账。'}
]
// Keep visible hit areas and their stacking order exactly aligned to the PDF.
for(const [id,entry] of Object.entries(exteriorLayout)){
 const visible=artwork.buildings[id]
 entry.artworkBox=visible.box
 entry.artworkOrder=visible.order
 entry.box[3]=Math.min(entry.box[3],visible.box[3])
 entry.door={x:(visible.box[0]+visible.box[2])/2,y:visible.box[3]}
}
export const exteriorGreenery=artwork.greenery
