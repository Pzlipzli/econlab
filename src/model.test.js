import test from 'node:test'
import assert from 'node:assert/strict'
import { BASE, solve, demandAt, supplyAt, presets } from './model.js'
import { marketSnapshot } from './sceneModel.js'
import { tokenizeTerms } from './glossary.js'
import { LESSON_MS, lessonPhase, lessonSteps, lessonContent } from './lesson.js'
test('讲解从曲线建立到均衡，冲击后按正确主体解释', () => {
  assert.equal(LESSON_MS,5000)
  assert.deepEqual(lessonSteps(false),[0,1,2])
  assert.deepEqual(lessonSteps(true).map(lessonPhase),[0,0,0,1,1,2])
  assert.equal(lessonContent(0,BASE,'','en').focus,'demand')
  assert.equal(lessonContent(1,BASE,'','en').focus,'supply')
  assert.equal(lessonContent(3,presets.income,'income').focus,'demand')
  assert.equal(lessonContent(3,presets.cost,'cost').focus,'supply')
  assert.match(lessonContent(5,presets.income,'income').explanation,/70.*50/)
  assert.equal(lessonContent(5,presets.technology,'technology').bubbles.length,2)
})
test('术语优先识别完整概念，英文不截取其他单词', () => {
  assert.deepEqual(tokenizeTerms('需求量与消费者剩余').filter(p=>p.term).map(p=>p.term), ['demand-quantity','cs'])
  assert.deepEqual(tokenizeTerms('Supply intercept and quantity supplied').filter(p=>p.term).map(p=>p.term), ['intercept-c','supply-quantity'])
  assert.equal(tokenizeTerms('oversupply').filter(p=>p.term).length,0)
})
test('场景区分初始状态、原价意愿缺口与新均衡', () => {
  assert.deepEqual(marketSnapshot(presets.income, 0), {price:60,demand:40,supply:40,gap:0})
  assert.deepEqual(marketSnapshot(presets.income, 1), {price:60,demand:60,supply:40,gap:20})
  assert.deepEqual(marketSnapshot(presets.income, 2), {price:70,demand:50,supply:50,gap:0})
  assert.deepEqual(marketSnapshot(presets.cost, 1), {price:60,demand:40,supply:20,gap:20})
  assert.deepEqual(marketSnapshot(presets.technology, 1), {price:60,demand:40,supply:50,gap:-10})
  for(const model of Object.values(presets)) assert.ok(Math.abs(marketSnapshot(model, 2).gap)<1e-9)
})
test('基准均衡与剩余', () => {
  assert.deepEqual(solve(BASE), { p: 60, q: 40, cs: 800, ps: 800, total: 1600 })
})
test('教学冲击方向正确', () => {
  const base = solve(BASE), income = solve(presets.income), cost = solve(presets.cost), tech = solve(presets.technology)
  assert.ok(income.p > base.p && income.q > base.q)
  assert.ok(cost.p > base.p && cost.q < base.q)
  assert.ok(tech.p < base.p && tech.q > base.q)
})
test('整个参数范围保持正均衡、市场出清和图表边界', () => {
  for (const a of [60, 100, 140]) for (const b of [.5,1,2]) for (const c of [10,20,50]) for (const d of [.5,1,2]) {
    const m = { a,b,c,d }, {p,q,cs,ps} = solve(m)
    assert.ok(p > 0 && p <= 160 && q > 0 && q <= 140)
    assert.ok(Math.abs(demandAt(p,m)-supplyAt(p,m)) < 1e-9)
    assert.ok(Math.abs(demandAt(p,m)-q) < 1e-9)
    assert.ok(cs >= 0 && ps >= 0)
  }
})
