<p align="center"><b>English</b> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center">
  <a href="https://hyfine.github.io/jepa-horizon/">
    <img src="assets/mark.svg" width="80" height="80" alt="JEPA Horizon emblem">
  </a>
</p>

<h1 align="center">JEPA Horizon</h1>

<!-- AUTO:BADGES:START -->
<p align="center">
  <a href="https://github.com/hyfine/jepa-horizon/actions/workflows/validate.yml"><img src="https://github.com/hyfine/jepa-horizon/actions/workflows/validate.yml/badge.svg" alt="Validate CI"></a>
  <img src="https://img.shields.io/badge/snapshot-2026--12--16-0891b2?style=flat" alt="Snapshot 2026-12-16">
  <img src="https://img.shields.io/badge/papers-150_verified-1e40af?style=flat" alt="150 papers">
  <img src="https://img.shields.io/badge/open_repos-66-047857?style=flat" alt="66 open repos">
  <img src="https://img.shields.io/badge/families-15-7c3aed?style=flat" alt="15 families">
  <img src="https://img.shields.io/badge/must--read-10_landmarks-d97706?style=flat" alt="10 landmarks">
  <img src="https://img.shields.io/badge/license-MIT_%2F_CC_BY_4.0-475569?style=flat" alt="License MIT / CC BY 4.0">
</p>
<!-- AUTO:BADGES:END -->

<p align="center">
  <strong>Predict in representation space. Discard unpredictable pixel noise. Plan inside latent world models.</strong><br>
  <em>An evidence-grounded bilingual atlas &amp; interactive observatory of Joint Embedding Predictive Architectures (JEPA) and World Models (1993–2026).</em>
</p>

<p align="center">
  <a href="https://hyfine.github.io/jepa-horizon/"><strong>Open Interactive Observatory →</strong></a> ·
  <a href="https://hyfine.github.io/jepa-horizon/#arch-lab">Interactive Architecture Lab</a> ·
  <a href="docs/papers/README.md">Illustrated Paper Deep Dives (6 Landmarks · 29 Orig. Figs)</a> ·
  <a href="CATALOG.md">Master Catalog (150 Papers · 66 Repos)</a> ·
  <a href="docs/architecture-guide.en.md">Architecture Guide</a> ·
  <a href="docs/deep-dive-survey.zh-CN.md">Full Chinese Deep-Dive Survey</a> ·
  <a href="docs/reading-roadmap.en.md">Reading Roadmap</a> ·
  <a href="#autonomous-updates--refactoring-ai-skill">AI Auto-Update Skill</a>
</p>

[![Animated JEPA Core Architecture: Context Encoder f_theta, Condition Variable z, Latent Predictor g_phi, Target Encoder EMA/SIGReg, and Energy Minimization.](assets/hero-jepa-core.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

> **Why JEPA is the third pillar of self-supervised learning:** Generative reconstruction (MAE, pixel world models) wastes model capacity modeling unpredictable textures and noise; invariance methods (SimCLR, DINO) rely on hand-crafted augmentations that fail to transfer across modalities. **JEPA predicts targets entirely inside an abstract latent representation space**—enabling >10× training speedups, emergent intuitive physics (`98%` zero-shot on IntPhys), 1-GPU end-to-end world models (`LeWM`), and zero-shot real-robot planning (`V-JEPA 2-AC`, `H-JEPA`). [Launch Interactive Lab →](https://hyfine.github.io/jepa-horizon/#arch-lab)

---

## Why This Repository Exists

JEPA research has exploded from Yann LeCun's June 2022 position paper into **15 research families** spanning vision, video, robotics, language latent reasoning, genomics, echocardiography, radar, and 6G wireless—yet newcomers and practitioners face four recurring friction points:

1. **Fragmented literature & acronym collisions** — `C-JEPA`, `S-JEPA`, `T-JEPA`, `H-JEPA`, `MJEPA`, and `VJEPA` each refer to **2–3 completely different papers**.
2. **Heuristic-to-provable shift** — Understanding when to use `EMA + Stop-Gradient` (`I-JEPA`/`V-JEPA 2.1`), `VICReg` (`PLDM`), frozen teachers (`DINO-WM`/`SALT`), `InfoNCE` (`VL-JEPA`), or single-hyperparameter provable `SIGReg` (`LeJEPA`/`LeWM`).
3. **World-model planning reality vs hype** — Separating short-horizon MPC (`V-JEPA 2-AC`), long-horizon rollout collapse (`Short Hops, Long Plans`), hierarchical subgoals (`H-JEPA`), amortized proposers (`WARP-JEPA`), and drift recovery (`Drift-JEPA`).
4. **Static awesome-lists go stale** — **JEPA Horizon** is built on a validated **Single Source of Truth (`data/`)** with zero external dependencies, deterministic animated SVG generation, machine-readable JSON/CSV exports, automated CI health checks, and a built-in **AI Auto-Update Skill**.

> **Featured Illustrated Paper Deep Dives (`docs/papers/`, 29 Attributed Original Paper Figures):**
> - [**#1 Yann LeCun (2022) Position Paper (`docs/papers/lecun-2022-ami-jepa.md`)**](docs/papers/lecun-2022-ami-jepa.md) — 7 original figures cropped from the 62-page OpenReview PDF (6-module AMI architecture, Mode-2 MPC, collapse taxonomy, JEPA & 4 non-contrastive criteria, H-JEPA planning).
> - [**#2 I-JEPA (`docs/papers/i-jepa-2023.md`)**](docs/papers/i-jepa-2023.md) — CVPR 2023 image JEPA with 3 original arXiv figures (architecture, multi-block masks, RCDM semantic visualizations).
> - [**#3 V-JEPA 2 & 2-AC (`docs/papers/v-jepa-2-2025.md`)**](docs/papers/v-jepa-2-2025.md) — 1M-hour video scaling + real Franka robot zero-shot MPC with 4 original Meta FAIR figures.
> - [**#4 LeJEPA & SIGReg (`docs/papers/lejepa-sigreg-2025.md`)**](docs/papers/lejepa-sigreg-2025.md) — Provable 1-hyperparameter isotropic Gaussian sketching with 4 original figures + NeurIPS 2026 identifiability.
> - [**#5 VL-JEPA (`docs/papers/vl-jepa-2025.md`)**](docs/papers/vl-jepa-2025.md) — Continuous text-embedding prediction VLM with all 3 original figures (-50% trainable params, 2.85× fewer decodes).
> - [**#6 LeWorldModel & H-JEPA (`docs/papers/h-jepa-lewm-2026.md`)**](docs/papers/h-jepa-lewm-2026.md) — 2026 frontier double-feature with 8 original figures (1-GPU 15M LeWM + AMI Labs' 3-level H-JEPA lifting AntMaze 18%→73.3%).
> — [Browse full deep-dive index →](docs/papers/README.md)

---

## JEPA Frontier Pulse · Q4 2026

<!-- AUTO:PULSE:START -->
| Date | Track | Milestone | Verified Breakthrough & Why It Matters |
|---|---|---|---|
| **2026-12-14** | **World Models** | [**Drift-JEPA (AAAI 2027): Drift-Aware Long-Horizon Planning**](https://arxiv.org/abs/2612.22331) | Tackles the clean-feature training vs drifted-rollout inference mismatch via a drift experience pool & context/action risk estimator. Hits 69.9% avg success across 6 benchmarks (+22.2pp over JEPA-WM, +29.2pp over DINO-WM) with zero extra inference overhead. |
| **2026-12-07** | **Long-Horizon** | [**Short Hops, Long Plans: Training-Free Graph + Short-Hop JEPA**](https://arxiv.org/abs/2612.11606) | Shows Push-T success drops from 92% (25 steps) to 31% (50) and 17% (75) under pure rollout; pairs offline state-graph search with JEPA world models restricted to reliable short hops. |
| **2026-12-03** | **Scaling Laws** | [**LeVJEPA Scaling Laws (5.5M–1.01B, 170K hrs Video)**](https://arxiv.org/abs/2612.06223) | Reducible loss scales as C^-0.176 (steeper than Chinchilla C^-0.154); optimal clips scale as N^0.49 vs N^1.19; test loss correlates with ImageNet-1K, SSv2, and LIBERO at \|r\| = 0.87–0.99. |
| **2026-11-30** | **Latent Reasoning** | [**StepJEPA: Step-Level Latent Reasoning Beats Explicit CoT by +25pp**](https://arxiv.org/abs/2611.40377) | Adds <1% parameters to turn causal LLMs into adaptive latent reasoners using SIGReg-stabilized step prediction. Reaches 80.5% on unseen 8-step arithmetic graphs at 1B (+25.0pp over CoT, 2.8× SIM-CoT). |
| **2026-11-16** | **Collapse Theory** | [**SADL: Demand-Supply Geometry of Representation Collapse**](https://arxiv.org/abs/2611.21596) | Reveals encoders start dominated by an input-shared component that BatchNorm projectors mask from regularizers; fixes collapse at the geometric root across LeWM and SSL benchmarks. |
| **2026-11-07** | **Fast Planning** | [**WARP-JEPA: 9.6–18.8× Faster Amortized Planning on Frozen H-JEPA**](https://arxiv.org/abs/2611.10806) | Replaces costly test-time gradient descent (97.7% of episode runtime) with world-model-in-the-loop causal Transformer + parallel MLP trajectory proposers; boosts success up to +33.3pp. |
| **2026-10-29** | **Theory** | [**Proving & Improving the Platonic Representation Hypothesis with JEPAs**](https://arxiv.org/abs/2610.39302) | Balestriero et al. formalize conditions under which JEPAs trained on distinct modalities converge to the same underlying world representation and derive improved training recipes. |
| **2026-10-07** | **Robotics Scaling** | [**RoboJEPA: 8B Predictor Across 12 Robot Embodiments**](https://arxiv.org/abs/2610.10515) | Meta FAIR scales robotic latent world models to 8B predictor parameters across 12 embodiments; imagination error follows a predictive power law enabling zero-shot visual goal planning. |
| **2026-10-05** | **AMI Labs Open Release** | [**H-JEPA: End-to-End Hierarchical World Models (18% → 73.3%)**](https://arxiv.org/abs/2610.06805) | Realizes LeCun's 2022 H-JEPA vision: 3-level action-conditioned JEPA stack plans top-down via subgoals, lifting Visual AntMaze from 18.0% to 73.3% (93 MIT checkpoints on Hugging Face). |
<!-- AUTO:PULSE:END -->

---

## Three Self-Supervised Paradigms at a Glance

[![Animated comparison of Joint-Embedding Architecture (Invariance), Generative Reconstruction, and JEPA Latent Prediction.](assets/paradigm-triptych.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

---

## Evolution Swimlanes (2022–2026)

[![True-Scale JEPA Evolution Swimlanes across Vision & Theory, Image & Video, World Models, Language & VLM, and Science & Industry.](assets/evolution-timeline.svg)](https://hyfine.github.io/jepa-horizon/#timeline)

Replay all **60 chronological milestones** from 1993 Siamese Networks through December 2026 in the [Interactive Timeline Replay →](https://hyfine.github.io/jepa-horizon/#timeline)

---

## Anti-Collapse Spectrum & Latent World Model Planning

[![Animated Anti-Collapse Spectrum tracing EMA+SG, VICReg, Frozen Teachers, InfoNCE, and Provable SIGReg.](assets/anticollapse-spectrum.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

[![Animated Latent World Model Mode-2 MPC Rollout vs 3-Level H-JEPA Hierarchical Top-Down Planning.](assets/world-model-planning.svg)](https://hyfine.github.io/jepa-horizon/#design-space)

Read the mathematical details, collapse diagnostics (`per-dim std`, `effective rank`, `LiDAR`, `SADL`), and PyTorch pseudocode in [`docs/architecture-guide.en.md`](docs/architecture-guide.en.md) or the full Chinese survey [`docs/deep-dive-survey.zh-CN.md`](docs/deep-dive-survey.zh-CN.md).

---

## Top 10 Must-Read Landmark Papers

<!-- AUTO:TOP10:START -->
| # | Year | Landmark Paper | Family | Why It Matters | Open Code |
|---:|---:|---|---|---|---|
| 1 | 2022 | [**JEPA 立场论文（A Path Towards AMI）**](https://openreview.net/forum?id=BZ5a1r-kVsf) | F0 Foundations & Precursors | The genesis of JEPA: 6-module AMI cognitive architecture, H-JEPA vision, and the four "abandon" theses. | — |
| 2 | 2023 | [**I-JEPA**](https://arxiv.org/abs/2301.08243) | F2 Image JEPA | First working image JEPA: multi-block masking proves latent prediction replaces hand-crafted augmentations at >10× MAE efficiency. | [GitHub ↗](https://github.com/facebookresearch/ijepa) |
| 3 | 2024 | [**V-JEPA**](https://arxiv.org/abs/2404.08471) | F3 Video JEPA | Pure feature prediction on video (90% spatiotemporal masking + L1): lays down the V-JEPA recipe and attentive probe standard. | [GitHub ↗](https://github.com/facebookresearch/jepa) |
| 4 | 2024 | [**IWM（图像世界模型）**](https://arxiv.org/abs/2403.00504) | F2 Image JEPA | Reframes JEPA as an Image World Model: conditioning, task difficulty, and predictor capacity smoothly dial invariance vs equivariance. | — |
| 5 | 2025 | [**V-JEPA 2 / V-JEPA 2-AC**](https://arxiv.org/abs/2506.09985) | F3 Video JEPA | 1M+ hours of video (ViT-g 1B) + <62h unlabeled DROID robot video -> zero-shot real-robot pick-and-place via latent MPC/CEM. | [GitHub ↗](https://github.com/facebookresearch/vjepa2) |
| 6 | 2025 | [**LeJEPA**](https://arxiv.org/abs/2511.08544) | F1 Theory, Analysis & Objectives | SIGReg (Sketched Isotropic Gaussian Regularization): provable, 1-hyperparameter, linear-time, heuristic-free JEPA in ~50 lines. | [GitHub ↗](https://github.com/galilai-group/lejepa) |
| 7 | 2025 | [**LLM-JEPA**](https://arxiv.org/abs/2509.14252) | F5 Language & Multimodal | First step bringing JEPA into LLM training via dual views (Text <-> Code) and tied-weight [PRED] tokens. | [GitHub ↗](https://github.com/galilai-group/llm-jepa) |
| 8 | 2025 | [**VL-JEPA**](https://arxiv.org/abs/2512.10942) | F5 Language & Multimodal | Vision-language model predicting continuous text embeddings instead of autoregressive tokens: 50% fewer trainable params & 2.85× fewer decodes. | — |
| 9 | 2026 | [**LeWorldModel（LeWM）**](https://arxiv.org/abs/2603.19312) | F4 World Models, Planning & Embodied | First stable end-to-end JEPA world model from raw pixels (15M params, 1 GPU, 2 losses: prediction + SIGReg), up to 48× faster planning. | [GitHub ↗](https://github.com/lucas-maes/le-wm) |
| 10 | 2026 | [**H-JEPA（分层世界模型）**](https://arxiv.org/abs/2610.06805) | F4 World Models, Planning & Embodied | AMI Labs' first open release realizing LeCun's H-JEPA: multi-timescale top-down subgoal planning lifts Visual AntMaze from 18% to 73.3%. | [GitHub ↗](https://github.com/kevinghst/H-JEPA) |
<!-- AUTO:TOP10:END -->

Explore and filter all **150 verified papers** by family (`F0`–`F14`), year, research lineage, anti-collapse strategy, and open code in the [Interactive Paper Explorer →](https://hyfine.github.io/jepa-horizon/#papers) or [`CATALOG.md`](CATALOG.md).

---

## Top Open-Source JEPA Repositories (Live Verified)

<!-- AUTO:TOP_REPOS:START -->
| Repository | Maintainer | Method | Stars (Verified) | License | Best For |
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

[![JEPA Horizon Dataset Atlas: 15 Methodology Families, Yearly Publication Growth, and Top Open-Source Repos.](assets/family-distribution.svg)](https://hyfine.github.io/jepa-horizon/#families)

### 60-Second Quickstart

```python
# 1. Load V-JEPA 2 (1B ViT-g) via Hugging Face transformers
from transformers import AutoModel, AutoVideoProcessor
model = AutoModel.from_pretrained("facebook/vjepa2-vitg-fpc64-384")
processor = AutoVideoProcessor.from_pretrained("facebook/vjepa2-vitg-fpc64-384")
```

```bash
# 2. Install provable heuristic-free LeJEPA / SIGReg
pip install lejepa

# 3. Run AMI Labs' H-JEPA (MIT, 93 checkpoints on Hugging Face)
git clone https://github.com/kevinghst/H-JEPA && cd H-JEPA
python main_hjepa.py --config-name ant_hjepa_l3 seed=42
```

---

## Repository Architecture & Extensibility

`jepa-horizon` uses a **zero-dependency, Single Source of Truth (SSOT)** architecture (`Node >= 20`, pure ESM) so adding newly published JEPA papers, repos, checkpoints, or benchmarks takes seconds and automatically updates every table, SVG, export, and web view:

```text
data/
  papers.json          # 150 verified papers (EN + ZH metadata, arXiv/GitHub URLs)
  repos.json           # 66 live-audited open-source repos
  timeline.json        # 60 chronological milestones (1993–2026)
  resources.json       # 15 families, 16 design-space rows, 18 checkpoints, 23 benchmarks, 57 learning links, 67 glossary terms
  catalog.mjs          # Unified data loader + lineages, Top-10, naming conflicts
  insights.mjs         # Q4 pulse, 6 interactive architecture blueprints, 7-paradigm matrix, decision compass, open problems
scripts/
  build.mjs            # Strict schema validation + deterministic generation of SVGs, bundle.js, CATALOG.md, glossaries, exports & README blocks
  render-svgs.mjs      # 6 animated publication-grade SVG renderers
  audit-health.mjs     # Relative link integrity, metadata parity & live URL probe
tests/
  horizon.test.mjs     # Node built-in test suite verifying data, SVG, build & UI contracts
```

```bash
# Validate data & regenerate all SVGs, bundle.js, CATALOG.md, exports, and README blocks
npm run build

# Verify deterministic build parity, run test suite & audit repo health
npm run check && npm test && npm run audit:health
```

---

## Autonomous Updates & Refactoring (AI Skill)

This repository includes a dedicated AI agent skill — **[`jepa-horizon-update`](.github/skills/jepa-horizon-update/SKILL.md)** (with exact schemas & audit rules in [`references/update-checklist.md`](.github/skills/jepa-horizon-update/references/update-checklist.md)) — enabling AI coding assistants (GitHub Copilot, Claude Code, etc.) to autonomously search arXiv/GitHub/blogs for the latest JEPA papers & repos since `asOf`, refresh live GitHub stars, update SSOT JSON/MJS data, audit & refactor the codebase, rebuild all SVGs & bilingual docs, run every test gate, and push cleanly.

```bash
# Optional: install globally for GitHub Copilot CLI / VS Code user skills
mkdir -p ~/.copilot/skills
cp -r .github/skills/jepa-horizon-update ~/.copilot/skills/jepa-horizon-update
```

Then simply prompt your coding agent:
> *"Run `jepa-horizon-update` to fetch the latest JEPA papers, open-source repos, and star counts since `asOf`, rebuild all SVGs and docs, run all tests, and push."*

---

## Citation & License

- **Code & Observatory (`scripts/`, `assets/`, `index.html`)**: [MIT License](LICENSE)
- **Curated Data, Survey & Documentation (`data/`, `docs/`, `CATALOG.md`)**: [CC BY 4.0](LICENSE)
- **Citation**: See [`CITATION.cff`](CITATION.cff)
