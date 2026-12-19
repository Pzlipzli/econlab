import {ref} from 'vue'
import {readStored,writeStored} from './i18n.js'
import {progressKey,normalizeProgress,visitLearningPhase,recordLearningScore} from './learningProgressLogic.js'
export {isLearningComplete,completedInField} from './learningProgressLogic.js'
export const learningProgress=ref(normalizeProgress(readStored(progressKey,{})))
function persist(next){if(next===learningProgress.value)return;learningProgress.value=next;writeStored(progressKey,next)}
export const markLearningVisit=(id,phase)=>persist(visitLearningPhase(learningProgress.value,id,phase))
export const submitLearningScore=(id,correct,total)=>persist(recordLearningScore(learningProgress.value,id,correct,total))
if(typeof window!=='undefined')window.addEventListener('storage',e=>{if(e.key===progressKey){try{learningProgress.value=normalizeProgress(JSON.parse(e.newValue))}catch{learningProgress.value={}}}})
