import {corporateCase} from '../corporateCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("替 Noah 审查一份借款回购提案。先看融资怎样分配风险，再核对税盾究竟能用多少。", "Review a debt-financed buyback with Noah. Trace risk across claims, then check how much tax relief is usable."),
  scenes:[
  {
    title:say("换一张融资单能让店更值钱吗？", "Can a financing change raise shop value?"), lab:corporateCase('corp-15', 0, 1),
    opening:[line("Laura Martin", say("银行愿意借钱给我们回购股份。贷款只要 5%，可股东原来要求 10%。这差价能留下来吗？", "The bank offers a 5% loan to repurchase shares. Owners originally required 10%. Can we pocket the difference?"))],
    context:say("先看无税、无交易和困境成本的市场，个人和公司可按相同条件借贷。店铺预期每年永久产生 10,000 元经营现金，原来全权益融资。回购不改经营或投资。", "Assume no taxes, transaction costs or distress costs. Individuals and firms borrow on equal terms. An all-equity shop expects 10,000 in annual operating cash forever. A buyback leaves operations and investment fixed."),
    question:say("只用债务替换部分股权，对债权和股权合计价值有什么影响？", "What happens to combined debt and equity value when debt replaces part of equity?"),
    options:[
      say("增加，低息债务节约了差价", "It rises by exploiting cheaper debt"),
      say("减少，利息从企业总现金中流失", "It falls because interest leaves total cash"),
      say("不变，经营现金改由两类人分享", "It holds as two groups split the same operating cash"), unsure
    ], answer:2,
    reveal:[line("Noah", say("无债时整家店值 100,000。借 20,000 回购后，剩余股权值 80,000，再加债权仍是 100,000。", "The unlevered shop is worth 100,000. After borrowing 20,000 for a buyback, equity is 80,000 and the two claims still total 100,000."))],
    logic:say("无税 MM 命题一把企业价值归于经营资产。投资者能自行复制杠杆时，仅重分现金流无法产生额外价值。", "Under no-tax MM Proposition I, operations determine firm value. Investors able to replicate leverage do not pay extra for repackaging cash flows.")
  },
  {
    title:say("留下来的股东要多少回报？", "What will remaining owners require?"), lab:corporateCase('corp-15', 0, 0),
    opening:[line("Alice", say("银行的利息先付，生意好坏都按合同算。剩下的人还会接受原来的股权回报吗？", "The bank gets paid first under the loan contract. Will the remaining owners accept their old required return?"))],
    context:say("同一无税方案，债务 20,000，权益 80,000。经营现金仍有波动，债息率 5%，原无债资本成本 10%。", "In the same tax-free plan, debt is 20,000 and equity 80,000. Operating cash fluctuates. Debt costs 5% and the unlevered return is 10%."),
    question:say("经营波动现在由更少的股本吸收，哪项符合均衡？", "A smaller equity base absorbs operating fluctuations. Which result fits equilibrium?"),
    options:[
      say("权益要求回报上升，整体资本成本不变", "Equity return rises, overall capital cost holds"),
      say("权益要求回报不变，整体资本成本下降", "Equity return holds, overall capital cost falls"),
      say("银行承担剩余波动，权益要求回报下降", "The bank absorbs residual risk and equity return falls"), unsure
    ], answer:0,
    reveal:[line("Noah", say("每年预期 10,000，银行先拿 1,000。剩下 9,000 对应 80,000 股权，股东要求 11.25%。", "Of the expected 10,000, the bank gets 1,000 first. The remaining 9,000 on equity of 80,000 implies 11.25%."))],
    logic:say("无税 MM 命题二中，固定偿付放大股东承担的财务风险。加权时，更高的股权成本抵消了低息债务的影响。", "In no-tax MM Proposition II, fixed payments amplify equity risk. In the weighted average, the higher equity cost offsets cheaper debt.")
  },
  {
    title:say("节税该和哪家店比？", "Which shop is the tax benchmark?"), lab:corporateCase('corp-15', 0, 4),
    opening:[line("David Carter", say("有人把无税时的十万和利息抵税直接加在一起。我想知道两张表到底用的是不是同一套税率。", "Someone added interest savings to the tax-free 100,000. Are those two sheets using the same tax regime?"))],
    context:say("另设公司税率 25%，每年息税前利润 10,000，经营资本成本 10%。永久债务 20,000，利率 5%，利息均可抵税，税盾按 5% 折现。", "Now corporate tax is 25%, annual operating income 10,000 and unlevered cost 10%. Perpetual debt of 20,000 costs 5%. Interest is fully deductible and tax savings are discounted at 5%."),
    question:say("怎样单独识别负债带来的增值？", "Which comparison isolates the value added by borrowing?"),
    options:[
      say("用无税无债的价值加税盾", "Add the shield to the tax-free firm"),
      say("用同税率无债的价值加税盾", "Add the shield to the same-tax unlevered firm"),
      say("把每年利息全额当作节税", "Count all annual interest as tax savings"), unsure
    ], answer:1,
    reveal:[line("Noah", say("有税无债的店只值 75,000。每年少交 250 的税，永续折成 5,000，加起来值 80,000。", "With tax but no debt the shop is worth 75,000. Annual savings of 250 are worth 5,000 forever, taking the total to 80,000."))],
    logic:say("比较融资方式应固定税制。经营利润先扣公司税，利息抵扣再单独估值。年度节税与其现值不能混用。", "Keep taxes fixed to compare financing. Tax operating profit first and value interest deductions separately. Annual savings and present value use different time units.")
  },
  {
    title:say("淡季还能省这么多税吗？", "Does the shield hold in a slow year?"), lab:corporateCase('corp-15', 1, 0),
    opening:[line("Laura Martin", say("今年订单少，利息一分没降。财务还能照去年那样把 250 元节税写进预算吗？", "Orders are down but interest is unchanged. Can finance still budget 250 in tax savings this year?"))],
    context:say("独立单期试算。息税前利润 500，利息 1,000，税率 25%。当期税款最低为零，不退税，不考虑以后结转。", "Separate one-period estimate. Operating profit is 500, interest 1,000 and the tax rate 25%. Tax cannot fall below zero. Ignore refunds and carryforwards."),
    question:say("哪项决定今年实际能用的税盾上限？", "What limits the usable tax shield this year?"),
    options:[
      say("债务本金乘税率", "Debt principal times the tax rate"),
      say("合同利息一定能全部抵扣出现金", "All contractual interest generates cash relief"),
      say("无债时本来要交的税", "Tax that would have been payable without debt"), unsure
    ], answer:2,
    reveal:[line("Noah", say("原本只要交 125。扣完利息后税额归零，能省的只有这 125。", "Tax would have been just 125. Interest takes it to zero, so the saving is only 125."))],
    logic:say("当期税盾是无债和有债税款之差。应税利润不足时，利息乘税率会高估当期节税。", "The current shield is tax without debt less tax with debt. Multiplying all interest by the rate overstates savings when taxable profit is limited.")
  }
  ]
}
