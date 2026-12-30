[![EconLab · Explore Willow Creek through six fields and 58 interactive economics labs](docs/images/banner.png)](https://econlab-42p.pages.dev/)

<p align="center">
  <strong><a href="https://econlab-42p.pages.dev/">Explore EconLab</a></strong>　·　
  <a href="https://econlab-42p.pages.dev/#/micro/micro-strategy/game">Try the breakfast challenge</a>　·　
  <a href="README.md">中文</a>
</p>

# Learn economics in a small town

You and Maya sell the same breakfast. Each evening, you decide how many portions to prepare without seeing the other shop’s order. The more you make between you, the less each portion sells for. **If you would both earn more by cutting back, why might one of you still make five extra portions?**

EconLab is a bilingual collection of economics simulations. Make a prediction, put your reasoning into words, and test it by changing one thing at a time. All lessons, calculations and practice questions work without an account or an API key. Use the language menu in the top right to switch from 中文 to English.

## Try a lesson on Cournot competition

| [1 · Run the shop](https://econlab-42p.pages.dev/#/micro/micro-strategy/game) | [2 · Change one order](https://econlab-42p.pages.dev/#/micro/micro-strategy/lab) |
| --- | --- |
| [![George receives his morning assignment](docs/images/story-en.png)](https://econlab-42p.pages.dev/#/micro/micro-strategy/game) | [![Best responses and shop profits in the quantity competition lab](docs/images/duopoly-en.png)](https://econlab-42p.pages.dev/#/micro/micro-strategy/lab) |
| Hear both shopkeepers’ plans. What evidence would tell you whether either shop wants to change its order? Write down your prediction before Maya responds. | Select **Max joint profit**. Keep Maya at 15 portions and increase George’s order from 15 to 20. Which shop gains? How does their combined profit change? |

<details>
<summary><strong>Compare your prediction with the numbers</strong></summary>

At 15 portions each, the price is 80 and the unit cost is 20. Both shops earn 900. When George alone makes five more portions, the price falls to 70.

| Orders | George’s profit | Maya’s profit | Combined profit |
| --- | ---: | ---: | ---: |
| 15 each | 900 | 900 | 1,800 |
| George 20, Maya 15 | 1,000 | 750 | 1,750 |

George gains 100 while Maya loses 150. The plan that maximizes their combined profit still gives George a reason to change his own order. Select **Mutual best replies** and see whether either shop can gain by changing its order alone.

</details>

**[3 · Apply the idea to a new market →](https://econlab-42p.pages.dev/#/micro/micro-strategy/quiz)** Two water suppliers choose quantities at the same time. If one supplies more water, what should the other hold fixed when looking for its best response?

## Pick a question

| Field | Labs | Story | Experiment |
| --- | ---: | --- | --- |
| Microeconomics | 10 | [Why did tomato prices rise?](https://econlab-42p.pages.dev/#/micro/micro-market/game) | [Supply and demand](https://econlab-42p.pages.dev/#/micro/micro-market/lab) |
| Macroeconomics | 12 | [Will more equipment raise growth forever?](https://econlab-42p.pages.dev/#/macro/solow/game) | [Solow growth](https://econlab-42p.pages.dev/#/macro/solow/lab) |
| Money and banking | 10 | [What if payment arrives two years later?](https://econlab-42p.pages.dev/#/money/money-bonds/game) | [Present value](https://econlab-42p.pages.dev/#/money/money-bonds/lab) |
| International finance | 11 | [Can goods be exported before money crosses a border?](https://econlab-42p.pages.dev/#/international/intl-13/game) | [Balance of payments](https://econlab-42p.pages.dev/#/international/intl-13/lab) |
| Corporate finance | 7 | [Who should sign the repair contract?](https://econlab-42p.pages.dev/#/corporate/corp-forms/game) | [Business structures](https://econlab-42p.pages.dev/#/corporate/corp-forms/lab) |
| Investments and asset pricing | 8 | [Can you budget for tuition using an average return?](https://econlab-42p.pages.dev/#/investment/invest-risk/game) | [Risk and return](https://econlab-42p.pages.dev/#/investment/invest-risk/lab) |

## In the classroom

Share a story before class and ask students for a one-sentence prediction. During class, project the interactive lab and compare two groups’ choices. After class, assign a new scenario and ask students which part of their original reasoning they would revise.

**Optional AI tutor** — The browser sends questions and relevant lesson data directly to the selected provider using a personal key. Requests may incur charges. Avoid sharing sensitive information or shared keys. [Details in Chinese](docs/guide.md#个人-ai-助教)

## Run locally

Use Node.js 22 or 24. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

[Course catalog](src/catalog.js) · [Learning objectives](src/ai/objectives.js) · [Build and test guide in Chinese](docs/guide.md)

## Credits

The online experience features art from [LimeZu](https://limezu.itch.io/) (Modern Exteriors and Modern Interiors), [Kenney](https://kenney.nl/) (Tiny Town), and original EconLab artwork. The interface uses [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font). Third-party artwork and fonts retain their respective licenses. Screenshots illustrate the learning experience and do not grant permission to extract or redistribute individual assets.
