import {practice} from './transferQuestions.js'
import {longRunCase} from './longRunComparisons.js'

// Transfer exercises use fresh numbers. Review links return to the relevant teaching model.

const incomeSource=['第 3 章 · 情境应用题','Chapter 3 · Application']
export const incomeQuiz=[
  practice('income-transfer-1', incomeSource,
    ["一家物流园按 Y = AK^0.3L^0.7 生产。资本与工时都多 20%，技术不变。总产出和每工时产出如何变化？","A logistics park uses Y = AK^0.3L^0.7. Capital and hours both rise 20% with fixed technology. What happens to total output and output per hour?"], [
      ["两者都提高 20%","Both rise 20%","计算每工时产出时，分母也增加了。","Hours in the denominator also rise."],
      ["总量提高 20%，每工时不变","Total rises 20%, output per hour is unchanged"],
      ["总量提高不到 20%，每工时下降","Total rises less than 20%, hourly output falls","单独增加某项投入才需要在这里考虑其边际递减。","This treats the other input as fixed."],
      ["总量提高 44%，每工时提高 20%","Total rises 44%, hourly output rises 20%","两个投入因子带有指数，不能直接相乘。","The two input factors carry exponents."],
    ], 1, ["指数和为 1，两项投入同比增长让总量同比增长。除以同步增长的工时，每工时产出不变。","Exponents sum to one. Scaling both inputs scales output proportionally. Dividing by equally increased hours leaves output per hour unchanged."]),
  practice('income-transfer-2', incomeSource,
    ["某封闭经济的税收与公共购买同时增加 50，产出固定，每增加一单位可支配收入消费增加 0.6。哪项正确？","In a closed economy taxes and government purchases both rise by 50. Output is fixed and households consume 0.6 of each extra unit of disposable income. What follows?"], [
      ["公共储蓄增加 50","Public saving rises 50","税收增加被同额公共购买抵消。","The added purchases offset the added tax."],
      ["投资不变","Investment is unchanged","公共储蓄不变，但私人储蓄变了。","Public saving stays fixed but private saving changes."],
      ["投资减少 50","Investment falls 50","居民减少消费释放了一些资源。","Lower household consumption releases resources."],
      ["国民储蓄和投资各减少 20","National saving and investment each fall 20"],
    ], 3, ["居民少消费 30，政府多购买 50。固定产出中留给投资的部分少 20。","Consumption falls 30 and public purchases rise 50. Fixed output leaves 20 less for investment."]),
  practice('income-transfer-3', incomeSource,
    ["居民在相同收入下更愿意消费。产出、税收和公共购买固定，经济封闭，投资需求随利率递减且位置不变。新均衡如何？","Households want to consume more at each income. Output, taxes and purchases are fixed in a closed economy. Investment demand slopes down and does not shift. What changes?"], [
      ["利率升，投资降","Rate rises, investment falls"],
      ["利率升，投资升","Rate and investment rise","投资需求曲线没有右移。","Investment demand has not shifted right."],
      ["利率降，投资升","Rate falls, investment rises","更多消费减少可供出借的资源。","More consumption leaves fewer funds available."],
      ["利率和投资都不变","Both are unchanged","固定产出不会固定其用途。","Fixed output can still be reallocated."],
    ], 0, ["消费挤压储蓄。利率上升使投资需求量降到新的储蓄水平。","Consumption reduces saving. A higher rate brings investment down to the new supply of funds."]),
  practice('income-transfer-4', incomeSource,
    ["一个封闭经济产出 600，消费 350，政府购买 100。投资需求为 250 − 10r，r 按百分点计。公共购买增加 30，产出与消费不变。新均衡是什么？","A closed economy produces 600, consumes 350 and spends 100 on public purchases. Investment demand is 250 − 10r with r in percentage points. Purchases rise 30. Output and consumption stay fixed. Find the new equilibrium."], [
      ["投资 150，利率 10%","Investment 150, rate 10%","这是增加公共购买之前的均衡。","This gives the initial equilibrium."],
      ["投资 180，利率 7%","Investment 180, rate 7%","把多用的公共资源当成了新增储蓄。","Extra public spending is a use of resources."],
      ["投资 120，利率 13%","Investment 120, rate 13%"],
      ["投资 120，利率 10%","Investment 120, rate 10%","旧利率下仍有 150 的投资需求。","At 10% firms would still want to invest 150."],
    ], 2, ["可用储蓄为 600 − 350 − 130 = 120。令投资需求等于 120，利率为 13%。","Saving is 600 − 350 − 130 = 120. Set desired investment equal to 120 for a rate of 13%."]),
  practice('income-transfer-5', incomeSource,
    ["沿海城镇有大量闲置设备。有人断言新增 50 单位公共采购必定挤出 50 单位投资。要推出这一数值还缺什么条件？","A coastal town has idle equipment. Someone claims 50 extra units of public purchases must displace 50 of investment. Which condition would justify that exact amount?"], [
      ["只要政府借钱购买","Public purchases are debt-financed","融资方式本身不固定总产出或消费。","Financing alone does not fix output or consumption."],
      ["封闭经济中产出和消费均不变","Output and consumption stay fixed in a closed economy"],
      ["只要工人数量不变","Worker headcount is unchanged","工时和设备利用率还可变化。","Hours and utilization can still change."],
      ["只要政府保持预算平衡","The public budget remains balanced","税收改变可能引起消费调整。","Tax changes can affect consumption."],
    ], 1, ["从资源恒等式推到一比一挤出，需要固定其他用途和总量。闲置产能让产出有调整空间。","One-for-one displacement follows from the resource identity only with the other uses and total fixed. Idle capacity permits output adjustment."]),
].map((q,i)=>({...q,reviewLab:longRunCase('income',[0,1,2,2,1][i])}))

const laborSource=['第 7 章 · 情境应用题','Chapter 7 · Application']
export const laborQuiz=[
  practice('labor-transfer-1', laborSource,
    ["港口有岗位空缺，也有人符合条件，但企业需要核证，工人还在比较班次。工资可调。哪种变化最直接缩短这种等待？","A port has vacancies and qualified workers. Employers verify licenses while workers compare shifts. Wages are flexible. What most directly shortens this delay?"], [
      ["把离职人数当作空缺人数","Count separations as vacancies","改统计口径没有缩短寻找岗位的时间。","Changing a count does not speed up matching."],
      ["下调本来就低于市场工资的下限","Lower an already nonbinding wage floor","工资下限没有约束这次匹配。","This floor is already slack."],
      ["集中核验证件并公布班次","Centralize credential checks and publish schedules"],
      ["暂停发布职位直到原有人手离职","Wait for more separations before posting jobs","推迟信息发布会延长等待。","Delaying information can prolong the search."],
    ], 2, ["核证和比较岗位需要时间。缩短这个过程可能提高找工率，即使工资没有变化。","Verification and job search take time. Speeding them up can increase job finding without changing pay."]),
  practice('labor-transfer-2', laborSource,
    ["一个行业月初有 800 人就业、200 人失业。月离职率 2%，月找工率 10%。劳动力固定。下月初哪种结果正确？","An industry starts with 800 employed and 200 unemployed. Monthly separation is 2% and job finding is 10%. With fixed participation, what is next month’s unemployment?"], [
      ["196 人，录用略多于离职","196, with slightly more hires than departures"],
      ["180 人，只需扣除录用","180, subtract hires only","遗漏了原就业者中的离职。","This omits new separations."],
      ["216 人，只需增加离职","216, add separations only","遗漏找到工作的人。","This omits those finding work."],
      ["120 人，两率相差八个百分点","120, using the eight-point rate gap","两个流量的分母不同。","The rates apply to different groups."],
    ], 0, ["按月初名册，离职 16 人、录用 20 人，失业净减少 4 人。","Opening stocks imply 16 departures and 20 hires. Unemployment falls by four."]),
  practice('labor-transfer-3', laborSource,
    ["两城月离职率都为 2%，月找工率都为 18%。甲城当前失业率 5%，乙城 15%。若两率长期不变，两城如何变化？","Two cities have monthly separation of 2% and finding of 18%. Unemployment starts at 5% in A and 15% in B. If flows follow these rates, what happens?"], [
      ["两城都降到 2%","Both fall to 2%","离职率不是稳态失业率。","The separation rate is not the steady unemployment share."],
      ["两城维持各自起点","Each keeps its initial rate","只有流入流出相等时才不变。","Only balanced flows keep the stock fixed."],
      ["甲降乙升，差距扩大","A falls and B rises","流入与流出的方向正好相反。","This reverses the two net flows."],
      ["甲升乙降，都趋向 10%","A rises and B falls toward 10%"],
    ], 3, ["稳态失业率为 2 / (2 + 18)。低于稳态时离职人数较多，高于稳态时录用人数较多。","The steady share is 2 / (2 + 18). Departures dominate below it and hires dominate above it."]),
  practice('labor-transfer-4', laborSource,
    ["某服务市场劳动需求为 90 − 5w，供给为 30 + 5w。工资下限从 5 提至 8。其他条件相同，雇用人数如何变化？","In a service market labor demand is 90 − 5w and supply is 30 + 5w. A wage floor rises from 5 to 8. How does employment change?"], [
      ["从 65 降到 50","From 65 to 50","原下限低于出清工资，不能代入需求当实际工资。","The old floor is below the clearing wage."],
      ["从 60 降到 50","From 60 to 50"],
      ["从 60 升到 70","From 60 to 70","70 是新工资下愿意工作的人数。","70 is the quantity supplied at the new wage."],
      ["一直为 60","Remains at 60","新下限超过出清工资并开始约束。","The new floor exceeds the clearing wage."],
    ], 1, ["供需相等时工资 6、就业 60。新下限 8 生效后，岗位需求为 50。","The clearing wage is 6 with 60 jobs. At a binding floor of 8, demand is 50."]),
  practice('labor-transfer-5', laborSource,
    ["某政策把月离职率从 2% 降到 1%，也把月找工率从 18% 降到 9%。固定劳动力模型中，稳态失业率与平均失业时长如何变化？","A policy cuts monthly separation from 2% to 1% and finding from 18% to 9%. With constant transition probabilities and participation, how do steady unemployment and average spell length change?"], [
      ["失业率减半，时长不变","Rate halves, duration unchanged","找工率同步减半，不能只看离职率。","Finding also halves, so separation alone is insufficient."],
      ["失业率翻倍，时长翻倍","Both double","两种概率的相对大小没有改变。","Relative transition rates are unchanged."],
      ["失业率不变，时长翻倍","Rate unchanged, duration doubles"],
      ["两者都不变","Neither changes","等待时间取决于找到工作的概率。","Duration depends on the finding probability."],
    ], 2, ["稳态比率 s / (s + f) 不变。在逐月独立、概率固定时，平均等待月数为 1 / f，找工率减半就翻倍。","The ratio s / (s + f) is unchanged. With independent monthly trials the mean wait is 1 / f, doubling when finding halves."]),
].map((q,i)=>({...q,reviewLab:longRunCase('labor',[1,0,1,2,1][i])}))
