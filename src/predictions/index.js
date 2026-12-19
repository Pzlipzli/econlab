import {intersections} from './equilibria.js'
import {reasons,bankReasons} from './reasons.js'
import micro from './micro.js'
import macro,{bank} from './macro.js'
import money from './money.js'
import international from './international.js'
import finance from './finance.js'
import {question,response,pair,correct} from './experiment.js'
export const experiments={...micro,...macro,...money,...international,...finance}
export {bank}
for(const jobs of Object.values(bank))for(const [id,spec] of Object.entries(jobs))spec.reason=bankReasons[id]
for(const [model,list] of Object.entries(experiments))list.forEach((spec,i)=>{
 const key=model+'-'+i
 if(intersections[key])spec.graph=intersections[key]
 if(reasons[key])spec.reason=reasons[key]
})
export function decision(spec,guess){
 if(guess.length!==spec.metrics.length||!guess.every(v=>spec.qualitative?Number.isInteger(v)&&v>=0&&v<spec.alternatives.length:[-1,0,1].includes(v)))throw Error('Missing prediction')
 return {text:question(spec),textEn:question(spec,true),answer:response(spec,guess),answerEn:response(spec,guess,true),
  feedback:spec.reason?pair(spec.reason):undefined,feedbackEn:spec.reason?pair(spec.reason,true):undefined,
  correct:guess.every((a,i)=>a===correct(spec,i))}
}
export function settlement(step,model,index,guess){
 const spec=experiments[model][index]
 const prediction=decision(spec,guess)
 const outcome=step.choices.find(c=>c.ok)
 const event={id:model+'-'+index,title:step.title,choice:prediction.answer,result:outcome.result,payments:outcome.payments}
 return {event,history:{...prediction,feedback:prediction.feedback||outcome.result}}
}
