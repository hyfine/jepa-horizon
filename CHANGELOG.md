# Changelog

All notable snapshot updates and architectural improvements to **JEPA Horizon** are documented in this file.

## [2026.12.16] — Initial Public Release

### Added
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
