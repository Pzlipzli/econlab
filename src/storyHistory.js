// Snapshots contain serializable story state, never timers, DOM nodes or callbacks.
export const copyStoryState=value=>JSON.parse(JSON.stringify(value))
export function appendStoryEntry(entries,entry){
 if(entry.kind==='dialogue'&&entries.some(e=>e.key===entry.key))return entries
 return [...entries,copyStoryState(entry)]
}
export function rewindStoryEntry(entries,index){
 const entry=entries[index]
 if(!entry)throw Error('Unknown story history entry')
 return {entry:copyStoryState(entry),entries:copyStoryState(entries.slice(0,index+(entry.kind==='dialogue'?1:0)))}
}
