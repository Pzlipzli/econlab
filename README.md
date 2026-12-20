# EconLab

经济学互动学习网站。此仓库维护 Cloudflare Pages 纯静态版，覆盖六个领域的 58 个工作台，包含小镇、剧情、练习和中英文界面。每个浏览器首次进入任一工作台会自动播放一次引导，之后可从设置中重新打开。

## 本地运行

使用 Node.js 22 或 24，在仓库根目录执行以下命令。

```sh
npm ci
npm test
npm run build
npm run preview
```

## Cloudflare Pages

选择私有仓库 Pzlipzli/econlab，生产分支为 main，根目录保持默认，构建命令为 npm run build，输出目录为 dist。使用 Cloudflare 分配的 pages.dev 地址和托管 HTTPS 证书。启用 Git 集成后，推送到 main 会触发生产部署。

只发布 dist 目录。server 目录保留给测试使用。公开版不部署账号系统、模型代理或校内接口。不要向仓库提交密钥、.env 或校内配置。

## 个人 AI 助教

从「设置 → AI 助教」选择 DeepSeek、OpenAI、Anthropic、Google Gemini、通义千问（百炼北京）或 OpenRouter。可以编辑模型 ID。OpenRouter 使用其目录中的厂商/模型 ID 和 OpenRouter 密钥。所有地区使用相同菜单。网络、账户、地区政策、浏览器跨域权限和模型可用性由相应服务商及实际环境决定。

选择「在本页使用」只在当前页面内存中配置个人密钥。刷新、离开页面或断开连接后清除。浏览器插件及本机调试工具可能读取密钥，请只在可信设备上使用低额度个人密钥。不要使用学校或团队共享密钥。

点击「测试连接」会发送固定短请求，点击「发送」会提交问题、当前实验或已揭晓的预测数据以及至多两轮近期对话。两者均可能计费。请求由浏览器直接发往所选服务商，OpenRouter 会再交给下游供应商。EconLab 不持久化对话或密钥，不自动切换服务商。服务商的数据留存以其协议和账户设置为准。所有课程、计算与判分都可独立使用。

直连接口见 src/ai/client.js。新增接口时同步修改 public/_headers 中的连接白名单。

## 发布检查

打开首页，进入第一个工作台，跳过引导，再切换到其他工作台。确认引导不会重复弹出，并可从设置重新打开。检查剧情、练习、手机布局、控制台和网络请求。确认页面没有向本站的 /api/ 发送请求。未手动测试或发送提问前，不应有模型请求。切换提供商后检查密钥输入框已清空。

## 界面与字体

小镇的配色、按钮、弹窗和排版在 `src/willow.css`。标题、菜单和剧情使用 [Fusion Pixel 12px Proportional 简体中文](https://github.com/TakWolf/fusion-pixel-font/releases/tag/2026.11.10)，同一字体包含英文。字体原文件及各来源的授权文件随站点放在 `public/fonts/fusion-pixel/`。正文、账本和图表使用同一像素字体，理论推导正文保留系统字体，公式由 KaTeX 排版。

地图的地点列表与地图本身都从 `townPlaces` 生成。建筑外观通过 `exteriorImage` 读取。
