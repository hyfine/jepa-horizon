# Changelog

All notable snapshot updates and architectural improvements to **JEPA Horizon** are documented in this file.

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
