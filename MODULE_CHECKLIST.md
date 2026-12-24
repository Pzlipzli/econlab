# Econ Town 模块升级清单

按站点目录统计 58 章。已改造 14 章，其中古诺和索洛为原有示范章，本轮新增 12 章。勾选表示已接入新版教学流程，其余 44 章沿用原版。

| 领域 | 本轮新增 | 累计完成 | 待改 |
|---|---:|---:|---:|
| 微观经济学 | 9 | 10 | 0 |
| 宏观经济学 | 3 | 4 | 8 |
| 货币银行学 | 0 | 0 | 10 |
| 国际金融 | 0 | 0 | 11 |
| 公司金融 | 0 | 0 | 7 |
| 投资与资产定价 | 0 | 0 | 8 |
| 合计 | 12 | 14 | 44 |

## 本轮交付

- [x] 微观 9 章、宏观 3 章共 56 个场景，保留原有地点、先后顺序和支付。预测弹窗只给背景和选项，提交前可改选并写理由，剧情给出证据后回看。AI 解读由学生主动调用。
- [x] 新增 28 张实验对照表，每张有共同起点和三组对照。改滑条可加入自己的方案。点击表头返回主图，情形之间不会累积。故事入口保留本幕结论，独立入口不显示它。
- [x] 60 道中英单选练习中，37 道重写，23 道保留原题意。各选项独立反馈。交卷后选题号，再点复习可返回相应实验。复习入口使用教学模型的参数，迁移题有自己的数值。
- [x] 两个原示范章、独立研究用前后测、实验方案保持原有内容。

## 教学对齐

参考 Pindyck 与 Rubinfeld《Microeconomics》Global Edition 第 9 版。下表页码为 PDF 从 1 开始计数的章末练习入口，用于定位训练方向。剧情、参数与迁移情境为教学设计。工作台试算不写入小镇账本。

| 模块 | 章与练习入口 | 剧情里要判断的事 | 工作台核对 | 典型误解和迁移题 |
|---|---|---|---|---|
| 供需与弹性 | 2，p.86 | 番茄涨价能否证明需求增加 | 两次价格都为 12，成交量分别为 40 和 20。再让两条曲线同移 | 只凭价格找原因。Q3 渡轮票款，Q5 渔获与游客 |
| 消费选择 | 3、4，pp.130、167 | 补足餐费会买回原组合吗 | 先看预算线旋转，再比较原点、补偿点与实际最优点 | 能买等于愿意买。Q1 交通月票，Q4 补助买书 |
| 生产与成本 | 6、7，pp.237、282 | 新增烘焙人员与换烤箱有什么区别 | 固定设备看新增产量，固定产量看两种要素的替换 | 把边际递减当总量下降。Q1 车间，Q4 诊所 |
| 竞争与政策 | 8、9，pp.327、365 | 亏损时是否值得采收，下季是否续租 | 接单与停产的损益差，税楔和最低价约束下的实际成交 | 固定费用都无法避免。Q3 冷库，Q5 影院可退租金 |
| 定价 | 10、11，pp.411、451 | 少接单能否多赚钱，办会员后如何决策 | 边际收益与边际成本确定数量，需求给价格。换使用频率比较总账单 | 把新增销量的票款当新增总收入。Q3 订阅，Q5 展馆 |
| 劳动 | 14，p.572 | 工坊愿意雇多久，工人愿意来多久 | 对照每小时贡献与工时上限，市场层面比较同工资不同就业 | 雇主需求等于实际工时。Q4 市场冲击，Q5 配送站 |
| 风险与信息 | 5、17，pp.207、674 | 高于平均损失的保费是否合理，保障如何影响维护 | 比较风险中性、风险厌恶和确定损失，再调自付比例 | 把逆向选择与道德风险混同。Q4 防盗锁，Q5 相机合同 |
| 外部性与公共品 | 18，p.713 | 收费能否消除损害，认捐不足能否否定项目 | 分开比较有效量、实际损害、公共收益与筹资差额 | 重复算收费或忽略未付款者。Q4 染料，Q5 防洪警报 |
| 交换与效率 | 16、19，pp.644、736 | 换房是否双赢，联动价格与拆分报价怎样影响判断 | 分别读两人的效用，切换市场联动强度和收费拆分 | 有效就都愿意接受。Q2 车位，Q3 资源交换，Q5 机票 |

参考 Mankiw《Macroeconomics》第 8 版。下表为书页和章末题号。练习改用独立情境，选项反馈与复习入口对应同一模型。

| 模块 | 章与练习入口 | 剧情里要判断的事 | 工作台核对 | 典型误解和迁移题 |
|---|---|---|---|---|
| 经济数据 | 2，pp.42–43，复习题 3、应用题 2、4、6 | 报社能否用营业额和失业率证明全镇增产、就业改善 | 名义产出都为 680，实际产出分别为 480 和 560。比较五人退出求职和五人入职 | 混淆当期销售与生产、消费与本地产出。Q1 清库存，Q4 出口设备，Q5 追踪调查 |
| 国民收入 | 3，pp.79–80，题 3、8、10、11 | 收到更多订单是否就能多生产，同样的利率上升是否意味着投资减少 | 比较投入和技术，分别改购买、税收与投资意愿。利率都从 5% 升到 10%，投资分别为 120 和 220 | 混淆供给限制和资金用途。Q1 物流园，Q5 闲置设备 |
| 失业 | 7，pp.201–202，题 3–5 | 名册人数没变是否意味着没人换工作，改善匹配何时生效 | 比较入职与离职各 18 人和各 36 人。找工率升到 38% 时，首月失业 80 人，长期趋向 50 人 | 把当月当成稳态，用工资下限代替实际工资。Q4 服务业岗位，Q5 失业时长 |

## 验证记录

- [x] 在本地打包版本逐幕跑完本轮 12 章的中英文流程。逐幕检查改选、填写理由和回看，在最后一幕验证工作台跳转。
- [x] 用桌面 Chrome 检查 28 个实验的 112 组预设、表格选列返回、60 道题的答题与反馈、复习跳转。用自动化测试校验模型数值、合法范围、时间地点和实际付款金额。
- [x] `npm test` 通过 338 项测试，`npm run build` 构建成功。主包仍有 Vite 体积提示。
- [x] 线上逐章检查本轮 12 章的剧情、对照表切换和练习入口。在 390 × 844 浏览器窗口额外抽查供需、经济数据和失业的答题、交卷、回看与复习。窄屏比较表可左右滑动。
- [ ] 英文全部场景人工校读、窄屏真机走查、真实 AI 服务调用与学生试学。自动化通过不代表教学效果已得到验证。

## 逐章状态

下列链接使用现有站点的剧情入口。下一批优先继续宏观的技术进步、经济波动和 IS–LM，同一章的工作台和练习可从阶段菜单进入。

### 微观经济学（10/10）

- [x] [番茄为什么涨价？](https://econlab-42p.pages.dev/#/micro/micro-market/game) · `micro-market`
- [x] [这周的餐费够吗？](https://econlab-42p.pages.dev/#/micro/micro-choice/game) · `micro-choice`
- [x] [再请一个人烤面包？](https://econlab-42p.pages.dev/#/micro/micro-production/game) · `micro-production`
- [x] [亏钱的订单还接吗？](https://econlab-42p.pages.dev/#/micro/micro-competition/game) · `micro-competition`
- [x] [少接几单会更赚钱吗？](https://econlab-42p.pages.dev/#/micro/micro-pricing/game) · `micro-pricing`
- [x] [明早做多少份早餐？](https://econlab-42p.pages.dev/#/micro/micro-strategy/game) · `micro-strategy` · 原示范章
- [x] [第四小时也要排吗？](https://econlab-42p.pages.dev/#/micro/micro-work/game) · `micro-work`
- [x] [这台旧设备值得保吗？](https://econlab-42p.pages.dev/#/micro/micro-risk/game) · `micro-risk`
- [x] [夜间施工要做多少？](https://econlab-42p.pages.dev/#/micro/micro-public/game) · `micro-public`
- [x] [房子没变多，能双赢吗？](https://econlab-42p.pages.dev/#/micro/micro-allocation/game) · `micro-allocation`

### 宏观经济学（4/12）

- [x] [多收了钱，生意更好了吗？](https://econlab-42p.pages.dev/#/macro/data/game) · `data`
- [x] [再接三十份早餐？](https://econlab-42p.pages.dev/#/macro/income/game) · `income`
- [x] [有空缺，为什么还找不到人？](https://econlab-42p.pages.dev/#/macro/labor/game) · `labor`
- [x] [多买设备，增长会一直更快吗？](https://econlab-42p.pages.dev/#/macro/solow/game) · `solow` · 原示范章
- [ ] [还是那台烤箱，怎样少返工？](https://econlab-42p.pages.dev/#/macro/technology/game) · `technology`
- [ ] [明天还烤这么多吗？](https://econlab-42p.pages.dev/#/macro/fluctuations/game) · `fluctuations`
- [ ] [Alice的第一笔经营贷款](https://econlab-42p.pages.dev/#/macro/islm/game) · `islm`
- [ ] [签合同时，我们知道什么？](https://econlab-42p.pages.dev/#/macro/inflation/game) · `inflation`
- [ ] [利率公布之后，订单动了吗？](https://econlab-42p.pages.dev/#/macro/dynamics/game) · `dynamics`
- [ ] [工资到账，课程今天报名吗？](https://econlab-42p.pages.dev/#/macro/consumption/game) · `consumption`
- [ ] [设备到了，采购才算完成](https://econlab-42p.pages.dev/#/macro/investment/game) · `investment`
- [ ] [开会那天，消息变了](https://econlab-42p.pages.dev/#/macro/stabilization/game) · `stabilization`

### 货币银行学（0/10）

- [ ] [先弄清顾客手里拿的是什么](https://econlab-42p.pages.dev/#/money/money-system/game) · `money-system`
- [ ] [明年收回的钱，今天值多少](https://econlab-42p.pages.dev/#/money/money-bonds/game) · `money-bonds`
- [ ] [续贷为什么突然贵了](https://econlab-42p.pages.dev/#/money/money-rates/game) · `money-rates`
- [ ] [先把缺少的材料列出来](https://econlab-42p.pages.dev/#/money/money-intermediation/game) · `money-intermediation`
- [ ] [先查今天能否支付](https://econlab-42p.pages.dev/#/money/money-management/game) · `money-management`
- [ ] [检查先核对分母](https://econlab-42p.pages.dev/#/money/money-regulation/game) · `money-regulation`
- [ ] [房租扣款前先留足余额](https://econlab-42p.pages.dev/#/money/money-demand/game) · `money-demand`
- [ ] [这件事该送到哪个窗口](https://econlab-42p.pages.dev/#/money/money-central-bank/game) · `money-central-bank`
- [ ] [贷款到账，没有搬走另一位储户的钱](https://econlab-42p.pages.dev/#/money/money-creation/game) · `money-creation`
- [ ] [目标和操作工具分开记录](https://econlab-42p.pages.dev/#/money/money-policy/game) · `money-policy`

### 国际金融（0/11）

- [ ] [先验收，再记出口](https://econlab-42p.pages.dev/#/international/intl-13/game) · `intl-13`
- [ ] [先确认报价的方向](https://econlab-42p.pages.dev/#/international/intl-14/game) · `intl-14`
- [ ] [先保存公告前的条件](https://econlab-42p.pages.dev/#/international/intl-15/game) · `intl-15`
- [ ] [先比较相同规格](https://econlab-42p.pages.dev/#/international/intl-16/game) · `intl-16`
- [ ] [同一张政策比较表](https://econlab-42p.pages.dev/#/international/mf/game) · `mf`
- [ ] [订单减少后先改计划](https://econlab-42p.pages.dev/#/international/intl-17/game) · `intl-17`
- [ ] [买入外汇的对应科目](https://econlab-42p.pages.dev/#/international/intl-18/game) · `intl-18`
- [ ] [把三项目标同时写出来](https://econlab-42p.pages.dev/#/international/intl-19/game) · `intl-19`
- [ ] [每天换汇的麻烦](https://econlab-42p.pages.dev/#/international/intl-20/game) · `intl-20`
- [ ] [外国资金为什么愿意进来](https://econlab-42p.pages.dev/#/international/intl-21/game) · `intl-21`
- [ ] [低外币利率背后的币种风险](https://econlab-42p.pages.dev/#/international/intl-22/game) · `intl-22`

### 公司金融（0/7）

- [ ] [订单多了，谁来承担风险？](https://econlab-42p.pages.dev/#/corporate/corp-forms/game) · `corp-forms`
- [ ] [开工前先拍一张账本快照](https://econlab-42p.pages.dev/#/corporate/corp-statements/game) · `corp-statements`
- [ ] [设备报价到了，先看业务风险](https://econlab-42p.pages.dev/#/corporate/corp-12/game) · `corp-12`
- [ ] [同一项业务，两份融资方案](https://econlab-42p.pages.dev/#/corporate/corp-15/game) · `corp-15`
- [ ] [节税之外，还有断供的代价](https://econlab-42p.pages.dev/#/corporate/corp-16/game) · `corp-16`
- [ ] [先把经营价值与融资副作用分开](https://econlab-42p.pages.dev/#/corporate/corp-17/game) · `corp-17`
- [ ] [有利润，不代表都能马上分走](https://econlab-42p.pages.dev/#/corporate/corp-18/game) · `corp-18`

### 投资与资产定价（0/8）

- [ ] [先把个人钱和店铺钱分开](https://econlab-42p.pages.dev/#/investment/invest-assets/game) · `invest-assets`
- [ ] [钱什么时候要用](https://econlab-42p.pages.dev/#/investment/invest-risk/game) · `invest-risk`
- [ ] [先问高回报对应什么风险](https://econlab-42p.pages.dev/#/investment/invest-pricing/game) · `invest-pricing`
- [ ] [先找出消息什么时候公开](https://econlab-42p.pages.dev/#/investment/invest-emh/game) · `invest-emh`
- [ ] [先听清不愿卖的理由](https://econlab-42p.pages.dev/#/investment/invest-behavior/game) · `invest-behavior`
- [ ] [先问比什么高](https://econlab-42p.pages.dev/#/investment/invest-evidence/game) · `invest-evidence`
- [ ] [票息没有变，为什么报价变了](https://econlab-42p.pages.dev/#/investment/invest-bonds/game) · `invest-bonds`
- [ ] [先弄清买的是未来什么](https://econlab-42p.pages.dev/#/investment/invest-equity/game) · `invest-equity`
