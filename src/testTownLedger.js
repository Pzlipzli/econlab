import {townPeople} from './testTownData.js'
import {personFinance,firmFinance,firmOwnership,rentalProperty} from './townCalibration.js'
const C=n=>Math.round(n*100), sum=rows=>rows.reduce((s,r)=>s+r[1],0)
const balance=(id,assets,liabilities=[])=>({id,assets,liabilities,equity:sum(assets)-sum(liabilities)})
const owners=['Emma Carter','Sarah Brown','Robert Taylor','James Anderson','Maya','Noah','George Lee','Nina Scott','Mark Turner','Jack Wilson','Kate Morgan']
const mortgageOwners=owners.filter(p=>!['Sarah Brown','Robert Taylor','Mark Turner'].includes(p))
const amount=(a,key,side='assets')=>a[side].find(r=>r[0]===key)?.[1]||0
const opening={}
for(const p of townPeople){const f=personFinance[p.id];opening[p.id]=balance(p.id,[['银行存款',C(f.deposit)],['养老金权益',C(f.pension)],...(owners.includes(p.id)?[['自住房',C(750000)]]:[])],mortgageOwners.includes(p.id)?[['住房按揭',C(310000)]]:[])}
for(const [id,f] of Object.entries(firmFinance))opening[id]=balance(id,[['银行存款',C(f.deposit)],['生产设备',C(f.equipment)],['存货',C(f.stock)],...(id==='Creek Homes'?[[rentalProperty.label,C(rentalProperty.value)],['出租编辑部',C(f.rentalOffice)]]:[])],[[id==='Creek Homes'?'开发贷款':'经营贷款',C(f.loan)]])
const pension=townPeople.reduce((n,p)=>n+C(personFinance[p.id].pension),0)
opening['Pension Fund']=balance('Pension Fund',[['持有政府债券',pension]],[['居民养老金权益',pension]])
opening['Central Bank']=balance('Central Bank',[['持有政府债券',C(300000)]],[['商业银行准备金',C(300000)]])
const mortgages=mortgageOwners.length*C(310000),loans=Object.entries(firmFinance).filter(([id])=>id!=='Creek Homes').reduce((n,[,f])=>n+C(f.loan),0),developer=C(firmFinance['Creek Homes'].loan)
const privateDeposits=Object.values(opening).reduce((n,a)=>n+amount(a,'银行存款'),0)
const bankAssets=C(300000)+mortgages+loans+developer,governmentDeposit=bankAssets-privateDeposits-C(200000)
opening.Government=balance('Government',[['银行存款',governmentDeposit],['道路及公共设施',C(2000000)]],[['央行持有政府债券',C(300000)],['流通政府债券',pension]])
opening['Maple Bank']=balance('Maple Bank',[['央行准备金',C(300000)],['住房按揭贷款',mortgages],['企业经营贷款',loans],['房地产开发贷款',developer]],[['客户存款',privateDeposits+governmentDeposit]])
for(const [owner,firm] of Object.entries(firmOwnership)){opening[owner].assets.push(['企业股权',opening[firm].equity]);opening[owner].equity+=opening[firm].equity}
export const townAccounts=opening
export function auditTownAccounts(accounts=townAccounts){
 const check=(a,b,label)=>{if(a!==b)throw Error(`${label}不平：${a-b} 分`)}
 for(const a of Object.values(accounts)){check(sum(a.assets),sum(a.liabilities)+a.equity,`${a.id}资产负债`);for(const [,n] of [...a.assets,...a.liabilities])if(!Number.isSafeInteger(n)||n<0)throw Error(`${a.id}金额无效`)}
 check(Object.values(accounts).reduce((s,a)=>s+amount(a,'银行存款'),0),amount(accounts['Maple Bank'],'客户存款','liabilities'),'存款双方')
 check(townPeople.reduce((s,p)=>s+amount(accounts[p.id],'住房按揭','liabilities'),0),amount(accounts['Maple Bank'],'住房按揭贷款'),'住房贷款双方')
 check(Object.keys(firmFinance).reduce((s,id)=>s+amount(accounts[id],'经营贷款','liabilities'),0),amount(accounts['Maple Bank'],'企业经营贷款'),'经营贷款双方')
 check(amount(accounts['Creek Homes'],'开发贷款','liabilities'),amount(accounts['Maple Bank'],'房地产开发贷款'),'开发贷款双方')
 check(amount(accounts['Maple Bank'],'央行准备金'),amount(accounts['Central Bank'],'商业银行准备金','liabilities'),'准备金双方')
 check(amount(accounts['Central Bank'],'对银行贷款'),amount(accounts['Maple Bank'],'央行借款','liabilities'),'央行融资双方')
 check(amount(accounts.Government,'央行持有政府债券','liabilities'),amount(accounts['Central Bank'],'持有政府债券'),'国债双方')
 check(townPeople.reduce((s,p)=>s+amount(accounts[p.id],'养老金权益'),0),amount(accounts['Pension Fund'],'居民养老金权益','liabilities'),'养老金双方')
 check(amount(accounts.Government,'流通政府债券','liabilities'),Object.values(accounts).filter(a=>a.id!=='Central Bank').reduce((n,a)=>n+amount(a,'持有政府债券'),0),'存量国债持有人合计')
 for(const [owner,firm] of Object.entries(firmOwnership))check(amount(accounts[owner],'企业股权'),accounts[firm].equity,`${firm}股权双方`)
 if(accounts['Overseas Bank']){
  check(amount(accounts['Maple Bank'],'境外往来存款'),amount(accounts['Overseas Bank'],'对Maple Bank存款负债','liabilities'),'境外往来双方')
  check(amount(accounts['Overseas Partner'],'境外银行存款'),amount(accounts['Overseas Bank'],'对境外贸易商存款负债','liabilities'),'外商境外存款双方')
 }
 return true
}
auditTownAccounts()
export function townStatement(id,accounts=townAccounts){const a=accounts[id];if(!a)return null;return {assets:a.assets.map(([k,v])=>[k,v/100]),liabilities:a.liabilities.map(([k,v])=>[k,v/100]),equity:a.equity/100}}
export const depositBalance=(accounts,id)=>amount(accounts[id],'银行存款')/100
export function createTownRun({international=false}={}){
 const run={accounts:structuredClone(townAccounts),journal:[],records:[]}
 if(international){
  // Separate, disclosed opening endowment for the open-economy lessons only.
  // Foreign-currency balances are carried in local currency at fixed E=1.2.
  run.accounts['Overseas Partner']=balance('Overseas Partner',[['银行存款',C(100000)],['境外银行存款',C(120000)],['存货',C(50000)]])
  run.accounts['Overseas Bank']=balance('Overseas Bank',[['境外贷款资产',C(220000)]],[['对Maple Bank存款负债',C(100000)],['对境外贸易商存款负债',C(120000)]])
  run.accounts['Maple Bank'].assets.push(['境外往来存款',C(100000)])
  run.accounts['Maple Bank'].liabilities.find(r=>r[0]==='客户存款')[1]+=C(100000)
  auditTownAccounts(run.accounts)
 }
 return run
}
export function recordTownTask(previous,event){
 if(previous.records.some(r=>r.id===event.id))return previous
 const next=JSON.parse(JSON.stringify(previous))
 function change(id,label,delta,side='assets'){const a=next.accounts[id];if(!a)throw Error('未知交易主体');let row=a[side].find(r=>r[0]===label);if(!row){row=[label,0];a[side].push(row)}row[1]+=delta}
 function rebalance(){for(const a of Object.values(next.accounts))a.equity=sum(a.assets)-sum(a.liabilities);for(const [owner,firm] of Object.entries(firmOwnership)){const a=next.accounts[owner];a.assets.find(r=>r[0]==='企业股权')[1]=next.accounts[firm].equity;a.equity=sum(a.assets)-sum(a.liabilities)}auditTownAccounts(next.accounts)}
 for(const [i,payment] of (event.payments||[]).entries()){
  const {from,to,value,kind='service',cost=0,label}=payment,cents=C(value)
  if(kind==='owner-distribution'&&firmOwnership[to]!==from)throw Error('业主分配必须从所属企业转给业主')
  if(kind==='government-bond-transfer'){
   if(to!=='Pension Fund'||!townPeople.some(p=>p.id===from)||!Number.isSafeInteger(cents)||cents<=0||amount(next.accounts[from],'银行存款')<cents||amount(next.accounts[to],'持有政府债券')<cents)throw Error('国债转让金额、账户或可用持仓无效')
   change(from,'银行存款',-cents);change(to,'银行存款',cents);change(from,'持有政府债券',cents);change(to,'持有政府债券',-cents)
   rebalance();next.journal.push({id:`${event.id}-${i}`,from,to,value,kind,label,posting:true,details:[`${from}银行存款减少${value}元，取得同额国债。`,`Pension Fund银行存款增加${value}元，国债减少同额。`,'平价交割且无费用；政府债务与客户存款总额不变，不计为政府新收入。']});continue
  }
  if(kind==='fx-import'){
   const bank=next.accounts['Maple Bank'],supplier=next.accounts['Overseas Partner']
   if(!next.accounts['Overseas Bank']||to!=='Overseas Partner'||!firmFinance[from]||!Number.isSafeInteger(cents)||cents<=0||payment.rate!==1.2||!Number.isFinite(payment.foreign)||payment.foreign<=0||C(payment.foreign*payment.rate)!==cents||!Number.isFinite(cost)||cost<0||amount(next.accounts[from],'银行存款')<cents||amount(bank,'境外往来存款')<cents||amount(supplier,'存货')<C(cost))throw Error('外币支付金额、币种或资金来源无效')
   change(from,'银行存款',-cents);change(from,'存货',cents)
   change('Maple Bank','客户存款',-cents,'liabilities');change('Maple Bank','境外往来存款',-cents)
   change('Overseas Bank','对Maple Bank存款负债',-cents,'liabilities');change('Overseas Bank','对境外贸易商存款负债',cents,'liabilities')
   change('Overseas Partner','境外银行存款',cents);change('Overseas Partner','存货',-C(cost))
   rebalance();next.journal.push({id:`${event.id}-${i}`,from,to,value,kind,label,posting:true,details:[`${from}存款减少${value}元，进口库存增加${value}元。`,`银行境外往来账户划出${payment.foreign}外币元，按成交E=1.2折合${value}元；客户存款负债同减。`,'境外银行在两位客户之间转移等额存款；境外贸易商收到外币并结转存货成本。']});continue
  }
  if(['loan','repayment','central-loan','central-repayment'].includes(kind)){
   if(!Number.isSafeInteger(cents)||cents<=0||!next.accounts[from]||!next.accounts[to]||from===to)throw Error('融资本金或主体无效')
   let details=[]
   if(kind==='loan'||kind==='repayment'){
    const advance=kind==='loan',borrower=advance?to:from,bank=advance?from:to,a=next.accounts[borrower],sign=advance?1:-1;
    if(bank!=='Maple Bank'||!Object.keys(firmFinance).includes(borrower)||borrower==='Creek Homes')throw Error('经营贷款对手方无效')
    if(!advance&&(amount(a,'银行存款')<cents||amount(a,'经营贷款','liabilities')<cents))throw Error('还款超过存款或未偿本金')
    const before=[amount(a,'银行存款'),amount(a,'经营贷款','liabilities')];
    change(borrower,'银行存款',sign*cents);change(borrower,'经营贷款',sign*cents,'liabilities');change(bank,'企业经营贷款',sign*cents);change(bank,'客户存款',sign*cents,'liabilities');
    details=[`${borrower}存款：${before[0]/100} → ${amount(a,'银行存款')/100} 元`,`${borrower}经营贷款：${before[1]/100} → ${amount(a,'经营贷款','liabilities')/100} 元`,advance?'银行贷款资产与存款负债同增；准备金不变。':'银行贷款资产与存款负债同减；本金不记为收入。']
   }else{
    const advance=kind==='central-loan',bank=next.accounts['Maple Bank'],sign=advance?1:-1;
    if(from!==(advance?'Central Bank':'Maple Bank')||to!==(advance?'Maple Bank':'Central Bank'))throw Error('央行融资对手方无效')
    if(!advance&&(amount(bank,'央行准备金')<cents||amount(bank,'央行借款','liabilities')<cents))throw Error('央行还款超过准备金或未偿本金')
    const before=amount(bank,'央行准备金');change('Maple Bank','央行准备金',sign*cents);change('Maple Bank','央行借款',sign*cents,'liabilities');change('Central Bank','对银行贷款',sign*cents);change('Central Bank','商业银行准备金',sign*cents,'liabilities');
    details=[`银行准备金：${before/100} → ${amount(bank,'央行准备金')/100} 元`,advance?'央行对银行债权与准备金负债同增；银行新增央行借款。':'央行债权与准备金负债冲回；银行减少央行借款。','客户存款与银行权益不变。']
   }
   rebalance();next.journal.push({id:`${event.id}-${i}`,from,to,value,kind,label,posting:true,details});continue
  }
  if(from===to||!Number.isSafeInteger(cents)||cents<=0||amount(next.accounts[from],'银行存款')<cents)throw Error('付款金额或可用余额无效')
  const before=[amount(next.accounts[from],'银行存款'),amount(next.accounts[to],'银行存款')]
  change(from,'银行存款',-cents);change(to,'银行存款',cents)
  if(kind==='equipment'){change(from,'生产设备',cents);change(to,'存货',-C(cost))}
  else if(kind==='inventory'){change(from,'存货',cents);change(to,'存货',-C(cost))}
  else if(kind==='consumption')change(to,'存货',-C(cost))
  rebalance()
  next.journal.push({id:`${event.id}-${i}`,from,to,value,kind,label,before:before.map(n=>n/100),after:[amount(next.accounts[from],'银行存款')/100,amount(next.accounts[to],'银行存款')/100]})
 }
 next.records.push({id:event.id,title:event.title,result:event.result,choice:event.choice})
 return next
}
