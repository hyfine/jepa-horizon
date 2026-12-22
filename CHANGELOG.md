# Changelog

All notable snapshot updates and architectural improvements to **JEPA Horizon** are documented in this file.

## [2026.12.22] — Autonomous Daily Update (+14 Papers, +5 Repos, Live Stars & SSOT Refactor)

### Added
- **14 Verified arXiv Papers (`P151`–`P164`, 150 → 164 total):**
  - **ICLR 2027 / AAAI 2027 Breakthroughs:** `WorldFlow: States Before Pixels` (`arXiv:2612.35523`, native V-JEPA Riemannian flow text-to-video), `Language-Reasoning JEPA` (`arXiv:2612.35332`), `How World Models Misjudge Actions` (`arXiv:2612.32755`, causal audit of LeWM), `S²-JEPA` (`arXiv:2612.29447`, 96% self-sparsifying JEPA), and `PhaseJEPA` (`arXiv:2612.26644`, AAAI 2027 unitary spectral dynamics).
  - **Formal Theory & Frontiers:** `Why JEPA and LeJEPA Can Fail at Every Global Optimum` (`arXiv:2612.26987`, with Lean 4 formal proofs), `360°-JEPA` (`arXiv:2612.22573`, 1.5 GPU-hr panoramic ray-aligned adaptation + `360RepBench`), `DR-JEPA` (`arXiv:2612.35193`, 30M dead-reckoning JEPA across 40 LIBERO tasks), `ChangeJEPA` (`2612.32781`), `Res-JEPA` (`2612.30832`), `JEPA-SIM` (`2612.27831`), `A²-JEPA` (`2612.28528`), `2-Bit Leech Lattice JEPA WM` (`2612.29741`), and `Hamiltonian-Native JEPA` (`2612.27936`, quantum Ising sampler).
- **5 New Open-Source Repositories (66 → 71 total) & Live Star Refresh (65 repos probed):**
  - Added `DeepCybo-PhysAI/360-JEPA` (1,256★ MIT), `jsmy-CTH/why-jepa-can-fail` (28★), `KlingAIResearch/WorldFlow` (Apache-2.0), `pjmalandrino/llvq-tetra` (Apache-2.0), and `LounesMD/JEPath` (MIT).
  - Refreshed live stars via GitHub API: `zju3dv/INTACT-JEPA` (`746 → 1,449★`), `zju3dv/SADL` (`291 → 429★`), `facebookresearch/vjepa2` (`5,007 → 5,050★`), `facebookresearch/jepa` (`4,258 → 4,327★`), `lucas-maes/le-wm` (`4,712 → 4,730★`), `galilai-group/stable-pretraining` (`365 → 404★`).
- **Checkpoints, Benchmarks & Disambiguation:** Added Hugging Face checkpoint suite `Sofilyzia/360-JEPA` (18 → 19), `360RepBench` (23 → 24), 6 timeline milestones (60 → 66), and updated `H-JEPA` naming-conflict note for `Hamiltonian-Native JEPA`.

### Changed & Refactored
- **Living Growth Tree (`scripts/render-panorama.mjs`):** Added 4 late-December landmark nodes (`Why Fail`, `360°-JEPA`, `Lang-JEPA`, `WorldFlow`; 61 → 65 landmarks) while preserving 0-overlap / 0-overflow invariants.
- **SSOT Hygiene (`assets/app.js` & `index.html`):** Eliminated hardcoded benchmark/design-space counts and static footer snapshot date by dynamically binding `bm_list_title`, `ds_matrix_title`, and `#footer-meta` to `window.JEPA_HORIZON`.

## [2026.12.16] — Visual Panorama Upgrade (Growth Tree + 5 Coordinates + Editorial Observatory)

### Upgraded
- **Original JEPA Visual Panorama (`scripts/render-panorama.mjs`, 5 new deterministic SVGs -> 11 total):**
  - Wide animated **Energy-Well Hero Banner** (`jepa-hero-banner.svg`).
  - Bilingual **Living JEPA Growth Tree** (`jepa-growth-tree.svg` & `jepa-growth-tree-zh.svg`, 1980×1320): 6 organic trunks (`A`–`F`), 8 density-calibrated time eras, 61 curated landmark nodes with upward-curving botanical Bézier twigs, institution tags, and mathematically guaranteed zero pill overlap / zero text overflow.
  - Bilingual **Five Independent Coordinates** (`jepa-coordinates-en.svg` & `jepa-coordinates-zh.svg`, 1280×860) for orthogonal JEPA paper analysis.
- **Editorial Observatory Upgrade (`index.html`, `assets/style.css`, `assets/app.js`):**
  - Upgraded to Obsidian Observatory Dark + Warm Archival Ivory Light themes with serif display typography.
  - Added **Interactive Living Growth Tree** directly on the homepage with `▶ Grow Canopy` chronological replay, trunk & `★5` filters, and clickable paper dossiers linking straight to arXiv, GitHub, and illustrated deep dives.
  - Upgraded `README.md` & `README.zh-CN.md` with full-width hero banner, 10-second routing table, and Visual Panorama section.

## [2026.12.16] — Initial Public Release + Illustrated Paper Deep-Dive Library

### Added
- **Illustrated Landmark Paper Deep-Dive Library (`docs/papers/`, 29 Attributed Original Figures):**
  - 6 richly illustrated deep-dive reports with locally archived original paper figures and full academic source citations: **Yann LeCun 2022 AMI Position Paper** (7 figures cropped from OpenReview PDF), **I-JEPA** (3 figures), **V-JEPA 2 & 2-AC** (4 figures), **LeJEPA & SIGReg** (4 figures), **VL-JEPA** (3 figures), and **LeWorldModel & AMI Labs H-JEPA** (8 figures), wired into the Web Observatory gallery, bilingual READMEs, health audit, and tests.
- **Single Source of Truth Data Layer (`data/`):**
  - **150 verified papers** spanning 1993–2026 (`P001`–`P150`), combining all 147 curated works from `JEPA_Resource_Hub` with 3 newly verified Nov–Dec 2026 arXiv breakthroughs (`WARP-JEPA`, `HieraJEPA`, `Drift-JEPA`) and updated metrics for `StepJEPA`, `LeVJEPA Scaling Laws`, and `H-JEPA`.
  - **66 open-source repositories** across 8 categories with live GitHub star counts & SPDX licenses verified via GitHub API on `2026-12-16` (`facebookresearch/vjepa2` 5,007★, `lucas-maes/le-wm` 4,712★, `facebookresearch/jepa` 4,258★, `galilai-group/stable-worldmodel` 2,341★, `galilai-group/lejepa` 1,433★, etc.).
  - **60 chronological timeline events**, **15 methodology families (`F0`–`F14`)**, **16-method design-space matrix**, **18 public checkpoint suites** (including `jepa-world-models/h-jepa` 93 checkpoints on Hugging Face), **23 benchmarks**, **57 curated learning resources**, **67 glossary terms**, and **6 acronym collision disambiguations**.
- **6 Animated Publication-Grade SVGs (`scripts/render-svgs.mjs`):**
  - `hero-jepa-core.svg`, `paradigm-triptych.svg`, `evolution-timeline.svg`, `anticollapse-spectrum.svg`, `world-model-planning.svg`, and `family-distribution.svg`.
- **Zero-Dependency Bilingual Interactive Web Observatory (`index.html`, `assets/app.js`, `assets/style.css`):**
  - Live interactive **Architecture Lab** with dynamic animated SVG rewiring across 6 canonical JEPA blueprints (`I-JEPA`, `V-JEPA 2/2.1`, `LeJEPA+SIGReg`, `VL-JEPA`, `LeWM`, `H-JEPA`), chronological **Timeline Replay**, **Decision Compass**, **150-Paper Explorer**, **66-Repo & Weights Hub**, and EN/中文 + Light/Dark toggles.
- **Comprehensive Bilingual Docs & Auto-Update Skill:**
  - `README.md`, `README.zh-CN.md`, `CATALOG.md`, `docs/deep-dive-survey.zh-CN.md`, `docs/architecture-guide.{en,zh-CN}.md`, `docs/reading-roadmap.{en,zh-CN}.md`, auto-generated `docs/glossary.{en,zh-CN}.md`, and `.github/skills/jepa-horizon-update/` autonomous maintenance skill.
