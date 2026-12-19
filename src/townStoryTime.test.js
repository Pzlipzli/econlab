import test from 'node:test'
import assert from 'node:assert/strict'
import {storySchedule,storyTimeLabel,advanceStoryTime,storyEventTime} from './townStoryTime.js'
import {townStories} from './townStories.js'
test('every encounter has a chronological timestamp and chapter 2 continues into next-day employment visits',()=>{
 for(const [id,story]of Object.entries(townStories)){const times=storySchedule(id);assert.equal(times.length,story.steps.length);for(let i=1;i<times.length;i++)assert.ok(times[i]>=times[i-1]+30,`${id}: next scene leaves time for the preceding work`)}
 const lastEvening=townStories.data.steps.find(s=>s.id==='data-original-2'),visit=townStories.data.steps.find(s=>s.id==='data-employment-count')
 assert.deepEqual(storyTimeLabel(visit.at),{day:2,time:'09:00'});assert.deepEqual(advanceStoryTime(lastEvening.at,visit.at).notice,{from:1,to:2})
})
test('movement and dialogue map to fixed story beats; revisiting a beat cannot farm time or rewind it',()=>{
 const step=townStories.data.steps[0];assert.equal(storyEventTime(step,'departure'),545);assert.equal(storyEventTime(step,'arrival'),555);assert.equal(storyEventTime(step,'conversation'),560);assert.equal(storyEventTime(step,'dialogue',4,5),565);assert.equal(storyEventTime(step,'complete'),570)
 let current=570;for(let i=0;i<100;i++)current=advanceStoryTime(current,storyEventTime(step,'arrival')).time;assert.equal(current,570)
 assert.equal(advanceStoryTime(570,570).notice,null);assert.deepEqual(advanceStoryTime(570,1980).notice,{from:1,to:2});assert.equal(advanceStoryTime(1980,1980).notice,null)
})
