<p align="center"><a href="README.md">English</a> · <b>简体中文</b></p>

<p align="center">
  <a href="https://hyfine.github.io/jepa-horizon/">
    <img src="assets/mark.svg" width="80" height="80" alt="JEPA Horizon emblem">
  </a>
</p>

<h1 align="center">JEPA Horizon · 联合嵌入预测架构与世界模型全景观测台</h1>

<!-- AUTO:BADGES:START -->
<p align="center">
  <a href="https://github.com/hyfine/jepa-horizon/actions/workflows/validate.yml"><img src="https://github.com/hyfine/jepa-horizon/actions/workflows/validate.yml/badge.svg" alt="Validate CI"></a>
  <img src="https://img.shields.io/badge/snapshot-2026--12--16-0891b2?style=flat" alt="Snapshot 2026-12-16">
  <img src="https://img.shields.io/badge/papers-150_verified-1e40af?style=flat" alt="150 papers">
  <img src="https://img.shields.io/badge/open_repos-66-047857?style=flat" alt="66 open repos">
  <img src="https://img.shields.io/badge/families-15-7c3aed?style=flat" alt="15 families">
  <img src="https://img.shields.io/badge/must--read-10_landmarks-d97706?style=flat" alt="10 landmarks">
  <img src="https://img.shields.io/badge/license-MIT_%2F_CC_BY_4.0-475569?style=flat" alt="开源协议 MIT / CC BY 4.0">
</p>
<!-- AUTO:BADGES:END -->

<p align="center">
  <strong>在表示空间预测，主动丢弃不可预测的像素噪声，在潜空间中规划世界。</strong><br>
  <em>面向 JEPA（Joint Embedding Predictive Architecture）与潜世界模型的循证双语全景图谱与交互式观测台（1993–2026）。</em>
</p>

<p align="center">
  <a href="https://hyfine.github.io/jepa-horizon/"><strong>打开交互式观测台 →</strong></a> ·
  <a href="https://hyfine.github.io/jepa-horizon/#arch-lab">动态架构实验室</a> ·
  <a href="docs/papers/README.md">经典与前沿论文精读库（6 篇 · 29 张原图）</a> ·
  <a href="CATALOG.md">全量总目录（150 论文 · 66 仓库）</a> ·
  <a href="docs/deep-dive-survey.zh-CN.md">万字深度综述全文</a> ·
  <a href="docs/architecture-guide.zh-CN.md">架构与工程实践指南</a> ·
  <a href="docs/reading-roadmap.zh-CN.md">分层学习路线图</a> ·
  <a href="#自动检索与日常更新ai-skill">AI 自动更新 Skill</a>
</p>

[![JEPA 核心能量架构动态流图：上下文编码器 f_theta、条件变量 z、潜空间预测器 g_phi、目标编码器 EMA/SIGReg 与能量最小化。](assets/hero-jepa-core.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

> **为什么 JEPA 被称为自监督学习的第三大范式？** 生成式重建（MAE、像素世界模型）被迫为树叶纹理、散斑噪声和同义措辞耗费巨量算力；联合嵌入不变性方法（SimCLR、DINO）依赖手工数据增广，难以跨模态迁移。**JEPA 将预测完全放在学到的抽象表示空间内完成**——实现超 MAE 10 倍训练效率、零样本直觉物理涌现（IntPhys `98%`）、单卡像素端到端世界模型（`LeWM`）与真实机械臂零样本规划（`V-JEPA 2-AC`、`H-JEPA`）。[体验交互式架构实验室 →](https://hyfine.github.io/jepa-horizon/#arch-lab)

---

## 为什么构建 JEPA Horizon

自 Yann LeCun 2022 年 6 月发表 AMI 立场论文以来，JEPA 已爆发式扩展至 **15 个方法论家族**（覆盖图像、视频、具身世界模型、大语言模型潜推理、医学超声、基因组、遥感与 6G 无线），但研究者与工程师常面临四大痛点：

1. **命名撞车严重**：`C-JEPA`、`S-JEPA`、`T-JEPA`、`H-JEPA`、`MJEPA`、`VJEPA` 各自指向 **2–3 篇完全不同的论文**，极易引用出错。
2. **防坍塌路线快速演进**：从启发式 `EMA + Stop-Gradient`（`I-JEPA`/`V-JEPA 2.1`）、`VICReg`（`PLDM`）、冻结教师（`DINO-WM`/`SALT`）、`InfoNCE`（`VL-JEPA`），跃迁至单超参可证明的 `SIGReg`（`LeJEPA`/`LeWM`）与 `SADL` 几何修复。
3. **长程规划的真实边界**：清晰区分短程 MPC（`V-JEPA 2-AC`）、25 步后展开坍塌（`Short Hops, Long Plans`）、分层子目标规划（`H-JEPA`）、摊销提议加速（`WARP-JEPA`）与漂移恢复训练（`Drift-JEPA`）。
4. **告别过时的静态列表**：本项目采用 **零依赖单一数据源（SSOT）架构**，一条 `npm run build` 自动校验全部数据、生成 6 张动态 SVG、更新中英文 README、导出 JSON/CSV 并同步至 GitHub Pages 交互观测台，配套 **AI 自动全网检索更新 Skill** 持续演进。

> **精选图文论文精读库（`docs/papers/`，收录 29 张带完整出处的原论文高清图）：**
> - [**#1 Yann LeCun (2022) 立场论文精读**](docs/papers/lecun-2022-ami-jepa.md) — 截取 62 页 OpenReview 原稿 7 张经典图（六模块 AMI、Mode-2 规划、四类架构坍塌对比、JEPA 与非对比四准则、H-JEPA 蓝图）。
> - [**#2 I-JEPA 精读（CVPR 2023）**](docs/papers/i-jepa-2023.md) — 3 张原论文图解析 Multi-Block 掩码与表示空间 vs 像素空间 26.2pp 消融差距。
> - [**#3 V-JEPA 2 & 2-AC 精读（Meta FAIR 2025）**](docs/papers/v-jepa-2-2025.md) — 4 张原论文图拆解百万小时视频缩放、300M 块因果动作预测器与 Franka 真机零样本抓取。
> - [**#4 LeJEPA & SIGReg 精读（2025-11）**](docs/papers/lejepa-sigreg-2025.md) — 4 张原论文图讲透单超参线性复杂度各向同性高斯正则与无标签模型选择。
> - [**#5 VL-JEPA 精读（Meta FAIR 2025-12）**](docs/papers/vl-jepa-2025.md) — 3 张核心原图对比嵌入预测 vs Token 生成（少 50% 可训练参数、减少 2.85× 解码）。
> - [**#6 2026 双雄精读：LeWM & AMI Labs H-JEPA**](docs/papers/h-jepa-lewm-2026.md) — 8 张原论文高清图深度联读单卡 15M 像素世界模型与三层分层长程规划（Visual AntMaze 18%→73.3%）。
> — [进入完整论文精读索引 →](docs/papers/README.md)

---

## JEPA 前沿脉搏 · 2026 Q4

<!-- AUTO:PULSE:START -->
| 日期 | 方向 | 进展 | 核心要点 |
|---|---|---|---|
| **2026-12-14** | **世界模型** | [**Drift-JEPA（AAAI 2027）：面向长程视觉规划的漂移感知世界模型**](https://arxiv.org/abs/2612.22331) | 直击自回归展开时的特征漂移失配，以漂移经验池 + 条件风险估计器开展恢复训练；零额外推理开销下六项任务平均规划成功率达 69.9%（超 JEPA-WM +22.2pp、DINO-WM +29.2pp）。 |
| **2026-12-07** | **长程规划** | [**Short Hops, Long Plans：揭示长程脆弱性与免训练图规划方案**](https://arxiv.org/abs/2612.11606) | 复现发现 Push-T 规划步数从 25 增至 50/75 步时成功率由 92% 骤降至 31%/17%；提出离线数据图搜索 + JEPA 仅负责短跳的免训练长程规划方案。 |
| **2026-12-03** | **缩放定律** | [**LeVJEPA 缩放定律：首个系统化端到端视频 JEPA 预训练缩放规律**](https://arxiv.org/abs/2612.06223) | 覆盖 5.5M–1.01B 编码器与 17 万小时视频：可约损失按 C^-0.176 下降（陡于 Chinchilla 的 C^-0.154），最优数据按 N^0.49 增长，测试损失与三大下游任务高度相关（\|r\|=0.87–0.99）。 |
| **2026-11-30** | **语言潜推理** | [**StepJEPA：SIGReg 稳定的步级潜推理，1B 规模超显式 CoT +25.0pp**](https://arxiv.org/abs/2611.40377) | 仅增不足 1% 参数即可用 SIGReg 步级潜预测将因果 LLM 转为自适应潜推理模型，在未见 8 步算术图上 1B 规模达 80.5%（超 CoT +25.0pp、2.8× SIM-CoT）。 |
| **2026-11-16** | **坍塌理论** | [**SADL：从初始化“输入共享分量”诊断并修复 JEPA 坍塌**](https://arxiv.org/abs/2611.21596) | 揭示编码器从初始化起即被“输入共享分量”主导，且 BN 投影头会掩盖它导致正则失效；从需求-供给几何根治坍塌并开源 MIT 代码。 |
| **2026-11-07** | **高速规划** | [**WARP-JEPA：冻结 H-JEPA 上的摊销展开规划，提速 9.6–18.8 倍**](https://arxiv.org/abs/2611.10806) | 针对测试时梯度规划占 97.7% 耗时的问题，引入世界模型在环多候选提议器，在不重训世界模型的前提下推理提速 9.6–18.8×、成功率最高 +33.3pp。 |
| **2026-10-29** | **多模态理论** | [**用 JEPA 将“柏拉图表示假说”推进为可证明定理**](https://arxiv.org/abs/2610.39302) | Balestriero 等证明满足条件的 JEPA 在不同模态上将收敛至相同的世界表示，把多模态收敛假说转化为形式化定理。 |
| **2026-10-07** | **机器人缩放** | [**RoboJEPA：12 种机器人本体与 8B 预测器揭示二阶幂律缩放**](https://arxiv.org/abs/2610.10515) | Meta FAIR 在 12 种真实机器人本体数据上训练迄今最大的 8B JEPA 预测器，发现“想象误差”随算力呈可外推的二阶幂律。 |
| **2026-10-05** | **AMI Labs 首个开源** | [**H-JEPA：AMI Labs 首个开源交付，端到端分层规划 18%→73.3%**](https://arxiv.org/abs/2610.06805) | 落地 LeCun 2022 分层构想：三层动作条件 JEPA 自顶向下输出子目标，Visual AntMaze 成功率从 18.0% 跃升至 73.3%，开源 MIT 代码与 93 个 HF 权重。 |
<!-- AUTO:PULSE:END -->

---

## 自监督学习三大范式对比

[![自监督三大范式动态对比：JEA 不变性架构 vs 生成式像素重建 vs JEPA 潜空间预测。](assets/paradigm-triptych.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

---

## 2022–2026 多轨演化时间线

[![JEPA 2022-2026 真实日历比例五轨演化泳道图。](assets/evolution-timeline.svg)](https://hyfine.github.io/jepa-horizon/#timeline)

前往 [交互式时间线回放 →](https://hyfine.github.io/jepa-horizon/#timeline) 一键播放从 1993 孪生网络到 2026 年 12 月的 **60 个里程碑事件**。

---

## 防坍塌谱系与潜世界模型规划闭环

[![JEPA 防坍塌机制演进谱系动态图。](assets/anticollapse-spectrum.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

[![潜空间世界模型扁平 MPC 展开与 H-JEPA 三层分层自顶向下规划动态对比图。](assets/world-model-planning.svg)](https://hyfine.github.io/jepa-horizon/#design-space)

完整数学推导、坍塌三指标诊断（逐维标准差 / 有效秩 / `LiDAR` / `SADL`）与 PyTorch 示意伪代码请阅读 [`docs/architecture-guide.zh-CN.md`](docs/architecture-guide.zh-CN.md) 与万字深度综述 [`docs/deep-dive-survey.zh-CN.md`](docs/deep-dive-survey.zh-CN.md)。

---

## 十大必读里程碑论文

<!-- AUTO:TOP10:START -->
| # | 年份 | 里程碑论文 | 家族 | 一句话必读理由 | 开源代码 |
|---:|---:|---|---|---|---|
| 1 | 2022 | [**JEPA 立场论文（A Path Towards AMI）**](https://openreview.net/forum?id=BZ5a1r-kVsf) | F0 先驱与基础 | JEPA 的源头：AMI 六模块认知架构、JEPA/H-JEPA 与“四个放弃”主张。 | — |
| 2 | 2023 | [**I-JEPA**](https://arxiv.org/abs/2301.08243) | F2 图像 JEPA | 首个可用的图像 JEPA：multi-block 掩码，证明表示空间预测可替代手工增广且算力效率超 MAE 十倍以上。 | [GitHub ↗](https://github.com/facebookresearch/ijepa) |
| 3 | 2024 | [**V-JEPA**](https://arxiv.org/abs/2404.08471) | F3 视频 JEPA | 纯特征预测的视频自监督（~90% 时空掩码 + L1），奠定 V-JEPA 系列配方与 attentive probe 评测协议。 | [GitHub ↗](https://github.com/facebookresearch/jepa) |
| 4 | 2024 | [**IWM（图像世界模型）**](https://arxiv.org/abs/2403.00504) | F2 图像 JEPA | 把 JEPA 解释为“世界模型”：揭示条件化、预测难度、预测器容量三要素如何控制表示的不变性与等变性。 | — |
| 5 | 2025 | [**V-JEPA 2 / V-JEPA 2-AC**](https://arxiv.org/abs/2506.09985) | F3 视频 JEPA | 超 100 万小时视频 + 不足 62 小时无标注机器人数据，在两实验室真实机械臂上实现零样本 MPC 规划。 | [GitHub ↗](https://github.com/facebookresearch/vjepa2) |
| 6 | 2025 | [**LeJEPA**](https://arxiv.org/abs/2511.08544) | F1 理论与目标函数 | SIGReg：去掉 EMA/stop-gradient 等启发式，以单超参线性复杂度实现可证明的 JEPA 训练目标。 | [GitHub ↗](https://github.com/galilai-group/lejepa) |
| 7 | 2025 | [**LLM-JEPA**](https://arxiv.org/abs/2509.14252) | F5 语言与多模态 | JEPA 进入大语言模型训练的第一步：通过 Text/Code 双视图与权重共享的 [PRED] token 提升泛化并抗过拟合。 | [GitHub ↗](https://github.com/galilai-group/llm-jepa) |
| 8 | 2025 | [**VL-JEPA**](https://arxiv.org/abs/2512.10942) | F5 语言与多模态 | 预测文本嵌入而非逐 token 生成的视觉-语言模型，可训练参数少 50% 且支持约 2.85× 更少解码次数的选择性解码。 | — |
| 9 | 2026 | [**LeWorldModel（LeWM）**](https://arxiv.org/abs/2603.19312) | F4 世界模型/规划/具身 | 首个从原始像素端到端稳定训练的 JEPA 世界模型（15M 参数、单 GPU、仅两项损失），规划最高提速 48 倍。 | [GitHub ↗](https://github.com/lucas-maes/le-wm) |
| 10 | 2026 | [**H-JEPA（分层世界模型）**](https://arxiv.org/abs/2610.06805) | F4 世界模型/规划/具身 | AMI Labs 首个公开成果：端到端分层世界模型与自顶向下子目标规划，Visual AntMaze 成功率从 18% 跃升至 73.3%。 | [GitHub ↗](https://github.com/kevinghst/H-JEPA) |
<!-- AUTO:TOP10:END -->

前往 [交互式论文全景检索 →](https://hyfine.github.io/jepa-horizon/#papers) 或 [`CATALOG.md`](CATALOG.md) 按家族（`F0`–`F14`）、年份、谱系、推荐度与代码筛选全部 **150 篇核验论文**。

---

## 核心开源仓库排行（2026-12 实时核验）

<!-- AUTO:TOP_REPOS:START -->
| 仓库 | 维护方 | 对应方法 | Stars (实时核验) | License | 推荐用途 |
|---|---|---|---:|---|---|
| [**`facebookresearch/vjepa2`**](https://github.com/facebookresearch/vjepa2) | Meta FAIR | V-JEPA 2 / 2-AC / 2.1 | **5,007** | `MIT` | 视频理解、机器人世界模型与规划的首选起点 |
| [**`lucas-maes/le-wm`**](https://github.com/lucas-maes/le-wm) | Lucas Maes 等 | LeWorldModel | **4,712** | `MIT` | 单 GPU 训练像素级世界模型 |
| [**`facebookresearch/jepa`**](https://github.com/facebookresearch/jepa) | Meta FAIR | V-JEPA | **4,258** | `CC-BY-NC-4.0 / See repo` | 视频 JEPA 预训练与 attentive probe 评测 |
| [**`lightly-ai/lightly`**](https://github.com/lightly-ai/lightly) | Lightly | 通用 SSL 库 | **3,844** | `MIT` | 工业级 SSL 工具箱 |
| [**`facebookresearch/ijepa`**](https://github.com/facebookresearch/ijepa) | Meta FAIR | I-JEPA | **3,485** | `CC-BY-NC-4.0 / See repo` | 复现 I-JEPA、获取图像 JEPA 权重 |
| [**`galilai-group/stable-worldmodel`**](https://github.com/galilai-group/stable-worldmodel) | galilai-group | stable-worldmodel | **2,341** | `MIT` | 世界模型研究基础设施（LeWM 依赖） |
| [**`galilai-group/lejepa`**](https://github.com/galilai-group/lejepa) | Balestriero 团队（galilai-group） | LeJEPA / SIGReg | **1,433** | `见仓库` | 去启发式 JEPA 预训练、SIGReg 正则 |
| [**`facebookresearch/eb_jepa`**](https://github.com/facebookresearch/eb_jepa) | Meta FAIR | EB-JEPA | **830** | `Apache-2.0` | 教学与快速原型的首选 |
| [**`zju3dv/INTACT-JEPA`**](https://github.com/zju3dv/INTACT-JEPA) | 浙江大学 3DV | INTACT | **746** | `MIT` | 低延迟控制 |
| [**`gaoyuezhou/dino_wm`**](https://github.com/gaoyuezhou/dino_wm) | Gaoyue Zhou 等 | DINO-WM | **642** | `MIT` | 世界模型基线 |
| [**`ginwind/VLA-JEPA`**](https://github.com/ginwind/VLA-JEPA) | Sun 等 | VLA-JEPA | **641** | `Apache-2.0` | VLA 策略的潜世界模型预训练 |
| [**`facebookresearch/jepa-wms`**](https://github.com/facebookresearch/jepa-wms) | Meta FAIR | JEPA-WMs | **536** | `见仓库` | 世界模型设计消融与规划基线 |
<!-- AUTO:TOP_REPOS:END -->

[![JEPA 15 大方法论家族分布、逐年论文爆发曲线与 Top 开源仓库星标统计图。](assets/family-distribution.svg)](https://hyfine.github.io/jepa-horizon/#families)

### 60 秒上手代码

```python
# 1. 通过 Hugging Face transformers 一行加载 V-JEPA 2 (1B ViT-g)
from transformers import AutoModel, AutoVideoProcessor
model = AutoModel.from_pretrained("facebook/vjepa2-vitg-fpc64-384")
processor = AutoVideoProcessor.from_pretrained("facebook/vjepa2-vitg-fpc64-384")
```

```bash
# 2. 安装去启发式、单超参的 LeJEPA / SIGReg
pip install lejepa

# 3. 体验 AMI Labs 开源的分层世界模型 H-JEPA（MIT，93 组 HF 权重）
git clone https://github.com/kevinghst/H-JEPA && cd H-JEPA
python main_hjepa.py --config-name ant_hjepa_l3 seed=42
```

---

## 可扩展架构与本地构建

本仓库采用零外部依赖的 SSOT（Single Source of Truth）工程架构（`Node >= 20` 原生 ESM），后续补充任意新论文、新仓库、新权重只需更新 `data/` 中的 JSON/MJS，再执行构建即可自动同步全部产物：

```bash
# 校验数据并生成全部 6 张动态 SVG、bundle.js、CATALOG.md、术语表、JSON/CSV 及双语 README 自动区块
npm run build

# 校验构建一致性、运行单元测试与仓库链接健康检查
npm run check && npm test && npm run audit:health
```

---

## 自动检索与日常更新（AI Skill）

仓库内置专用 AI Agent 自动维护 Skill —— **[`jepa-horizon-update`](.github/skills/jepa-horizon-update/SKILL.md)**（配套字段规范与审计清单见 [`references/update-checklist.md`](.github/skills/jepa-horizon-update/references/update-checklist.md)），支持 AI 编程助手自动完成：全网检索 `asOf` 之后的最新 arXiv JEPA 论文 / GitHub 新仓库 / 官方博客 → 通过 GitHub API 刷新仓库星标 → 写入双语 SSOT 数据 → 全局审计与重构 → 确定性重建全部动态 SVG、页面与文档 → 全量测试通过后提交推送。

```bash
# 可选：安装到全局 Copilot CLI / VS Code 用户技能目录
mkdir -p ~/.copilot/skills
cp -r .github/skills/jepa-horizon-update ~/.copilot/skills/jepa-horizon-update
```

之后只需对 AI 助手说：
> *「运行 `jepa-horizon-update`，检索 `asOf` 以来最新的 JEPA 论文、开源仓库与星标变化，更新数据与动态图，通过全部检查后推送。」*

---

## 引用与协议

- **代码与交互观测台（`scripts/`、`assets/`、`index.html`）**：[MIT License](LICENSE)
- **数据、综述与文档（`data/`、`docs/`、`CATALOG.md`）**：[CC BY 4.0](LICENSE)
- **学术引用**：见 [`CITATION.cff`](CITATION.cff)
