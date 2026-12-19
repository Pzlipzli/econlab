import {townStories} from './townStories.js'
// Authored story timestamps. Animation and wall-clock time never advance them.
export const storySchedule=id=>townStories[id].steps.map(step=>step.at)
export const storyDay=minutes=>Math.floor(minutes/1440)+1
export function storyTimeLabel(minutes){const whole=Math.floor(minutes),m=whole%1440;return {day:storyDay(whole),time:`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`}}
export function advanceStoryTime(current,next){const time=Math.max(current,next),from=storyDay(current),to=storyDay(time);return {time,notice:to>from?{from,to}:null}}
export function storyEventTime(step,event,line=0,total=1){
 const offsets={departure:5,arrival:15,enter:16,conversation:20,complete:30}
 if(event==='dialogue')return step.at+20+Math.round(5*Math.min(Math.max(line,0),Math.max(total-1,1))/Math.max(total-1,1))
 return step.at+(offsets[event]??0)
}
