[![EconLab · 在 Willow Creek 小镇里体验经济学。六个领域，58 个交互工作台，中英文双语。](docs/images/banner.png)](https://econlab-42p.pages.dev/)

<p align="center">
  <strong><a href="https://econlab-42p.pages.dev/">在线体验 EconLab</a></strong>　·　
  <a href="https://econlab-42p.pages.dev/#/micro/micro-strategy/game">开始第一段剧情</a>　·　
  <a href="README.en.md">English</a>
</p>

# 在小镇里做一次经济学实验

明早，两家店要卖同款早餐。你和隔壁的 Maya 都知道，备货越多，市场售价越低。今晚交单时，谁也看不到对方写了什么。**如果两家都能从减产中多赚一笔，为什么还会有人偷偷多做五份？**

EconLab 是一个中英双语的经济学互动学习网站。你可以扮演店主、借款人或投资者，先写下判断，再用图表和数字检验自己的理由。打开浏览器即可开始，全部课程和练习都无需注册或填写 API 密钥。

## 先试一堂课 · 古诺竞争

| [① 接下店主的工作](https://econlab-42p.pages.dev/#/micro/micro-strategy/game) | [② 改一张备货单](https://econlab-42p.pages.dev/#/micro/micro-strategy/lab) |
| --- | --- |
| [![George 接到早餐备货任务](docs/images/story.png)](https://econlab-42p.pages.dev/#/micro/micro-strategy/game) | [![古诺工作台展示两家店的最佳反应曲线与利润](docs/images/duopoly.png)](https://econlab-42p.pages.dev/#/micro/micro-strategy/lab) |
| 听完两位店主的计划，选出还缺哪条证据。把你的理由写下来，再看 Maya 如何回应。 | 选择「合计利润最高」，让两家各做 15 份。固定 Maya 的数量，把 George 的备货量调到 20 份。谁多赚了？谁少赚了？ |

<details>
<summary><strong>做完再看 · 为什么两家合计少赚了，George 却想多做？</strong></summary>

各做 15 份时，单价是 80 元，每份成本 20 元，两家各赚 900 元。George 多做 5 份后，单价降到 70 元。

| 备货方案 | George 利润 | Maya 利润 | 两家合计 |
| --- | ---: | ---: | ---: |
| 各做 15 份 | 900 元 | 900 元 | 1,800 元 |
| George 做 20 份，Maya 做 15 份 | 1,000 元 | 750 元 | 1,750 元 |

George 多赚 100 元，Maya 少赚 150 元。合计利润最高的方案，仍可能给一家店留下单独改变数量的动机。点击「互为最佳反应」，再试着让其中一家单独改量，看看还能不能多赚。

</details>

**[③ 换个场景检验理解 →](https://econlab-42p.pages.dev/#/micro/micro-strategy/quiz)**　两家水厂同时报产量。如果对手多供了水，要找出自己的最佳反应，应该固定什么，又该比较什么？

## 六个领域，58 个工作台

每个问题都可以直接进入。想先看模型，也可以跳过剧情，直接在工作台里调整参数。

| 领域 | 工作台 | 从一个问题开始 | 直接做实验 |
| --- | ---: | --- | --- |
| 微观经济学 | 10 | [番茄为什么涨价？](https://econlab-42p.pages.dev/#/micro/micro-market/game) | [供给与需求](https://econlab-42p.pages.dev/#/micro/micro-market/lab) |
| 宏观经济学 | 12 | [多买设备，增长会一直更快吗？](https://econlab-42p.pages.dev/#/macro/solow/game) | [索洛增长模型](https://econlab-42p.pages.dev/#/macro/solow/lab) |
| 货币银行学 | 10 | [晚收两年，还值这个价吗？](https://econlab-42p.pages.dev/#/money/money-bonds/game) | [贴现与现值](https://econlab-42p.pages.dev/#/money/money-bonds/lab) |
| 国际金融 | 11 | [钱没跨境，货算出口吗？](https://econlab-42p.pages.dev/#/international/intl-13/game) | [国际收支](https://econlab-42p.pages.dev/#/international/intl-13/lab) |
| 公司金融 | 7 | [维修合同该由谁签？](https://econlab-42p.pages.dev/#/corporate/corp-forms/game) | [企业组织形式](https://econlab-42p.pages.dev/#/corporate/corp-forms/lab) |
| 投资与资产定价 | 8 | [学费能按平均数来安排吗？](https://econlab-42p.pages.dev/#/investment/invest-risk/game) | [风险与收益](https://econlab-42p.pages.dev/#/investment/invest-risk/lab) |

## 带进课堂

- **课前**　把一条剧情链接发给学生，请每人写一句预测和理由。
- **课中**　投屏打开工作台，让两组同学各改变一个条件，比较结果。首次打开有引导，之后可从「设置 → 引导」重看。
- **课后**　让学生做一道新情境练习，再回到最初的预测，说说哪一步判断变了。

界面右上角可以切换中英文。**AI 助教可选**，启用时使用个人密钥，由浏览器向所选服务商发送问题和相关教学数据，可能产生费用。请勿输入个人敏感信息或共享密钥。[查看发送范围与隐私说明](docs/guide.md#个人-ai-助教)

## 本地运行

使用 Node.js 22 或 24，在仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

[运行、测试与部署](docs/guide.md) · [课程目录](src/catalog.js) · [教学目标](src/ai/objectives.js)

## 美术与字体

像素场景使用 [LimeZu](https://limezu.itch.io/) 的 Modern Exteriors 与 Modern Interiors、[Kenney](https://kenney.nl/) 的 Tiny Town 以及项目自制美术。界面使用 [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font)。第三方素材遵循各自授权，截图用于展示教学场景。仓库公开不代表授予独立提取或再分发这些素材的权利。
