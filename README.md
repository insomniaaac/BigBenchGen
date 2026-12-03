# BigBenchGen 🤖 📦 📊 🔄 🚀 🙏

> **大 Bench 时代的万能公式 & 实时 BBI 大 Bench 指数**
>
> 🌐 **在线开摇**: [https://insomniaaac.github.io/BigBenchGen/](https://insomniaaac.github.io/BigBenchGen/)  
> 💻 **开源仓库**: [https://github.com/insomniaaac/BigBenchGen](https://github.com/insomniaaac/BigBenchGen) · **100% 真开源（仓库里真的不止一张 `teaser.gif`）**

---

各位老师、同学好，借贵 GitHub 宝地宣传一下我们刚开源的科研整活兼救急小工具 **`BigBenchGen`** 🤖

过去一年，大家大概率都被同一个魔幻现实折磨过：为什么科研人已经能 **熬三个月大夜把顶会论文肝完**，却还不能 **在 30 秒内切出微信群、X、小红书和朋友圈四套画风的宣发稿**？

我们发现瓶颈依旧逃不过老三样——梗库不够野、学术通胀没量化、黑话没人翻人话。干脆用「大 Bench 时代万能公式」自己套了个娃：

- 📦 **8 赛道 × 24 套全篇贯通的离谱顶会 + 8 套纯 Emoji 学术暗号**：覆盖 **具身/VLA、大模型/Agent、视觉世界模型、AI Infra、AI4Science、安全越狱、全双工语音、万物皆可 Bench**。每篇从 `Dataset`、`Bench` 到 `Loop` 严丝合缝（帮导师南门拿猪脚饭、截稿前 5 分钟压进 8 页 Overleaf、Rebuttal 怒掰 Reviewer #2 的 3 分、哄湿实验师弟合成不沉淀分子、百米级校园骑车淋雨预报……），并内置 **8 套纯 Emoji 摩斯密码流派**（`🤖📦📊🔄🚀🙏`、`🧠🛠️🔁📈🏆⏳`、`🎬🌍🧊⚡🍒🚧`、`🙇💡📊📎🥹🕯️` 等）一键切换与红笔逐行破译。
- 📊 **既然学术界最爱造新指标，我们反手造了个实时「BBI 大 Bench 指数（Big Bench Index）」**：基于 **434 篇公开样本**（100 篇 Hugging Face Daily Papers + 54 个论文 GitHub README + 280 篇 arXiv 八大赛道最新提交），量化造榜率、README 挂 `Coming Soon` 画饼率与冒号起名率：
  `BBI = 0.35×$BENCH(造榜率) + 0.25×$SOON(量子开源率) + 0.20×$COLON(冒号起名率) + 0.20×$4PACK(四件套标配率)`
  打开网页即**浏览器直连 Hugging Face 实时刷新今日 BBI**，零服务器、零定时任务。
- 🔄 **点词槽摇梗 + Reviewer #2 红笔盖章 + 假 GitHub 验货彩蛋**：直接戳高仿卡片里的【高亮词槽】改字或单点摇梗，一页切完微信学术群 / X 推文串 / 小红书科研搭子体 / 朋友圈凌晨短体 / 纯 Emoji 暗号海报；一键开启 **🖊️ Reviewer #2 红笔批注**，右上角盖拒稿红章、逐行把黑话翻译回实验室大实话；随手点一下顶会卡片底部的 `💻 GitHub` 按钮还能当场验货仓库是不是空壳！支持直出**带可扫二维码的 2x Retina 高清梗图 (PNG)**，真要发正经论文也能粘贴摘要一键复制满级 AI 改写咒语。

实测憋稿耗时从 **2 小时** 压缩到 **15 秒**。全套前端、语料和爬虫脚本已 **100% 真开源**，欢迎点进去摇一篇属于你们实验室的顶会，也欢迎提 PR 把你所在方向的祖传黑话塞进 [`scripts/build_templates.py`](./scripts/build_templates.py)！觉得好玩的话恳请顺手点个 **GitHub Star** ⭐️🙏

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

修改预设 / 词槽 / 暗号流派后，运行 `python3 scripts/build_templates.py` 重新生成 [`data/templates.json`](./data/templates.json)（会自动保留 31×31 矢量二维码矩阵）。欢迎参考 [`CONTRIBUTING.md`](./CONTRIBUTING.md) 提 PR！
