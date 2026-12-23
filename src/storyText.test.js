import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {townStories} from './townStories.js'
import {gameChapters} from './bankGame.js'
import emphasis from './storyEmphasis.json' with {type:'json'}
import {storyTextSegments,spokenStoryLines} from './storyText.js'
import {dialogueFrame,dialogueDuration} from './storyPresentation.js'

test('authored knowledge spans exist in real dialogue, with coverage of every town story and IS–LM branch',()=>{
 const texts=new Set([...Object.values(townStories).flatMap(s=>s.steps.flatMap(t=>t.lines.map(l=>l.text))),...Object.values(gameChapters).flatMap(ls=>ls.flatMap(l=>[l.zh,l.en]))])
 for(const [text,spans] of Object.entries(emphasis)) {
  assert.ok(texts.has(text),'orphaned emphasis: '+text)
  for(const span of spans) assert.ok(span.length>0 && text.includes(span),span)
 }
 for(const [id,story] of Object.entries(townStories)) assert.ok(story.steps.some(t=>t.lines.some(l=>emphasis[l.text])),id)
 for(const [id,lines] of Object.entries(gameChapters)) assert.ok(lines.some(l=>emphasis[l.zh]),id)
})

test('typewriter emphasis preserves every visible character, punctuation and completion time',()=>{
 for(const text of Object.keys(emphasis)) {
  for(const fraction of [0,.1,.5,.9,1]) {
   const frame=dialogueFrame(text,dialogueDuration(text)*fraction)
   const segments=storyTextSegments(text,frame.text.length)
   assert.equal(segments.map(s=>s.text).join(''),frame.text)
   if(fraction===1)assert.ok(frame.complete)
  }
  assert.equal(storyTextSegments(text).map(s=>s.text).join(''),text)
 }
 const text='她说：价格 changes slowly。'
 const spans=['价格 changes slowly']
 const frame=storyTextSegments(text,9,spans)
 assert.equal(frame.map(s=>s.text).join(''),text.slice(0,9))
 assert.equal(frame.at(-1).strong,true)
})

test('literal HTML remains text; overlapping spans merge and missing annotations are harmless',()=>{
 const literal='<img src=x onerror=alert(1)> **收入**'
 assert.deepEqual(storyTextSegments(literal),[{text:literal,strong:false}])
 assert.deepEqual(storyTextSegments('abcdef',6,['bcd','cde','absent']),[
  {text:'a',strong:false},{text:'bcde',strong:true},{text:'f',strong:false}
 ])
 assert.deepEqual(storyTextSegments('abc',0,['abc']),[])
})

test('documents and teaching notes stay outside the spoken sequence',()=>{
 for(const story of Object.values(townStories))for(const step of story.steps) {
  assert.equal(spokenStoryLines(step),step.lines)
  assert.ok(step.lines.length && step.documents.length && step.preparation)
  assert.ok(step.lines.every(l=>l.speaker!=='现场资料'))
 }
})

test('dialogue revision preserves the original tasks, speakers, timing, choices, evidence and payments',()=>{
 const invariant=Object.fromEntries(Object.entries(townStories).map(([id,story])=>[id,{...story,steps:story.steps.map(({lines,...step})=>({...step,speakers:lines.map(l=>l.speaker)}))}]))
 const digest=createHash('sha256').update(JSON.stringify(invariant)).digest('hex')
 // Includes the new strategy goal, bridge and scope. Only spoken text is excluded.
 assert.equal(digest,'f24d74f827fad51cce1d320def1f3559aa387b98f50cfcc7144c6555e6108edc')
})
