import test from 'node:test'
import assert from 'node:assert/strict'
import {businessRecords,unreadBusinessRecords} from './businessRecords.js'
import {account} from './gameAccounts.js'
test('one repair record groups both parties without inventing supplier income',()=>{
 const records=businessRecords(['government','wage','repair'],'fiscal'),r=records.at(-1);
 assert.equal(r.title,'Eric 修车费');assert.equal(r.summary.length,2);
 assert.match(r.summary[0].text,/50 元/);assert.match(r.summary[0].text,/20 元/);
 assert.ok(!r.groups.some(g=>g.entity==='其他居民与企业'));
 const shop=r.groups.find(g=>g.entity==='Noah’s Repairs');
 assert.equal(shop.rows.find(r=>r.label==='付款账户').change,50);
 assert.equal(shop.rows.find(r=>r.label==='存货').change,-20);
 assert.equal(r.groups.find(g=>g.entity==='Eric').rows.find(r=>r.label==='付款账户').change,-50);
 assert.equal(account('Noah’s Repairs',['repair'],'fiscal').profitSummary.net,27);
});
test('read state clears only the opened business, survives new records, and is branch specific',()=>{
 const records=businessRecords(['government','wage','repair','repair'],'fiscal');assert.equal(records.length,3);
 const seen={[records[2].key]:true};assert.equal(unreadBusinessRecords(records,seen).length,2);
 assert.equal(unreadBusinessRecords(businessRecords(['government','wage','repair','sale'],'fiscal'),seen).length,3);
 const sale=businessRecords(['sale'],'monetary');assert.equal(unreadBusinessRecords(sale,{'fiscal:business:sale':true}).length,1);
 assert.deepEqual(businessRecords([],'intro'),[]);
});
