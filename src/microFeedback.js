import {microModules} from './microQuiz.js'
import {microUnits} from './microUnits.js'

// Compatibility view for readers of the original, chapter-ordered array.
export const microFeedback=microUnits.map(u=>microModules[u.id].quiz.map(
 q=>q.pitfalls.map((p,i)=>i===q.answer?'':p.zh)
))
