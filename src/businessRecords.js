import {account,entities} from './gameAccounts.js'
const titles={government:'政府早餐采购',wage:'Eric 加班工资',repair:'Eric 修车费',sale:'Maya 出售个人国债',contribution:'Maya 向面包店投入资本',supplier:'结清面粉货款',loan:'面包店设备贷款',equipment:'购置烤箱'}
const round=n=>Math.round(n*100)/100
export function businessRecords(ids,chapter){return [...new Set(ids)].map((id,i,all)=>{
 const before=all.slice(0,i),after=all.slice(0,i+1),groups=[];
 for(const entity of entities){const a=account(entity,before,chapter),b=account(entity,after,chapter),rows=[];
 for(const [kind,key] of [['资产','assets'],['负债','liabilities'],['损益','profit']]){
 const old=Object.fromEntries(a[key]||[]);for(const [label,value] of b[key]||[]){const change=round(value-(old[label]||0));if(change)rows.push({kind,label,change})}}
 if(rows.length)groups.push({entity,rows});
 }
 const summary=id==='repair'?[{entity:'Noah’s Repairs',text:'收到现金 50 元（付款账户）；耗材使用 20 元（从已有库存领用）'},{entity:'Eric',text:'支出现金 50 元（付款账户）'}]:groups.map(g=>({entity:g.entity,text:g.rows.filter(r=>r.kind==='资产'||r.kind==='负债').map(r=>`${r.label}${r.change>0?'增加':'减少'} ${Math.abs(r.change).toLocaleString('zh-CN')} 元`).join('；')}));
 return {id,key:`${chapter}:business:${id}`,title:titles[id]||id,summary,groups};
})}
export const unreadBusinessRecords=(records,seen)=>records.filter(r=>!seen[r.key])
