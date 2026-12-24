import {moneyCase} from '../moneyCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("帮 Eric 安排下周的支付，再区分个人的持币理由、货币需求曲线与全镇的支出恒等式。", "Plan Eric’s upcoming payments, then distinguish personal motives, the money demand curve and the town’s spending identity."),
  scenes:[
  {
    title:say("房租没涨，为什么想多留钱？", "Why keep more cash when rent is unchanged?"), lab:moneyCase("money-demand", 0, 0),
    opening:[line("Eric", say("下周要扣房租。车子最近总响，我担心突然得付修车费，可修车师傅还没报价。", "Rent is due next week. My car is making a noise. I might need a repair, but the mechanic has no quote yet."))],
    context:say("可用存款 1,000。下周确定要支付房租 310 和日常开销 190，另计划留 200 应急。尚未付款。", "There are 1,000 in deposits. Rent of 310 and routine costs of 190 are due next week. Another 200 is set aside for emergencies. No payment has occurred."),
    question:say("若意外维修费由别人全额承担，其他不变，哪部分持币理由最直接减弱？", "If someone else covers unexpected repairs in full, which motive weakens most directly?"),
    options:[
      say("留应急缓冲的预防动机", "The precautionary motive for the buffer"),
      say("支付确定账单的交易动机", "The transaction motive for scheduled bills"),
      say("等待债券价格变化的投机动机", "The speculative motive for waiting on bond prices"), unsure
    ], answer:0,
    reveal:[line("Eric", say("我在日历上划掉的是备用的两百。房租和日常开销还是要按原日期准备。", "I removed the spare 200 from my plan. Rent and routine bills still need funds on the same dates."))],
    logic:say("已知支付产生交易需求。应对金额与时间不确定的支出产生预防需求，计划留存不等于已经支出。", "Known bills generate transactions demand. Uncertain expenses motivate precautionary balances. A planned reserve is still unspent.")
  },
  {
    title:say("不用现金，也有持币成本吗？", "Can an account balance have a carrying cost?"), lab:moneyCase("money-demand", 0, 2),
    opening:[line("Alice", say("房租会陆续扣掉。你说把七百留在活期一年会少拿利息，那个数能直接算成本周损失吗？", "Rent will be debited soon. Is a year’s forgone interest on 700 really this week’s cost?"))],
    context:say("支付账户无息，替代存款年收益从 4% 升至 6%。对照方案全年固定留 700，Eric 的日历方案第 1 天和第 4 天会支付账单。", "The payment account earns zero. Alternative annual yield rises from 4% to 6%. A benchmark holds 700 all year. Eric pays bills on days 1 and 4."),
    question:say("哪项比较有依据？", "Which comparison is justified?"),
    options:[
      say("两个方案都在本周损失 42", "Both plans cost 42 this week"),
      say("固定方案年成本升至 42，日历方案还要看每日余额", "Annual benchmark cost rises to 42. The calendar needs daily balances"),
      say("账户没收手续费，两种成本都为零", "Both cost zero because there is no fee"), unsure
    ], answer:1,
    reveal:[line("Eric", say("七百全年不动，放弃的利息从二十八变成四十二。但房租扣掉以后，我就没再留着那部分钱了。", "Keeping 700 untouched raises forgone interest from 28 to 42 a year. After rent is paid, that amount is no longer on hand."))],
    logic:say("持币的机会成本取决于替代回报与占用时间。比较一周的支付安排要按实际持有的金额和时长计。", "Opportunity cost depends on the alternative return and holding period. Weekly payment plans require balances over time.")
  },
  {
    title:say("账户余额低了，偏好变了吗？", "Does a lower balance mean preferences changed?"), lab:moneyCase("money-demand", 1, 1),
    opening:[line("Emily Davis", say("我在整理一份持币调查。有人说利率一升，持币量下降，就得把整条需求曲线往左搬。", "I’m reviewing a survey. Someone claims lower balances after a rate rise require shifting the entire demand curve."))],
    context:say("工作台用相对利率作横轴。先只提高替代资产收益，再另试一次保持利率不变、提高收入。支付习惯不变。", "The horizontal axis is the relative interest rate. First raise only the alternative return. Separately raise income at a fixed rate. Payment habits are unchanged."),
    question:say("怎样区分这两次变化？", "How should we distinguish the two changes?"),
    options:[
      say("两次都沿同一条曲线移动", "Both move along one curve"),
      say("两次都改变整条曲线", "Both shift the curve"),
      say("利率改变沿线移动，收入提高使给定利率下需求增加", "Rate changes move along the curve. Higher income raises demand at each rate"), unsure
    ], answer:2,
    reveal:[line("Eric", say("我把利率调回 4% 再比较。只变利率那组回到了起点，收入提高那组仍想多留钱。", "I compared both at 4% again. The rate-only case returned to its start, but the higher-income case still wanted more money."))],
    logic:say("控制收入与支付条件后，相对回报变化沿线移动。收入变化改变各利率下的需求量，函数稳定也允许数量变化。", "With income and payment conditions fixed, relative returns move the point along the curve. Income shifts balances at every rate. A stable relation allows varying quantities.")
  },
  {
    title:say("钱多了一倍，物价呢？", "Twice the money. What about prices?"), lab:moneyCase("money-demand", 2, 2),
    opening:[line("Emily Davis", say("昨天的表格只写了货币量翻倍。今天我把流通速度也补上了，你还会改购物预算吗？", "Yesterday’s table showed money doubling. I added velocity today. Would you revise the shopping budget?"))],
    context:say("独立经济中，货币量从 100 变 200，流通速度从 4 变 2，实际产出维持 200。使用 MV = PY。", "In a separate economy money rises from 100 to 200, velocity drops from 4 to 2 and real output remains 200. Use MV = PY."),
    question:say("这组条件下，价格水平怎样变化？", "Under these conditions what happens to the price level?"),
    options:[
      say("保持在 2，名义支出没变", "It stays at 2 because nominal spending is unchanged"),
      say("翻倍到 4，货币量翻倍了", "It doubles to 4 with money"),
      say("减半到 1，流通速度下降了", "It halves to 1 with velocity"), unsure
    ], answer:0,
    reveal:[line("Eric", say("两张表里的货币量乘流速都等于 400。产出也一样，所以算出的价格水平相同。", "Money times velocity is 400 in both tables. Output also matches, leaving the same price level."))],
    logic:say("恒等式约束四个量的组合。要由货币量变化预测物价，还必须说明流速和实际产出如何变化。", "The identity links four quantities. Inferring prices from money growth requires assumptions about velocity and output.")
  }
  ]
}
