---
name: jepa-horizon-update
description: Autonomously update and refactor the JEPA Horizon repository (hyfine/jepa-horizon). Use when asked to run a daily/periodic JEPA update, search arXiv/GitHub/Hugging Face/blogs for new Joint Embedding Predictive Architecture (JEPA) papers, world models, checkpoints, or repos since asOf, refresh live GitHub stars, audit and refactor the repository, or rebuild all animated SVGs, bilingual docs, and interactive web observatory artifacts.
---

# JEPA Horizon — Autonomous Update & Refactor Skill

## Overview

End-to-end autonomous maintenance workflow for **JEPA Horizon** (`hyfine/jepa-horizon`): discover newly published JEPA papers on arXiv/OpenReview, new open-source GitHub repositories, new Hugging Face checkpoints, and official Meta FAIR / AMI Labs / LeCun-Balestriero releases since the repo's current `asOf` snapshot; refresh live GitHub star counts & licenses via `gh api`; apply strictly primary-sourced bilingual (EN + 简体中文) SSOT updates; audit and surgically refactor the codebase; deterministically rebuild all 6 animated SVGs, `assets/bundle.js`, `CATALOG.md`, glossaries, JSON/CSV exports, and README `AUTO` blocks; and pass every verification gate before committing and pushing.

## When to Use

- User asks to update `jepa-horizon` ("日常更新 JEPA", "自动更新 jepa-horizon", "检索最新 JEPA paper 和 repo", "update jepa horizon", "/jepa-horizon-update").
- User asks to refresh live GitHub star counts, add newly released checkpoints (V-JEPA, H-JEPA, LeJEPA, LeWM, VL-JEPA, etc.), or audit newly published JEPA world-model / latent-reasoning papers.
- User asks to review and refactor the repo's build pipeline, animated SVGs, interactive Architecture Lab (`index.html` / `assets/app.js`), docs, or CI checks.

## Operating Modes

1. **Full Update + Refactor (default):** Run Phases 0 through 5 end-to-end.
2. **Stars & Weights Refresh:** Refresh live GitHub stars/licenses in `data/repos.json` via `gh api` + check Hugging Face for new checkpoints, then run Phase 5.
3. **Audit & Refactor Only:** Skip web discovery; run Phase 4 + Phase 5.

## Mandatory Epistemic Guardrails

Never violate these rules (see `EVIDENCE.md` and `references/update-checklist.md`):

1. **Primary sources only (`https://`).** Every paper must cite arXiv (`https://arxiv.org/abs/...`), OpenReview, conference proceedings, or publisher DOI. Fetch the arXiv abstract page to verify exact title, first author, and submission date before adding.
2. **Strict acronym collision hygiene.** Check whether a new paper's acronym collides with existing ones (`C-JEPA`, `S-JEPA`, `T-JEPA`, `H-JEPA`, `MJEPA`, `VJEPA`, etc.). If a new collision appears, add it to `namingConflicts` in `data/catalog.mjs`.
3. **Honest date precision.** Use `YYYY-MM-DD` only when verified from the primary submission/launch date; never exceed `asOf`.
4. **Live GitHub metadata.** Refresh stars, SPDX licenses, and archived status directly via `gh api repos/<owner>/<repo>` rather than guessing.
5. **Press attribution.** Mark funding/company news (e.g., AMI Labs announcements without primary press releases) as "reportedly" / "据报道" with primary article URLs.
6. **Zero shell-expansion corruption.** Always use single-quoted heredocs (`python3 - <<'EOF'` / `node - <<'EOF'`) or the `edit` tool.

## Workflow

### Phase 0 · Baseline Inspection

1. Check `git status`, recent `git log --oneline -n 5`, and read `asOf` from `data/catalog.mjs`.
2. Determine today's date (`YYYY-MM-DD`) and delta window (`old asOf` → `today`).
3. Run baseline validation:
   ```bash
   npm run check && npm test && npm run audit:health
   ```

### Phase 1 · Autonomous Multi-Track Discovery (`old asOf` → `today`)

Run parallel web searches & GitHub checks across four tracks:

1. **arXiv JEPA Papers:** Query `site:arxiv.org "Joint Embedding Predictive" OR "Joint-Embedding Predictive" OR "JEPA"` filtered to months since `old asOf`, covering theory/anti-collapse (`SIGReg`/`LeJEPA`), video (`V-JEPA`), world models/planning (`H-JEPA`/`LeWM`/`Drift-JEPA`/`WARP-JEPA`), language/VLM (`VL-JEPA`/`LLM-JEPA`/`StepJEPA`), and science/medical domains.
2. **Core Organizations & Labs:** Check Meta FAIR (`facebookresearch`), Balestriero / NYU / Brown (`galilai-group`), AMI Labs, Apple MLR, and `AI-in-Transportation-Lab/awesome-jepa` for major releases, weights, or benchmarks.
3. **Hugging Face Checkpoints:** Check new model collections/weights under `facebook`, `jepa-world-models`, and authors of newly discovered papers.
4. **Live GitHub Star & License Refresh:** Query `gh api repos/<owner>/<repo>` for top and newly added repositories in `data/repos.json`.

Verify every candidate URL before adding it to SSOT.

### Phase 2 · SSOT Bilingual Data Layer Update

Consult `references/update-checklist.md` for exact field schemas:

1. **`data/papers.json`**: Append verified papers with sequential IDs (`P151`, ...), valid `family` (`F0`–`F14`), `lineage` (`meta-fair` / `lecun-school` / `apple-mlr` / `community`), `date`, `year`, `venue`, `antiCollapse`, `rating` (`1`–`5`), `summaryZh`, `paperUrl`, and `codeUrl`. Keep chronological sort (`date`, `id`).
2. **`data/repos.json`**: Append verified open-source repos and refresh live `stars`, `license`, and `archived` flags.
3. **`data/timeline.json`**: Append major paper/release/industry milestones (keep chronological sort).
4. **`data/resources.json`**: Update `models` (new checkpoints), `designSpace` (if a new canonical architecture emerges), `benchmarks`, `learning` (notable blogs/talks/surveys), and `glossary`.
5. **`data/catalog.mjs` & `data/insights.mjs`**:
   - Bump `asOf` in `data/catalog.mjs` and `pulseWindow` in `data/insights.mjs`.
   - Keep `latestPulse` sorted newest-first (~9 high-impact cards for a balanced 3×3 grid).
   - Update `archBlueprints`, `recommendations`, `openProblems`, or `namingConflicts` when architectural shifts warrant it.

### Phase 3 · Metadata, SVGs & Docs Alignment

1. Bump `version` (`YYYY.MM.DD`) in `package.json`, `version` & `date-released` in `CITATION.cff`, and snapshot date in `EVIDENCE.md` and `index.html`.
2. Update `scripts/render-svgs.mjs` (`renderEvolutionTimelineSVG()` nodes) if a new ★★★★★ milestone should appear on the swimlane plate, ensuring zero text overlap.
3. Prepend a concise dated release entry to `CHANGELOG.md`.
4. **High-Value Paper Deep Dives (`docs/papers/`)**: When a landmark ★★★★★ JEPA paper drops, extract its key original figures from `https://arxiv.org/html/<id>` (or PDF via PDFKit/PyMuPDF) into `docs/papers/figures/<slug>/`, write a structured Markdown deep dive in `docs/papers/<slug>.md` with explicit per-figure academic citations (authors, title, venue/year, figure number, primary URL), register it in `docs/papers/README.md`, `paperDeepDives` in `data/insights.mjs`, and `scripts/audit-health.mjs`.

### Phase 4 · Global Repo Audit & Surgical Refactoring

Inspect the repository like a top open-source maintainer:

- **SSOT Integrity:** Ensure no hardcoded dates/counts drifted in `index.html`, `assets/app.js`, or `scripts/`.
- **Observatory UX:** Verify bilingual EN/中文 parity, dark/light contrast, zero external CDN dependencies, and live Architecture Lab SVG responsiveness.
- **Validation & Tests:** Add permanent assertions in `scripts/build.mjs` or `tests/horizon.test.mjs` for any newly discovered edge case.

### Phase 5 · Deterministic Build, Verification, Commit & Push

Run the full verification suite — **never commit or push until every command passes with 0 errors**:

```bash
npm run build
npm run check
npm test
npm run audit:health
node --check scripts/build.mjs scripts/render-svgs.mjs scripts/audit-health.mjs assets/app.js assets/bundle.js
```

Optionally probe primary URLs:
```bash
npm run audit:urls
```

Verify `git status` is clean of temp files/secrets, then commit and push to `origin main`:
```bash
git add -A
git commit -m "chore(jepa): update snapshot to YYYY-MM-DD (brief highlight)"
git push origin HEAD
```

Report a concise summary of newly added papers/repos/weights (with primary URLs), refreshed star highlights, refactorings applied, verification outcomes, and the pushed commit hash.
