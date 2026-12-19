import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {bankSceneAssets,townSceneAssets,createSceneImageCache,loadSceneImages} from './sceneAssets.js'
import {townStories} from './townStories.js'
import {townPeople} from './testTownData.js'
import {spokenStoryLines} from './storyText.js'
import {actorImage} from './townWalking.js'
import {taskTarget} from './townTaskMovement.js'
test('Every story background, portrait and actor in the load gate exists',()=>{
 const paths=new Set(['bank','bakery','workshop'].flatMap(bankSceneAssets))
 for(const story of Object.values(townStories)){
  const hero=townPeople.find(p=>p.id===story.hero)
  const sprites=[hero.id,...story.steps.flatMap(s=>spokenStoryLines(s).map(l=>l.speaker)),...story.steps.map(s=>taskTarget(story,s)).filter(t=>t.kind==='person').map(t=>t.id)].map(id=>actorImage(id,townPeople.findIndex(p=>p.id===id)))
  for(const room of [hero.work,...story.steps.map(s=>s.place)])for(const u of townSceneAssets(room,false,sprites))paths.add(u)
  townSceneAssets(hero.work,true,sprites).forEach(u=>paths.add(u))
 }
 for(const url of paths)assert.ok(existsSync(new URL('../public'+url,import.meta.url)),url)
})
test('Progress counts only unique decoded images; concurrent callers share the request',async()=>{
 let loads=0,release;const decoded=new Promise(r=>release=r)
 const c=createSceneImageCache(()=>({naturalWidth:20,decode:()=>decoded,set src(v){loads++;queueMicrotask(()=>this.onload())}}))
 const progress=[];let ready=false
 const a=loadSceneImages(['a','a','b'],c.load,(n,total)=>progress.push([n,total])).then(()=>ready=true)
 const same=c.load('a');await new Promise(r=>setTimeout(r,5));assert.equal(ready,false);assert.deepEqual(progress,[[0,2]]);assert.equal(loads,2)
 release();await Promise.all([a,same]);assert.deepEqual(progress,[[0,2],[1,2],[2,2]]);await c.load('a');assert.equal(loads,2)
})
test('A missing image cannot complete a scene; retry can recover',async()=>{
 let fail=true,attempts=0
 const c=createSceneImageCache(()=>({naturalWidth:10,decode:async()=>{},set src(v){attempts++;queueMicrotask(()=>fail?this.onerror():this.onload())}}))
 await assert.rejects(loadSceneImages(['broken'],c.load));fail=false;await loadSceneImages(['broken'],c.load);assert.equal(attempts,2)
})
test('Stalled downloads time out and can be retried',async()=>{
 let stall=true
 const c=createSceneImageCache(()=>({naturalWidth:1,decode:async()=>{},set src(v){if(!stall)queueMicrotask(()=>this.onload())}}),10)
 await assert.rejects(c.load('slow'),/timed out/);stall=false;await c.load('slow')
})
test('Corrupt images remain covered even after the network request succeeds',async()=>{
 const c=createSceneImageCache(()=>({naturalWidth:10,decode:async()=>{throw Error('corrupt')},set src(v){queueMicrotask(()=>this.onload())}}))
 await assert.rejects(loadSceneImages(['bad'],c.load))
})
