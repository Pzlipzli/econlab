import {corporateUnits} from './corporateUnits.js'
import {corporateExperiments} from './corporateModels.js'
import {investmentUnits} from './investmentUnits.js'
import {investmentExperiments} from './investmentModels.js'
import {internationalUnits} from './internationalUnits.js'
import {internationalExperiments} from './internationalModels.js'
import {moneyUnits} from './moneyUnits.js'
import {moneyExperiments} from './moneyModels.js'
// Editorial alignment: each workbench tab has an encounter, evidence and a
// judgment in the playable story. These are not additional student-facing gates.
export const storyWorkbenchAlignment={
 data:[['生产、支出与增加值',['data-original-0','data-original-1','data-inventory']],['名义实际产出、CPI与平减指数',['data-original-0','data-price-coverage','data-original-2']],['就业分类、失业率与参与率',['data-employment-count','data-employment-exit']]],
 income:[['生产与分配',['income-original-0','income-original-2','income-marginal']],['产出的使用',['income-original-1','income-resource-budget']],['储蓄与投资',['income-original-3','income-resource-budget']]],
 labor:[['月度流动',['labor-original-1','labor-original-3','labor-flows']],['逐月调整',['labor-original-2','labor-flows']],['工资与岗位',['labor-original-0','labor-wage-floor']]],
 solow:[['投资与折旧',['solow-original-0','solow-original-1','solow-original-2']],['黄金律与消费',['solow-golden-rule']],['人口增长',['solow-original-3']]],
 technology:[['技术与口径',['technology-original-0','technology-effective-labor']],['两镇对照',['technology-original-3','technology-convergence']],['研发权衡',['technology-original-1','technology-original-2']],['增长证据',['technology-growth-evidence']]],
 fluctuations:[['需求与时间',['fluctuations-original-0','fluctuations-original-1','fluctuations-original-3']],['成本冲击',['fluctuations-original-2']],['景气与就业',['fluctuations-output-jobs']]],
 inflation:[['价格与预期',['inflation-original-0','inflation-original-1','inflation-original-2','inflation-phillips']],['通胀与失业',['inflation-phillips']],['反通胀路径',['inflation-original-3','inflation-disinflation']]],
 dynamics:[['需求冲击的余波',['dynamics-original-0','dynamics-original-1','dynamics-original-2','dynamics-original-3']],['供给冲击与权衡',['dynamics-supply-tradeoff']],['政策反应规则',['dynamics-real-rate']]],
 consumption:[['收入的持续性',['consumption-original-0','consumption-household-mix']],['借贷约束',['consumption-original-1','consumption-original-2','consumption-original-3']],['从家庭到总消费',['consumption-household-mix']],['生命周期',['consumption-lifecycle']]],
 investment:[['资本使用成本',['investment-original-0','investment-original-1']],['融资约束',['investment-original-2']],['住宅存量与新建',['investment-housing']],['非意愿存货',['investment-original-3']]],
 stabilization:[['实施与生效时序',['stabilization-original-0','stabilization-original-2']],['预测与预期证据',['stabilization-original-1','stabilization-original-3','stabilization-lucas']],['承诺与应变',['stabilization-commitment']]]
}

for(const u of moneyUnits)storyWorkbenchAlignment[u.id]=moneyExperiments[u.id].map(t=>[t.name,t.beats.map(i=>u.steps[i].id)])

for(const u of internationalUnits)storyWorkbenchAlignment[u.id]=internationalExperiments[u.id].map(t=>[t.name,t.beats.map(i=>u.steps[i].id)])

for(const u of investmentUnits)storyWorkbenchAlignment[u.id]=investmentExperiments[u.id].map(t=>[t.name,t.beats.map(i=>u.steps[i].id)])

for(const u of corporateUnits)storyWorkbenchAlignment[u.id]=corporateExperiments[u.id].map(t=>[t.name,t.beats.map(i=>u.steps[i].id)])
