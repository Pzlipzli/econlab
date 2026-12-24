import {dataCase} from '../dataComparisons.js'
import {line,say,unsure} from './guidedText.js'

const speak=name=>(zh,en)=>line(name,say(zh,en))
const emily=speak('Emily Davis'),maya=speak('Maya'),alice=speak('Alice Lee')
const emma=speak('Emma Carter'),noah=speak('Noah'),sarah=speak('Sarah Brown')

export const data={
 goal:say('帮 Emily 把一则「生意更好、工作更多」的头条改成一份经得起核对的简报。','Help Emily check a headline claiming that business is booming and jobs are up.'),
 scenes:[
  {
   title:say('多收了钱，生意更好了吗？','More sales revenue, more business?'), lab:dataCase(1,1),
   opening:[
    emily('报社想用「小镇增产」做头条。Maya，今天培训班的早餐确实比上回多收了钱。','The paper wants to lead with “Town produces more.” Maya, today’s training breakfast brought in more money.'),
    maya('上回这单收了 200 元，今天是 220 元。我去找两张备货单。','It was $200 last time and $220 today. Let me find the two production slips.')
   ],
   context:say('两次都是同一种早餐，当天现做、全部交付。现在只有两笔收款金额，单价可能变动。','The same meal was made to order and delivered in full each day. We only have the receipts. Prices can change.'),
   question:say('哪份证据能支持「这笔订单的实际产出增加」？','Which evidence would establish higher real output for this order?'),
   options:[
    say('收款多了 10%','Receipts rose by 10%'),
    say('按同一单价给两次交付估值，今天更高','Today’s deliveries are worth more at a common price'),
    say('这笔订单占店里收入的比重更大','The order accounts for a larger share of revenue'),unsure
   ],answer:1,
   reveal:[
    maya('找到了。两次都是 20 份，上回每份 10 元，今天 11 元。','Found them. Twenty each time, at $10 before and $11 today.'),
    emily('那我把 220 元照实记账。头条先放一放，两次都按 10 元算，其实一样。','I’ll record the $220 payment. At $10 both orders are worth the same, so the headline can wait.')
   ],
   logic:say('用同一组价格估值，才能把数量变化从收款变化中分开。工作台换用独立日报，试试涨价和增产为什么都能得到 680。','Common prices isolate quantities. In the lab’s separate report, test how higher prices and higher quantities can each yield 680.')
  },
  {
   title:say('两张发票能相加吗？','Can we add the invoices?'),lab:dataCase(0),
   opening:[alice('还有张 55 元的面粉单。只记早餐的 220 元，面粉工人的贡献会漏掉吗？','Here is a $55 flour invoice. If we record only $220 of meals, will we miss the mill’s work?')],
   context:say('本地面粉商没有中间投入。面包店把这批面粉全用在这笔订单上，没有别的中间投入。现在只看这条生产链。','The local mill uses no intermediate inputs. All the flour goes into this order. The bakery has no other intermediate input. Consider only this chain.'),
   question:say('怎样既保留两家店的贡献，又能与最终支出对上？','How can we include both businesses and reconcile with final spending?'),
   options:[
    say('面粉销售额加早餐销售额','Add both businesses’ sales'),
    say('只算面包店扣掉面粉后的差额','Count only the bakery’s sales net of flour'),
    say('面粉商的产值加面包店扣掉面粉的差额','Add mill output to bakery sales net of flour'),unsure
   ],answer:2,
   reveal:[
    emily('面包店这一步加了 165 元，前面那 55 元已经装进早餐里了。','The bakery adds $165. The earlier $55 is already in the meals.'),
    alice('55 加 165 正好对上 220。账单回档，不用再付一遍。','The two contributions add to $220. File the invoice without another payment.')
   ],
   logic:say('沿链条加总各环节增加值，结果等于最终产品价值。工作台的独立样本还包括维修，试着核对两条等长的色带。','Adding value at each stage matches the final product. The lab sample includes repairs as well. Check why both bars have equal length.')
  },
  {
   title:say('冷柜里的早餐算哪天？','When do the stored meals count?'),lab:dataCase(0,1),
   opening:[maya('翻到雨天那份旧日报。那天做了 50 份，学校收了 40 份。如果只收 30 份呢？','Look at that rainy day in the archive. We made 50 and the school took 40. What if they had taken just 30?')],
   context:say('早餐每份 10 元。未交付的都完好入库。次日家庭按原价买走所有库存，没有新生产或额外服务。维修支出不变。','Each meal is $10. All undelivered meals enter inventory intact. Households buy the stock the next day at the same price, with no new output or service. Repairs are unchanged.'),
   question:say('学校少收 10 份，会怎样改变两天各自的 GDP？','How would ten fewer school deliveries change each day’s GDP?'),
   options:[
    say('两天都不变，支出构成改变','Neither day changes, but spending components shift'),
    say('首日少 100，次日多 100','Down 100 today, up 100 tomorrow'),
    say('首日不变，次日多 100','Unchanged today, up 100 tomorrow'),unsure
   ],answer:0,
   reveal:[
    maya('学校少收的那 100 元，首日会多记在库存投资里。','The $100 the school skips would add $100 to inventory investment today.'),
    emily('次日家庭多买 100 元，库存也多减 100 元。产出没有算第二次。','Households spend an extra $100 tomorrow and inventories fall by an extra $100. We count the output once.')
   ],
   logic:say('产品在生产时计入产出。次日只卖存货，消费与库存投资一增一减。切换收货量，观察首日购买与库存怎样抵消。','Production sets the date of output. Selling existing stock raises consumption and lowers inventory investment. Vary deliveries to check the first-day offset.')
  },
  {
   title:say('茶价该填在哪一栏？','Where does the tea price belong?'),lab:dataCase(1,3),
   opening:[alice('居民来信说茶变贵了，可本地生产者报来的价格都没动。两边有谁填错了吗？','Residents say tea costs more, but local producers reported no price change. Did anyone make a mistake?')],
   context:say('旧日报的固定消费篮子里有 4 份本地早餐和 1 包进口茶。只有进口茶从 15 元涨到 20 元。本地产品的价格和数量不变。','The fixed consumer basket contains four local meals and a pack of imported tea. Only imported tea rises from $15 to $20. Local prices and quantities are unchanged.'),
   question:say('与涨价前相比，哪一组指数会出现？','How will the two indexes move?'),
   options:[
    say('消费价格指数和 GDP 平减指数都上升','Both CPI and the GDP deflator rise'),
    say('消费价格指数上升，GDP 平减指数不变','CPI rises, the GDP deflator stays flat'),
    say('两个指数都不变，进口品不计入统计','Both stay flat because imports are excluded'),unsure
   ],answer:1,
   reveal:[
    alice('居民买同一篮东西，花费从 55 元变成 60 元。','The same consumer basket now costs $60 instead of $55.'),
    emily('本地生产表里没有进口茶。按现价和基期价格算的本地产出都没动。','Imported tea is absent from local production. Both current-price and base-price output stay fixed.')
   ],
   logic:say('固定消费篮子追踪居民购买的商品，GDP 平减指数覆盖本地生产。换成早餐涨价，再检查两个指数。','The fixed basket tracks household purchases. The deflator covers local production. Try raising the local meal price instead.')
  },
  {
   title:say('家里也要多留一成钱吗？','Does my household need 10% more?'),lab:dataCase(1),
   opening:[emily('我给自己做预算。早餐贵了一成，难道整个月也得多留一成钱？','I’m setting my own budget. Breakfast costs 10% more. Should I set aside 10% more for the whole month?')],
   context:say('每月购买量不变。上月早餐花 100 元，其他项目共 350 元。只有早餐的单价涨了 10%。','Quantities are fixed. Last month I spent $100 on breakfast and $350 on everything else. Only breakfast prices rise by 10%.'),
   question:say('怎样估计这份个人购物篮的成本涨幅？','How should Emily estimate the percentage change in her basket cost?'),
   options:[
    say('取两类涨幅的简单平均','Average the two categories’ percentage changes equally'),
    say('直接采用早餐涨幅','Apply the full breakfast price increase'),
    say('按上月早餐占总支出的比重给涨幅加权','Weight the price change by breakfast’s prior spending share'),unsure
   ],answer:2,
   reveal:[emily('我只要再留 10 元。原来一共花 450 元，多出的部分约占 2.2%。','I need another $10. Relative to the original $450, that’s about 2.2%.')],
   logic:say('固定篮子的涨幅取决于基期支出权重。一个人的购物篮和全镇样本权重可能不同。工作台使用四份早餐和一包茶的另一组权重。','A fixed basket uses base-period spending shares. Personal weights can differ from town weights. The lab uses a separate basket of four meals and one tea.')
  },
  {
   title:say('谁在找工作？','Who is looking for work?'),lab:dataCase(2),
   opening:[emma('有位受访者正好可以上班，也很想上班，但这阵子没有找。把他划进哪一组？','One respondent wants work and could start, but hasn’t been searching. Where does he belong?')],
   context:say('100 名成人中有 60 人就业。其余人都可工作，10 人积极求职，另外 30 人没有求职，包括这位受访者。没有临时停工等特殊情形。','Of 100 adults, 60 work. The others are available. Ten are actively searching and 30 are not, including this respondent. No one is on temporary layoff.'),
   question:say('哪种统计方式能把求职困难和劳动参与分开？','Which approach separates difficulty finding work from participation?'),
   options:[
    say('用 10 人除以 70 人算失业率，另报 70 人参与','Divide 10 by 70 for unemployment and report 70 participants'),
    say('把没有工作的 40 人都计入失业','Count all 40 without jobs as unemployed'),
    say('用 10 人除以全部 100 人算失业率','Divide 10 by all 100 for unemployment'),unsure
   ],answer:0,
   reveal:[
    emma('我单列了 30 位暂时没有求职的人。','I put the 30 people who are not searching in a separate group.'),
    emily('所以 70 人参与，里面 10 人在找工作，失业率约 14.29%。','So 70 participate, including ten jobseekers. Unemployment is about 14.29%.')
   ],
   logic:say('本调查中劳动力由就业者和积极求职的失业者组成。参与率的分母是全部调查成人，失业率的分母是劳动力。','Here the labor force includes workers and available active jobseekers. Participation uses all adults as the denominator. Unemployment uses the labor force.')
  },
  {
   title:say('失业名单少了五人','Five fewer on the list'),lab:dataCase(2,1),
   opening:[noah('昨天有十人在找工作，今天只有五人。能写成工坊招到了五个人吗？','Ten people were searching yesterday and five today. Can we say workshops hired five?')],
   context:say('跟踪原来的 100 名成人。原来 60 人就业，10 人失业。只有失业名单中的 5 人改变状态，可能入职，也可能停止求职。','Follow the original 100 adults, including 60 employed and ten unemployed. Only five jobseekers change status. Each either starts work or stops searching.'),
   question:say('哪条新证据能证明这五人全部停止求职？','Which new evidence would show that all five stopped searching?'),
   options:[
    say('失业人数减半','Unemployment headcount halves'),
    say('劳动参与率降到 65%','Participation drops to 65%'),
    say('失业率低于 8%','The unemployment rate falls below 8%'),unsure
   ],answer:1,
   reveal:[
    noah('我查到参与人数从 70 降到 65，就业人数还是 60。','Participation fell from 70 to 65, and employment stayed at 60.'),
    emily('如果五人都上岗，就业会变成 65，参与人数仍是 70。两种情况失业率都会低于 8%。','If all five started work, employment would reach 65 and participation would stay at 70. Both rates would be below 8%.')
   ],
   logic:say('停止求职同时缩小失业人数和劳动力。入职只缩小失业人数。比较两种方案和混合方案，查看就业与参与率。','Stopping search removes a person from both unemployment and the labor force. A hire keeps them in the labor force. Compare both cases and the mixed case.')
  },
  {
   title:say('明早的头条怎么写？','What should tomorrow’s headline say?'),lab:dataCase(1,2),
   opening:[sarah('编辑还想保留「全镇增产，就业改善」。哪句话经得住读者追问？','The editor still wants “Town output and jobs rise.” Which statement can we defend?')],
   context:say('已核实的材料仅有一笔早餐订单、Emily 的购物篮和同一组 100 人的回访。订单收款多了 10%，数量没变。五位求职者停止求职，无人入职。','We checked one breakfast order, Emily’s basket and a panel of 100 adults. Receipts rose 10% at unchanged volume. Five people stopped looking and no one was hired.'),
   question:say('你会批准哪条简报？','Which summary would you approve?'),
   options:[
    say('全镇实际产出上升，就业增加','Town real output and employment both rose'),
    say('全镇通胀 10%，失业率下降证明招工更顺','Town inflation is 10% and lower unemployment proves hiring improved'),
    say('这单涨价未增量，回访中失业率下降但就业没增加','The order cost more at the same volume. Panel unemployment fell without job gains.'),unsure
   ],answer:2,
   reveal:[
    emily('我把「全镇」划掉了，还在失业率旁边补了就业人数和参与率。','I crossed out “townwide” and put employment and participation beside the unemployment rate.'),
    sarah('好。下次想写全镇产出，先找齐各行业的价格和数量。','Good. For a town output story, bring prices and quantities from across industries.')
   ],
   logic:say('每个结论都要说清样本和比较口径。同一笔名义增长可能来自不同的价格与数量变化，失业率也有多条变化路径。','Name the sample and what is held constant. The same nominal change can come from prices or quantities, and the unemployment rate can fall through different paths.')
  }
 ]
}
