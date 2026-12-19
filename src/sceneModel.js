import { BASE, solve, demandAt, supplyAt } from './model.js'

// A teaching snapshot, not a time-step simulation or a transaction model.
export function marketSnapshot(model, step) {
  const current = step === 0 ? BASE : model
  const price = step === 2 ? solve(current).p : solve(BASE).p
  const demand = demandAt(price, current)
  const supply = supplyAt(price, current)
  return { price, demand, supply, gap: demand - supply }
}
