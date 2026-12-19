// Settlement amounts are safe integer cents. Quotes never accept sub-cent ticks.
export function integer(n){if(!Number.isSafeInteger(n))throw Error('金额超出整数分范围');return n}
export function cents(value){const s=String(value);if(!/^-?\d+(\.\d{1,2})?$/.test(s))throw Error('金额必须是 0.01 元的整数倍');const neg=s.startsWith('-'),[a,b='']=s.replace('-','').split('.');return integer((neg?-1:1)*(Number(a)*100+Number(b.padEnd(2,'0'))))}
export const yuan=n=>integer(n)/100
export function ratio(n,num,den){integer(n);integer(num);integer(den);if(den<=0)throw Error('无效比例');const v=BigInt(n)*BigInt(num),sign=v<0n?-1n:1n,a=v*sign,d=BigInt(den);return integer(Number(sign*(a/d+(a%d*2n>=d?1n:0n))))}
// Compatibility boundary for report projections: quantize decimal representation,
// never use this to accept an order price. All settlement inputs use cents().
export function roundedCents(value){if(!Number.isFinite(value))throw Error('非有限金额');const sign=value<0?-1:1,[a,b='']=Math.abs(value).toFixed(8).split('.');return integer(sign*(Number(a)*100+Number(b.slice(0,2))+(Number(b[2])>=5?1:0)))}
export const roundMoney=n=>yuan(roundedCents(n))
export const sumMoney=(...values)=>yuan(values.reduce((s,v)=>integer(s+roundedCents(v)),0))
export function order(price,quantity){const priceCents=cents(price);integer(quantity);if(priceCents<=0||quantity<=0)throw Error('报价及数量必须为正');return Object.freeze({priceCents,quantity,amountCents:integer(priceCents*quantity)})}
