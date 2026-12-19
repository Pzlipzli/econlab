// All times are relative to the start of the room, after the travel map closes.
export const TRAVEL_MS = 2300
export const WALK_DELAY_MS = 850
export const WALK_MS = 1400
export const ARRIVAL_MS = WALK_DELAY_MS + WALK_MS
export const CHARACTER_MS = 250
export const TEXT_SPEED = 1.5
const graphemes = new Intl.Segmenter(undefined, {granularity:'grapheme'})
const schedules = new Map()
// English words and numbers stay intact; punctuation follows the preceding unit.
function schedule(text) {
 if(schedules.has(text))return schedules.get(text)
 let elapsed=0, end=0
 const units=[]
 for(const match of text.matchAll(/[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[’'–-][A-Za-zÀ-ÖØ-öø-ÿ]+)*|\d+(?:[.,]\d+)*|[^A-Za-zÀ-ÖØ-öø-ÿ\d]+/gu)) {
  const word=/^[A-Za-zÀ-ÖØ-öø-ÿ\d]/u.test(match[0])
  const parts=word?[match[0]]:[...graphemes.segment(match[0])].map(s=>s.segment)
  for(const part of parts){
   end+=part.length
   const punctuation=/^[\s\p{P}]+$/u.test(part)
   if(punctuation&&units.length){units.at(-1).end=end;continue}
   elapsed+=word?Math.min(500,Math.max(334,300+part.length*20)):punctuation?0:CHARACTER_MS
   units.push({end,at:elapsed/TEXT_SPEED})
  }
 }
 const result={units,duration:elapsed/TEXT_SPEED}
 if(schedules.size>=128)schedules.delete(schedules.keys().next().value)
 schedules.set(text,result)
 return result
}
export function dialogueDuration(text){return schedule(text).duration}
export function walkProgress(elapsed, arriving) {
 return arriving ? Math.min(1, Math.max(0, (elapsed-WALK_DELAY_MS)/WALK_MS)) : 1
}
export function dialogueFrame(text, elapsed, {arriving=false, transitioning=false, reveal=false, startedAt=0}={}) {
 const {units}=schedule(text)
 const ready=!transitioning && (!arriving || elapsed>=ARRIVAL_MS)
 const since=Math.max(0,elapsed-Math.max(startedAt,arriving?ARRIVAL_MS:0))
 let end=0
 if(ready){if(reveal)end=text.length;else for(const unit of units){if(unit.at>since)break;end=unit.end}}
 return {ready,text:text.slice(0,end),complete:ready&&end===text.length}
}
