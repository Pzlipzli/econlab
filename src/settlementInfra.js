import {reportSnapshot,reportTransfers} from './reportLedger.js'
import {account,entities} from './gameAccounts.js'
import {publicState} from './publicAccounts.js'
import {town} from './townEconomy.js'
import {roundedCents,integer} from './money.js'
import {equipmentLoanPrincipal,quotedBond} from './marketQuotes.js'
const sum=rows=>rows.reduce((n,r)=>integer(n+r[1]),0)
const rows=rs=>(rs||[]).map(([name,value])=>{const n=roundedCents(value);if(Math.abs(value*100-n)>0.0001)throw Error('账簿存在不足一分的金额：'+name);return [name,n]})
const value=(rs,label)=>rs.find(r=>r[0]===label)?.[1]||0
const eq=(a,b,label)=>{if(a!==b)throw Error(`结算核对失败：${label}（差额 ${a-b} 分）`)}
const eventIds=new Set(['government','wage','repair','sale','contribution','supplier','loan','equipment'])
export function ledgerSnapshot(ids,chapter){
 if(new Set(ids).size!==ids.length)throw Error('交易编号重复，拒绝重复入账');
 if(chapter==='data')return reportSnapshot(ids,ledgerSnapshot([],'intro'));
 if(ids.some(id=>!eventIds.has(id)))throw Error('未知交易');
 const accounts=Object.fromEntries(entities.map(id=>{const a=account(id,ids,chapter);return [id,{assets:rows(a.assets),liabilities:rows(a.liabilities),equity:roundedCents(a.equity)}]}));
 const s=publicState(ids,chapter);return {chapter,ids:[...ids],accounts,bonds:rows(s.bonds),money:rows(s.money),base:roundedCents(s.base),debt:roundedCents(s.debt)}
}
export function auditLedger(s){
 const a=s.accounts,banks=['Maple Bank','其他银行'],privateIds=entities.filter(id=>!banks.includes(id)&&id!=='央行');
 for(const [id,b] of Object.entries(a)){eq(sum(b.assets),sum(b.liabilities)+b.equity,id+'资产负债');for(const [,v] of [...b.assets,...b.liabilities]){integer(v);if(v<0)throw Error(id+'负余额');}}
 eq(sum(s.bonds),s.debt,'国债持仓');eq(sum(s.money),s.base,'央行货币负债');
 const deposits=banks.reduce((n,id)=>n+value(a[id].liabilities,'客户存款'),0);
 const holders=privateIds.reduce((n,id)=>n+sum(a[id].assets.filter(([k])=>['付款账户','银行付款账户','财政付款账户（Maple Bank）'].includes(k))),0);eq(deposits,holders,'存款双方');
 eq(banks.reduce((n,id)=>n+sum(a[id].assets.filter(([k])=>k.includes('准备金'))),0)+roundedCents(town.currency),s.base,'准备金与公众现金');
 const tax=entities.filter(id=>id!=='政府').reduce((n,id)=>n+sum(a[id].liabilities.filter(([k])=>k.includes('所得税'))),0);eq(tax,value(a['政府'].assets,'暂估应收所得税'),'税款双方');
 const borrowing=privateIds.reduce((n,id)=>n+sum(a[id].liabilities.filter(([k])=>k.includes('借款')||k==='设备贷款')),0);eq(borrowing,banks.reduce((n,id)=>n+value(a[id].assets,'客户贷款'),0),'贷款双方');
 return true;
}
// Build an immutable, balanced journal before committing the next story state.
export function settleEvent(previous,id,chapter){
 const before=ledgerSnapshot(previous,chapter),after=ledgerSnapshot([...previous,id],chapter);auditLedger(before);auditLedger(after);
 const journal=[];
 for(const entity of entities){const b=before.accounts[entity],a=after.accounts[entity],postings=[];
 for(const key of ['assets','liabilities'])for(const [label,v] of a[key]){const delta=v-value(b[key],label);if(delta)postings.push({account:label,debitCents:key==='assets'?delta:-delta})}
 if(a.equity!==b.equity)postings.push({account:'本期权益变动',debitCents:b.equity-a.equity});
 eq(postings.reduce((n,p)=>n+p.debitCents,0),0,entity+'借贷');if(postings.length)journal.push({entity,postings});
 }
 const cash=(s,id)=>sum(s.accounts[id].assets.filter(([k])=>['付款账户','银行付款账户','财政付款账户（Maple Bank）'].includes(k)));
 const transfers=chapter==='data'?(reportTransfers[id]||[]):{government:[['政府','Maple Bakery',50000],['政府','其他居民与企业',49950000]],wage:[['Maple Bakery','Eric',10000]],repair:[['Eric','Noah’s Repairs',5000]],supplier:[['Maple Bakery','其他居民与企业',800000]],equipment:[['Maple Bakery','其他居民与企业',equipmentLoanPrincipal*100]],contribution:[['Maya','Maple Bakery',600000]],sale:chapter==='fiscal'?[['其他居民与企业','Maya',quotedBond(chapter).amountCents]]:[]}[id]||[];
 const expected={};for(const [from,to,amount] of transfers){expected[from]=(expected[from]||0)-amount;expected[to]=(expected[to]||0)+amount}
 for(const [entity,amount] of Object.entries(expected))eq(cash(after,entity)-cash(before,entity),amount,entity+'交易金额');
 const expectedBase=id==='sale'&&chapter==='monetary'?roundedCents(town.moneyShock):0;eq(after.base-before.base,expectedBase,'货币发行');
 if(id==='loan'){eq(cash(after,'Maple Bakery')-cash(before,'Maple Bakery'),equipmentLoanPrincipal*100,'贷款到账')}
 if(id==='sale'&&chapter==='monetary'){eq(cash(after,'Maya')-cash(before,'Maya'),quotedBond(chapter).amountCents,'购债结算');eq(cash(after,'其他居民与企业')-cash(before,'其他居民与企业'),expectedBase-quotedBond(chapter).amountCents,'其余购债结算')}
 return Object.freeze({id:`${chapter}:${id}`,journal,after});
}
export function replayLedger(ids,chapter){let previous=[],last={after:ledgerSnapshot([],chapter)};auditLedger(last.after);for(const id of ids){last=settleEvent(previous,id,chapter);previous.push(id)}return last.after}
