import test from 'node:test'
import assert from 'node:assert/strict'
import {TRAVEL_MS,ARRIVAL_MS,walkProgress,dialogueFrame,dialogueDuration} from './storyPresentation.js'
import {storyPanelCue} from './storyPanelCue.js'
test('travel holds for an extra second; dialogue waits for arrival',()=>{
 assert.equal(TRAVEL_MS,1300+1000)
 assert.equal(dialogueFrame('Hello',9000,{transitioning:true}).ready,false)
 assert.equal(walkProgress(0,true),0)
 assert.equal(walkProgress(ARRIVAL_MS-1,true)<1,true)
 assert.equal(dialogueFrame('Hello',ARRIVAL_MS-1,{arriving:true}).ready,false)
 assert.equal(walkProgress(ARRIVAL_MS,true),1)
 assert.deepEqual(dialogueFrame('Hello',ARRIVAL_MS,{arriving:true}),{ready:true,text:'',complete:false})
 assert.ok(storyPanelCue({panel:'ledger'},{arriving:true}).delay>ARRIVAL_MS)
})
test('typewriter supports Chinese and full Unicode characters, reveal and reset',()=>{
 assert.equal(dialogueFrame('你好🙂',167).text,'你')
 assert.deepEqual(dialogueFrame('你好🙂',500),{ready:true,text:'你好🙂',complete:true})
 assert.equal(dialogueFrame('你好🙂',167,{reveal:true}).text,'你好🙂')
 assert.equal(dialogueFrame('Next',0).text,'')
 assert.equal(dialogueFrame('Hello',1400,{startedAt:1000}).text,'Hello')
 assert.equal(dialogueFrame('你好',ARRIVAL_MS+167,{arriving:true}).text,'你')
})

test('Chinese reveals six characters per second; English words remain whole',()=>{
 assert.equal(dialogueFrame('今天收入增加',999).text,'今天收入增')
 assert.equal(dialogueFrame('今天收入增加',1000).text,'今天收入增加')
 assert.equal(dialogueFrame('Hi economics',226).text,'')
 assert.equal(dialogueFrame('Hi economics',227).text,'Hi ')
 assert.equal(dialogueFrame('Hi economics',546).text,'Hi ')
 assert.equal(dialogueFrame('Hi economics',547).text,'Hi economics')
 assert.equal(dialogueDuration('internationalization'),500/1.5)
 assert.equal(dialogueFrame('你好，Alice！',900).text,'你好，Alice！')
 assert.equal(dialogueFrame('你好',400,{startedAt:300}).text,'')
 assert.equal(dialogueFrame('你好',400,{transitioning:true,reveal:true}).text,'')
 assert.equal(dialogueFrame('你好',0,{reveal:true}).complete,true)
})
