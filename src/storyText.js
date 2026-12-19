import emphasis from './storyEmphasis.json' with {type:'json'}

// Authored spans, never keyword guesses. Offsets refer to the original plain text,
// so the typewriter's Chinese graphemes and English words keep their timing.
export function storyTextSegments(text, visibleLength = text.length, highlights = emphasis[text] || []) {
 const end = Math.min(text.length, Math.max(0, visibleLength))
 const ranges = highlights.flatMap(quote => {
  const start = quote ? text.indexOf(quote) : -1
  return start < 0 ? [] : [[start, start + quote.length]]
 }).sort((a,b) => a[0] - b[0])
 const merged = []
 for(const range of ranges) {
  const last = merged.at(-1)
  if(last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1])
  else merged.push([...range])
 }
 const segments = []
 let cursor = 0
 const add = (start,stop,strong) => {
  if(start < end && stop > start) segments.push({text:text.slice(start,Math.min(stop,end)),strong})
 }
 for(const [start,stop] of merged) {
  add(cursor,start,false)
  add(start,stop,true)
  cursor = stop
 }
 add(cursor,text.length,false)
 return segments
}

// Documents and pedagogical notes are inspectable material, not spoken lines.
export function spokenStoryLines(step) { return step.lines }
