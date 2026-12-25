import {corporateCase} from '../corporateCases.js'
import {line,say,unsure} from './guidedText.js'

export default {
  goal:say("陪 Maya 追踪面包店的贷款、设备和销售。从同三笔凭证解释为什么现金增加额会和利润不同。", "Trace a loan, a mixer and a bread sale with Maya. Use the same three receipts to reconcile profits with cash growth."),
  scenes:[
  {
    title:say("新订单能用多少钱？", "How much can we spend today?"), lab:corporateCase('corp-statements', 0, 0),
    opening:[line("Eric", say("设备商要我们今天付款。账上明明有八万权益，我能拿这个数字跟他谈预算吗？", "The supplier wants payment today. We have 80,000 in book equity. Can I use that as our cash budget?"))],
    context:say("期初面包店存款 35,000 元、设备 90,000 元、存货 15,000 元、贷款 60,000 元。当天不变卖资产，没有新增融资。", "The bakery opens with deposits of 35,000, equipment of 90,000, inventory of 15,000 and loans of 60,000. No asset sales or new funding today."),
    question:say("为什么账面权益和可立即付款的金额不同？", "Why do book equity and immediately spendable funds differ?"),
    options:[
      say("贷款已从存款中扣除", "Debt has already been deducted from deposits"),
      say("设备和存货都能直接付给银行", "Equipment and stock can be used directly as cash"),
      say("权益是资产扣债后的余额，包含非现金资产的价值", "Equity is assets less debt and reflects noncash assets"), unsure
    ], answer:2,
    reveal:[line("Maya", say("八万里有不少价值压在机器和面粉上。今天可以直接转账的只有 35,000。", "Much of that value is tied up in machines and flour. Only 35,000 can go by bank transfer today."))],
    logic:say("资产负债表反映一个时点的存量。账面净资产衡量权益，付款还要看流动性。", "A balance sheet records stocks at one date. Net assets measure book equity. Paying a bill also requires liquidity.")
  },
  {
    title:say("多出来的五千算业绩吗？", "Does the extra 5,000 count as performance?"), lab:corporateCase('corp-statements', 0, 1),
    opening:[line("Alice", say("设备贷款批了，银行现在把钱转进店里。你要我给会计标成哪类到账？", "The equipment loan is approved. We’re crediting the shop now. How should I label the receipt?"))],
    context:say("银行发放贷款 5,000 元，须偿还本金。没有利息、手续费或销售发生，设备尚未交付。", "The bank advances 5,000 repayable in full. No interest, fees or sales yet. The mixer has not arrived."),
    question:say("这笔到账会如何影响面包店的利润、现金和权益？", "What happens to bakery profit, cash and equity?"),
    options:[
      say("现金增加，利润和权益不变", "Cash rises, profit and equity hold"),
      say("现金和利润增加，权益也增加", "Cash, profit and equity rise"),
      say("现金增加、权益下降，利润不变", "Cash rises, equity falls and profit holds"), unsure
    ], answer:0,
    reveal:[line("Maya", say("存款从 35,000 到 40,000，贷款也从 60,000 到 65,000。今天还没卖出一个面包。", "Deposits rise from 35,000 to 40,000 and loans from 60,000 to 65,000. We haven’t sold a loaf yet."))],
    logic:say("借款形成融资现金流入。资产和负债等额增加，没有形成营业收入或业主出资。", "Borrowing is a financing inflow. Assets and liabilities rise equally, leaving sales and owner contributions unchanged.")
  },
  {
    title:say("搅拌机送到了", "The mixer arrives"), lab:corporateCase('corp-statements', 0, 2),
    opening:[line("Noah", say("机器送到了，给你的发票是 3,000 元。我的出库单还写着 1,800 的成本，别拿错了。", "The invoice is 3,000. My dispatch note also shows my cost of 1,800. Make sure you take the right one."))],
    context:say("面包店用存款 3,000 元买下长期使用的搅拌机，卖方成本 1,800 元。该片段不计折旧、税和其他费用。", "The bakery pays 3,000 from deposits for a long-lived mixer. It cost the seller 1,800. Ignore depreciation, taxes and other costs for this interval."),
    question:say("只看面包店，哪项记录正确？", "Which entry belongs on the bakery’s books?"),
    options:[
      say("按卖方成本入账，差额算本期损失", "Book the seller’s cost and expense the difference"),
      say("按买价增加设备，总资产与当期利润不变", "Record equipment at purchase price. Assets and profit hold"),
      say("把全部付款记作当期经营费用", "Expense the entire purchase immediately"), unsure
    ], answer:1,
    reveal:[line("Maya", say("店里少了 3,000 存款，多了 3,000 设备。你那张 1,800 的单子留给你们店结转成本。", "Our deposits fall 3,000 and equipment rises 3,000. The 1,800 belongs on your shop’s books."))],
    logic:say("买方将长期设备资本化，付款列为投资现金流出。卖方的存货成本属于另一家企业。", "The buyer capitalizes the mixer and records an investing outflow. The inventory cost belongs to the seller.")
  },
  {
    title:say("银行流水和利润表谁算错了？", "Which statement is wrong?"), lab:corporateCase('corp-statements', 1, 0),
    opening:[line("George Lee", say("这批面包我付清了。你说月底存款增量跟赚的钱对不上，要不要再查一次付款？", "I’ve paid for the bread. Your deposit growth and earnings differ. Should we check the transfer?"))],
    context:say("从期初起只发生三笔业务。借入 5,000，买设备付 3,000，本次卖出期初库存收 2,000，成本 1,000。无税、折旧或其他费用。", "Three events since opening. A 5,000 loan, a 3,000 equipment purchase and a 2,000 cash sale of opening inventory costing 1,000. No tax, depreciation or other expenses."),
    question:say("哪项能同时解释经营现金流与利润的差额、现金总增量与经营现金流的差额？", "What explains both the gap between operating cash flow and profit and the gap between total cash growth and operating cash flow?"),
    options:[
      say("销售成本本期付现，借款计作收入", "Inventory was paid for now and borrowing counts as revenue"),
      say("设备一次性计费用，贷款计入利润", "The mixer was expensed and the loan earned as profit"),
      say("结转旧库存成本，另有融资流入和投资流出", "Opening stock is expensed, with separate financing and investing flows"), unsure
    ], answer:2,
    reveal:[line("Maya", say("你那笔钱没错。利润 1,000，经营收现 2,000。借款减购机又多了 2,000，所以存款总共多了 4,000。", "Your payment is right. Profit is 1,000 and operating cash is 2,000. Borrowing less equipment adds 2,000 more, so deposits rise 4,000."))],
    logic:say("从利润加回期初存货减少额，得到经营现金流。再合并投资和融资现金流，才能和存款变化核对。", "Add the decrease in opening inventory to profit to recover operating cash flow. Combine that with investing and financing flows to reconcile deposits.")
  }
  ]
}
