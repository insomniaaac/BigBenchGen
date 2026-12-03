# BigBenchGen 🤖 📦 📊 🔄 🚀 🙏

> **大 Bench 时代的万能公式 · 套公式就是快啊**
>
> 🌐 **Live Demo**: [https://insomniaaac.github.io/BigBenchGen/](https://insomniaaac.github.io/BigBenchGen/)  
> 📄 **arXiv**: `arXiv:2612.BENCHv1 [cs.HYPE]` | 💻 **Code**: 居然真有 `.js` 和 `.py` | 🤗 **Weights**: 近期 release™

---

各位老师同学好，借贵 GitHub 宣传一下我们最近的工作 **`BigBenchGen`** 🤖

过去一年，我们一直在思考一个问题：为什么现有的 **科研打工人** 已经能 **熬三个月大夜把顶会论文肝完**，却还不能 **在 30 秒内体面地群发完 38 个学术微信群、小红书和 X**？

我们发现，瓶颈主要来自三个方面：**词库不够、八股不统一、红笔没打通**。

为此，我们推出了 **`BigBenchGen`**，一个面向 **全赛道科研宣发与含饼量评估** 的统一框架：

- 📦 **词库不够，我们搞了个 `BigBench-Corpus`**：整合 **Hugging Face Daily Papers (100 篇)**、**公开论文 GitHub README (54 个仓库)** 与 **arXiv 四大赛道 (140 篇)** 真实统计——实测 **53.0%** 热门论文含 `Bench`、**33.3%** 仓库挂着 `Coming Soon`、**50.0%** 标配底部四件套、**68.0%** 采用冒号起名法。随着采样规模扩大，我们观察到了清晰的八股 Scaling 趋势。
- 📊 **界面不统一，我们搞了个 `BigBench-Studio`**：告别枯燥表单，在 **𝕏 推文 / 微信学术群 / 小红书 / 朋友圈凡尔赛 / 🔐 `🤖📦📊🔄🚀🙏` 纯暗号海报** 卡片正文内 **直接点击【高亮词槽】改字或单点摇梗**，支持纯前端零外链直出 **2x Retina 高清梗图 (PNG)**。
- 🔄 **闭环没打通，我们提出了 `Reviewer2-Loop`**：一键盖上 **Reviewer #2 红笔拒稿章**，把每一句 *「发现失败 → 主动求助 → 从接管中学习」* 实时翻译回 *「模型卡死了，博士生赶紧抄起手柄人工救场」*；点一下预览卡片底部的 `💻 GitHub`，还能当场验货仓库里到底有没有 `.py` 文件。

🚀 实验结果也超出了我们的预期：实测从打开网页到群发完学术群仅需 **12.4 秒**。一个有意思的发现是，点击顶部的 **「🤡 套娃宣发本网站」** 之后，模型依然能完成自我宣传，展现出初步的病毒式裂变能力。

这项工作只是一个起点。我们相信，**卡片内直接点词槽完形填空** 可能是走向通用学术宣发智能（Hype-AGI）的关键一步。

在线网页、语料采集脚本和全套前端代码都放下面了。**更多冷门学科黑话权重近期 release**，觉得有意思的话，辛苦大家点个 **GitHub Star**，感谢支持 🙏

📄 Paper (Coming Soon™) | 🌐 [Project Page](https://insomniaaac.github.io/BigBenchGen/) | 💻 [GitHub](https://github.com/insomniaaac/BigBenchGen) | 🤗 HF Papers

---

## ⚡ 30 秒上线 GitHub Pages（无需 GitHub Actions）

本项目采用 **零构建纯静态架构**，不依赖任何第三方打包器或 GitHub Actions：

1. 将代码推送到仓库 `main` 分支根目录。
2. 打开 GitHub 仓库 **Settings → Pages**。
3. 在 **Build and deployment → Source** 选择 **`Deploy from a branch`**。
4. Branch 选择 **`main`** + **`/ (root)`**，点击 **Save**。
5. 等待约 30 秒即可访问 `https://<你的用户名>.github.io/BigBenchGen/`！

## 🔄 语料统计怎么更新？（双通道，零服务器成本）

1. **网页端实时直连**：页面内置 `🔄 同步今日 HF` 按钮，访客在浏览器内直接通过 CORS 拉取最新 100 篇 Hugging Face Daily Papers 实时重算 `Bench` 浓度与冒号起名率。
2. **本地一键重采全量快照**（HF + GitHub README `Coming Soon` 扫描 + arXiv 四赛道）：
   ```bash
   python3 scripts/mine_corpus.py
   git add data/live_stats.json && git commit -m "chore: refresh live big-bench stats" && git push
   ```

## 🛠️ 本地预览

```bash
python3 -m http.server 8765
# 浏览器打开 http://localhost:8765
```

## 🤝 贡献你所在领域的专属黑话

CV、NLP、具身、Sys、AI4Science、生信、金融量化……欢迎直接修改 [`data/templates.json`](./data/templates.json) 提 PR，补充你所在方向最痛的 `【词槽烂梗】` 和 `Reviewer #2 红笔人话翻译`！详见 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。
