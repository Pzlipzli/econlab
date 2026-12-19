import test from 'node:test'
import assert from 'node:assert/strict'
import {townPeople,townOrganizations,townPlaces} from './testTownData.js'
import {townAccounts,auditTownAccounts} from './testTownLedger.js'
test('internal town has 32 residents, 21 occupied homes and staff in every non-household sector',()=>{
 assert.equal(townPeople.length,32);assert.equal(new Set(townPeople.map(p=>p.id)).size,32)
 assert.equal(new Set(townPeople.map(p=>p.home)).size,21)
 for(const p of townPeople){assert.ok(townPlaces.some(x=>x.id===p.home||x.homeIds?.includes(p.home)));assert.ok(townOrganizations.some(x=>x.place===p.work))}
 for(const o of townOrganizations)assert.ok(townPeople.some(p=>p.work===o.place))
})
test('opening balance sheets and every cross-sector claim reconcile to the cent',()=>{
 assert.equal(auditTownAccounts(),true)
 const broken=structuredClone(townAccounts);broken['Maple Bank'].liabilities[0][1]+=1
 assert.throws(()=>auditTownAccounts(broken),/资产负债/)
})
