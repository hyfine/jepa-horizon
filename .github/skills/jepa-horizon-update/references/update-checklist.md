# JEPA Horizon — Update Schema & Audit Checklist

## 1. Valid Enum Values

- **`family` codes (`F0`–`F14`):**
  - `F0`: Foundations & Precursors (`先驱与基础`)
  - `F1`: Theory, Analysis & Objectives (`理论与目标函数`)
  - `F2`: Image JEPA (`图像 JEPA`)
  - `F3`: Video JEPA (`视频 JEPA`)
  - `F4`: World Models, Planning & Embodied (`世界模型/规划/具身`)
  - `F5`: Language & Multimodal (`语言与多模态`)
  - `F6`: Audio & Speech (`音频与语音`)
  - `F7`: 3D & Point Clouds (`3D 与点云`)
  - `F8`: Graphs & Molecules (`图与分子`)
  - `F9`: Time Series, Tabular & Trajectories (`时序/表格/轨迹`)
  - `F10`: Medical & Life Sciences (`医疗与生命科学`)
  - `F11`: Remote Sensing & EO (`遥感与地球观测`)
  - `F12`: JEPA × Generative (`生成式融合`)
  - `F13`: Cross-industry & Science (`跨行业与科学计算`)
  - `F14`: Surveys & Tutorials (`综述与教程`)
- **`lineage` values:** `meta-fair`, `lecun-school`, `apple-mlr`, `community`
- **`timeline.stage` values:** `prehistory`, `vision-2022`, `vision-2023`, `video-2024`, `scale-wm-2025`, `end2end-2026`
- **`repos.category` values:** `official-meta`, `official-theory`, `world-models`, `frameworks`, `community-edu`, `domain-apps`, `benchmarks`, `awesome-surveys`

## 2. Paper Schema (`data/papers.json`)

```json
{
  "id": "P151",
  "shortName": "Short-Name",
  "title": "Exact English Paper Title from Primary Source",
  "firstAuthor": "First Author et al.",
  "lineage": "community",
  "lineageZh": "学术/产业社区",
  "date": "2026-12-20",
  "year": 2026,
  "venue": "arXiv 2026",
  "family": "F4",
  "familyZh": "世界模型/规划/具身",
  "modalityZh": "机器人/规划",
  "summaryZh": "一句到两句高密度中文核心思想与验证指标。",
  "antiCollapse": "SIGReg",
  "rating": 4,
  "paperUrl": "https://arxiv.org/abs/2612.xxxxx",
  "codeUrl": "https://github.com/owner/repo"
}
```

## 3. Repository Schema (`data/repos.json`)

```json
{
  "repo": "owner/repo",
  "category": "world-models",
  "categoryEn": "World Models, Planning & Robotics",
  "categoryZh": "③ 世界模型 · 规划 · 机器人",
  "maintainer": "Authors / Lab",
  "method": "Method Name",
  "descriptionZh": "简洁中文功能描述",
  "stars": 123,
  "license": "MIT",
  "useCaseZh": "推荐用途",
  "url": "https://github.com/owner/repo",
  "archived": false
}
```

## 4. Synchronized Date Locations

Whenever `asOf` advances, update all five locations before running `npm run build`:
1. `data/catalog.mjs` -> `export const asOf = 'YYYY-MM-DD';`
2. `data/insights.mjs` -> `pulseWindow.through = 'YYYY-MM-DD'`
3. `package.json` -> `"version": "YYYY.MM.DD"`
4. `CITATION.cff` -> `version` & `date-released`
5. `EVIDENCE.md` & `CHANGELOG.md`

## 5. Verification Gates (All Must Pass)

```bash
npm run build
npm run check
npm test
npm run audit:health
```
