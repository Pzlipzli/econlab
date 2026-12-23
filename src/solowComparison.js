import {growthModel} from './growthModels.js'

// Fixed across the three counterfactuals. These are town indices per
// worker, not pump counts or entries in the farm's bank account.
export const townBase={k0:25,s:30,delta:6,n:0,g:0}
export const hiringPlan={...townBase,s:35,n:3}
export const populationReference=params=>({...params,n:0})
export const solowCases={
  base:townBase,
  saving:{...townBase,s:50},
  loss:{...townBase,k0:16},
  wear:{...townBase,delta:10}
}

export function solowPath(params){
  const model=growthModel({...params,g:0},80)
  const rows=model.series.map(row=>{
    const nextPerWorker=row.nextK/(row.L*(1+model.n/100))
    return {...row,nextPerWorker,net:nextPerWorker-row.k,growth:100*(Math.sqrt(nextPerWorker)/row.y-1)}
  })
  return {rows,steady:model.steady,output:Math.sqrt(model.steady),steadyC:model.steadyC}
}
