# Evidence Policy & Epistemic Standards (`EVIDENCE.md`)

**Snapshot Date:** `2026-12-25`

Every paper, benchmark figure, repository star count, and industry milestone in **JEPA Horizon** follows five mandatory epistemic rules:

1. **Primary Sources Only (`https://`)**
   - Every paper entry cites its primary arXiv abstract, OpenReview forum, conference proceedings (CVPR/ICML/NeurIPS/ICLR/ECCV/WACV/TMLR/ACM CSUR), or publisher DOI.
   - Benchmark metrics (e.g., ImageNet-1K linear probing, SSv2 attentive probe, IntPhys VoE, Visual AntMaze success rate, Metaworld planning success) are taken verbatim from the primary paper or official release notes.
   - Industry/funding news (e.g., AMI Labs seed round) is explicitly distinguished as press-reported ("reportedly" / "据报道") with linked press sources.

2. **Honest Date Precision**
   - Dates use `YYYY-MM-DD` when verified from arXiv submission timestamps or official launch announcements; otherwise `YYYY-MM` or `YYYY`. No dates are fabricated or extrapolated past `asOf`.

3. **Live-Audited Open-Source Metadata**
   - Repository star counts and SPDX license identifiers in `data/repos.json` are refreshed directly via the GitHub REST API (`gh api repos/<owner>/<repo>`) on the snapshot date (`2026-12-25`) rather than copied blindly from stale aggregators.

4. **Strict Acronym Disambiguation**
   - Because JEPA acronyms frequently collide (`C-JEPA`, `S-JEPA`, `T-JEPA`, `H-JEPA`, `MJEPA`, `VJEPA`), every entry carries a unique paper ID (`P001`–`P178`), full paper title, first author, and primary URL, and collisions are explicitly cataloged in `data/catalog.mjs` and [`docs/glossary.en.md`](docs/glossary.en.md).

5. **Single Source of Truth & Automated Verification**
   - All static Markdown tables (`CATALOG.md`, `README.md` / `README.zh-CN.md` `AUTO` blocks, `docs/glossary.*.md`), animated SVGs (`assets/*.svg`), machine exports (`data/exports/*`), and browser observatory data (`assets/bundle.js`) are generated deterministically by `scripts/build.mjs` and verified in CI (`npm run check && npm test && npm run audit:health`).
