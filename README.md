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

只发布 dist 目录。server 目录保留给测试使用，公开版本未启用模型服务、账号、API 密钥输入或校内网络接口。不要向仓库提交密钥、.env 或校内配置。校内服务器和原始编辑项目单独维护。

## 发布检查

打开首页，进入第一个工作台，跳过引导，再切换到其他工作台。确认引导不会重复弹出，并可从设置重新打开。检查剧情、练习、手机布局、控制台和网络请求。确认页面未请求 /api/ 下的接口。
