import test from 'node:test'
import assert from 'node:assert/strict'
import {updatesFor,unreadUpdates} from './gameUpdates.js'
test('updates only unlock at the reached line, remain unread until individually checked, and isolate branches',()=>{assert.deepEqual(updatesFor('intro',999),[]);const a=updatesFor('monetary',1);assert.ok(a.some(u=>u.kind==='flows'));assert.ok(!a.some(u=>u.event==='equipment'));const u=a.find(u=>u.kind==='ledger');const before=unreadUpdates(a,{},'ledger').length;assert.equal(unreadUpdates(a,{[u.id]:true},'ledger').length,before-1);assert.equal(unreadUpdates(a,{[u.id]:true},'flows').length,unreadUpdates(a,{},'flows').length);assert.ok(updatesFor('fiscal',99).every(x=>x.id.startsWith('fiscal:')));assert.equal(new Set(a.map(u=>u.id)).size,a.length)})
