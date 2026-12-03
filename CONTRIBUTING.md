# 贡献指南 · 把你领域的宣发八股加进来 🛠️

所有赛道皮肤、单点摇梗词槽池、预设顶会配方和 Reviewer #2 红笔批注都在单个 JSON 文件里：**[`data/templates.json`](./data/templates.json)**。无需装任何依赖，改完 JSON 刷新网页立刻生效！

## 最受欢迎的 3 类 PR

1. **往 `slotPools` 加单点摇梗词条**
   - `can_do`（现有模型已经能做什么鸡肋小事）
   - `cant_do`（换个什么真实环境立马原地去世）
   - `surprise_obj`（主页视频里精挑细选的离谱测试物体/场景）
   - `module`（听起来极度高大上的即插即用模块名）

2. **往 `randomPresets` 加整套顶会奇葩预设**
   - 照着现有条目复制一段 JSON，填好中英文即可自动出现在首页顶部的胶囊栏与 `🎲 摇一篇顶会` 随机池里。

3. **新增科研赛道皮肤（`tracks`）**
   - 比如 `sys`（AI Infra / 算子炼丹）、`bio`（AI4Science / 干湿闭环）、`sec`（安全越狱攻防）等，补齐一套 `Dataset / Bench / Loop` 话术即可自动出现在右侧「炼丹炉配方旋钮」中！

## 本地校验 JSON 格式

提交前跑一行命令确认 JSON 语法无误：

```bash
python3 -m json.tool data/templates.json > /dev/null && echo "OK!"
```
