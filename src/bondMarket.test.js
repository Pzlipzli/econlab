import test from 'node:test'
import assert from 'node:assert/strict'
import {bondTrade,candlesFor,generalChart} from './bondMarket.js'
test('bonds settle at actual prices and both branches have mixed candles with exact closing quote',()=>{assert.equal(bondTrade('fiscal').proceeds,7924.8);assert.equal(bondTrade('monetary').proceeds,8076.8);for(const r of [4,5,6]){const c=candlesFor(r);assert.equal(c.at(-1).close,({4:100.96,5:100,6:99.06})[r]);assert.ok(c.some(x=>x.close>x.open)&&c.some(x=>x.close<x.open));assert.ok(c.every(x=>x.high>=Math.max(x.open,x.close)&&x.low<=Math.min(x.open,x.close)))}})
test('nonlinear chart equilibrium shifts have the correct directions',()=>{const f=generalChart('fiscal',true),m=generalChart('monetary',true);assert.ok(f.point.x>f.old.x&&f.point.y<f.old.y);assert.ok(m.point.x>m.old.x&&m.point.y>m.old.y)})
