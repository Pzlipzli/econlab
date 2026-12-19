import test from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import {islmQuiz as quiz} from './islmQuiz.js'

test('five increasing-level exercises have bilingual stems, unique options, solutions and valid LaTeX',()=>{
 assert.equal(quiz.length,5)
 for(const [i,q] of quiz.entries()){
  assert.equal(q.level,i+1)
  assert.equal(q.options.length,4)
  assert.equal(q.pitfalls.length,4)
  assert.ok(q.options[q.answer])
  for(const lang of ['zh','en']){
   for(const entry of [q.q,q.context,q.topic,q.why,q.source,...q.options,...q.pitfalls])assert.ok(entry[lang]?.trim())
   assert.equal(new Set(q.options.map(o=>o[lang])).size,4)
  }
  for(const tex of [...q.equations,...q.solution])assert.doesNotThrow(()=>katex.renderToString(tex,{throwOnError:true,trust:false}))
 }
})
test('answer keys solve their stated economies, and the joint equilibrium clears both markets uniquely among choices',()=>{
 const money=[[1200,-.02],[600,.04],[500,.05],[600,.06]]
 const validMoney=money.map(([m,i])=>m===1200/2&&m===1000-10000*i)
 assert.deepEqual(validMoney,[false,true,false,false]);assert.equal(quiz[0].answer,validMoney.indexOf(true))
 const incomes=[1325,1375,1400,1600]
 const validY=incomes.map(y=>y===200+.75*(y-100)+100+125)
 assert.equal(quiz[1].answer,validY.indexOf(true));assert.equal(validY.filter(Boolean).length,1)
 const changes=[20,0,5,80]
 const validChange=changes.map(d=>d===.75*(d-20)+20)
 assert.equal(quiz[2].answer,validChange.indexOf(true));assert.equal(validChange.filter(Boolean).length,1)
 const pairs=[[550,-.025],[500,.10],[300,0],[400,.05]]
 const validPairs=pairs.map(([y,i])=>y===120+.5*(y-40)+100-1000*i+50&&600/2===y-2000*i)
 assert.deepEqual(validPairs,[false,false,false,true]);assert.equal(quiz[3].answer,validPairs.indexOf(true))
 const coefficient=t=>1-.75*(1-t)
 assert.equal(1/coefficient(0),4);assert.equal(1/coefficient(1/3),2)
 assert.equal(-coefficient(0)/1000,-.00025);assert.equal(-coefficient(1/3)/1000,-.0005)
 assert.equal(quiz[4].answer,1)
})
