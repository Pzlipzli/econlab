export const progressKey = 'econlab-learning-progress-v1'
export const isLearningComplete = record => !!(record?.storyVisited && record?.workbenchVisited && Number.isFinite(record.bestScore) && record.bestScore >= 80)
export function normalizeProgress(value) {
 const result = {}
 if (!value || typeof value !== 'object' || Array.isArray(value)) return result
 for (const [id, r] of Object.entries(value)) {
  if (!/^[a-z][a-z0-9-]*$/i.test(id) || !r || typeof r !== 'object') continue
  result[id] = {storyVisited:r.storyVisited===true,workbenchVisited:r.workbenchVisited===true,bestScore:Number.isFinite(r.bestScore)&&r.bestScore>=0&&r.bestScore<=100?r.bestScore:null,lastScore:Number.isFinite(r.lastScore)&&r.lastScore>=0&&r.lastScore<=100?r.lastScore:null}
 }
 return result
}
export function visitLearningPhase(records, id, phase) {
 if (![0,1].includes(phase) || !id) return records
 const key=phase===0?'storyVisited':'workbenchVisited'
 if(records[id]?.[key])return records
 return {...records,[id]:{storyVisited:false,workbenchVisited:false,bestScore:null,lastScore:null,...records[id],[key]:true}}
}
export function recordLearningScore(records,id,correct,total) {
 if(!id||!Number.isInteger(correct)||!Number.isInteger(total)||total<=0||correct<0||correct>total)return records
 const score=correct/total*100,old=records[id]
 return {...records,[id]:{storyVisited:false,workbenchVisited:false,...old,lastScore:score,bestScore:Math.max(old?.bestScore??0,score)}}
}
export const completedInField=(records,models)=>models.filter(m=>m.ready&&isLearningComplete(records[m.id])).length
