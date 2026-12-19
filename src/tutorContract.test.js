import test from 'node:test'
import assert from 'node:assert/strict'
import {validateTutorReply} from './tutorContract.js'
import {modules} from './moduleContent.js'
const valid={kind:'concept',step:0,speaker:'Noah',dialogue:'IS',explanation:'Goods market',channels:[],scenario:null}
test('Tutor responses reject unsafe or inconsistent state changes',()=>{
 assert.equal(validateTutorReply(valid).step,0)
 assert.throws(()=>validateTutorReply({...valid,params:{g:90}}))
 assert.throws(()=>validateTutorReply({...valid,kind:'shock',params:{m:9999}}))
 assert.throws(()=>validateTutorReply({...valid,kind:'shock',params:{evil:1}}))
 assert.throws(()=>validateTutorReply({...valid,step:99}))
 assert.throws(()=>validateTutorReply({...valid,speaker:'Unknown'}))
 assert.equal(validateTutorReply({...valid,kind:'shock',step:0,scenario:'monetary_expansion'}).scenario,'monetary_expansion')
})
test('All published modules have bilingual assessments and valid answer keys',()=>{for(const m of Object.values(modules)){assert(m.quiz.length>=2);assert(m.takeaway.zh&&m.takeaway.en);for(const q of m.quiz){assert(q.options[q.answer]);assert(q.q.zh&&q.q.en&&q.why.zh&&q.why.en)}}})
test('Open-ended answers require multiple bounded channels and only known scenario actions',()=>{
 const channels=[{title:'投资意愿下降',explanation:'其他条件不变，IS左移。',scenario:'investment_decline'},{title:'供给约束',explanation:'当前模型不模拟产能下降。',scenario:null}]
 const analysis={...valid,kind:'analysis',channels}
 assert.equal(validateTutorReply(analysis).scenario,null)
 assert.throws(()=>validateTutorReply({...analysis,channels:channels.slice(0,1)}))
 assert.throws(()=>validateTutorReply({...analysis,scenario:'investment_decline'}))
 assert.throws(()=>validateTutorReply({...analysis,channels:[{...channels[0],scenario:'javascript:alert(1)'},channels[1]]}))
 assert.throws(()=>validateTutorReply({...analysis,channels:[{...channels[0],url:'https://example.com'},channels[1]]}))
 assert.throws(()=>validateTutorReply({...valid,channels}))
})
