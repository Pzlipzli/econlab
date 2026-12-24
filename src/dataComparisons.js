import {baselineData} from './dataChapter.js'
import {say} from './predictions/guidedText.js'

function group(step,tab,question,plans){
 const start=step===2?{...baselineData,exit:0}:baselineData
 return {kind:'data',step,tab:say(...tab),question:say(...question),
  plans:plans.map(([zh,en,patch])=>({label:say(zh,en),params:{...start,...patch}}))}
}
export const dataCases=[
 group(0,['一笔生产，三种核对','Accounting for output'],
  ['学校少收十份，会少生产十份吗？核对支出、增加值和次日库存。','If the school takes ten fewer meals, does output fall? Check spending, value added and inventory.'],[
   ['收 40 份','Take 40',{}],['收 30 份','Take 30',{delivered:30}],
   ['全部收货','Take all',{delivered:50}],['全部入库','Store all',{delivered:0}]
  ]),
 group(1,['把价格和数量分开','Prices and quantities'],
  ['哪两种变化都让名义产出升到 680？再比较实际产出和物价。','Which two changes raise nominal output to 680? Compare real output and prices.'],[
   ['归档日','Report day',{}],['早餐涨价','Price rises',{breadP:12}],
   ['早餐增产','Output rises',{breadQ:60}],['进口茶涨价','Tea price rises',{teaP:20}]
  ]),
 group(2,['失业率为何下降','Why unemployment falls'],
  ['五人离开失业名单，怎样判断新增了多少工作？','Five people leave unemployment. How can we tell how many found jobs?'],[
   ['原始调查','First survey',{}],['5 人退出','5 stop looking',{exit:5}],
   ['5 人就业','5 find work',{hire:5}],['3 退 2 就业','3 stop, 2 hired',{exit:3,hire:2}]
  ])
]
export function dataCase(step,i=0){
 const {kind,tab,plans}=dataCases[step]
 return {kind,tab,step,params:{...plans[i].params}}
}
