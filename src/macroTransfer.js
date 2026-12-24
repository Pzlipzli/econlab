import {practice} from './transferQuestions.js'
import {macroCase} from './macroCases.js'

// Original applications of the chapter mechanisms. Page numbers are printed
// pages in Mankiw, Macroeconomics, 8th ed. Review loads an analogous experiment.
const references={
 technology:[9,'260–267'],
 fluctuations:[10,'301'],
 inflation:[14,'420–421'],
 dynamics:[15,'462'],
 consumption:[16,'494–495'],
 investment:[17,'517–518'],
 stabilization:[18,'537–538']
}
function item(id,index,step,plan,answer,question,options,reason){
 const [ch,pages]=references[id]
 const unit=pages.includes('–')?'pp.':'p.'
 const source=[`第 ${ch} 章，第 ${pages} 页，迁移练习`,`Chapter ${ch}, ${unit} ${pages}, application`]
 return {...practice(id+'-transfer-'+index,source,question,options,answer,reason),
  reviewLab:macroCase(id,step,plan)}
}

export const macroTransfer={
 technology:[
  item('technology',0,0,1,1,
   ["一座港口处在平衡增长路径上。装卸效率每年提高 2%，人数不变。每单位有效劳动的吞吐量稳定，平均每名工人的吞吐量怎样变？","A port is on a balanced growth path. Efficiency grows 2% a year at a fixed headcount. Throughput per effective worker is constant. What happens to throughput per worker?"],[
    ["保持不变","Stays constant","两个分母不同。","The two denominators differ."],
    ["每年增加 2%","Grows 2% a year"],
    ["每年增加 4%","Grows 4% a year","效率增长只应计入一次。","Count efficiency growth once."],
    ["每年下降约 2%","Falls about 2% a year","换算成人均量要乘效率。","Multiply by efficiency to get the per-worker measure."]
   ],["每人产出等于每单位有效劳动产出乘以效率，前者会随效率一起提高。","Output per worker equals output per effective worker times efficiency, so it grows at the efficiency growth rate."]),
  item('technology',1,1,2,3,
   ["两个地区技术和折旧相同，人口、效率增速也相同。资本较少的地区储蓄率长期更低。索洛模型能推出什么？","Two regions share technology, depreciation and rates of population and efficiency growth. The less capital-intensive region saves a smaller share indefinitely. What follows in the Solow model?"],[
    ["起点低就一定追平","A low start guarantees catch-up","起点不决定稳态。","Initial capital does not determine the steady state."],
    ["两地稳态资本相同","Steady capital intensities match","储蓄决定新增资本。","Saving affects new capital."],
    ["贫困地区长期人均增长率更低","Long-run growth per worker is lower in the poorer region","长期增长率由效率增速决定。","Efficiency growth sets the long-run rate."],
    ["低储蓄地区的稳态有效劳动人均资本更低","Lower saving implies less steady-state capital per effective worker"]
   ],["在其他参数相同时，低储蓄使投资与保本投资在更低的资本水平相交。追赶需要可比的稳态条件。","Lower saving shifts the intersection with break-even investment to a lower capital intensity. Catch-up depends on comparable steady states."]),
  item('technology',2,0,3,0,
   ["一国永久上调储蓄率，外生技术进步速度不变。调整完成后，与原路径相比，人均产出如何变化？","Saving rises permanently while exogenous technological progress is unchanged. Once adjustment ends, how does output per worker compare with the original path?"],[
    ["水平更高，增长率相同","Higher level, same growth rate"],
    ["水平相同，增长率更高","Same level, faster growth","资本积累改变稳态水平。","Capital accumulation changes the steady-state level."],
    ["水平和增长率都永久提高","Both permanently higher","过渡期的额外增速会消退。","Extra transitional growth fades."],
    ["两者完全不变","Neither changes","每单位有效劳动的资本提高。","Capital per effective worker rises."]
   ],["储蓄提高会推动资本深化，直到新的保本条件成立。长期人均增速仍由技术进步决定。","Capital deepens until break-even investment is restored at a higher level. Technology still governs long-run growth per worker."]),
  item('technology',3,2,2,2,
   ["一家实验基地把部分生产人员转入研发。当年人均产出下降，二十年后却超过原方案。哪个对照最能检验反超是否来自研发提高效率？","A research center moves producers to R&D. Output per worker drops now but leads after 20 years. Which comparison best isolates the role of efficiency gains?"],[
    ["只比较新方案首尾两年","Compare only its first and last years","时间也改变了资本。","Capital changes over time too."],
    ["让两组起始设备不同","Vary starting equipment","设备差异会混入结果。","That confounds the staffing change."],
    ["保留同样调岗，取消研发对效率的贡献","Keep reassignment fixed and switch off its efficiency benefit"],
    ["取消调岗并提高储蓄率","Undo reassignment and raise saving","同时改变了两项条件。","That changes two conditions."]
   ],["相同的调岗保留了当期生产损失。两条路径后来拉开的差距反映研发带来的效率收益及其累积效应。","Equal reassignment preserves the immediate production cost. Later divergence captures efficiency gains from research and their cumulative effects."]),
  item('technology',4,3,2,1,
   ["审计补记了外包工时，使劳动增长率从 1% 改为 3%。产出和资本增长率不变，劳动份额为 70%。增长核算中的残差如何修订？","An audit raises measured labor growth from 1% to 3%. Output and capital growth are unchanged. Labor’s share is 70%. How should the growth residual change?"],[
    ["提高 1.4 个百分点","Up 1.4 percentage points","劳动贡献要从总增长中扣除。","Subtract labor’s contribution from growth."],
    ["降低 1.4 个百分点","Down 1.4 percentage points"],
    ["降低 2 个百分点","Down 2 percentage points","劳动贡献要乘份额。","Weight labor growth by its share."],
    ["保持不变，因为没有新发明","Unchanged because there was no invention","残差也受计量误差影响。","Measurement affects the residual."]
   ],["劳动贡献增加 0.7 × 2 个百分点。总增长固定时，未解释部分等量缩小，不能据此断定技术退步。","Measured labor contributes another 0.7 × 2 points. The unexplained part falls by the same amount without implying technological regress."])
 ],
 fluctuations:[
  item('fluctuations',0,0,1,2,
   ["酒店提前锁定房价。会议取消导致全市名义支出下降，客房和员工都还在。短期最可能看到什么？","Hotels set room prices in advance. Conference cancellations cut citywide nominal spending. Rooms and staff are still available. What is the immediate effect?"],[
    ["价格下跌，入住率不变","Prices fall with occupancy unchanged","合同锁住了当期价格。","Contracts fix current prices."],
    ["自然产出和实际产出同比例下降","Potential and actual output fall together","产能条件没有改变。","Capacity has not changed."],
    ["入住率下降，潜在接待能力不变","Occupancy falls with capacity unchanged"],
    ["实际产出不变，库存增加","Output is constant as inventories rise","空置的房晚不能留到明天出售。","Unsold room nights cannot be stored."]
   ],["短期价格固定，支出减少先压低成交量。闲置的生产能力仍然存在。","At fixed prices lower spending reduces transactions first. Unused capacity remains available."]),
  item('fluctuations',1,0,2,0,
   ["名义支出永久下降 10%，长期自然产出不变。所有合同重新定价后，和原均衡相比会怎样？","Nominal spending permanently drops 10% with potential output fixed. Once contracts reprice, what changes relative to the original equilibrium?"],[
    ["产出恢复，物价低 10%","Output recovers and prices are 10% lower"],
    ["产出低 10%，物价恢复","Output falls 10% and prices recover","这是短期固定价格的结果。","That is the short-run sticky-price outcome."],
    ["产出和物价都低 10%","Both are 10% lower","这样名义支出会下降 19%。","That would cut nominal spending by 19%."],
    ["两者都恢复","Both recover","支出下降是永久的。","The spending cut persists."]
   ],["名义支出等于物价乘以实际产出。长期产出回到自然水平，支出的永久变化体现在价格上。","Nominal spending equals price times real output. Output returns to potential, leaving the lasting spending change in prices."]),
  item('fluctuations',2,1,1,3,
   ["某地区实际产出下滑，价格却上升。采用短期水平供给曲线，哪项单独变化最能解释这组观察？","Output falls as prices rise. With a horizontal short-run supply curve, which single change best fits both observations?"],[
    ["消费者削减开支","Consumers spend less","沿水平供给曲线移动不会推高价格。","Moving along horizontal supply cannot raise prices."],
    ["政府增加采购","Public purchases rise","固定价格下需求增加会提高产出。","Extra demand raises output at fixed prices."],
    ["长期生产能力提高","Long-run capacity rises","这解释不了当期定价上升。","This does not explain the current price rise."],
    ["进口原料涨价推高短期报价","Imported inputs raise short-run posted prices"]
   ],["不利供给冲击抬高短期价格。名义开支相同，能购买的实际数量减少。","An adverse supply shock raises posted prices. The same nominal spending buys less output."]),
  item('fluctuations',3,1,2,1,
   ["燃料涨价使短期价格从 1 升至 1.2，原产出为 100。若政策让短期产出回到 100，哪一组结果一致？","Fuel costs lift the short-run price from 1 to 1.2. Output was 100. If policy restores output to 100 now, which combination is consistent?"],[
    ["名义支出 100，价格 1.2","Nominal spending 100, price 1.2","这只能买到约 83.3。","That buys only about 83.3."],
    ["名义支出 120，价格 1.2","Nominal spending 120, price 1.2"],
    ["名义支出 120，价格 1","Nominal spending 120, price 1","需求扩张没有消除成本冲击。","Extra demand does not remove higher costs."],
    ["名义支出 100，价格 1","Nominal spending 100, price 1","仍有新的燃料成本。","The fuel shock is still present."]
   ],["稳定产出需要在新价格下支付 1.2 × 100。支出政策能恢复数量，却不能同时恢复原报价。","Restoring output requires spending 1.2 × 100. Supporting quantity leaves the higher posted price in place."]),
  item('fluctuations',4,2,1,2,
   ["两地实际产出都增长 2%，趋势增速分别为 4% 和 2%。增长每低于趋势 2 个百分点，失业率升 1 个百分点。两地失业率怎样变化？","Both regions grow 2%. Their trends are 4% and 2%. Each 2-point growth shortfall adds one point to unemployment. How does unemployment change?"],[
    ["都下降 1 个百分点","Both fall one point","要比较趋势增速。","Compare growth with trend."],
    ["第一地不变，第二地下降 1 个百分点","Flat in the first, down one in the second","第二地恰好达到趋势。","The second meets trend exactly."],
    ["第一地上升 1 个百分点，第二地不变","Up one in the first, flat in the second"],
    ["第一地上升 2 个百分点，第二地不变","Up two in the first, flat in the second","还要应用换算系数。","Apply the conversion coefficient."]
   ],["短缺分别为 2 和 0 个百分点。经济正增长也可能赶不上新增劳动力和生产率带来的趋势增长。","Shortfalls are 2 and 0 points. Even positive growth can lag the trend implied by productivity and workforce growth."])
 ],
 inflation:[
  item('inflation',0,0,3,2,
   ["两地合同按预期物价签订。实际价格指数都为 110，甲预期 100，乙预期 120。按意外涨价会刺激生产的模型，哪地高于潜在产出？","Both regions observe a price index of 110. A expected 100, B expected 120. In a surprise-price supply model, where is output above potential?"],[
    ["两地都高于潜在产出","Both","110 只是指数水平。","110 is only an index level."],
    ["只有乙","B only","乙的实际物价低于预期。","B experienced a downside surprise."],
    ["只有甲","A only"],
    ["两地都在潜在水平","Neither has a gap","相同物价不代表相同预期。","Equal prices need not match expectations."]
   ],["甲的意外差额为正，乙为负。产出缺口取决于实际与预期的差额。","The price surprise is positive in A and negative in B. The differences drive output gaps."]),
  item('inflation',1,1,1,0,
   ["通胀率等于预期通胀减去失业缺口再加成本冲击。预期为 4%，实际失业率等于自然失业率，通胀却达到 6%。哪项与数据相符？","Inflation equals expected inflation minus the unemployment gap plus a cost shock. Expected inflation is 4%, unemployment is at its natural rate and inflation reaches 6%. What fits?"],[
    ["成本冲击为正 2 个百分点","A positive two-point cost shock"],
    ["失业率低于自然水平 2 个百分点","Unemployment two points below natural","题中的失业缺口为零。","The stated gap is zero."],
    ["预期升至 6%","Expectations rose to 6%","已知预期为 4%。","Expectations are given as 4%."],
    ["成本下降 2 个百分点","A negative two-point cost shock","这会把通胀压到 2%。","This would reduce inflation to 2%."]
   ],["失业缺口为零时，实际通胀高于预期的部分来自成本冲击。","With no unemployment gap, the cost shock accounts for the excess over expected inflation."]),
  item('inflation',2,1,3,3,
   ["两个经济体通胀都为 6%，自然失业率都是 5%，无成本冲击。预期分别为 6% 和 4%，失业缺口每增加 1 个百分点使通胀降低 1 个百分点。两地失业率依次是多少？","Two economies have 6% inflation, 5% natural unemployment and no cost shock. Expectations are 6% and 4%. Each point of extra unemployment cuts inflation one point. What are the unemployment rates in order?"],[
    ["3% 和 5%","3% and 5%","第一地通胀符合预期。","The first met expectations."],
    ["均为 5%","5% in both","第二地通胀高于预期。","The second exceeded expectations."],
    ["5% 和 7%","5% and 7%","更高失业会压低通胀。","Higher unemployment depresses inflation."],
    ["5% 和 3%","5% and 3%"]
   ],["第二地需要负 2 个百分点的失业缺口。同一通胀率可以对应不同就业状况。","The second economy requires a negative two-point gap. Equal inflation can coexist with different labor markets."]),
  item('inflation',3,2,3,1,
   ["物价指数起初为 100。通胀从上年的 6% 降到今年 4%，明年降到 2%。明年末的价格水平会怎样？","Prices start at 100. Inflation falls from last year’s 6% to 4% this year and 2% next year. Where does the index end next year?"],[
    ["回到 100","Back at 100","通胀仍然为正。","Inflation stays positive."],
    ["升到 106.08","Up to 106.08"],
    ["升到 102","Up to 102","漏掉了今年的涨幅。","This omits the first increase."],
    ["降到 96","Down to 96","降幅描述的是通胀率。","The decline is in the inflation rate."]
   ],["指数依次乘 1.04 和 1.02。通胀下降意味着物价上涨得更慢。","Multiply by 1.04 and then 1.02. Disinflation means prices rise more slowly."]),
  item('inflation',4,2,1,2,
   ["两地沿同一路径降低通胀，没有供给冲击。甲的工资合同提前采用新目标路径，乙的预期一直等于上一年通胀。哪地按模型需要更大的累计失业缺口？","Both regions follow the same disinflation path without supply shocks. Contracts in A anticipate the path. B expects last year’s inflation. Which requires a larger cumulative unemployment gap?"],[
    ["甲，因为目标可信","A because the target is credible","准确预期减少意外。","Accurate expectations reduce surprises."],
    ["两地一样，因为终点相同","Equal because endpoints match","终点没有说明预期路径。","Endpoints omit expectations."],
    ["乙，因为预期调整落后","B because expectations lag"],
    ["甲乙都必须出现负缺口","Both require negative gaps","负缺口会推高通胀。","A negative gap raises inflation."]
   ],["乙每年需要使通胀低于原先预期。给定这条菲利普斯曲线，正的失业缺口弥合差距。","B must push inflation below what contracts anticipated. A positive unemployment gap closes the difference in this Phillips curve."])
 ],
 dynamics:[
  item('dynamics',0,0,1,1,
   ["旅游订单只激增一期。下一期新订单冲击为零，通胀预期沿用上期通胀，央行对超标通胀提高实际利率。最可能看到什么？","Tourist orders spike for one period. The next demand shock is zero. Expectations inherit last period’s inflation and the central bank raises the real rate for excess inflation. What follows?"],[
    ["产出和通胀立即归位","Both immediately return to normal","上期通胀仍影响本期。","Last period’s inflation carries over."],
    ["产出暂低于潜在水平，通胀仍高于目标","Output temporarily undershoots while inflation remains above target"],
    ["产出永久增加","Output rises permanently","潜在产出未变。","Potential output is unchanged."],
    ["通胀继续加速，利率回落","Inflation accelerates as rates fall","政策会抵消通胀偏离。","The rule counters excess inflation."]
   ],["订单刺激消失时，较高的预期通胀仍在。央行维持较高的实际利率，暂时压低需求。","The impulse ends while elevated expectations persist. A higher real rate temporarily depresses demand."]),
  item('dynamics',1,2,3,3,
   ["银行名义贷款利率从 4% 升到 5%，同期预期通胀从 2% 升到 4%。按费雪近似，其他条件不变，实际借款成本和需求怎样变化？","Nominal borrowing rates rise from 4% to 5% as expected inflation rises from 2% to 4%. Using the Fisher approximation, what happens to real borrowing costs and demand, all else equal?"],[
    ["成本升，需求降","Costs rise and demand falls","只看了名义利率。","This considers only the nominal rate."],
    ["成本不变，需求不变","Both unchanged","两项涨幅不同。","The increases differ."],
    ["成本降，需求也降","Both fall","给定其他条件，融资变便宜会支持需求。","Cheaper finance supports demand here."],
    ["成本降，需求升","Costs fall and demand rises"]
   ],["名义利率减预期通胀从 2% 降至 1%。名义加息幅度小于预期通胀增幅。","The nominal rate less expected inflation falls from 2% to 1%. The nominal increase lags inflation expectations."]),
  item('dynamics',2,1,1,0,
   ["从稳态出发，某期通胀高于目标而产出低于潜在水平。央行正常上调实际利率以应对超标通胀。哪种单一冲击最符合这条路径？","Starting in steady state, inflation exceeds target while output falls below potential. Policy leans against excess inflation. Which single shock fits?"],[
    ["进口能源突然变贵","An unexpected jump in imported energy costs"],
    ["出口订单激增","A surge in export orders","正需求冲击先抬高产出。","Positive demand initially raises output."],
    ["消费意愿下降","Weaker consumption demand","需求下滑会压低通胀。","Weak demand lowers inflation."],
    ["原料价格意外下降","An unexpected fall in input prices","这会使供给压力减轻。","This eases cost pressure."]
   ],["成本冲击直接推高通胀。政策反应提高实际利率，需求和产出随之走弱。","Cost pressure raises inflation directly. The policy response lifts real rates and reduces demand and output."]),
  item('dynamics',3,1,2,2,
   ["同一轮原材料涨价下，两家央行都稳定产出，其中一家对通胀偏离的反应更强。按本章模型，首期会出现哪种权衡？","Two central banks stabilize output after the same input cost shock. One responds more strongly to inflation deviations. What first-period trade-off does the model imply?"],[
    ["通胀更低，产出更高","Lower inflation and higher output","需求收缩压低产出。","Demand restraint lowers output."],
    ["通胀更高，产出更低","Higher inflation and lower output","收紧需求会抵消部分涨价。","Restraint offsets some inflation."],
    ["通胀升幅较小，产出降幅较大","Smaller inflation spike and larger output loss"],
    ["两者相同，因为冲击一样","Both outcomes identical given the same shock","政策反应也决定结果。","The reaction rule also matters."]
   ],["更强的实际利率反应压低支出，扩大负产出缺口，从需求端削弱成本冲击造成的涨价。","Stronger real-rate adjustment reduces spending. The wider negative output gap offsets part of the inflationary shock."]),
  item('dynamics',4,2,2,1,
   ["一次供给冲击结束后，通胀仍高于目标。若实际利率只响应产出缺口，需求冲击为零，预期沿用上期通胀，会怎样？","After a supply shock inflation remains above target. Real rates respond only to the output gap. Demand shocks are zero and expectations copy past inflation. What follows?"],[
    ["通胀自动回到目标","Inflation automatically returns to target","目标本身不会改变支出。","The target alone cannot affect spending."],
    ["产出回到潜在水平，通胀停在偏高水平","Output returns to potential while inflation stays elevated"],
    ["产出永久低于潜在水平","Output remains below potential","没有持续的需求抑制。","No persistent demand restraint remains."],
    ["通胀持续加速","Inflation keeps accelerating","没有新的冲击或正缺口。","No new shocks or positive gaps remain."]
   ],["政策不再针对通胀偏离收紧。产出缺口归零以后，本期通胀直接继承上一期。","With no real-rate response to excess inflation, the gap closes. Inflation then inherits its previous value."])
 ],
 consumption:[
  item('consumption',0,0,2,0,
   ["两期收入原本相同，零利率，可自由借贷，家庭希望两期消费相等。甲今天得一次性奖金 12，乙两期各加薪 12。今天消费各增加多少？","Income was equal across two periods. At zero interest with free borrowing, households want equal consumption. A gets a one-time 12 bonus today. B gets 12 extra each period. How much more does each spend today?"],[
    ["甲 6，乙 12","A 6, B 12"],
    ["两者都增加 12","Both 12","甲会留一部分给下一期。","A saves some for later."],
    ["甲 12，乙 6","A 12, B 6","乙的总资源增加更多。","B gains more total resources."],
    ["甲 6，乙 24","A 6, B 24","乙的新增资源也要分两期。","B spreads the gain too."]
   ],["两期新增资源分别为 12 和 24，各分一半用于当前消费。","Total gains of 12 and 24 are each split equally across periods."]),
  item('consumption',1,1,2,2,
   ["实习生今天有 30，明年收入从 70 上调到 90。没有资产，不能借款，可零息储蓄，希望两期消费相等。上调后今天消费多少？","An intern has 30 now. Next year’s pay rises from 70 to 90. There are no assets or loans, saving earns zero and equal consumption is preferred. What is spent today?"],[
    ["60，按新收入平滑","60 by smoothing the new total","今天缺 30 的融资。","That needs 30 in credit."],
    ["50，保留原消费计划","50 under the old plan","原平滑计划也不可行。","Even the old smooth plan was infeasible."],
    ["30，仍受当前资源约束","30, still limited by cash on hand"],
    ["20，先为明年储蓄","20 to save for next year","进一步储蓄会扩大消费差距。","Saving would widen the gap."]
   ],["未来收入提高了理想消费，但借贷上限使当前实际消费停在 30。","Higher future pay raises desired consumption while the credit limit holds current spending at 30."]),
  item('consumption',2,1,3,1,
   ["两期收入为 80 和 40，利率为零，可储蓄，偏好两期等额消费。取消全部借款额度会怎样？","Income is 80 now and 40 later. Saving earns zero and equal spending is preferred. What happens if borrowing is banned?"],[
    ["当前消费降至 40","Current spending drops to 40","下期收入没有限制本期花费。","Future income does not cap spending now."],
    ["仍消费 60，储蓄 20","Still spend 60 and save 20"],
    ["当前消费升至 80","Current spending rises to 80","储蓄仍被允许。","Saving remains available."],
    ["消费升至 70，只储蓄 10","Spend 70 and save just 10","两期会变成 70 和 50。","Spending would be 70 and 50."]
   ],["原先就想储蓄的家庭无需借款。只有约束真正限制原计划时，缩减额度才改变选择。","A household that planned to save needs no loan. Cutting credit changes the choice only if the limit binds."]),
  item('consumption',3,2,1,3,
   ["半数家庭因借贷受限，把一次补贴 20 全部花掉，其余家庭平滑两期消费，只花一半。若每户都领补贴，全镇平均当期消费增加多少？","Half of households are credit constrained and spend the full one-off grant of 20. The rest smooth over two periods and spend half. How much does average current spending rise?"],[
    ["每户 20","20 per household","忽略了平滑组。","This ignores smoothers."],
    ["每户 10","10 per household","忽略了受限组。","This ignores constrained households."],
    ["每户 30","30 per household","这是两户合计。","That is a two-household total."],
    ["每户 15","15 per household"]
   ],["先求各组的消费增量，再按户数加权。受限组占比提高会放大这笔补贴的当期效应。","Weight the two changes by household shares. A higher constrained share increases the immediate response to this grant."]),
  item('consumption',4,3,3,0,
   ["还有十年生活期，零利率，不留遗产。原计划工作五年，年收入 60。提前三年退休，同时继承 180。若消费均摊，年消费怎样变？","Ten years remain, with zero interest and no bequest. A worker planned five years of pay at 60 a year. Retirement comes three years early with an inheritance of 180. How does smooth annual spending change?"],[
    ["不变，财富补足了工资损失","Unchanged as wealth replaces lost pay"],
    ["每年少 18","Down 18 a year","遗漏了继承财富。","This omits the inheritance."],
    ["每年多 18","Up 18 a year","遗漏了少工作的三年。","This omits three lost paychecks."],
    ["退休后降为零","Zero after retirement","退休期间可以动用财富。","Wealth can fund retirement."]
   ],["提前退休减少劳动收入 180，继承恰好补足。资源总量和要覆盖的年数都没有变。","Foregone wages of 180 match the inheritance. Total resources and remaining years both stay fixed."])
 ],
 investment:[
  item('investment',0,0,1,2,
   ["印刷厂完全用自有资金买机器。实际利率上升，设备价格、折旧和产能贡献不变。扩产意愿会怎样？","A printer pays cash for equipment. Real rates rise with equipment prices, depreciation and productivity fixed. What happens to the incentive to expand?"],[
    ["不变，因为没有贷款","No change without borrowing","自有资金也有其他用途。","Own funds have alternative uses."],
    ["增强，因为利息收入提高","Stronger because interest income rises","只有把钱投向其他用途才有这笔利息。","That interest comes from the alternative use."],
    ["减弱，因为放弃的利息增加","Weaker as more interest is forgone"],
    ["增强，因为折旧降低","Stronger as depreciation falls","折旧条件未变。","Depreciation is fixed."]
   ],["资本使用成本包括实际利率和折旧。即使企业持有现金，更高的替代回报也会提高投资门槛。","User cost includes real interest and depreciation. Even a cash buyer faces a higher hurdle when alternative returns rise."]),
  item('investment',1,0,3,1,
   ["某厂的资本存量为 100，当期折旧 5。实际利率与资本边际产出同升 3 个百分点，原计划总投资 8，资金充足。按本章模型，调整后的总投资与净投资是多少？","Capital is 100 and depreciation is 5. The real rate and marginal product both rise three points. Original gross investment was 8 with ample funds. What are new gross and net investment in this model?"],[
    ["总投资 11，净投资 6","Gross 11, net 6","只计入了回报上升。","This only counts the return increase."],
    ["总投资 8，净投资 3","Gross 8, net 3"],
    ["总投资 8，净投资 8","Gross 8, net 8","有 5 用于替换。","Replacement absorbs 5."],
    ["总投资 5，净投资 0","Gross 5, net 0","回报与成本之差未缩小。","The return margin has not narrowed."]
   ],["利润空间不变，总投资计划不变。扣除替换折旧的 5，资本净增加 3。","The return margin and gross plan are unchanged. After replacing 5 of depreciation, capital grows by 3."]),
  item('investment',2,1,2,3,
   ["诊所合算的设备采购总额为 25，自有资金 5，贷款额度从 10 提高到 30。价格和回报不变，采购最多增加多少？","A clinic wants 25 in equipment and has 5 in cash. Its credit line rises from 10 to 30 at unchanged prices and returns. How much does actual investment rise?"],[
    ["20，等于新增额度","20, the extra credit","超过目标后不再使用额度。","Credit above the desired amount stays unused."],
    ["25，等于全部计划","25, the whole plan","原来已能执行 15。","It could already fund 15."],
    ["0，回报没变","Zero with unchanged returns","原先融资约束生效。","The original funding limit bound."],
    ["10，从 15 提高到 25","10, from 15 to 25"]
   ],["可执行投资取计划和可用资金的较小值。可用资金升到 35，最后 10 的额度不再带来新增设备。","Investment takes the smaller of plans and funds. Funds reach 35, leaving the last 10 unused."]),
  item('investment',3,2,1,0,
   ["新城本期可入住住房数量固定。按揭利率下降，观察到房价上涨。哪项最符合存量与流量的区别？","The available housing stock is fixed this period. Mortgage rates fall and home prices rise. Which interpretation separates stocks and flows?"],[
    ["现有住房先涨价，新建计划增加，交付后才增加存量","Existing prices rise, building plans expand and completions add stock later"],
    ["旧房每转手一次就新增一套存量","Each resale adds a unit of housing stock","转手只改变所有权。","Resale transfers ownership."],
    ["更高的房价会立刻扩大可入住存量","Higher prices immediately raise available stock","建设需要时间。","Construction takes time."],
    ["可入住数量不变说明需求没变","Fixed availability implies fixed demand","短期可以由价格调整。","Prices can adjust in the short run."]
   ],["需求增加首先作用于固定存量的价格。新建是流量，完工后才进入可用存量。","Demand first bids up prices for fixed stock. New construction is a flow that adds to available stock at completion."]),
  item('investment',4,3,3,2,
   ["甲厂计划产销各 100，实际卖 90。乙厂计划生产 90、销售 80，均按计划完成。两厂都增加 10 件库存。能断定什么？","A planned to make and sell 100 but sold 90 after making 100. B planned to make 90 and sell 80 and did so. Both add 10 units of inventory. What follows?"],[
    ["只有甲计入存货投资","Only A records inventory investment","主动备货也计入。","Planned accumulation counts too."],
    ["两家都遭遇需求意外下降","Both suffered unexpected weak demand","乙的销量符合预期。","B met its sales forecast."],
    ["两家都计入投资，只有甲是意外积压","Both record investment, only A has unintended buildup"],
    ["两家下期必然同幅减产","Both must cut output equally next period","还要知道目标库存和预期销量。","Target stocks and expected sales matter."]
   ],["核算看实际库存变化，判断是否意外要再与原先的计划比较。","Accounts record actual inventory changes. Compare them with plans to identify the unintended component."])
 ],
 stabilization:[
  item('stabilization',0,0,2,1,
   ["城市在第 1 期进入低迷，第 3 期通过救助，第 5 期支出才开始影响就业。若审批提前一期，执行速度不变，哪项判断正确？","A slump starts in period 1. Relief passes in period 3 and affects employment in period 5. Approval moves one period earlier with implementation speed unchanged. What follows?"],[
    ["外部时滞缩短，仍第 5 期生效","Outside lag shrinks, still effective in period 5","审批发生在政策通过之前。","Approval is part of adoption."],
    ["内部时滞缩短，第 4 期生效","Inside lag shrinks, effective in period 4"],
    ["两种时滞都缩短，第 3 期生效","Both lags shrink, effective in period 3","通过后的等待期没变。","The wait after passage is unchanged."],
    ["内部时滞不变，第 4 期生效","Inside lag unchanged, effective in period 4","更早通过缩短了决策时间。","Earlier approval reduces decision time."]
   ],["从低迷开始到决策属于内部时滞。从通过到生效仍需两期。","Time to adoption is the inside lag. Two periods still pass from adoption to impact."]),
  item('stabilization',1,0,1,3,
   ["两地救助均在第 4 期扩大需求。甲的低迷持续至第 2 期末，乙持续至第 6 期末。只凭这些信息，可以得出什么结论？","Relief raises demand in period 4 in both regions. A’s slump ends after period 2 and B’s after period 6. What can timing alone establish?"],[
    ["两地都能消除衰退","It ends both slumps","没有给出政策力度。","The policy magnitude is unknown."],
    ["甲一定会出现严重通胀","A will experience severe inflation","时序无法确定通胀幅度。","Timing cannot quantify inflation."],
    ["乙的乘数一定更大","B must have a larger multiplier","没有两地的支出反应数据。","No spending responses are given."],
    ["只有乙在政策生效时仍低迷","Only B is still weak when relief arrives"]
   ],["把生效日期和低迷区间对齐可以判断是否赶上衰退。还需要政策幅度和传导数据才能评价净效果。","Compare the impact date with the slump interval. Evaluating the net effect also requires magnitude and transmission evidence."]),
  item('stabilization',2,1,0,0,
   ["研究员曾预测物流订单下月回升。新抽样发现取消率继续增加，但样本集中于一个港口。最合理的下一步是什么？","Orders were forecast to rebound next month. A new sample shows rising cancellations but covers mostly one port. What should the analyst do next?"],[
    ["更新预测区间并核查其他港口","Update the forecast range and check other ports"],
    ["断定全国复苏已经结束","Declare the national recovery over","样本代表性未确认。","Representativeness is unknown."],
    ["保持预测不变直到年报发布","Freeze the forecast until annual data arrive","及时证据也能修正判断。","Timely evidence can revise a forecast."],
    ["按取消比例直接决定补贴规模","Set grants directly from the cancellation rate","还缺政策效果估计。","The policy effect has not been estimated."]
   ],["这条证据会改变对订单的判断，但样本覆盖和政策传导还需要单独检验。","The evidence informs the outlook. Check sample coverage and policy transmission separately."]),
  item('stabilization',3,1,1,2,
   ["过去政府偶尔发放临时补贴。现在承诺每次收入下降都会自动补足。直接用旧数据估算新制度下的储蓄反应，最大的隐患是什么？","Past income grants were sporadic. A new rule promises automatic compensation whenever income falls. What threatens a forecast of saving based on the old relationship?"],[
    ["往年样本再大也没有任何价值","Historical observations become worthless","历史数据仍可用于比较。","Past observations still inform comparisons."],
    ["只要价格不变，旧系数必然适用","Stable prices guarantee the old coefficient","预期收入也会影响储蓄。","Expected income also affects saving."],
    ["家庭预期改变，预防性储蓄可能随之调整","Changed expectations may alter precautionary saving"],
    ["只要延长旧样本就能修复偏差","A longer old sample fixes the problem","更多旧数据仍来自旧规则。","More old data still reflect the old regime."]
   ],["卢卡斯批判提醒我们，规则改变可能改变决策本身。需要检验家庭如何看待未来的保障。","The Lucas critique asks whether behavior changes with the rule. Check how households perceive future insurance."]),
  item('stabilization',4,2,2,1,
   ["合同签订后，央行有动机制造意外扩张。如果每年如此，签约者提前把扩张写进工资，本章简化模型预示什么？","After wages are signed, a central bank has an incentive to surprise workers with expansion. If workers come to anticipate it each year, what does the model predict?"],[
    ["每年都能靠同一意外增加产出","The same surprise raises output every year","已经预见的行动没有意外成分。","Anticipation removes the surprise."],
    ["通胀预期可能上升，意外带来的产出收益消失","Inflation expectations may rise as surprise output gains disappear"],
    ["工资提高会永久增加潜在产出","Higher wages permanently raise potential output","生产能力没有改变。","Capacity has not changed."],
    ["只要宣布低通胀，预期就会下降","A low inflation announcement alone lowers expectations","签约者还会判断兑现动机。","Contract writers assess incentives too."]
   ],["事前想承诺稳定，事后却有扩张动机。若公众预见该动机，实际行动与预期吻合就没有意外刺激。","A commitment made before contracting can conflict with later incentives. If people anticipate the action, it provides no surprise stimulus."])
 ]
}
