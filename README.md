<p align="center"><b>English</b> · <a href="README.zh-CN.md">简体中文 →</a></p>

<a href="https://hyfine.github.io/jepa-horizon/"><img src="assets/jepa-hero-banner.svg" alt="JEPA Horizon — Predict in representation space, discard pixel noise, plan in latent worlds"></a>

<!-- AUTO:BADGES:START -->
<p align="center">
  <a href="https://github.com/hyfine/jepa-horizon/actions/workflows/validate.yml"><img src="https://github.com/hyfine/jepa-horizon/actions/workflows/validate.yml/badge.svg" alt="Validate CI"></a>
  <img src="https://img.shields.io/badge/snapshot-2026--12--25-0891b2?style=flat" alt="Snapshot 2026-12-25">
  <img src="https://img.shields.io/badge/papers-178_verified-1e40af?style=flat" alt="178 papers">
  <img src="https://img.shields.io/badge/open_repos-78-047857?style=flat" alt="78 open repos">
  <img src="https://img.shields.io/badge/families-15-7c3aed?style=flat" alt="15 families">
  <img src="https://img.shields.io/badge/must--read-10_landmarks-d97706?style=flat" alt="10 landmarks">
  <img src="https://img.shields.io/badge/license-MIT_%2F_CC_BY_4.0-475569?style=flat" alt="License MIT / CC BY 4.0">
</p>
<!-- AUTO:BADGES:END -->

<p align="center">
  <a href="https://hyfine.github.io/jepa-horizon/"><strong>🌐 Live Interactive Observatory</strong></a> ·
  <a href="https://hyfine.github.io/jepa-horizon/#growth-tree-stage"><strong>🌳 Interactive Growth Tree</strong></a> ·
  <a href="https://hyfine.github.io/jepa-horizon/#arch-lab"><strong>⚡ Architecture Lab</strong></a> ·
  <a href="docs/papers/README.md"><strong>📖 6 Illustrated Deep Dives (29 Orig. Figs)</strong></a> ·
  <a href="docs/jepa-embodied-vla-wam-research-guide.zh-CN.md"><strong>🤖 VLA/WAM Research Guide (ZH)</strong></a> ·
  <a href="CATALOG.md"><strong>📚 Master Catalog (178 Papers · 78 Repos)</strong></a>
</p>

# JEPA Horizon

> **One primary-source observatory for Joint Embedding Predictive Architectures (JEPA) and Latent World Models:** tracking the shift from pixel reconstruction and hand-crafted augmentations to representation-space prediction, provable anti-collapse (`SIGReg`), and hierarchical latent planning (`H-JEPA`) across **178 verified papers**, **78 live-audited open-source repos**, **15 methodology families**, **19 public weight suites**, and **6 illustrated landmark deep dives** — 100% offline with zero external runtime dependencies.

### Start here in 10 seconds

| If you want to… | Go directly to | What you get |
|---|---|---|
| **See the whole JEPA landscape at once** | [Interactive Living Growth Tree](https://hyfine.github.io/jepa-horizon/#growth-tree-stage) · [5 Independent Coordinates](#visual-panorama-growth-tree--five-independent-coordinates) | 67 landmarks rising across 6 trunks (`A–F`) & 8 eras + 5 orthogonal lenses to dissect any JEPA paper |
| **Master core mechanisms & equations** | [Interactive Architecture Lab](https://hyfine.github.io/jepa-horizon/#arch-lab) · [Architecture Guide](docs/architecture-guide.en.md) | Live animated blueprints (`I-JEPA` → `V-JEPA 2.1` → `LeJEPA` → `VL-JEPA` → `LeWM` → `H-JEPA`), PyTorch `SIGReg` & collapse diagnostics |
| **Build JEPA into VLA / WAM / Robotics** | [JEPA × Embodied AI & VLA/WAM Research Guide (ZH)](docs/jepa-embodied-vla-wam-research-guide.zh-CN.md) | Dual-cortex LLM vs JEPA analysis, 4-module VLA/WAM Action-Expert leverage map, 4 bespoke SVGs, PyTorch sketches & 6 high-potential 2027 research bets |
| **Read landmark papers with original figures** | [6 Illustrated Paper Deep Dives](docs/papers/README.md) · [Full Chinese Survey](docs/deep-dive-survey.zh-CN.md) | 29 attributed original figures extracted directly from LeCun 2022 PDF & arXiv papers |
| **Pick codebases & checkpoints to run today** | [78 Live-Audited Repos & 19 Weight Suites](https://hyfine.github.io/jepa-horizon/#ecosystem) · [Master Catalog](CATALOG.md) | Live GitHub star counts, licenses, `transformers` / `lejepa` / `H-JEPA` 60-second quickstarts |

---

## Visual Panorama: Growth Tree & Five Independent Coordinates

Explore the [interactive living growth tree](https://hyfine.github.io/jepa-horizon/#growth-tree-stage) (press **▶ Grow Canopy**, filter by trunk `A–F` or `★5` landmarks, and click any pill for a full paper dossier + deep-dive link).

[![JEPA Living Growth Tree · Six-Trunk Research Canopy from 1993 Siamese Networks and LeCun 2022 Manifesto through December 2026.](assets/jepa-growth-tree.svg)](https://hyfine.github.io/jepa-horizon/#growth-tree-stage)

[![Five Independent Coordinates to Read Any JEPA Paper: Domain Trunk A-F, View Geometry (x,y,z), Anti-Collapse Regime, Inference/Action Loop, and Evidence/Drift/Budget.](assets/jepa-coordinates-en.svg)](https://hyfine.github.io/jepa-horizon/#coordinates)

---

## Featured Illustrated Paper Deep Dives (29 Attributed Original Figures)

Every deep dive in [`docs/papers/`](docs/papers/README.md) archives original high-resolution figures directly from OpenReview / arXiv with explicit per-figure academic citations:

| # | Deep Dive | Paper &amp; Venue | Original Figures Included |
|---:|---|---|---|
| 1 | [**Yann LeCun (2022) AMI Position Paper**](docs/papers/lecun-2022-ami-jepa.md) | *A Path Towards Autonomous Machine Intelligence* (OpenReview v0.9.2) | **7 PDF-cropped figures**: 6-module AMI (Fig. 2), Mode-2 MPC (Fig. 4), Collapse taxonomy (Fig. 10), JEPA &amp; 4 criteria (Fig. 12–13), H-JEPA planning (Fig. 15–16) |
| 2 | [**I-JEPA**](docs/papers/i-jepa-2023.md) | `arXiv:2301.08243` · CVPR 2023 (Meta FAIR) | **3 figures**: Architecture (Fig. 3), Multi-Block masks (Fig. 4), RCDM predictor visualizations (Fig. 6) |
| 3 | [**V-JEPA 2 &amp; V-JEPA 2-AC**](docs/papers/v-jepa-2-2025.md) | `arXiv:2506.09985` · Meta FAIR (Jun 2025) | **4 figures**: 2-stage overview, 300M block-causal predictor, MPC planning, real Franka robot pick-and-place |
| 4 | [**LeJEPA &amp; SIGReg**](docs/papers/lejepa-sigreg-2025.md) | `arXiv:2511.08544` · Balestriero &amp; LeCun (Nov 2025) | **4 figures**: SIGReg manifold sketching (Fig. 2), loss-vs-probe selection plane (Fig. 10), emergent segmentation (Fig. 13) |
| 5 | [**VL-JEPA**](docs/papers/vl-jepa-2025.md) | `arXiv:2512.10942` · Meta FAIR / HKUST (Dec 2025) | **3 figures**: Architecture vs token VLM (Fig. 2), fair comparison (-50% params, Fig. 3), 2.85× selective decoding (Fig. 4) |
| 6 | [**LeWorldModel &amp; AMI Labs H-JEPA**](docs/papers/h-jepa-lewm-2026.md) | `arXiv:2603.19312` &amp; `arXiv:2610.06805` (2026 Frontier) | **8 figures**: LeWM 2-loss pipeline, WM taxonomy, 48× CEM planning, Cube rollout + H-JEPA 3-level AntMaze (18%→73.3%), depth probes, cost heatmaps &amp; DROID IDM |

---

## JEPA Frontier Pulse · Q4 2026

<!-- AUTO:PULSE:START -->
| Date | Track | Milestone | Verified Breakthrough & Why It Matters |
|---|---|---|---|
| **2026-12-24** | **Fast Planning** | [**LS-JEPA: Long Short-Term Forward & Inverse Dynamics for Fast Planning**](https://arxiv.org/abs/2612.40732) | Breaks the single-step JEPA prediction limit by combining one-step + fixed-horizon autoregressive rollout with an endpoint-conditioned decoder reconstructing both single and multi-step actions from latent displacements. |
| **2026-12-23** | **SIGReg Audit** | [**Beyond Representation Collapse: How Action Learning Reshapes JEPA Features**](https://arxiv.org/abs/2612.39328) | Auditing LeWM+SIGReg across 4 robot manipulation adaptation regimes shows neither closer Gaussian match nor higher effective rank predicts better control—keeping SIGReg during fine-tuning lowers success in every run. |
| **2026-12-23** | **Humanoid Control** | [**LatentBFM: Online TD-JEPA for Zero-Shot Humanoid Whole-Body Control**](https://arxiv.org/abs/2612.39159) | Replaces contrastive Forward-Backward (FB) orthonormality constraints with online TD-JEPA, learning a physically richer unified state-task latent space for promptable pose goals, motion tracking, and reward control. |
| **2026-12-23** | **Enterprise WM** | [**ERP-JEPA & ERP-200k: Latent World Models for Enterprise Software**](https://arxiv.org/abs/2612.38630) | Predicts learned latents of both the next GUI page and hidden ERP database (stock/ledger) transitions without generating text, releasing 218,509 paired ERPNext state transitions (ERP-200k). |
| **2026-12-22** | **Implicit Compression** | [**Roll-JEPA (634★): 20M Policy Hits 96.7% on 40 LIBERO Tasks in 2 Hrs**](https://arxiv.org/abs/2612.37438) | Pairs factorized future latent prediction with action supervision to prevent collapse implicitly (no EMA target or explicit regularizer), scoring 96.7% on 40 LIBERO tasks, 64.3% DexJoCo, and 86.3%/83.2% RoboTwin 2.0. |
| **2026-12-22** | **Stall Recovery** | [**ECP-JEPA: Fixing Closed-Loop Stalls via Execution-Conditioned Planning**](https://arxiv.org/abs/2612.37206) | Diagnoses Markovian limit-cycle stalls in latent MPC where memoryless replanning repeats failed actions, introducing Execution-Conditioned Planning (MIT code) to turn episode latent history into a corrective signal. |
| **2026-12-21** | **JEPA × Video Gen** | [**WorldFlow (ICLR 2027): States Before Pixels in Native V-JEPA Space**](https://arxiv.org/abs/2612.35523) | KlingAI Research decouples world-state modeling from pixel rendering: a Riemannian flow model generates unified world states directly in native V-JEPA space before VAE rendering, yielding aligned RGB, depth, flow, segmentation, and pose. |
| **2026-12-21** | **Language Planning** | [**Language-Reasoning JEPA (ICLR 2027): Latent World Model for Language**](https://arxiv.org/abs/2612.35332) | Transfers action-conditioned JEPA world-model planning to natural-language reasoning: predicts post-step latent problem states before committing tokens so planners search over semantically equivalent trajectories. |
| **2026-12-16** | **Formal Theory** | [**Why JEPA and LeJEPA Can Fail at Every Global Optimum (Lean 4)**](https://arxiv.org/abs/2612.26987) | Constructs a stationary process where inputs allow 99% accuracy yet every non-constant global optimum of white self-prediction and two-view LeJEPA+SIGReg yields only 1% accuracy (990,001 distinct accuracies at equal loss). |
<!-- AUTO:PULSE:END -->

---

## Core Mechanism, Anti-Collapse Spectrum &amp; World Model Planning

[![Animated comparison of Joint-Embedding Architecture (Invariance), Generative Reconstruction, and JEPA Latent Prediction.](assets/paradigm-triptych.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

[![Animated Anti-Collapse Spectrum tracing EMA+SG, VICReg, Frozen Teachers, InfoNCE, and Provable SIGReg.](assets/anticollapse-spectrum.svg)](https://hyfine.github.io/jepa-horizon/#arch-lab)

[![Animated Latent World Model Mode-2 MPC Rollout vs 3-Level H-JEPA Hierarchical Top-Down Planning.](assets/world-model-planning.svg)](https://hyfine.github.io/jepa-horizon/#coordinates)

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

---

## Top Open-Source JEPA Repositories (Live Verified)

<!-- AUTO:TOP_REPOS:START -->
| Repository | Maintainer | Method | Stars (Verified) | License | Best For |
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

[![JEPA Horizon Dataset Atlas: 15 Methodology Families, Yearly Publication Growth, and Top Open-Source Repos.](assets/family-distribution.svg)](https://hyfine.github.io/jepa-horizon/#ecosystem)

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

## Autonomous Updates &amp; Refactoring (AI Skill)

This repository ships with a dedicated AI agent skill — **[`jepa-horizon-update`](.github/skills/jepa-horizon-update/SKILL.md)** (schema &amp; audit rules in [`references/update-checklist.md`](.github/skills/jepa-horizon-update/references/update-checklist.md)) — enabling AI coding assistants to autonomously search arXiv/GitHub/Hugging Face for new JEPA papers &amp; repos since `asOf`, refresh live GitHub stars, add illustrated deep dives, rebuild all 11 deterministic SVGs &amp; bilingual docs, run every test gate, and push cleanly.

```bash
# Validate SSOT data, regenerate all 11 SVGs, bundle.js, CATALOG.md, exports & README blocks
npm run build && npm run check && npm test && npm run audit:health
```

---

## Citation &amp; License

- **Code &amp; Observatory (`scripts/`, `assets/`, `index.html`)**: [MIT License](LICENSE)
- **Curated Data, Survey &amp; Documentation (`data/`, `docs/`, `CATALOG.md`)**: [CC BY 4.0](LICENSE)
- **Citation**: See [`CITATION.cff`](CITATION.cff)
