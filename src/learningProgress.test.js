import test from 'node:test'
import assert from 'node:assert/strict'
import {isLearningComplete,normalizeProgress,visitLearningPhase,recordLearningScore,completedInField} from './learningProgressLogic.js'
test('completion requires both visits and a submitted score of at least 80',()=>{
 let r={};r=recordLearningScore(r,'micro-market',5,5);assert.equal(isLearningComplete(r['micro-market']),false)
 r=visitLearningPhase(r,'micro-market',0);assert.equal(isLearningComplete(r['micro-market']),false)
 r=visitLearningPhase(r,'micro-market',1);assert.equal(isLearningComplete(r['micro-market']),true)
 let low=visitLearningPhase(visitLearningPhase({},'data',0),'data',1)
 low=recordLearningScore(low,'data',3,5);assert.equal(isLearningComplete(low.data),false)
 low=recordLearningScore(low,'data',4,5);assert.equal(isLearningComplete(low.data),true)
})
test('retry preserves best score and completion only counts each ready module once',()=>{
 let r=visitLearningPhase(visitLearningPhase({},'data',0),'data',1)
 r=recordLearningScore(r,'data',5,5);r=recordLearningScore(r,'data',2,5)
 assert.equal(r.data.bestScore,100);assert.equal(r.data.lastScore,40)
 assert.equal(completedInField(r,[{id:'data',ready:true},{id:'income',ready:true}]),1)
 assert.equal(completedInField(r,[{id:'data',ready:false}]),0)
 assert.deepEqual(recordLearningScore(r,'data',6,5),r)
})
test('restoring progress validates scores and cannot turn missing visits into completion',()=>{
 const restored=normalizeProgress({data:{storyVisited:true,workbenchVisited:true,bestScore:80},income:{storyVisited:'true',workbenchVisited:true,bestScore:100},labor:{storyVisited:true,workbenchVisited:true,bestScore:200}})
 assert.equal(isLearningComplete(restored.data),true);assert.equal(isLearningComplete(restored.income),false);assert.equal(isLearningComplete(restored.labor),false)
 assert.deepEqual(normalizeProgress(null),{})
})
