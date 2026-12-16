# Contributing to JEPA Horizon

We welcome primary-sourced contributions of new JEPA papers, open-source implementations, pretrained weights, benchmarks, and bug fixes!

## How to Add a New JEPA Paper or Repository

1. **Verify the primary source** (`https://arxiv.org/abs/...`, OpenReview, official conference proceedings, or GitHub repository URL). Check `data/papers.json` to ensure it is not already indexed and check [`EVIDENCE.md`](EVIDENCE.md) for naming-conflict guidelines.
2. **Edit the Single Source of Truth (`data/`):**
   - **Papers:** Append to `data/papers.json` with the next sequential ID (`P151`, ...), verified `date`, `family` (`F0`–`F14`), `lineage`, `antiCollapse`, `rating` (`1`–`5`), `paperUrl`, and optional `codeUrl`.
   - **Repos:** Append to `data/repos.json` with exact `owner/repo`, category, license, and current GitHub star count.
   - **Milestones / Weights / Learning:** Update `data/timeline.json` or `data/resources.json`, and update `data/insights.mjs` if the paper belongs in the latest Frontier Pulse.
   - **Snapshot Date:** Bump `asOf` in `data/catalog.mjs`, `pulseWindow.through` in `data/insights.mjs`, `version` in `package.json`, and `date-released` in `CITATION.cff` if advancing the snapshot date.
3. **Rebuild & Validate Deterministically:**
   ```bash
   npm run build
   npm run check
   npm test
   npm run audit:health
   ```
4. **Open a Pull Request** describing the newly added primary sources and confirming all four checks pass.

> Maintainers with AI coding assistants can also run the bundled **[`jepa-horizon-update`](.github/skills/jepa-horizon-update/SKILL.md)** skill to automate discovery, star-count refresh, rebuild, and verification.
