// Chapter-specific postings; validation and journal creation remain in settlementInfra.
export const reportOrder=['report-flour','report-production','report-delivery','report-supplier','report-wage','report-repair-service','report-repair']
export const reportTitles={'report-flour':'收到当日面粉（赊购）','report-production':'完成早餐，确认工资与存货','report-delivery':'学校收货并支付400元','report-supplier':'跨行结清面粉货款200元','report-wage':'结清Eric工资100元','report-repair-service':'完成维修，确认应收与应付','report-repair':'Eric支付维修费80元'}
export const reportTransfers={'report-delivery':[['政府','Maple Bakery',40000]],'report-supplier':[['Maple Bakery','其他居民与企业',20000]],'report-wage':[['Maple Bakery','Eric',10000]],'report-repair':[['Eric','Noah’s Repairs',8000]]}
export const cashLabels=['付款账户','银行付款账户','财政付款账户（Maple Bank）']
export function reportSnapshot(ids,base){
 if(ids.some((id,i)=>id!==reportOrder[i]))throw Error('本章交易必须按生产与结算顺序入账');
 const s=structuredClone(base);s.chapter='data';s.ids=[...ids];
 const add=(who,kind,label,delta)=>{const rows=s.accounts[who][kind];let r=rows.find(r=>r[0]===label);if(!r){r=[label,0];rows.push(r)}r[1]+=delta};
 const asset=(who,label,d)=>add(who,'assets',label,d),liab=(who,label,d)=>add(who,'liabilities',label,d),equity=(who,d)=>s.accounts[who].equity+=d;
 const bakery='Maple Bakery',supplier='其他居民与企业';
 // Keep zero-valued accounts present, so the shared journal sees accounts being cleared.
 for(const [who,kind,label] of [[bakery,'assets','本日面粉'],[bakery,'assets','本日早餐存货（成本）'],[bakery,'liabilities','本日应付面粉款'],[bakery,'liabilities','本日应付工资'],[supplier,'assets','本日应收面粉款'],['Eric','assets','本日应收工资'],['Eric','liabilities','本日应付维修费'],['Noah’s Repairs','assets','本日应收维修费']])add(who,kind,label,0);
 for(const id of ids){
 if(id==='report-flour'){asset(bakery,'本日面粉',20000);liab(bakery,'本日应付面粉款',20000);asset(supplier,'本日应收面粉款',20000);equity(supplier,20000)}
 if(id==='report-production'){asset(bakery,'本日面粉',-20000);asset(bakery,'本日早餐存货（成本）',30000);liab(bakery,'本日应付工资',10000);asset('Eric','本日应收工资',10000);equity('Eric',10000)}
 for(const [from,to,n] of reportTransfers[id]||[]){for(const [who,delta] of [[from,-n],[to,n]]){const label=s.accounts[who].assets.find(r=>cashLabels.includes(r[0]))?.[0];if(!label)throw Error('缺少付款账户');asset(who,label,delta)}}
 if(id==='report-delivery'){asset(bakery,'本日早餐存货（成本）',-24000);equity(bakery,16000);equity('政府',-40000)}
 if(id==='report-supplier'){liab(bakery,'本日应付面粉款',-20000);asset(supplier,'本日应收面粉款',-20000);for(const [bank,delta] of [['Maple Bank',-20000],['其他银行',20000]]){const reserve=s.accounts[bank].assets.find(r=>r[0].includes('准备金'))[0];asset(bank,reserve,delta);liab(bank,'客户存款',delta)}}
 if(id==='report-wage'){liab(bakery,'本日应付工资',-10000);asset('Eric','本日应收工资',-10000)}
 if(id==='report-repair-service'){liab('Eric','本日应付维修费',8000);asset('Noah’s Repairs','本日应收维修费',8000);equity('Eric',-8000);equity('Noah’s Repairs',8000)}
 if(id==='report-repair'){liab('Eric','本日应付维修费',-8000);asset('Noah’s Repairs','本日应收维修费',-8000)}
 }
 return s
}
