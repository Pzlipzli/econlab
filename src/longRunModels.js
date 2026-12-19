import {advancedNotes} from './advancedModels.js'
import {cycleNotes} from './cycleModels.js'
import {growthNotes} from './growthModels.js'
// Teaching scenarios, not postings to the town's transaction ledger.
export const incomeBase={K:100,L:100,A:10,T:200,G:200,I0:320}
export function incomeModel(p={}){const v={...incomeBase,...p},Y=v.A*v.K**.3*v.L**.7,C=100+.6*(Y-v.T),privateSaving=Y-v.T-C,publicSaving=v.T-v.G,S=privateSaving+publicSaving;return{...v,Y,C,privateSaving,publicSaving,S,I:S,r:(v.I0-S)/20,laborIncome:.7*Y,capitalIncome:.3*Y,MPL:.7*Y/v.L,MPK:.3*Y/v.K}}
export const laborBase={L:1000,U0:100,s:2,f:18,w:5}
export function laborModel(p={},months=0){const v={...laborBase,...p},s=v.s/100,f=v.f/100,series=[v.U0];for(let m=0;m<months;m++){const U=series.at(-1);series.push(U+s*(v.L-U)-f*U)}const U=series.at(-1),E=v.L-U,wage=Math.max(5,v.w),demand=120-10*wage,supply=20+10*wage;return{...v,U,E,hires:f*U,separations:s*E,steady:s+f===0?null:v.L*s/(s+f),series,wage,demand,supply,gap:supply-demand}}
export const chapterNotes={...advancedNotes,...growthNotes,...cycleNotes,income:'教材：曼昆《宏观经济学》第8版，第3章，§3-1—3-4（印刷页49–77）。数值为教学设定，单位为一期实际产出指数。封闭经济、资本与劳动充分利用、价格灵活；政府购买不是转移支付。规划计算不代表实际到账，原小镇账本保留期初状态。',labor:'教材：曼昆《宏观经济学》第8版，第7章，§7-1—7-3（印刷页178–189）。就业流动以固定1000人劳动力为教学样本，按月同时计算流入流出；小数表示期望人数。工资图是另一个局部劳动力市场，不能把其岗位缺口直接加到样本失业人数中。'}
