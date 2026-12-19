import test from 'node:test'
import assert from 'node:assert/strict'
import {needsGuide,recordGuide,guideRecord,parameterStep} from './guideProgress.js'

test('guide completion and skipping persist independently for each module stage',()=>{
 const data=new Map()
 globalThis.localStorage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)}
 assert.equal(needsGuide('islm','story'),true)
 recordGuide('islm','story','completed')
 recordGuide('islm','lab','skipped')
 assert.equal(needsGuide('islm','story'),false)
 assert.equal(needsGuide('islm','lab'),false)
 assert.equal(needsGuide('islm','test'),true)
 assert.equal(needsGuide('mf','story'),true)
 const saved=JSON.parse(data.get('econlab-guide-progress-v1'))
 assert.equal(saved['islm:story'].status,'completed')
 assert.ok(saved['islm:lab'].updatedAt)
 recordGuide('islm','lab','completed')
 assert.equal(guideRecord('islm','lab').status,'completed')
})
test('monetary balance selects LM while goods-market parameters select IS',()=>{
 assert.equal(parameterStep('m'),1)
 for(const key of ['g','tax','investment'])assert.equal(parameterStep(key),0)
})
