# BigBenchGen 🤖 📈 📊 🔄 🚀 🙏

> **大 Bench 时代的万能公式 & 实时大 Bench 指数（BBI）**
>
> 🌐 **在线体验**: [https://insomniaaac.github.io/BigBenchGen/](https://insomniaaac.github.io/BigBenchGen/)  
> 💻 **开源仓库**: [https://github.com/insomniaaac/BigBenchGen](https://github.com/insomniaaac/BigBenchGen) · **100% 真开源（绝不 Coming Soon）**

---

各位老师、同学好，借贵 GitHub 分享一个我们开源的科研整活兼实用小工具 **`BigBenchGen`** 🤖

过去一年，大家可能都被同一个问题折磨过：为什么科研人已经能 **熬三个月大夜把顶会论文肝完**，却还不能 **在 30 秒内体面写完微信群、小红书、朋友圈和 X 的不同话术宣发稿**？

为此，我们用「大 Bench 时代万能公式」自己套了个娃，把科研宣发和学术通胀做成了零后端开源在线网页：

- 📦 **8 大赛道 × 24 套全篇有梗预设 × 8 大流派纯 Emoji 暗号**：覆盖 **具身/VLA、大模型/Agent、视觉世界模型、AI Infra、AI4Science、安全越狱、全双工语音、万物皆可 Bench**。每套预设从 `Dataset`、`Bench` 到 `Loop` 全部按梗贯通（帮导师拿外卖、截稿前压进 8 页、怒掰 Reviewer #2 审稿分、哄湿实验师弟合成……），并支持 **8 套学术摩尔斯电码流派**（`🤖📦📊🔄🚀🙏`、`🧠🛠️🔁📈🏆⏳`、`🎬🌍🧊⚡🍒🚧`、`🙇💡📊📎🥹🕯️` 等）一键切换与红笔逐行破译。
- 📊 **实时「BBI 大 Bench 指数（Big Bench Index）」主页面大盘**：基于 **434 篇公开样本**（100 篇 HF 热门论文 + 54 个论文 GitHub README + 280 篇 arXiv 八大赛道最新提交），按加权公式实时计算今日泡沫指数：
  `BBI = 0.35×$BENCH(造榜率) + 0.25×$SOON(量子开源率) + 0.20×$COLON(冒号起名率) + 0.20×$4PACK(四件套标配率)`
  打开网页即可**浏览器直连 Hugging Face 实时刷新今日 BBI**，零服务器、零 GitHub Actions。
- 🔄 **卡片内直接点【高亮词槽】改字 / 摇梗 + Reviewer #2 红笔盖章**：五大平台各自说原生人话（微信学术群「借贵群 + 小红包」 / X 推文串 / 小红书科研搭子种草体 / 朋友圈凌晨凡尔赛短体 / 纯 Emoji 暗号海报）；点击底部 `💻 GitHub` 还能当场验货仓库是不是空壳；支持直出**带可扫二维码的 2x Retina 高清海报 (PNG)**，真要发论文也能粘贴摘要一键生成满级 AI 改写咒语。

网页与全套代码 + 语料脚本已 **100% 开源**，欢迎点进去摇一篇顶会玩，也欢迎提 PR 把你所在领域的黑话塞进 [`data/templates.json`](./data/templates.json)！觉得好玩的话恳请顺手点个 **GitHub Star**，感谢支持 🙏

---

## ⚡ 30 秒部署到 GitHub Pages（无需 GitHub Actions）

本项目为 **零构建纯静态前端**：

1. 将代码推送到 `main` 分支。
2. 打开仓库 **Settings → Pages** → **Source** 选 **`Deploy from a branch`**。
3. Branch 选 **`main`** + **`/ (root)`** → 点击 **Save**，30 秒后生效。

## 🔄 如何手动刷新全量 8 赛道 BBI 快照？

网页端打开时会自动直连 Hugging Face 刷新今日 `$BENCH`、`$COLON` 与 BBI 综合分；如需同时刷新 54 个 GitHub README 的 `Coming Soon` 扫描与 8 大 arXiv 赛道分指：

```bash
python3 scripts/mine_corpus.py
git add data/live_stats.json && git commit -m "chore: refresh 8-track BBI stats" && git push
```

## 🛠️ 本地预览与贡献

```bash
python3 -m http.server 8765
# 打开 http://localhost:8765
```

欢迎参考 [`CONTRIBUTING.md`](./CONTRIBUTING.md) 提交 PR 扩充更多学科黑话、词槽与 Emoji 暗号流派！
