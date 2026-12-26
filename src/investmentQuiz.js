import {investmentChapters} from './predictions/investmentChapters.js'
import {say,guidedEnglish} from './predictions/guidedText.js'
import {investmentBook,investmentSources} from './investmentSources.js'
import {investmentCase} from './investmentCases.js'
import {practice} from './transferQuestions.js'
import {investmentExperiments} from './investmentModels.js'

// The review case shares the mechanism. Exercise assumptions and figures stand alone.
function chapter(id,[zh,en],[summary,summaryEn],sourceEn,labTitles,build){
 const topic={zh:say(zh,en),en}
 let index=0
 function question(step,plan,answer,stem,choices,why){
  const reviewLab=investmentCase(id,step,plan)
  const source=[
   `${investmentSources[id]} · 迁移练习 · 建议回看「${reviewLab.tab}」`,
   `${sourceEn} · Application · Review “${labTitles[step]}”`
  ]
  const number=index++
  const scenes=investmentChapters[id].scenes
  const beats=investmentExperiments[id][step].beats
  const beat=beats.find(i=>Object.entries(reviewLab.params).every(([k,v])=>scenes[i].lab.params[k]===v))??beats[0]
  return {...practice(id+'-q'+number,source,stem,choices,answer,why),
   topic,beat,level:number+1,book:investmentBook,reviewLab}
 }
 return {title:topic,story:investmentChapters[id].scenes.flatMap(s=>s.opening.map(l=>[l.speaker,{zh:l.text,en:guidedEnglish[l.text]}])),
  quiz:build(question),takeaway:{zh:say(summary,summaryEn),en:summaryEn}}
}

export const investmentModules={
 'invest-assets':chapter('invest-assets',["基本资产与市场交易","Basic Assets and Market Trading"],
  ["追踪合约权利与成交资金，分清可成交的数量、报价和实际收益。","Trace contractual claims and payments. Separate executable quantity, quotes and realized returns."],
  "Chapters 1–4, pp. 1–116; claims pp. 2–3 and 34–43, orders pp. 65–76, funds pp. 99–103",
  ["Asset contracts and repayment priority","Where issuance and resale proceeds go","Market and limit orders","Fund NAV, premiums, discounts, and fees"],q=>[
   q(0,0,0,["购买普通股首先取得什么权利？","What right is acquired first when buying common stock?"],[
    ["按股权约定分享剩余收益","A claim to residual income according to the equity agreement"],
    ["必定每年收到固定利息","Guaranteed fixed interest every year","股票没有这种普遍承诺。","Stocks make no such universal promise."],
    ["直接拥有公司每件设备的使用权","Direct rights to use every piece of company equipment","金融权益不等于逐项设备使用权。","A financial ownership interest is not an individual right to use each asset."],
    ["任何时候按原价退出","The ability to exit at the original price at any time","没有保本退出承诺。","There is no guaranteed return-of-principal exit."]
   ],["普通股是剩余请求权，分红与市价均不保证。","Common stock is a residual claim; neither dividends nor market prices are guaranteed."]),
   q(1,1,1,["陶厂新发债券筹资 6 万元。一周后买家把它以 6.2 万元转售。忽略费用，陶厂累计收到多少？","A pottery issues bonds for 60,000. The buyer resells them a week later for 62,000. Ignoring fees, how much has the pottery received?"],[
    ["12.2 万元","122,000","转售款属于卖方。","Resale proceeds belong to the seller."],
    ["6 万元","60,000"],
    ["6.2 万元","62,000","转售报价不替换发行收入。","A resale quote does not replace issue proceeds."],
    ["0.2 万元","2,000","这是交易者的价差。","That is the trader’s gain."]
   ],["只有发行时资金直接进入陶厂，二级交易改变债权持有人。","Only the issue funds the pottery. The secondary sale changes the creditor."]),
   q(2,1,2,["卖盘51元10股、52元10股，限价51元买15股，允许部分成交。结果是什么？","The sell book offers 10 shares at 51 dollars and 10 at 52. A limit order buys 15 shares at up to 51, with partial execution permitted. What happens?"],[
    ["15股全按51元","All 15 shares execute at 51.","该价格仅有10股。","Only 10 shares are offered at that price."],
    ["15股全按52元","All 15 shares execute at 52.","违反限价。","This violates the limit price."],
    ["10股成交，支付510元，5股待成交","10 shares execute for 510 dollars, while 5 remain unfilled."],
    ["全部不成交","Nothing executes.","没有全成或全撤条件。","No fill-or-kill condition was specified."]
   ],["限价约束成交价格，未成交部分不能记成已持有股票。","The limit constrains execution prices; the unfilled quantity cannot be recorded as shares already held."]),
   q(3,2,3,["某 ETF 每份净值 25 元，市价 24 元。一周后净值跌至 23 元，折价消失。买入并持有到那时，无分配或费用，结果如何？","An ETF has NAV 25 and trades at 24. A week later NAV falls to 23 and the discount closes. With no distributions or costs, what happens to a buyer?"],[
    ["赚 1 元，折价收敛","Gain 1 from convergence","净值也在变化。","NAV moved as well."],
    ["亏 2 元，跟随净值","Lose 2 with NAV","买入成本并非 25 元。","Entry cost was below 25."],
    ["持平，折价已经消失","Break even once the discount closes","折价为零只说明期末价格等于净值。","Zero discount only equates final price and NAV."],
    ["亏 1 元，按市价买卖","Lose 1 using traded prices"]
   ],["成交价从 24 降到 23。相对净值的折价缩小也可能伴随负持有收益。","Price goes from 24 to 23. A narrowing discount can accompany a holding loss."]),
   q(2,2,2,["一家基金急售资产。买盘有 12 元 40 股、11 元 20 股，再无报价。市价卖出 70 股，仅看现有挂单，怎样判断？","A fund needs cash. Bids are 40 shares at 12 and 20 at 11 with no others. For a market sell of 70, what can this book support?"],[
    ["全按 12 元卖出","All sell at 12","最优档仅有 40 股。","Only 40 are bid at the best price."],
    ["全按 11 元卖出","All sell at 11","第二档也有数量限制。","The second level is limited too."],
    ["最多卖 60 股，收到 700 元","At most 60 sell for 700"],
    ["卖出 40 股，其余不能跨档","Only 40 sell because orders cannot cross levels","市价单没有 12 元的价格下限。","A market sell has no floor at 12."]
   ],["先成交最优买价，再向下一档成交。两档合计只能承接 60 股。","Fill the best bid first, then the next level. Together they absorb only 60 shares."])
  ]),
 'invest-risk':chapter('invest-risk',["风险、收益与投资组合","Risk, Return, and Portfolios"],
  ["分别检查单期预期、连续持有结果、共同波动及风险资产权重。","Check expectations, compounding, co-movement and risky weights separately."],
  "Chapters 5–8, pp. 117–290; returns pp. 127–130, allocation pp. 175–187, portfolios pp. 208–220, single-index model pp. 259–264",
  ["Scenario returns and compound growth","Two-asset opportunity set and diversification","Risky and safe assets"],q=>[
   q(0,1,1,["校园基金连续两年先跌 25% 再涨 25%，没有存取款。报告能写“平均为零，所以没有亏钱”吗？","A campus fund loses 25% then gains 25% with no flows. Can a zero arithmetic mean establish no loss?"],[
    ["可以，涨跌比例抵消","Yes, the percentages cancel","第二年的基数已经缩小。","The second year starts from less."],
    ["不可以，复合持有损失为 6.25%","No, the holding loss is 6.25%"],
    ["不可以，算术平均也为负","No, the arithmetic mean is negative too","两个单期回报之和仍为零。","The two simple returns still sum to zero."],
    ["可以，两个年度都是独立样本","Yes, the years are independent samples","统计独立性不改变连乘关系。","Independence cannot undo compounding."]
   ],["终值为本金的 0.75 × 1.25 倍。算术平均没有反映跨期基数的变化。","Ending wealth is 0.75 × 1.25 times principal. The arithmetic mean misses the changing base."]),
   q(1,1,3,["两资产权重均为正，各自预期收益和正的波动不变，相关系数由1降至0，会怎样？","Both asset weights are positive, and their expected returns and positive volatilities are unchanged. What happens when correlation falls from 1 to 0?"],[
    ["预期收益必增加","Expected return must rise.","预期收益不依赖相关系数。","Expected return does not depend on correlation."],
    ["风险必升高","Risk must rise.","协方差项下降。","The covariance term falls."],
    ["风险必完全消失","Risk must disappear completely.","相关0仍有各自风险。","At zero correlation, the assets still have their own risk."],
    ["组合波动下降，预期收益不变","Portfolio volatility falls and expected return is unchanged."]
   ],["只改变协方差项，在两权重均为正时降低方差。","Only the covariance term changes; with both weights positive, variance falls."]),
   q(2,0,0,["安全收益2%、风险组合预期8%、波动20%，风险资产占25%，无借款。完整组合预期与波动是多少？","The safe return is 2%, and the risky portfolio has expected return 8% and volatility 20%. With 25% in the risky asset and no borrowing, what are the complete portfolio's expected return and volatility?"],[
    ["3.5%与5%","3.5% and 5%"],
    ["2%与20%","2% and 20%","忽略权重。","This ignores the weights."],
    ["2%与5%","2% and 5%","漏计风险溢价。","This omits the risk premium."],
    ["5%与3.5%","5% and 3.5%","把预期和波动互换。","Expected return and volatility are reversed."]
   ],["2+0.25×(8−2)=3.5；0.25×20=5。","2+0.25×(8−2)=3.5；0.25×20=5。"]),
   q(1,2,0,["两只资产标准差分别为 10% 和 20%，相关系数为 −1，各占一半。组合还会波动吗？","Two assets have volatilities of 10% and 20% and correlation −1. At equal weights, is any volatility left?"],[
    ["仍有 5% 的标准差","Yes, a 5% standard deviation"],
    ["完全抵消","No, perfect cancellation","两端加权波动大小不同。","Weighted exposures are unequal."],
    ["仍有 15% 的标准差","Yes, a 15% standard deviation","同向变化才会这样相加。","That sum requires perfect positive correlation."],
    ["等于较小的 10%","Yes, the lower 10%","另一项也有一半权重。","The other asset has half the weight as well."]
   ],["完全负相关时标准差是两项加权波动之差的绝对值。要抵消风险还需调整权重。","At perfect negative correlation volatility is the absolute difference of weighted volatilities. Cancellation requires matching their sizes."]),
   q(2,0,3,["两份储蓄计划的预期终值都是 110。甲确定收到 110，乙各半概率收到 90 或 130。明年必须支付 100，且无其他资金。哪项正确？","Plans have expected wealth 110. A pays 110 for sure. B pays either 90 or 130 with equal probability. A bill of 100 is due then with no other funds. Which is correct?"],[
    ["预期相同，短缺概率相同","Same means imply equal shortfall chances","还要看分布低于支出的部分。","Check the distribution below the bill."],
    ["乙上限更高，短缺风险更低","B has a higher ceiling and less shortfall risk","最好情形不能覆盖另一个情形。","The best state cannot cover a different state."],
    ["乙能用好年补坏年，肯定够用","Good years cover bad ones for B","这里只有一次到期支付。","There is only one due date."],
    ["只有甲在所有情形下都够支付","Only A covers the bill in every state"]
   ],["均值相同仍可能有不同的尾部结果。乙有一半概率只能拿到 90。","Equal means can hide different downside outcomes. B pays only 90 half of the time."])
  ]),
 'invest-pricing':chapter('invest-pricing',["资产定价：CAPM与多因子模型","Asset Pricing: CAPM and Multifactor Models"],
  ["用共同风险建立要求收益基准。检查剩余风险和交易约束，再评估定价差距。","Build a required return from shared risk. Check residual risks and trading constraints before interpreting a pricing gap."],
  "Chapters 9–10, pp. 291–348; CAPM pp. 291–302, APT p. 327, multifactor models pp. 338–340",
  ["Security market line and risk decomposition","Multifactor risk pricing"],q=>[
   q(0,0,2,["CAPM中的β衡量什么？","What does β measure in CAPM?"],[
    ["全部价格波动","All price volatility","β不是总标准差。","β is not total standard deviation."],
    ["过去赚了多少","How much was earned in the past","历史回报不是β定义。","Historical return is not the definition of β."],
    ["与市场共同变化的风险暴露","Exposure to risk that moves with the market"],
    ["每年保证回报","A guaranteed annual return","预期模型不保证实现值。","An expected-return model does not guarantee realized outcomes."]
   ],["β=与市场收益的协方差/市场方差。","β = covariance with market returns / market return variance."]),
   q(0,1,2,["两只股票的市场 β 相同。甲的独立诉讼风险更高，投资者可充分分散。用 CAPM 比较，哪项正确？","Two stocks share a market beta. A faces greater independent litigation risk. Investors can diversify fully. What does CAPM imply?"],[
    ["甲的要求收益一定更高","A must have a higher required return","独立诉讼没有增加市场暴露。","Independent litigation adds no market exposure."],
    ["甲的总波动一定更低","A must have lower total volatility","额外的独立波动会增加方差。","Additional independent variation adds variance."],
    ["要求收益相同，总波动可能不同","Same required return with potentially different volatility"],
    ["两者实现收益必相同","Identical realized returns","个别事件仍会影响事后结果。","Specific events still affect outcomes."]
   ],["相同 β 对应相同市场风险补偿。可分散的独立风险仍会影响单只股票。","Equal betas earn equal market risk compensation. Diversifiable shocks still move individual stocks."]),
   q(1,0,1,["两因子模型rf=2%，暴露分别1、0.5，风险价格分别4%、2%。要求收益是多少？","In a two-factor model, rf = 2%, exposures are 1 and 0.5, and factor risk prices are 4% and 2%. What is the required return?"],[
    ["8%","8%","未给第二项乘0.5。","The second term was not multiplied by 0.5."],
    ["7%","7%"],
    ["6%","6%","漏掉第二项。","The second term is missing."],
    ["3.5%","3.5%","将暴露与收益单位混加。","This mixes exposure units with return units."]
   ],["2+1×4+0.5×2=7%。","2+1×4+0.5×2=7%。"]),
   q(1,2,3,["某运输组合面对两项因子。无风险利率 2%，暴露为 1 和 −0.5，溢价分别为 4% 和 2%。要求收益为多少？","A transport portfolio has loadings 1 and −0.5 with premiums of 4% and 2%. The safe rate is 2%. What is required?"],[
    ["7%","7%","第二项暴露带负号。","The second loading is negative."],
    ["6%","6%","负暴露仍有贡献。","A negative exposure still contributes."],
    ["3%","3%","还要加回无风险利率。","Include the safe rate too."],
    ["5%","5%"]
   ],["第二项提供反向暴露，贡献为负一个百分点。总计为 2% 加 4% 再减 1%。","The second exposure contributes minus one point. Add 2% and 4%, then subtract 1%."]),
   q(1,1,1,["两组合预期收益相差 2 个百分点，已列因子暴露相同。现在允许卖空，但各有无法对消的个别冲击。改变规则后能确认什么？","Two portfolios differ by two expected return points with matching factor loadings. Shorting is now allowed, but specific shocks cannot be offset. What has changed?"],[
    ["已经锁定两点价差","The two-point spread is locked in","预期差额不保证逐状态兑现。","Expected spreads need not hold in every state."],
    ["能建立配对头寸，仍可能净亏损","The pair can be opened but still lose"],
    ["列出的因子风险无法抵消","The listed factors cannot be offset","等额反向头寸抵消相同暴露。","Equal opposite positions offset matched loadings."],
    ["个别风险随卖空许可自动消失","Permission to short erases specific risk","规则变化没有改变冲击来源。","The rule does not remove shocks."]
   ],["放开交易限制解决了头寸能否建立的问题。无风险套利还要求排除可能的净损失。","Permission addresses feasibility. Riskless arbitrage also requires ruling out a net loss."])
  ]),
 'invest-emh':chapter('invest-emh',["有效市场假说：信息怎样进入价格","The Efficient Market Hypothesis: How Information Enters Prices"],
  ["先界定当时可得的信息与成交窗口，再扣成本、调风险，检验策略能否重复奏效。","Define available information and the trading window, then account for risk, costs and replication."],
  "Chapter 11, pp. 349–387; information sets pp. 352–354, event studies pp. 359–362, tests and questions pp. 365–385",
  ["Information sets and testable claims","Gross advantage and trading costs","Announcement timing and attainable returns"],q=>[
   q(0,1,3,["半强式有效性涵盖哪类信息？","What information does semi-strong-form efficiency cover?"],[
    ["只有私人信息","Only private information","半强式关注公开信息。","Semi-strong efficiency concerns public information."],
    ["只有昨日价格","Only yesterday's prices","这是较窄的弱式集合。","That is the narrower weak-form information set."],
    ["所有未来事实","Every future fact","有效性不是预知未来。","Efficiency does not mean foreknowledge of the future."],
    ["全部公开信息，包括历史交易信息","All public information, including historical trading information"]
   ],["信息集合嵌套，公开公告和历史价格均属于半强式范围。","The information sets are nested; public announcements and past prices both fall within the semi-strong set."]),
   q(2,1,1,["收购公告前股价 40，读者最早能按 44 买入，之后升到 46 时卖出。忽略费用和分红，哪项是读者的收益率？","A takeover target traded at 40. The first price available to a reader is 44. It later sells at 46. Ignore fees and dividends. What does the reader earn?"],[
    ["15%","15%","用了无法买到的公告前价格。","The pre-release entry was unavailable."],
    ["约 4.55%","About 4.55%"],
    ["10%","10%","这是买入前的跳涨。","That jump precedes entry."],
    ["5%","5%","用对了差额，分母应为成交价。","Right difference, wrong cost basis."]
   ],["持有期收益以实际成本为分母，读者只拿到 44 至 46 的变化。","Use actual entry cost. Only the move from 44 to 46 belongs to the reader."]),
   q(1,0,1,["策略毛收益优势0.7%、往返成本1%，按简单相减近似净优势是多少？","A strategy has a gross return advantage of 0.7% and round-trip costs of 1%. Using simple subtraction, what is its approximate net advantage?"],[
    ["1.7%","1.7%","费用被误加。","Costs have incorrectly been added."],
    ["−0.3%","−0.3%"],
    ["0.7%","0.7%","费用遗漏。","Costs have been omitted."],
    ["0.3%","0.3%","相减方向反了。","The subtraction is reversed."]
   ],["0.7−1=−0.3个百分点。可预测毛收益不必是净盈利。","0.7 − 1 = −0.3 percentage points. Predictable gross returns need not produce a net profit."]),
   q(0,2,2,["有人用公开财报复现了扣费后显著的风险调整超额收益，策略不只依赖历史交易数据。它最直接挑战哪个命题？","A replicated rule earns significant abnormal returns after costs using public accounts beyond trading history. Which claim does it most directly test?"],[
    ["弱式，因为财报里也有数字","Weak form because reports contain numbers","弱式的信息范围是历史交易信息。","Weak form covers past trading data."],
    ["只有强式，因为研究者会分析报告","Only strong form because researchers interpret reports","分析公开材料并不需要私有信息。","Analysis of public material needs no private data."],
    ["半强式，因为财报公开可得","Semi-strong form because accounts are public"],
    ["与有效性无关，因为不是内幕消息","None because the information is public","公开信息恰是半强式检验对象。","Public information is central to semi-strong tests."]
   ],["以能包含该信息的最窄假说为准，还需核查基准和可成交性。","Use the narrowest claim covering the information, then verify the benchmark and execution."]),
   q(2,3,3,["某药企股价在批文公布时从 50 跳到 60，后回落至 55。有人据此宣布发现稳定的反转策略。最有力的下一步是什么？","A drug approval moves a stock from 50 to 60 and then back to 55. What best tests a claim of a reliable reversal?"],[
    ["用事后最高价当作每次卖出价","Use hindsight peaks as sale prices","当时尚不能识别峰值。","Peaks were unknown at the time."],
    ["证明最终价格高于 50","Show the final price exceeds 50","全程涨幅无法检验反转交易。","The full move cannot test a reversal trade."],
    ["只保留出现回落的公司","Keep only firms with reversals","按结果筛选会扭曲样本。","Conditioning on outcomes biases the sample."],
    ["预先规定交易时点，在新事件上扣费并调风险","Fix timing in advance and test fresh events net of costs and risk"]
   ],["事后路径提供假说。检验应使用当时可执行的交易规则，保留所有合格事件。","The path suggests a hypothesis. Test a feasible rule on every eligible new event."])
  ]),
 'invest-behavior':chapter('invest-behavior',["行为金融：决定为什么会偏离计划","Behavioral Finance: Why Decisions Depart from Plans"],
  ["把参考点和实际收益分开。用完整交易记录复核信心，按当前市价检查融资约束。","Separate reference points from returns. Audit confidence with full records and funding with current prices."],
  "Chapter 12, pp. 388–413; biases pp. 389–394, limits to arbitrage pp. 394–395, questions pp. 408–412",
  ["Reference points and the same wealth","Trading confidence and net returns","Arbitrage positions and funding constraints"],q=>[
   q(0,0,1,["投资者说“100买的必须等回100”，最有帮助的复核是什么？","An investor says, “I bought at 100, so I must wait until it returns to 100.” What is the most useful review?"],[
    ["立即卖掉所有亏损资产","Immediately sell every losing asset.","这也是无条件规则。","That is another unconditional rule."],
    ["比较当前价格下的未来机会、风险与资金需求","Compare future opportunities at current prices, risks, and funding needs."],
    ["确认价格必回到其买价","Confirm that the price must return to the investor's purchase price.","个人买价不约束市场。","An individual's purchase price does not constrain the market."],
    ["未卖就删除账面损失","Erase the paper loss because the asset has not been sold.","损失已体现在现值。","The loss is already reflected in current value."]
   ],["不能仅按沉没买入价决策；持有或卖出需当前证据。","Decisions cannot rest solely on a sunk purchase price; holding or selling requires current evidence."]),
   q(0,2,3,["奖金实际发了 600 元。甲预期 800，乙预期 400，损失权重为 2，其余相同。示意模型会怎样评价？","Both receive a bonus of 600. A expected 800, B expected 400. With loss weight two and other parameters equal, what does the model imply?"],[
    ["甲比乙少收到 400 元","A receives 400 less","预期差距不改变实际奖金。","Expectations do not change cash."],
    ["两人感受完全相同","Identical appraisal","两人的比较基准不同。","Their benchmarks differ."],
    ["两人分值符号相反、绝对值相等","Opposite scores of equal magnitude","损失侧还有额外权重。","The loss side has additional weight."],
    ["甲的负向分值绝对值更大","A has a larger absolute negative score"]
   ],["相对目标分别为负、正 200 元。模型对同幅损失赋予更大权重。","Relative outcomes are minus and plus 200. Equal-sized losses carry more weight."]),
   q(1,0,2,["社团成员凭几次获利增加交易。换手翻倍，每轮毛优势仍为 0.2%，成本为 0.3%。按固定本金相加近似，结果如何？","A club doubles turnover after a few wins. Each round still has a 0.2% gross edge and 0.3% cost. Use additive returns on fixed capital. What happens?"],[
    ["净优势翻倍为正","Net advantage doubles to a gain","每轮毛优势小于成本。","Each gross edge is below cost."],
    ["多做几轮就能分散掉成本","More rounds diversify away fees","每轮都要付费。","Each round incurs charges."],
    ["累计净劣势扩大","The cumulative net disadvantage grows"],
    ["仅凭交易次数能确诊过度自信","Frequency alone establishes overconfidence","还缺少信念与能力的比较。","Beliefs must be compared with skill."]
   ],["每轮落后 0.1 个百分点。次数增加放大了净损失，心理解释仍需证据。","Each round trails by 0.1 points. More rounds amplify the loss. A psychological explanation still needs evidence."]),
   q(2,1,3,["持仓现价50、债务本息42，最低权益比例20%，当前权益比例是多少、是否达标？","A position is worth 50, debt plus interest is 42, and the minimum equity ratio is 20%. What is the current equity ratio, and is it compliant?"],[
    ["20%，恰好达标","20%, exactly compliant","忽略融资成本和当前权益。","This ignores financing cost and current equity."],
    ["84%，达标","84%, compliant","那是债务占比。","That is the debt ratio."],
    ["8%，未达标","8%, not compliant","8是权益金额，不是百分比。","8 is the equity amount, not a percentage."],
    ["16%，未达标","16%, not compliant"]
   ],["权益50−42=8，8/50=16%<20%。","Equity is 50 − 42 = 8; 8/50 = 16% < 20%."]),
   q(2,3,1,["持仓现价 55 元，借款本金 40 元，利息由 2 元变为 6 元。最低权益率为 20%，估值仍为 90 元。哪项正确？","A position trades at 55 with principal debt 40. Interest due rises from 2 to 6. Minimum equity is 20% and estimated value remains 90. What changes?"],[
    ["市价不变，维持状况不变","The same market price preserves compliance","应付利息影响净权益。","Interest reduces equity."],
    ["由达标变为不足，即使估值未变","It moves from compliant to deficient despite unchanged valuation"],
    ["仍达标，因为估值足够高","It complies because estimated value is high","贷款人使用当前市价。","The lender uses market price."],
    ["权益变为负数","Equity becomes negative","扣完债务还剩 9 元。","Nine remains after debt."]
   ],["权益从 13 降到 9，最低要求为 11。约束取决于市价和融资负担。","Equity falls from 13 to 9 against a minimum of 11. Price and funding obligations both matter."])
  ]),
 'invest-evidence':chapter('invest-evidence',["资产收益的实证证据","Empirical Evidence on Asset Returns"],
  ["报告残差时写明基准与不确定性。复核搜索范围，在独立样本中追踪原有成员。","Report residuals with a benchmark and uncertainty. Audit the search and track the entry cohort in fresh data."],
  "Chapter 13, pp. 414–444; tests pp. 415–419, multifactor models pp. 426–430, returns and samples pp. 436–437, questions pp. 442–444; data mining in Chapter 11",
  ["Same data, different risk benchmarks","Repeated searches and sample review"],q=>[
   q(0,1,2,["保持样本不变，加入共同风险因子后残差变小，可说明什么？","The sample is unchanged, but adding a common risk factor reduces the residual. What can this show?"],[
    ["市场效率被研究者改变","The researcher changed market efficiency.","市场数据没有改变。","The market data did not change."],
    ["新模型必是真实原因","The new model must identify the true cause.","拟合不是因果证明。","Fit is not proof of causation."],
    ["异常收益判断依赖风险基准","The judgment of abnormal returns depends on the risk benchmark."],
    ["全部实际收益减少","All actual returns fell.","改变的只是解释。","Only the explanation changed."]
   ],["这体现检验的联合假设问题，需要进一步比较模型与数据。","This illustrates the joint-hypothesis problem in testing; models and data require further comparison."]),
   q(1,0,3,["两个独立无效检验，各有5%误报率，至少一次误报概率是多少？","Two independent tests of false claims each have a 5% false-positive rate. What is the probability of at least one false positive?"],[
    ["5%","5%","这是单次概率。","That is the probability for one test."],
    ["10%，精确值","Exactly 10%","简单相加重复计入同时误报。","Simple addition double-counts simultaneous false positives."],
    ["0.25%","0.25%","这是两次都误报的概率。","That is the probability of two false positives."],
    ["9.75%","9.75%"]
   ],["1−0.95²=0.0975。独立性是该计算条件。","1 − 0.95² = 0.0975. This calculation assumes independence."]),
   q(0,2,3,["样本平均 14%，单因子基准 10%。增加一个溢价 2%、暴露 2 的因子后，能说明什么？","The sample mean is 14% and the one-factor benchmark is 10%. Add a factor with premium 2% and loading 2. What follows?"],[
    ["历史收益降至 10%","History falls to 10%","改变的是基准。","The benchmark changes."],
    ["证明市场在所有时期有效","Markets are proven efficient in every period","一个样本不能验证普遍命题。","One sample cannot validate a universal claim."],
    ["证明新因子有因果作用","The new factor is proven causal","均值拟合不识别因果。","A fitted mean cannot identify causality."],
    ["该样本均值残差归零，仍需独立检验","The sample mean residual vanishes and needs independent testing"]
   ],["新基准增加 4 个百分点，恰好解释样本均值。其他时期的预测表现仍未知。","The new benchmark adds four points and fits this mean exactly. Its predictions elsewhere remain unknown."]),
   q(1,2,1,["期初等额买入四只基金，收益依次为 12%、6%、0% 和 −30%。最后一只清盘，数据库仅展示前三只。怎样修正？","Four funds entered at equal weights and returned 12%, 6%, 0% and −30%. The last closed. A database shows only three. How should we adjust?"],[
    ["沿用 6%，清盘后无需计入","Keep 6% since the fund closed","这只回答幸存基金的表现。","That describes survivors alone."],
    ["补回清盘基金，整体为 −3%","Restore the closed fund for a total of −3%"],
    ["清盘收益按零处理，整体为 4.5%","Replace the exit with zero for 4.5%","实际清算损失已知。","The exit loss is observed."],
    ["仅保留有正回报的两只","Keep only the two positive funds","这样进一步放大筛选偏差。","This compounds selection bias."]
   ],["按期初可投资集合追踪所有支付，四个收益之和为 −12 个百分点，等权平均为 −3%。","Track all payouts of the original cohort. Four returns total −12 points for an equal-weight mean of −3%."]),
   q(1,1,2,["研究者从 80 条相似规则中挑出最好的一条。检验之间相关。怎样最可信地复核结果？","A researcher selects the best of 80 related rules. Tests are correlated. What is the most credible check?"],[
    ["直接套用 80 次独立检验公式","Apply the 80-independent-test formula","相关性破坏连乘前提。","Dependence breaks the product assumption."],
    ["反复调整规则直到验证集也通过","Retune until the validation data pass","这样验证集也参与筛选。","The validation data become part of selection."],
    ["披露搜索范围，冻结规则，用未见数据检验","Disclose the search, freeze the rule and use unseen data"],
    ["只报告胜出规则的单次显著性","Report only the winner’s single-test significance","忽略了挑选过程。","This ignores selection."]
   ],["保留真正独立的样本可检验可重复性。相关搜索没有给出简单独立公式所需的条件。","An untouched sample checks replication. Correlated searches lack the independence needed for the simple formula."])
  ]),
 'invest-bonds':chapter('invest-bonds',["债券定价与利率风险","Bond Pricing and Interest Rate Risk"],
  ["固定现金流逐笔折现。核对久期近似和精确重估，区分到期匹配、远期定价与利率预测。","Discount each fixed payment. Compare duration with repricing and distinguish maturity matching, forward pricing and rate forecasts."],
  "Chapters 14–16, pp. 445–556; pricing p. 452, YTM p. 458, forwards pp. 490–496, duration and convexity pp. 519–533, immunization pp. 535–542",
  ["Discounted cash flows and bond prices","Duration, convexity, and small changes","Future expenses and cash-flow matching","Spot curve and implied forward rates"],q=>[
   q(0,0,2,["普通固定票息债券的市场要求收益率上升、其他条件不变，价格一般怎样？","For an ordinary fixed-coupon bond, what generally happens to price when the market required yield rises, all else equal?"],[
    ["上升","Increase","贴现率方向反了。","The discount-rate effect is reversed."],
    ["不变，因为票息固定","It stays unchanged because the coupon is fixed.","固定的是现金流，不是现值。","The cash flow is fixed, not its present value."],
    ["下降","Decrease"],
    ["一定归零","It must fall to zero.","小幅利率变化不意味着全部价值消失。","A small interest rate change does not eliminate all value."]
   ],["未来现金流按更高贴现率折现，现值下降。","Discounting future cash flows at a higher rate lowers their present value."]),
   q(1,0,0,["修正久期4，收益率上升0.5个百分点，一阶近似价格变化是多少？","Modified duration is 4 and yield rises by 0.5 percentage points. What is the first-order approximate price change?"],[
    ["约−2%","About −2%"],
    ["约+2%","About +2%","价格与收益率反向。","Price and yield move in opposite directions."],
    ["约−200%","About −200%","0.5个百分点应写0.005。","0.5 percentage points should be written as 0.005."],
    ["精确−2%，不需要条件","Exactly −2%, with no conditions needed","一阶近似不是精确重估。","A first-order approximation is not an exact revaluation."]
   ],["−4×0.005=−0.02。","−4×0.005=−0.02。"]),
   q(2,2,2,["三年后要付 2,000 元，持有四年后支付 2,000 元的无违约风险零息债。没有其他资金，主要问题是什么？","A bill of 2,000 falls due in three years. A default-free zero pays 2,000 in four years. With no other funds, what is the main concern?"],[
    ["面值相同就已精确匹配","Equal face value gives an exact match","付款日期相差一年。","The dates differ by a year."],
    ["提前收到本金需要再投资","Principal arrives early and needs reinvestment","资产到期较晚。","The asset matures later."],
    ["付款时要卖出债券，卖价不确定","Sale proceeds at the bill date are uncertain"],
    ["零息债没有现值","A zero has no present value","到期支付具有现值。","The maturity payment has present value."]
   ],["资产晚于支出到期。即使不存在违约，付款日的剩余一年折现率仍会影响卖价。","The asset matures after the bill. Even without default, the remaining one-year yield affects its sale price."]),
   q(3,2,3,["一年即期利率 6%，两年即期年利率 4%，年复利。要让连续锁定两段一年期与一次锁定两年等价，第二年远期利率如何？","One-year spot is 6% and two-year annual spot is 4%, compounded annually. Which second-year forward equates the locked paths?"],[
    ["等于 4%，沿用两年报价","4%, the two-year quote","第一年已锁定更高利率。","Year one already pays more."],
    ["高于 6%，补偿期限","Above 6% to compensate maturity","两段都高于 4% 无法匹配。","Both legs above 4% cannot match."],
    ["约为 2.04%，明年必兑现为即期利率","About 2.04%, guaranteed as next year’s spot","无套利关系没有锁定未来市场报价。","No-arbitrage does not fix future spot quotes."],
    ["约为 2.04%，仅表示当前隐含的远期利率","About 2.04%, the currently implied forward"]
   ],["将 1.04 的平方除以 1.06 再减一，得到约 2.04%。锁定路径等价不保证未来即期利率。","Divide 1.04 squared by 1.06 and subtract one to get about 2.04%. Equal locked paths do not fix future spots."]),
   q(1,2,1,["同一普通固定票息债券的收益率从起点分别上升和下降两个百分点。若价格曲线具有正凸性，哪项符合精确重估？","An option-free fixed-coupon bond’s yield rises or falls two points from the same base. With positive convexity, which describes exact repricing?"],[
    ["上涨与下跌的价格幅度相等","Equal price changes in magnitude","这是一阶直线给出的结果。","That follows from a first-order line."],
    ["降息带来的涨幅大于升息带来的跌幅","The gain on a yield fall exceeds the loss on a rise"],
    ["升息带来的跌幅更大","The rise in yield causes the larger move","正凸性使两侧价格都高于切线。","Positive convexity puts both prices above the tangent."],
    ["正凸性意味着升息也会涨价","Positive convexity means price rises with yield","曲率没有改变负斜率。","Curvature does not reverse the negative slope."]
   ],["切线给出对称变化，曲线在两侧都高于切线，因而上行收益更大、下行损失更小。","The tangent is symmetric. The curve lies above it on both sides, increasing the gain and reducing the loss."])
  ]),
 'invest-equity':chapter('invest-equity',["股票估值与财务信息","Equity Valuation and Financial Information"],
  ["核对股利时点和收敛条件，用经常性盈利比较倍数，按现金占用解释利润与可分配资金的差距。","Check timing and convergence. Compare multiples on recurring earnings and reconcile profit with cash available to equity."],
  "Chapters 18–19, pp. 591–677; dividend models pp. 595–609, multiples pp. 609–617, cash flow pp. 617–621, statements pp. 635–640",
  ["Constant-growth dividends and model limits","Earnings definitions and relative valuation","From earnings to distributable cash"],q=>[
   q(0,0,1,["一家公用事业公司刚派完每股 3 元，此后永久增长 4%，要求回报 10%。下一笔股利在一年后，除息估值为多少？","A utility just paid 3 per share. Dividends grow at 4% forever with required return 10%. The next payment is in a year. What is the ex-dividend value?"],[
    ["50 元","50","把刚派的股利当成下一期。","This uses the dividend just paid."],
    ["52 元","52"],
    ["30 元","30","忽略了全部增长。","This ignores growth."],
    ["55 元","55","除息后买家拿不到已派股利。","An ex-dividend buyer misses the past payout."]
   ],["先推到下一年股利 3.12 元，再除以 6% 的回报与增长之差。","Grow the dividend to 3.12, then divide by the six-point return-growth gap."]),
   q(0,1,1,["k=7%、永久g=8%，应怎样处理Gordon公式？","If k = 7% and perpetual g = 8%, how should the Gordon formula be handled?"],[
    ["负价格就是合理估值","A negative price is a valid valuation.","公式条件失效。","The formula's applicability condition fails."],
    ["标明模型不适用，重新审查增长阶段","Flag the model as inapplicable and reconsider the growth stages."],
    ["自动把g改成6.99%不说明","Silently change g to 6.99%.","隐瞒了假设更改。","This conceals a changed assumption."],
    ["宣布公司必破产","Declare that the company must be bankrupt.","不收敛不意味着破产。","Nonconvergence does not imply bankruptcy."]
   ],["稳定增长现值要求k>g。","The stable-growth present value requires k > g."]),
   q(1,1,3,["股价 72 元，每股盈利 6 元，其中包括一次性补贴 2 元。可比企业经常性市盈率为 16 倍。统一口径后怎样判断？","Price is 72 and EPS of 6 includes a one-time subsidy of 2. Peers trade at 16 times recurring earnings. What follows on a comparable basis?"],[
    ["12 倍，低于同行","12 times, below peers","保留了临时补贴。","This includes the subsidy."],
    ["16 倍，等于同行","16 times, matching peers","同行倍数不是本公司实际倍数。","The peer ratio is not this firm’s observed ratio."],
    ["9 倍，远低于同行","9 times, well below peers","补贴已包含在盈利中，不能再加。","The subsidy is already included."],
    ["18 倍，高于同行，仍需核对成长和风险","18 times, above peers, subject to growth and risk checks"]
   ],["可持续每股盈利为 4 元。72 除以 4 得 18，倍数比较本身不能证明错价。","Recurring EPS is 4. Dividing 72 by 4 gives 18. A multiple alone cannot prove mispricing."]),
   q(2,0,3,["净利润80、折旧10、营运资本增加20、资本开支30万元，净借款0，简化FCFE是多少？","Net income is 800,000, depreciation 100,000, the increase in working capital 200,000, capital expenditure 300,000 dollars, and net borrowing zero. What is simplified FCFE?"],[
    ["80万元","800,000 dollars","利润不是自由现金流。","Profit is not free cash flow."],
    ["70万元","700,000 dollars","只算经营现金流。","This calculates only operating cash flow."],
    ["140万元","1.4 million dollars","所有项错误相加。","This incorrectly adds every item."],
    ["40万元","400,000 dollars"]
   ],["80+10−20−30=40万元。现金流与相应权益折现率要一致。","800,000 + 100,000 − 200,000 − 300,000 = 400,000 dollars. Cash flow must match the corresponding equity discount rate."]),
   q(2,3,2,["制造商净利润从 90 升到 120 万元，本期折旧 15，营运资本增加 65，资本支出 90，净借款 10，均为万元。本期简化股权自由现金流说明什么？","Profit rises from 90 to 120. This period has depreciation 15, a working capital increase of 65, capital expenditure 90 and net borrowing 10, all in the same units. What does simplified FCFE show?"],[
    ["有 120 可直接全部分红","All 120 is available for dividends","利润没有调整现金占用。","Profit ignores cash tied up."],
    ["有 70 可分，扩建不影响股东现金","70 is available because expansion does not affect equity cash","这是扣除投资以前的经营现金流。","That is operating cash before investment."],
    ["为 −10，盈利增长仍可能伴随现金缺口","It is −10, so higher earnings coexist with a cash gap"],
    ["为 −30，新增借款也是现金支出","It is −30 because new borrowing consumes cash","净借入提供资金。","Net borrowing supplies cash."]
   ],["经营现金流为 70，扣投资 90 后加回净借款 10。负值提示资金需求，单期结果无法判定项目毁损价值。","Operating cash is 70. Subtract investment of 90 and add net borrowing of 10. A funding need alone does not establish value destruction."])
  ])
}
