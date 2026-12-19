import {economyChart} from './townEconomy.js'
import {quotedBond,bondPrices} from './marketQuotes.js'
export const bondTrade=quotedBond
export function candlesFor(chapter='intro'){const key=typeof chapter==='number'?({4:'monetary',5:'intro',6:'fiscal'}[chapter]):chapter,end=Math.round((bondPrices[key]??100)*100),noise=[0,18,-12,25,8,-21,12,-7,22,-12,8,0];return noise.map((v,i)=>{const close=i===11?end:Math.round(10000+(end-10000)*(i+1)/12)+v,open=i?Math.round(10000+(end-10000)*i/12)+noise[i-1]:10000;return {open:open/100,close:close/100,high:(Math.max(open,close)+12)/100,low:(Math.min(open,close)-14)/100}})}
export const generalChart=economyChart
