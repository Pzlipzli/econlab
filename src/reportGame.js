import {reportEvents,shortEvents,reportNotes} from './dataChapter.js'
import {reportOrder,reportTitles,reportTransfers,cashLabels} from './reportLedger.js'
import {replayLedger,settleEvent} from './settlementInfra.js'
const eventAt={order:reportOrder[0],store:reportOrder[1],arrival:reportOrder[2],flour:reportOrder[3],wage:reportOrder[4],repair:reportOrder[5],repairpay:reportOrder[6]}
export const reportLines=reportEvents.map((e,i)=>({...e,speaker:e.who,zh:e.text,en:e.text,event:eventAt[e.id],task:[i<9?'完成早餐交付与结算':i<16?'核对这一天的生产与收入':i<21?'查清涨价与产量变化':'核实就业，交出今晚的简报','Complete the town report'],end:i===reportEvents.length-1}))
export const reportReachedEvents=(_chapter,index)=>reportLines.slice(0,index+1).map(e=>e.event).filter(Boolean)
export const reportShort={data:{zh:'雨天的早餐订单',en:'Breakfast in the rain',lines:shortEvents.map(e=>({...e,zh:e.text,en:e.text,ledgerIds:reportReachedEvents('data',reportEvents.indexOf(e))}))}}
const cash=a=>a.assets.filter(r=>cashLabels.includes(r[0])||r[0].includes('准备金')).reduce((n,r)=>n+r[1],0)/100
export function reportAccount(entity,ids){
 const s=replayLedger(ids,'data'),base=replayLedger([],'data'),a=s.accounts[entity];
 const opening=cash(base.accounts[entity]),closing=cash(a),net=closing-opening;
 const cashRows=ids.flatMap(id=>(reportTransfers[id]||[]).flatMap(([from,to,n])=>entity===from?[[reportTitles[id],-n/100]]:entity===to?[[reportTitles[id],n/100]]:[]));
 if(entity==='Maple Bank'&&ids.includes('report-supplier'))cashRows.push(['客户跨行支付面粉商',-200]);
 if(entity==='其他银行'&&ids.includes('report-supplier'))cashRows.push(['跨行收到面粉款',200]);
 return {reportChapter:true,personal:['Alice','Eric','Maya','Noah'].includes(entity),assets:a.assets.map(([k,n])=>[k,n/100]),liabilities:a.liabilities.map(([k,n])=>[k,n/100]),equity:a.equity/100,opening,closing,net,cashRows,note:'本次报告日从共同期初独立记账；不与政策分支累计。面包店财务存货按成本计60元，国民核算示例按产出价格计100元。两者估值差40元不产生现金。'+reportNotes}
}
export function reportBusiness(ids){return ids.map((id,i)=>{const j=settleEvent(ids.slice(0,i),id,'data');const groups=j.journal.map(g=>({entity:g.entity,rows:g.postings.map(p=>({journal:true,kind:p.debitCents>0?'借记':'贷记',label:p.account,change:p.debitCents/100}))}));return {id,key:'data:business:'+id,title:reportTitles[id],groups,summary:groups.map(g=>({entity:g.entity,text:g.rows.map(r=>r.label+' · '+r.kind+' '+Math.abs(r.change)+'元').join('；')}))}})}
