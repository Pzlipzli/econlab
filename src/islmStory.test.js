import test from 'node:test'
import assert from 'node:assert/strict'
import {chapters,storyCards,project,oven,payoff,bondPrice} from './islmStory.js'
import {solveISLM,configs} from './classicModels.js'
test('Story contracts and rounded bond prices match both policy branches',()=>{
 assert.equal(Math.round(payoff(.05)),50);assert.equal(Math.round(payoff(.06)),-50)
 assert.equal(Math.round(payoff(.05,oven)),-50);assert.equal(Math.round(payoff(.04,oven)),50)
 assert.equal(bondPrice(.06).toFixed(2),'99.06');assert.equal(bondPrice(.04).toFixed(2),'100.96')
 assert.equal(solveISLM({...configs.islm.base,g:78}).i,6)
 assert.equal(solveISLM({...configs.islm.base,m:145}).i,4)
})
test('Every chapter has bilingual lines, present speakers and valid illustration cards',()=>{
 assert.deepEqual(Object.keys(chapters),['background','fiscal','monetary'])
 for(const chapter of Object.values(chapters))for(const line of chapter.lines){
 assert(line.zh&&line.en);assert(line.who==='旁白'||line.cast.includes(line.who));assert(['bank','bakery','workshop'].includes(line.scene));if(line.prop)assert(storyCards[line.prop])
 }
 assert(chapters.fiscal.lines.some(l=>l.zh.includes('500 元订单')))
 assert(chapters.monetary.lines[0].zh.includes('政府采购保持不变'))
})

import {gameChapters,events} from './bankGame.js'
import {paymentEvent} from './storyMotion.js'
import {equipmentLoanPrincipal,quotedBond} from './marketQuotes.js'
test('learning edit is an ordered abstraction of real town records, with no invented settlements',()=>{
 assert.equal(project.principal,equipmentLoanPrincipal);assert.equal(oven.principal,equipmentLoanPrincipal)
 for(const [id,key] of [['background','intro'],['fiscal','fiscal'],['monetary','monetary']]){
 const lines=chapters[id].lines,source=gameChapters[key]
 assert.ok(lines.length<source.length)
 let previous=-1
 for(const [i,l] of lines.entries()){
 assert.ok(l.sourceIndex>previous);previous=l.sourceIndex
 const original=source[l.sourceIndex]
 assert.equal(l.scene,original.scene);assert.equal(l.event,original.event)
 const payment=paymentEvent(id,i,l)
 if(payment)assert.deepEqual(payment,original.payment)
 assert.ok(!/100,000|105,500|104,500|十万元/.test(l.zh))
 assert.ok(!/打开|点击|查看账本|资产负债表|利润表|6,000|8,000|7,924|8,076/.test(l.zh))
 }
 assert.ok(lines.filter(l=>l.prop).length<=2)
 }
 const fiscal=chapters.fiscal.lines
 assert.deepEqual(fiscal.filter(l=>l.payment).map(l=>l.event),['government','wage','repair'])
 assert.ok(fiscal.find(l=>l.sourceIndex===5).zh.includes('自己'))
 const money=chapters.monetary.lines
 assert.ok(money.find(l=>l.event==='sale').zh.includes('个人'))
 assert.ok(money.findIndex(l=>l.event==='loan')<money.findIndex(l=>l.event==='equipment'))
 assert.equal(paymentEvent('monetary',0,money[0]),null)
 assert.deepEqual(money.filter(l=>l.payment).map(l=>l.event),['equipment'])
 assert.equal(chapters.background.lines[0].scene,'bank')
 assert.ok(chapters.background.lines.findIndex(l=>l.scene==='bakery')<chapters.background.lines.findIndex(l=>l.scene==='workshop'))
 // Details omitted from the learning edit remain in the simulation timeline.
 for(const key of ['fiscal','monetary'])for(const event of ['contribution','supplier']){
 assert.ok(gameChapters[key].some(l=>l.event===event));assert.ok(!chapters[key].lines.some(l=>l.event===event))
 }
})
