import test from 'node:test'
import assert from 'node:assert/strict'
import {englishDictionary,translateEnglish} from './english.js'
import {modules} from './moduleContent.js'
import {townStories} from './townStories.js'
import {dialogueFrame,dialogueDuration} from './storyPresentation.js'
import {storyTextSegments} from './storyText.js'
import emphasis from './storyEmphasis.json' with {type:'json'}
import {renderTheoryTemplate} from './workbenchTheory.js'
import {assertResponseLanguage} from '../server/responseLanguage.js'
import {tutorRequest} from '../server/tutor.js'
const han=/[\u3400-\u9fff]/u
const slots=s=>[...s.matchAll(/\{\{[pm]:[^}]+\}\}|\{\d+\}/g)].map(m=>m[0]).sort()
test('English content assets preserve dynamic placeholders and contain no untranslated display text',()=>{
 for(const [source,target] of Object.entries(englishDictionary)){
  assert.equal(typeof target,'string',source)
  assert.ok(!han.test(target.replace(/\{\{[pm]:[^}]+\}\}/g,'')),source)
  assert.deepEqual(slots(target),slots(source),source)
 }
})
test('Every published town dialogue and choice has authored English, including character-by-character playback',()=>{
 for(const story of Object.values(townStories))for(const step of story.steps){
  for(const line of step.lines){
   assert.ok(Object.hasOwn(englishDictionary,line.text),line.text)
   const translated=translateEnglish(line.text);assert.ok(!han.test(translated));assert.ok(translated.length)
   const full=dialogueFrame(translated,dialogueDuration(translated));assert.equal(full.text,translated);assert.ok(full.complete)
   const midpoint=dialogueFrame(translated,dialogueDuration(translated)/2)
   const spans=(emphasis[line.text]||[]).map(translateEnglish)
   assert.equal(storyTextSegments(translated,midpoint.text.length,spans).map(s=>s.text).join(''),midpoint.text)
  }
  for(const c of step.choices||[])for(const key of ['label','feedback'])if(typeof c[key]==='string')assert.ok(!han.test(translateEnglish(c[key])),c[key])
 }
})
test('Formula lookup uses original metric IDs before localizing its numeric presentation',()=>{
 const params={a:12},result={metrics:[{label:'确定性等价损失',value:34.5}]},before=JSON.stringify(result)
 const rendered=renderTheoryTemplate('CE={{m:确定性等价损失}}, a={{p:a}}',params,result)
 assert.equal(translateEnglish(rendered),'CE=34.5, a=12');assert.equal(JSON.stringify(result),before)
})
test('Language validation rejects mixed-language generated answers while leaving Chinese mode and user input alone',()=>{
 assert.doesNotThrow(()=>assertResponseLanguage('en','Equilibrium output is 100.',['Y=100']))
 assert.throws(()=>assertResponseLanguage('en','Output rises. 产出上升。'),/invalid_reply_language/)
 assert.doesNotThrow(()=>assertResponseLanguage('zh','产出上升。'))
 const payload=tutorRequest({message:'Explain IS',context:{language:'en',step:0}})
 assert.match(payload.messages[0].content,/entirely in English/)
 assert.ok(!han.test(payload.messages[0].content))
})

test('All assembled quiz topics and distractor feedback translate as complete phrases',()=>{
 for(const module of Object.values(modules))for(const q of module.quiz)for(const value of [q.topic,q.q,q.why,q.source,...q.options,...q.pitfalls||[]]){
  const source=typeof value==='string'?value:value?.zh
  if(source)assert.ok(!han.test(translateEnglish(source)),source)
 }
 assert.equal(translateEnglish('遗漏已分给A的资源。 分别满足资源约束：10−8=2，10−2=8。'),'Resources already allocated to A are missing. Apply each resource constraint: 10 − 8 = 2 and 10 − 2 = 8.')
})
