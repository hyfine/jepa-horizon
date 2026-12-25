<p align="center"><a href="README.md">English</a> · <b>简体中文</b></p>

<a href="https://hyfine.github.io/jepa-horizon/"><img src="assets/jepa-hero-banner.svg" alt="JEPA Horizon — 在表示空间预测，主动丢弃噪声，在潜空间规划世界"></a>

<!-- AUTO:BADGES:START -->
<p align="center">
  <a href="https://github.com/hyfine/jepa-horizon/actions/workflows/validate.yml"><img src="https://github.com/hyfine/jepa-horizon/actions/workflows/validate.yml/badge.svg" alt="Validate CI"></a>
  <img src="https://img.shields.io/badge/snapshot-2026--12--25-0891b2?style=flat" alt="Snapshot 2026-12-25">
  <img src="https://img.shields.io/badge/papers-178_verified-1e40af?style=flat" alt="178 papers">
  <img src="https://img.shields.io/badge/open_repos-78-047857?style=flat" alt="78 open repos">
  <img src="https://img.shields.io/badge/families-15-7c3aed?style=flat" alt="15 families">
  <img src="https://img.shields.io/badge/must--read-10_landmarks-d97706?style=flat" alt="10 landmarks">
  <img src="https://img.shields.io/badge/license-MIT_%2F_CC_BY_4.0-475569?style=flat" alt="开源协议 MIT / CC BY 4.0">
</p>
<!-- AUTO:BADGES:END -->

<p align="center">
  <a href="https://hyfine.github.io/jepa-horizon/"><strong>🌐 打开交互式观测台</strong></a> ·
  <a href="https://hyfine.github.io/jepa-horizon/#growth-tree-stage"><strong>🌳 活体 JEPA 生长演化树</strong></a> ·
  <a href="https://hyfine.github.io/jepa-horizon/#arch-lab"><strong>⚡ 动态架构实验室</strong></a> ·
  <a href="docs/papers/README.md"><strong>📖 6 篇原图论文精读（29 张原图）</strong></a> ·
  <a href="docs/jepa-embodied-vla-wam-research-guide.zh-CN.md"><strong>🤖 VLA/WAM 高潜力研究指南</strong></a> ·
  <a href="docs/deep-dive-survey.zh-CN.md"><strong>📑 万字深度综述</strong></a> ·
  <a href="CATALOG.md"><strong>📚 全量总目录（178 论文 · 78 仓库）</strong></a>
</p>

# JEPA Horizon · 联合嵌入预测架构与世界模型观测台

> **面向 JEPA（Joint Embedding Predictive Architecture）与潜世界模型的一手循证观测台**：系统梳理从像素重建与手工增广到表示空间预测、单超参可证明防坍塌（`SIGReg`）以及多时间尺度分层规划（`H-JEPA`）的完整演进，涵盖 **178 篇核验论文**、**78 个实时核验开源仓库**、**15 大方法论家族**、**19 组公开权重**与 **6 篇带一手原图的里程碑深度精读** —— 零外部依赖、100% 离线可构建。

### 10 秒快速导航

| 如果你想…… | 直接前往 | 你将获得 |
|---|---|---|
| **一眼看清 JEPA 四年全景** | [交互式活体生长树](https://hyfine.github.io/jepa-horizon/#growth-tree-stage) · [五大独立分析坐标](#视觉全景jepa-生长演化树与五大独立坐标) | 67 个核心里程碑沿 6 条主干（`A–F`）与 8 个纪元向上生长 + 拆解任意 JEPA 论文的 5 个正交坐标 |
| **吃透核心公式与防坍塌机制** | [动态架构实验室](https://hyfine.github.io/jepa-horizon/#arch-lab) · [架构与工程指南](docs/architecture-guide.zh-CN.md) | 6 大蓝图实时动态切换、`SIGReg` PyTorch 示意代码与三指标坍塌诊断 |
| **将 JEPA 融入 VLA / WAM / 具身科研** | [JEPA × 具身智能与 VLA/WAM 高潜力研究指南](docs/jepa-embodied-vla-wam-research-guide.zh-CN.md) | LLM vs JEPA 双皮层分工、VLA/WAM 四模块与 Action Expert 杠杆剖析、4 张架构/流程图、PyTorch 代码与 2027 六大高潜力选题 |
| **图文精读经典与前沿原论文** | [6 篇原图深度精读库](docs/papers/README.md) · [万字中文综述](docs/deep-dive-survey.zh-CN.md) | 29 张直接提取自 LeCun 2022 PDF 与 arXiv 原文的清晰原图（逐图标注完整出处） |
| **挑选今天就能跑的开源代码与权重** | [78 个开源仓库与 19 组权重](https://hyfine.github.io/jepa-horizon/#ecosystem) · [全量总目录](CATALOG.md) | 实时 GitHub Star、开源协议与 `transformers` / `lejepa` / `H-JEPA` 60 秒上手代码 |

---

## 视觉全景：JEPA 生长演化树与五大独立坐标

前往 [交互式活体生长树](https://hyfine.github.io/jepa-horizon/#growth-tree-stage) 点击 **▶ 生长回放**、按 `A–F` 六大主干或 `★5` 里程碑筛选，点击树冠上任意节点即可展开论文档案、代码链接与原图精读入口。

[![JEPA 活体生长演化树 · 六大主干全景图谱（1993 → 2026-12-25）。](assets/jepa-growth-tree-zh.svg)](https://hyfine.github.io/jepa-horizon/#growth-tree-stage)

[![阅读任意 JEPA 论文的五个独立坐标：研究主干 A-F、视图几何与条件 z、防坍塌机制谱系、推理与行动闭环、证据边界与算力成本。](assets/jepa-coordinates-zh.svg)](https://hyfine.github.io/jepa-horizon/#coordinates)

---

## 精选原图论文深度精读库（29 张一手原论文高清图）

[`docs/papers/`](docs/papers/README.md) 中每篇精读均将 OpenReview / arXiv 一手原图归档本地并严格标注作者、标题、会议年份、原图编号与出处链接：

| # | 精读文档 | 核心论文 | 收录原论文图 |
|---:|---|---|---|
| 1 | [**Yann LeCun (2022) 立场论文精读**](docs/papers/lecun-2022-ami-jepa.md) | *A Path Towards Autonomous Machine Intelligence* (OpenReview v0.9.2) | **7 张 PDF 裁切原图**：六模块 AMI（Fig. 2）、Mode-2 规划（Fig. 4）、坍塌对比（Fig. 10）、JEPA 与四准则（Fig. 12–13）、H-JEPA（Fig. 15–16） |
| 2 | [**I-JEPA 精读**](docs/papers/i-jepa-2023.md) | `arXiv:2301.08243` · CVPR 2023（Meta FAIR） | **3 张原图**：完整架构、Multi-Block 掩码示例、RCDM 预测器语义可视化 |
| 3 | [**V-JEPA 2 &amp; 2-AC 精读**](docs/papers/v-jepa-2-2025.md) | `arXiv:2506.09985` · Meta FAIR（2025-06） | **4 张原图**：两阶段总览、300M 块因果动作预测器、MPC 规划、Franka 真机零样本抓取 |
| 4 | [**LeJEPA &amp; SIGReg 精读**](docs/papers/lejepa-sigreg-2025.md) | `arXiv:2511.08544` · Balestriero &amp; LeCun（2025-11） | **4 张原图**：SIGReg 流形草图正则、训练损失-下游精度热力图、末层涌现物体分割 |
| 5 | [**VL-JEPA 精读**](docs/papers/vl-jepa-2025.md) | `arXiv:2512.10942` · Meta FAIR / HKUST（2025-12） | **3 张原图**：与 Token VLM 架构对照、受控对比（少 50% 可训练参数）、2.85× 选择性解码 |
| 6 | [**2026 双雄：LeWM &amp; AMI Labs H-JEPA**](docs/papers/h-jepa-lewm-2026.md) | `arXiv:2603.19312` &amp; `arXiv:2610.06805`（2026 前沿） | **8 张原图**：LeWM 极简双损失管线、世界模型分类、48× 规划与 Cube 展开 + H-JEPA 三层 AntMaze（18%→73.3%）、跨层抽象探测、代价热力图与 DROID IDM |

---

## JEPA 前沿脉搏 · 2026 Q4

<!-- AUTO:PULSE:START -->
| 日期 | 方向 | 进展 | 核心要点 |
|---|---|---|---|
| **2026-12-24** | **长短时潜规划** | [**LS-JEPA：长短时前向展开与多步逆动作解码联合高速潜规划**](https://arxiv.org/abs/2612.40732) | 打破单步预测局限，联合单步与定视界多步前向展开以及终点条件多步逆动作解码器，实现兼顾长短时程的端到端高速潜规划。 |
| **2026-12-23** | **SIGReg 控制审计** | [**Beyond Representation Collapse：揭示微调期保留 SIGReg 反而拉低控制成功率**](https://arxiv.org/abs/2612.39328) | 系统审计 LeWM+SIGReg 机械臂适配：发现更贴近高斯分布或更高有效秩不等于更强控制，且微调期保留 SIGReg 在全部运行中均拉低成功率。 |
| **2026-12-23** | **人形全身控制** | [**LatentBFM：用在线 TD-JEPA 替代 FB 正交约束，实现零样本人形全身控制**](https://arxiv.org/abs/2612.39159) | 用在线 TD-JEPA 取代传统前向-后向（FB）强正交对比约束，在高自由度人形全身控制中构建更富物理表达力的零样本行为基础模型。 |
| **2026-12-23** | **企业软件世界模型** | [**ERP-JEPA 与 ERP-200k：不生成文本，联合预测 GUI 页面与隐藏数据库状态**](https://arxiv.org/abs/2612.38630) | 面向企业 ERP 软件的动作条件 JEPA 世界模型，联合预测下一 GUI 页面与隐藏后端数据库状态，并开源 218,509 步 ERP-200k 数据集。 |
| **2026-12-22** | **零正则端到端策略** | [**Roll-JEPA（634★）：无 EMA 与显式正则，20M 策略单卡 2 小时刷出 LIBERO 96.7%**](https://arxiv.org/abs/2612.37438) | 以因子化未来潜预测 + 动作监督双向制衡实现无目标网络与显式正则的端到端训练，单卡 2 小时在 40 项 LIBERO 联合任务达 96.7%，RoboTwin 2.0 达 86.3%/83.2%。 |
| **2026-12-22** | **规划停滞纠偏** | [**ECP-JEPA：利用回合执行历史检测并跳出潜世界模型闭环规划停滞**](https://arxiv.org/abs/2612.37206) | 揭示无记忆潜 MPC 在非凸潜几何下反复重演失败动作的闭环“停滞”现象，以回合执行历史构建纠偏规划信号并开源 MIT 实现。 |
| **2026-12-21** | **表示空间文生视频** | [**WorldFlow（ICLR 2027）：先在原生 V-JEPA 空间生成世界状态，再渲染视频**](https://arxiv.org/abs/2612.35523) | 快手 KlingAI 提出“先状态、后像素”两阶段文生视频：第一阶段在原生 V-JEPA 表示流形做黎曼流匹配生成时空世界状态，再渲染像素视频及对齐的深度、光流、分割与姿态。 |
| **2026-12-21** | **语言潜空间规划** | [**Language-Reasoning JEPA（ICLR 2027）：用潜世界模型在语言推理上做规划**](https://arxiv.org/abs/2612.35332) | 将动作条件 JEPA 潜世界模型规划完整迁移至语言推理：在生成推理句之前先在潜空间预测各候选步的语义后果，克服单句部分可观与同义多表述难题。 |
| **2026-12-16** | **Lean 4 不可能定理** | [**Why JEPA & LeJEPA Can Fail：带 Lean 4 证明的预测表示数学不可能定理**](https://arxiv.org/abs/2612.26987) | 附 Lean 4 形式化证明：构造平稳过程使输入可达 99% 准确率，但白化自预测与双视图 LeJEPA+SIGReg 的所有非平凡全局最优解均仅得 1%，划清预测目标的严格理论边界。 |
<!-- AUTO:PULSE:END -->

---

## 核心范式、防坍塌谱系与潜世界模型规划闭环

[![自监督三大范式动态对比：JEA 不变性架构 vs 生成式像素重建 vs JEPA 潜空间预测。](assets/paradigm-triptych.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

[![JEPA 防坍塌机制演进谱系动态图。](assets/anticollapse-spectrum.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

[![潜空间世界模型扁平 MPC 展开与 H-JEPA 三层分层自顶向下规划动态对比图。](assets/world-model-planning.svg)](https://hyfine.github.io/jepa-horizon/#coordinates)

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

---

## 核心开源仓库排行（2026-12 实时核验）

<!-- AUTO:TOP_REPOS:START -->
| 仓库 | 维护方 | 对应方法 | Stars (实时核验) | License | 推荐用途 |
|---|---|---|---:|---|---|
| [**`facebookresearch/vjepa2`**](https://github.com/facebookresearch/vjepa2) | Meta FAIR | V-JEPA 2 / 2-AC / 2.1 | **5,071** | `MIT` | 视频理解、机器人世界模型与规划的首选起点 |
| [**`lucas-maes/le-wm`**](https://github.com/lucas-maes/le-wm) | Lucas Maes 等 | LeWorldModel | **4,738** | `MIT` | 单 GPU 训练像素级世界模型 |
| [**`facebookresearch/jepa`**](https://github.com/facebookresearch/jepa) | Meta FAIR | V-JEPA | **4,343** | `CC-BY-NC-4.0 / See repo` | 视频 JEPA 预训练与 attentive probe 评测 |
| [**`lightly-ai/lightly`**](https://github.com/lightly-ai/lightly) | Lightly | 通用 SSL 库 | **3,849** | `MIT` | 工业级 SSL 工具箱 |
| [**`facebookresearch/ijepa`**](https://github.com/facebookresearch/ijepa) | Meta FAIR | I-JEPA | **3,497** | `CC-BY-NC-4.0 / See repo` | 复现 I-JEPA、获取图像 JEPA 权重 |
| [**`galilai-group/stable-worldmodel`**](https://github.com/galilai-group/stable-worldmodel) | galilai-group | stable-worldmodel | **2,359** | `MIT` | 世界模型研究基础设施（LeWM 依赖） |
| [**`zju3dv/INTACT-JEPA`**](https://github.com/zju3dv/INTACT-JEPA) | 浙江大学 3DV | INTACT | **1,602** | `MIT` | 低延迟控制 |
| [**`galilai-group/lejepa`**](https://github.com/galilai-group/lejepa) | Balestriero 团队（galilai-group） | LeJEPA / SIGReg | **1,449** | `见仓库` | 去启发式 JEPA 预训练、SIGReg 正则 |
| [**`DeepCybo-PhysAI/360-JEPA`**](https://github.com/DeepCybo-PhysAI/360-JEPA) | DeepCybo / WHU / ZGC Academy | 360°-JEPA | **1,289** | `MIT` | 全景视觉表征与 360RepBench 评测 |
| [**`facebookresearch/eb_jepa`**](https://github.com/facebookresearch/eb_jepa) | Meta FAIR | EB-JEPA | **840** | `Apache-2.0` | 教学与快速原型的首选 |
| [**`ginwind/VLA-JEPA`**](https://github.com/ginwind/VLA-JEPA) | Sun 等 | VLA-JEPA | **651** | `Apache-2.0` | VLA 策略的潜世界模型预训练 |
| [**`gaoyuezhou/dino_wm`**](https://github.com/gaoyuezhou/dino_wm) | Gaoyue Zhou 等 | DINO-WM | **644** | `MIT` | 世界模型基线 |
<!-- AUTO:TOP_REPOS:END -->

[![JEPA 15 大方法论家族分布、逐年论文爆发曲线与 Top 开源仓库星标统计图。](assets/family-distribution.svg)](https://hyfine.github.io/jepa-horizon/#ecosystem)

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

## 自动检索与日常更新（AI Skill）

仓库内置专用 AI Agent 自动维护 Skill —— **[`jepa-horizon-update`](.github/skills/jepa-horizon-update/SKILL.md)**（字段规范见 [`references/update-checklist.md`](.github/skills/jepa-horizon-update/references/update-checklist.md)），一键驱动 AI 助手自动检索 `asOf` 以来最新 arXiv JEPA 论文与 GitHub 仓库、刷新实时 Star、补充原图深度精读、重建全部 11 张动态 SVG 与中英文文档并通过全量测试后自动推送。

```bash
# 本地校验 SSOT 数据并重建全部 11 张动态 SVG、观测台数据与文档
npm run build && npm run check && npm test && npm run audit:health
```

---

## 引用与协议

- **代码与交互观测台（`scripts/`、`assets/`、`index.html`）**：[MIT License](LICENSE)
- **数据、综述与文档（`data/`、`docs/`、`CATALOG.md`）**：[CC BY 4.0](LICENSE)
- **学术引用**：见 [`CITATION.cff`](CITATION.cff)
