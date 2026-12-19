import {n,cases,q,explain} from './experiment.js'
const pv='债券现值|Bond price|元',vol='组合波动率|Volatility|%',ret='预期回报|Expected return|%',bench='模型要求回报|Required return|%',alpha='超出基准|Excess vs model|个百分点',beta='市场暴露 β|Market beta',debt='债务|Debt|元',npv='净现值 NPV|NPV|元',firm='企业价值|Firm value|元',equity='权益价值|Equity value|元',cash='公司存款|Deposits|元',price='每股价格|Share price|元',k='要求收益率|Required yield|%'
const fee=()=>n('往返成本|Trading costs|%',0,.8,'净超额收益|Net excess return|%',x=>[.5-x,.5],'毛超额收益|Gross excess return|%',.05)
const project=a=>n(beta,a,Number((a+.4).toFixed(1)),bench,x=>[3+5*x,11000/(1.03+.05*x)-10000],npv,.02)
export default {
'invest-assets':[
 q('持有品种|Asset','普通股|Common stock','债券|Bond','享有什么权利？|Which claim?','剩余权益|Residual claim','合同优先偿付|Priority claim','保证获利|Certain gain'),
 n('平价购债|Bond purchase|元',0,2000,'Maya 存款变动|Maya’s cash change|元',x=>[-x,x],'持债变动|Bond change|元'),
 n('100元限价委托|Order at $100|股',10,30,'可成交|Shares filled|股',x=>[Math.min(x,20),Math.max(0,x-20)],'等待|Unfilled|股'),
 n('基金报价|Fund quote|元',10,10.2,'单位净值|NAV|元',x=>[10,100*(x/10-1)],'溢价率|Premium|%')
],
'invest-risk':[
 n('本期分红|Dividend|元',0,2,'本次回报|Realized return|%',x=>[10+x,5],'另一方案期望|Other plan: mean|%',.1),
 n('第二年收益率|Year 2 return|%',0,-10,'两年末财富|Ending wealth|元',x=>[120*(1+x/100),100*(Math.sqrt(1.2*(1+x/100))-1)],'复合年增长率|CAGR|%'),
 n('相关系数|Correlation',1,0,vol,x=>[Math.sqrt(125+100*x),10],ret,.05),
 explain(n('风险资产占比|Risky weight|%',0,50,ret,x=>[3+.07*x,.15*x],vol),'一半资金赚 3%，另一半预期赚 10%，合计预期 6.5%。安全资产无波动，组合波动率减半。|With half in each asset, the expected return is 6.5%. Only the risky half contributes volatility, giving 7.5%.')
],
'invest-pricing':[
 n(beta,1,1.2,bench,x=>[3+5*x,11-3-5*x],alpha),
 explain(n('独有波动|Specific risk|%',10,20,'总波动率|Total volatility|%',x=>[Math.hypot(15,x),1],beta),'独有风险增加使总波动变大。它与市场不相关，β 保持 1，CAPM 要求回报也不变。|Uncorrelated specific risk raises total volatility. Beta stays at one, so the CAPM required return stays fixed.'),
 n('第二因子暴露|Second loading',0,.5,bench,x=>[8+2*x,2*x],'第二因子贡献|Factor contribution|个百分点'),
 q('定价差异|Pricing gap','无摩擦且风险相同|Frictionless, matched','有交易和卖空限制|Trading constraints','如何看待价差？|How to treat the gap?','可比较复制成本|Compare replication','先核实净收益|Check net payoff','保证获利|Certain profit')
],
'invest-emh':[
 q('信息集合|Information set','历史价格|Price history','全部公开公告|All public news','对应哪种有效性？|Which efficiency form?','弱式|Weak','半强式|Semi-strong','强式|Strong'),
 explain(cases('买入时点|Purchase time','消息前|Before news','公开后|After news','买价|Entry price|元',[100,10],[110,0],'至110元回报|Return to $110|%'),'消息公开时价格已跳到 110 元。此后没有新消息，按 110 元买入再卖出，回报为零。|The price jumps to $110 at release. With no further move, buying at $110 and selling at $110 earns zero.'),
 fee(),
 q('消息交易|News trading','忽略摩擦|Ignore costs','计入换手成本|Include turnover','评价时看哪项？|Which return matters?','毛回报|Gross return','扣费回报|Net return','只看次数|Trade count')
],
'invest-behavior':[
 explain(n('历史买价|Past entry price|元',80,100,'账面盈亏|Paper gain|元',x=>[80-x,80],'未来均价预期|Expected price|元'),'买价改变账面盈亏，未来 60 元与 100 元各半的情形不变。今天的选择要看往后的风险和资金用途。|Entry price changes the paper loss, not the two future outcomes. Weigh the risk from today and how you need the funds.'),
 explain(n('心理参考点|Reference price|元',80,120,'主观价值|Subjective value',x=>[x<=100?(100-x)**.88:-2*(x-100)**.88,100],'客观终值|Final price|元'),'终值仍是 100 元。参考点从 80 移到 120 后，感受从赚 20 变成亏 20，损失权重让跌幅更大。|The same $100 feels like a $20 gain or loss as the reference moves. Loss aversion gives the loss greater weight.'),
 fee(),
 n(price,80,60,'剩余权益|Equity|元',x=>[x-42,100*(x-42)/x],'权益率|Equity ratio|%')
],
'invest-evidence':[
 n(beta,1,1.2,bench,x=>[3+5*x,9-5*x],alpha),
 n('第二因子暴露|Second loading',0,1,bench,x=>[9+2*x,3-2*x],alpha,.05),
 n('独立检验次数|Independent tests|次',1,20,'至少一次误报|Any false positive|%',x=>[100*(1-.95**x),5],'单次误报率|One test|%'),
 q('评估样本|Test data','筛选样本|Training data','未用过的独立样本|Held-out data','冻结规则后能检查什么？|What does a frozen rule test?','样本内拟合|In-sample fit','样本外表现|Out-of-sample result','保证未来盈利|Certain profit')
],
'invest-bonds':[
 n(k,5,6,pv,x=>[50/(1+x/100)+1050/(1+x/100)**2,50],'年票息|Annual coupon|元',.05),
 n(k,5,6,'久期估计涨跌|Duration estimate|%',x=>[-4.33*(x-5),100*(Array.from({length:5},(_,i)=>(i===4?1050:50)/(1+x/100)**(i+1)).reduce((s,v)=>s+v)/1000-1)],'精确重估涨跌|Repriced change|%',.05),
 n('两年零息债面值|Zero face amount|元',0,1000,'到期可收|Maturity proceeds|元',x=>[x,1000-x],'偿付缺口|Shortfall|元'),
 n('两年即期利率|Two-year spot|%',4,5,'第二年远期利率|Year 2 forward|%',x=>[100*((1+x/100)**2/1.04-1),4],'一年即期利率|One-year spot|%',.05)
],
'invest-equity':[
 n('长期增长率|Dividend growth|%',0,3,'每股估值|Share value|元',x=>[4/(.08-x/100),8-x],'折现率减增长率|Required less growth|个百分点',.1),
 q('要求回报 8%|Required return 8%','g = 3%','g = 8%','稳定增长模型还能用吗？|Is Gordon growth valid?','可估值|Finite value','停止估值|Stop valuation','估值为零|Zero value'),
 n('每股盈利|EPS|元',5,3,'市盈率|P/E',x=>[50/x,15],'对照倍数|Peer multiple',.1),
 n('资本开支|Capital spending|万元',0,40,'股权自由现金流|FCFE|万元',x=>[100+20-30-x,100],'净利润|Net income|万元')
],
'corp-forms':[
 n('公司可偿债资产|Company assets|元',30000,20000,'债权人缺口|Creditor shortfall|元',x=>[30000-x,0],'无担保个人支付|Owner pays, no guarantee|元'),
 n('个人担保可覆盖|Guarantee cover|元',0,10000,'个人支付|Personal payment|元',x=>[x,10000-x],'未回收|Unrecovered|元'),
 q('组织需求|Ownership needs','一人经营|One owner','多人且可转让|Transferable shares','初步考虑哪种形式？|Which form to explore?','独资|Sole proprietor','公司|Corporation','仅签雇佣合同|Hiring only'),
 q('预算审批线为1万元|Approval above $10k','普通采购|Within limit','12,000 元|$12,000','下一步怎么做？|Next action?','常规流程|Routine process','先提交审批|Seek approval','拆单绕过|Split to bypass')
],
'corp-statements':[
 n('逐项计入存货|Inventory included|元',0,15000,'已核资产|Assets counted|元',x=>[125000+x,140000],'负债加权益|Debt + equity|元'),
 n('经营放款|Loan issued|元',0,5000,cash,x=>[35000+x,60000+x],'贷款|Loan balance|元'),
 n('设备支出|Equipment purchase|元',0,3000,cash,x=>[40000-x,90000+x],'设备价值|Equipment|元'),
 cases('销售交割|Sale settlement','售前|Before','收款2,000元|Paid $2,000','本段累计净现金流|Net cash flow|元',[2000,0],[4000,1000],'本段利润|Period profit|元')
],
'corp-12':[
 project(.8),
 n('公司税率|Corporate tax|%',0,25,'加权资本成本|WACC|%',x=>[.6*9+.4*6*(1-x/100),6*(1-x/100)],'税后债务成本|After-tax debt|%'),
 project(1.2),
 cases('现金流口径|Units','实际|Real','名义|Nominal','一年后现金|Year 1 cash|元',[11000,11000/(1.09/1.02)-10000],[11220,11220/1.09-10000],npv)
],
'corp-15':[
 n(debt,0,20000,equity,x=>[100000-x,100000],firm),
 n(debt,0,20000,'权益成本|Equity cost|%',x=>[10+5*x/(100000-x),10],'加权资本成本|WACC|%'),
 n(debt,0,20000,'税盾现值|Tax shield|元',x=>[.25*x,75000+.25*x],firm),
 n('息税前利润|EBIT|元',1000,500,'当期节税|Tax saving|元',x=>[.25*Math.min(x,1000),1000],'利息|Interest|元')
],
'corp-16':[
 n(debt,20000,40000,firm,x=>[100000+.25*x-x*x/200000,x*x/200000],'预期损失现值|Expected loss PV|元'),
 cases('投资安排|Project','放弃|Skip','股东出资1,000元|Invest $1,000','项目净增价值|Project NPV|元',[0,0],[500,0],'股东新增回款|Shareholder receipts|元'),
 cases('资产选择|Assets','稳健|Safe','风险|Risky','企业期望现金|Expected total|元',[10000,2000],[9000,5000],'股东期望回款|Expected equity|元'),
 q('合同安排|Covenants','没有用途条款|No use clause','加入披露与用途约束|Disclosure and limits','直接约束什么？|What is directly constrained?','自由调配|No use limits','资金用途|Use of funds','清偿顺序改变|Debt priority')
],
'corp-17':[
 n('永久债务|Permanent debt|元',0,20000,'调整净现值|APV|元',x=>[75000+.25*x-76000,.25*x],'税盾现值|Tax shield|元'),
 n('折现率|Discount rate|%',10,9.375,firm,x=>[750000/x,750000/x-76000],npv,.025),
 cases('估值视角|Claim','企业整体|Firm','股东|Equity','现金流现值|Cash flow PV|元',[7500/.09375,4000],[6750/.1125,4000],npv),
 q('债务政策|Debt policy','固定金额|Fixed amount','目标比例|Target ratio','现有假设够用吗？|Are assumptions sufficient?','可沿用|Sufficient','需再平衡规则|Need reset rule','税盾必为零|Zero shield')
],
'corp-18':[
 n('设备预算|Equipment plan|元',0,8000,'可安排资金|Budget left|元',x=>[15000-x,35000],cash),
 n('现金分配|Distribution|元',0,1000,cash,x=>[35000-x,80000-x],'企业权益|Equity|元'),
 cases('等额分配|Equal payout','现金股利|Dividend','公平回购|Fair buyback',price,[90,100000],[100,100000],'股东总财富|Total wealth|元'),
 q('分配决策|Distribution','仅算现金|Cash only','考虑正净现值项目|Include projects','应保留哪项核查？|What else to check?','账面余额|Cash balance','投资与融资约束|Funding needs','一律分光|Pay everything')
]
}
