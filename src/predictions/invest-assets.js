import {investmentCase} from '../investmentCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("跟 Alice 核对四张凭证，分清谁有权收钱、钱流向谁，以及报价能否兑现。", "Help Alice audit four receipts. Trace who holds a claim, who receives the money and which quoted prices can be obtained."),
  scenes:[
  {
    title:say("谁先拿到清算款？", "Who gets paid first?"), lab:investmentCase('invest-assets', 0, 1),
    opening:[line("Maya", say("这家工坊关门了。债券上写着到期要付的钱，我能按这个数填回款单吗？", "The workshop closed. Can I enter the amount printed on the bond as cash recovered?"))],
    context:say("清算只余 1,800 元。唯一的债务到期应付 2,100 元，合同约定债权优先于普通股，没有担保人。", "Liquidation leaves 1,800. The only debt promises 2,100 and ranks ahead of common stock. No one guarantees the debt."),
    question:say("清算人该怎样分这笔钱？", "How should the liquidator split the proceeds?"),
    options:[
      say("债权人收足 2,100 元，股东不分", "Creditors receive 2,100 and shareholders get zero"),
      say("债权人拿走 1,800 元，仍有缺口", "Creditors take all 1,800 and still face a shortfall"),
      say("债权人和股东按原出资比例分", "Both share in proportion to initial investments"), unsure
    ], answer:1,
    reveal:[line("Alice", say("我把 1,800 全记到债权人名下，承诺的 300 元缺口没人补，股东也分不到钱。", "I assigned all 1,800 to creditors. No one covers the missing 300. There is nothing left for shareholders."))],
    logic:say("优先权决定分配顺序，实际偿付受可用资产限制。把现金提高到 2,100 元时，债权刚好清偿，股东仍无剩余。", "Priority sets the order of payment. Available assets limit recovery. Even at 2,100, debt is just covered and equity receives zero.")
  },
  {
    title:say("这笔钱进了镇财政吗？", "Did the town raise money?"), lab:investmentCase('invest-assets', 1, 0),
    opening:[line("Maya", say("我想接手养老基金持有的一张镇债。财政处要把这笔钱列作新筹款吗？", "I want to buy a town bond held by the pension fund. Should the treasury record new funding?"))],
    context:say("债券已发行。Maya 用 2,000 元存款从养老基金买下它，没有手续费，也没有增发。", "The bond is outstanding. Maya buys it from the pension fund with 2,000 in deposits. There are no fees or new issues."),
    question:say("成交后谁的存款增加？镇里的债务怎样变？", "Whose deposits rise and what happens to town debt?"),
    options:[
      say("镇财政收到钱，债务增加", "The treasury receives cash and debt rises"),
      say("养老基金收到钱，镇债减少", "The fund receives cash and town debt falls"),
      say("养老基金收到钱，镇债不变", "The fund receives cash and town debt stays the same"), unsure
    ], answer:2,
    reveal:[line("Alice", say("到账单写的是养老基金。镇里没再借 2,000，只是到期要付给另一位持有人。", "The receipt names the pension fund. The town owes a different holder at maturity without borrowing another 2,000."))],
    logic:say("二级市场交易转让既有权利。换成发行人直接出售一张新债，资金才流入发行人并形成新债务。", "A secondary trade transfers an existing claim. Selling a newly issued bond routes funds to the issuer and creates new debt.")
  },
  {
    title:say("报价能买够三十股吗？", "Can we get thirty shares at the quote?"), lab:investmentCase('invest-assets', 2, 1),
    opening:[line("James Anderson", say("采购单上写着每股最多付 100 元。我还得保证今天买齐吗？", "The order says to pay at most 100 per share. Can I also promise to fill it today?"))],
    context:say("即时卖盘为 100 元 20 股、102 元 30 股。挂限价 100 元买 30 股，允许部分成交，余单保留，暂时没有新卖单。", "Sellers offer 20 shares at 100 and 30 at 102. A limit buy for 30 at 100 permits partial fills and leaves the rest open. No new sellers arrive."),
    question:say("交易回单会显示什么？", "What will the trade confirmation show?"),
    options:[
      say("成交 20 股，还有 10 股等待", "20 filled and 10 still open"),
      say("先买 20 股，再按 102 元补齐", "20 filled first, then the rest at 102"),
      say("必须能买齐才成交，全部等待", "All 30 wait until the entire order can fill"), unsure
    ], answer:0,
    reveal:[line("Alice", say("我核对了回单，只花了 2,000 元。若改用市价单扫过两档，买齐就要 3,020 元。", "The receipt shows just 2,000 spent. A market order would cross two price levels and cost 3,020 for all 30."))],
    logic:say("限价约束成交价，成交数量还取决于符合价格条件的挂单深度。市价单也会遇到卖盘不足。", "A limit constrains execution prices. Available quantity at acceptable prices determines the fill. Even a market order can exhaust the book.")
  },
  {
    title:say("溢价算谁的收益？", "Whose return is the premium?"), lab:investmentCase('invest-assets', 3, 0),
    opening:[line("Maya", say("这只基金的交易价比每份资产值高，能把差价直接填进买家的收益栏吗？", "The fund trades above its net assets per share. Can we enter the gap as the buyer’s return?"))],
    context:say("同一时点，ETF 总资产 110,000 元，负债 10,000 元，发行在外 10,000 份，市价每份 10.20 元。", "At one instant an ETF has assets of 110,000, liabilities of 10,000 and 10,000 shares outstanding. Its price is 10.20."),
    question:say("现在按市价买入，能确认什么？", "What can a buyer establish now?"),
    options:[
      say("买入即赚 2%，因为报价更高", "An immediate 2% gain because the quote is higher"),
      say("相对净值多付 2%，持有收益未定", "A 2% premium to NAV with the holding return unknown"),
      say("相对总资产折价，锁定了价差", "A discount to gross assets locks in a gain"), unsure
    ], answer:1,
    reveal:[line("Alice", say("扣掉负债，每份对应 10 元。买家付了 10.20 元，下一张卖出回单还没有。", "After liabilities each share represents 10. The buyer paid 10.20. There is no sale receipt yet."))],
    logic:say("同一时点比较市价和净值得到折溢价。持有收益要比较买卖两个时点，并计入期间分配和费用。", "Comparing price with NAV at one instant measures a premium or discount. A holding return needs entry, exit, distributions and costs.")
  }
  ]
}
