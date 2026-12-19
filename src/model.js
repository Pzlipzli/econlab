export const BASE = Object.freeze({ a: 100, b: 1, c: 20, d: 1 })
export const PARAMS = [
  { key: 'a', label: '需求水平', symbol: 'A', min: 60, max: 140, step: 1, tip: '提高 A：每个价格下的需求量增加，需求曲线右移。', side: 'demand' },
  { key: 'b', label: '需求曲线斜率', symbol: 'b', min: 0.5, max: 2, step: 0.1, tip: '提高 b：逆需求曲线更陡，价格每变化 1 元，需求量变化更少。', side: 'demand' },
  { key: 'c', label: '供给成本', symbol: 'C', min: 10, max: 50, step: 1, tip: '提高 C：每个价格下的供给量减少，供给曲线左移。', side: 'supply' },
  { key: 'd', label: '供给曲线斜率', symbol: 'd', min: 0.5, max: 2, step: 0.1, tip: '提高 d：逆供给曲线更陡，增加产量需要更大的价格上升。', side: 'supply' },
]
export function solve({ a, b, c, d }) {
  if (![a,b,c,d].every(Number.isFinite) || b <= 0 || d <= 0 || a <= c) throw new Error('模型需要 A > C，且 b、d > 0。')
  const q = (a - c) / (b + d)
  const p = a - b * q
  const cs = (a - p) * q / 2
  const ps = (p - c) * q / 2
  return { p, q, cs, ps, total: cs + ps }
}
export const demandAt = (p, m) => Math.max(0, (m.a - p) / m.b)
export const supplyAt = (p, m) => Math.max(0, (p - m.c) / m.d)
export const presets = {
  income: { ...BASE, a: 120 },
  cost: { ...BASE, c: 40 },
  technology: { ...BASE, c: 10 },
}
