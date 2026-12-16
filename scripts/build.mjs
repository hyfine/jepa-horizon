import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import {
  asOf, repoUrl, pagesUrl,
  papers, repos, timeline, families, designSpace, models, benchmarks, learning, glossary,
  lineages, stages, mustReadTop10, namingConflicts
} from '../data/catalog.mjs';
import {
  pulseWindow, latestPulse, archBlueprints, paradigmMatrix, recommendations, openProblems, paperDeepDives
} from '../data/insights.mjs';
import { buildAllSVGs } from './render-svgs.mjs';
import { buildPanoramaSVGs, GROWTH_TRUNKS, layoutGrowthTree } from './render-panorama.mjs';

const root = new URL('../', import.meta.url);

function assertValidDate(date, context) {
  if (!/^\d{4}(-\d{2})?(-\d{2})?$/.test(date) || date > asOf) {
    throw new Error(`Invalid or future date: ${date} on ${context}`);
  }
  const iso = date.length === 10 ? date : date.length === 7 ? `${date}-01` : `${date}-01-01`;
  if (new Date(iso).toISOString().slice(0, 10) !== iso) {
    throw new Error(`Invalid calendar date: ${iso} on ${context}`);
  }
}

function assertCleanText(val, context) {
  if (typeof val !== 'string' || !val.trim()) {
    throw new Error(`Missing or empty string on ${context}`);
  }
}

function assertHttpsUrl(url, context) {
  if (typeof url !== 'string' || !/^https:\/\/\S+$/.test(url)) {
    throw new Error(`Invalid HTTPS URL on ${context}: ${url}`);
  }
}

export function validateData() {
  const familyCodes = new Set(families.map(f => f.code));
  const lineageIds = new Set(lineages.map(l => l.id));
  const stageIds = new Set(stages.map(s => s.id));

  const seenPaperIds = new Set();
  for (const p of papers) {
    if (seenPaperIds.has(p.id)) throw new Error(`Duplicate paper id: ${p.id}`);
    seenPaperIds.add(p.id);
    if (!familyCodes.has(p.family)) throw new Error(`Unknown family ${p.family} on paper ${p.id}`);
    if (!lineageIds.has(p.lineage)) throw new Error(`Unknown lineage ${p.lineage} on paper ${p.id}`);
    assertValidDate(p.date, `paper ${p.id}`);
    if (!Number.isInteger(p.rating) || p.rating < 1 || p.rating > 5) {
      throw new Error(`Invalid rating ${p.rating} on paper ${p.id}`);
    }
    for (const k of ['shortName', 'title', 'firstAuthor', 'venue', 'summaryZh']) {
      assertCleanText(p[k], `paper ${p.id}.${k}`);
    }
    if (p.paperUrl) assertHttpsUrl(p.paperUrl, `paper ${p.id}.paperUrl`);
    if (p.codeUrl) assertHttpsUrl(p.codeUrl, `paper ${p.id}.codeUrl`);
  }

  for (const m of mustReadTop10) {
    if (!seenPaperIds.has(m.paperId)) throw new Error(`Missing mustReadTop10 paperId: ${m.paperId}`);
    assertCleanText(m.whyEn, `mustReadTop10[${m.rank}].whyEn`);
    assertCleanText(m.whyZh, `mustReadTop10[${m.rank}].whyZh`);
  }

  const seenRepos = new Set();
  for (const r of repos) {
    if (seenRepos.has(r.repo)) throw new Error(`Duplicate repo: ${r.repo}`);
    seenRepos.add(r.repo);
    assertCleanText(r.method, `repo ${r.repo}.method`);
    assertCleanText(r.descriptionZh, `repo ${r.repo}.descriptionZh`);
    assertHttpsUrl(r.url, `repo ${r.repo}.url`);
    if (r.stars !== null && (!Number.isInteger(r.stars) || r.stars < 0)) {
      throw new Error(`Invalid stars on repo ${r.repo}: ${r.stars}`);
    }
  }

  for (let i = 0; i < timeline.length; i++) {
    const t = timeline[i];
    assertValidDate(t.date, `timeline[${i}]`);
    if (!stageIds.has(t.stage)) throw new Error(`Unknown stage ${t.stage} on timeline[${i}]`);
    assertCleanText(t.eventZh, `timeline[${i}].eventZh`);
    if (t.url) assertHttpsUrl(t.url, `timeline[${i}].url`);
  }

  for (const m of models) {
    assertCleanText(m.series, `model.series`);
    assertCleanText(m.checkpoint, `model ${m.series}.checkpoint`);
    assertHttpsUrl(m.url, `model ${m.checkpoint}.url`);
  }

  for (const l of learning) {
    assertCleanText(l.title, `learning.title`);
    assertHttpsUrl(l.url, `learning ${l.title}.url`);
  }

  for (const g of glossary) {
    assertCleanText(g.term, `glossary.term`);
    assertCleanText(g.fullEn, `glossary ${g.term}.fullEn`);
    assertCleanText(g.descZh, `glossary ${g.term}.descZh`);
  }

  if (pulseWindow.through !== asOf) {
    throw new Error(`pulseWindow.through (${pulseWindow.through}) !== asOf (${asOf})`);
  }
  for (let i = 0; i < latestPulse.length; i++) {
    const p = latestPulse[i];
    assertValidDate(p.date, `pulse[${i}]`);
    if (i > 0 && p.date > latestPulse[i - 1].date) {
      throw new Error(`latestPulse not sorted newest-first at index ${i}`);
    }
    for (const k of ['title', 'titleZh', 'detail', 'detailZh']) {
      assertCleanText(p[k], `pulse[${i}].${k}`);
    }
    for (const u of p.urls) assertHttpsUrl(u, `pulse[${i}]`);
  }

  for (const b of archBlueprints) {
    for (const k of ['id', 'name', 'xInputEn', 'xInputZh', 'yInputEn', 'yInputZh', 'lossFormula', 'insightEn', 'insightZh']) {
      assertCleanText(b[k], `blueprint ${b.id}.${k}`);
    }
    assertHttpsUrl(b.paperUrl, `blueprint ${b.id}.paperUrl`);
  }
}

export function validateSvgContent(name, content) {
  const trimmed = content.trim();
  if (!trimmed.startsWith('<svg ') || !trimmed.endsWith('</svg>')) {
    throw new Error(`Malformed SVG root element in ${name}`);
  }
  if (/\bNaN\b|\bundefined\b/.test(trimmed)) {
    throw new Error(`Found NaN or undefined token in generated SVG ${name}`);
  }
}

async function emitOrCheck(relPath, content, checkOnly) {
  const target = new URL(relPath, root);
  if (checkOnly) {
    const existing = await readFile(target, 'utf8');
    if (existing !== content) {
      throw new Error(`Out-of-date generated file: ${relPath}. Run "npm run build" to regenerate.`);
    }
    return;
  }
  await mkdir(new URL('./', target), { recursive: true });
  await writeFile(target, content, 'utf8');
}

const mdCell = v => String(v ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');

function csvCell(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

function replaceAutoBlock(doc, tag, inner) {
  const start = `<!-- AUTO:${tag}:START -->`;
  const end = `<!-- AUTO:${tag}:END -->`;
  const si = doc.indexOf(start);
  const ei = doc.indexOf(end);
  if (si === -1 || ei === -1 || ei < si) {
    throw new Error(`Missing AUTO block markers for ${tag}`);
  }
  return `${doc.slice(0, si + start.length)}\n${inner}\n${doc.slice(ei)}`;
}

function buildBadgesHtml(lang) {
  const asOfEsc = asOf.replaceAll('-', '--');
  const star5 = papers.filter(p => p.rating === 5).length;
  return `<p align="center">
  <a href="${repoUrl}/actions/workflows/validate.yml"><img src="${repoUrl}/actions/workflows/validate.yml/badge.svg" alt="Validate CI"></a>
  <img src="https://img.shields.io/badge/snapshot-${asOfEsc}-0891b2?style=flat" alt="Snapshot ${asOf}">
  <img src="https://img.shields.io/badge/papers-${papers.length}_verified-1e40af?style=flat" alt="${papers.length} papers">
  <img src="https://img.shields.io/badge/open_repos-${repos.length}-047857?style=flat" alt="${repos.length} open repos">
  <img src="https://img.shields.io/badge/families-${families.length}-7c3aed?style=flat" alt="${families.length} families">
  <img src="https://img.shields.io/badge/must--read-${star5}_landmarks-d97706?style=flat" alt="${star5} landmarks">
  <img src="https://img.shields.io/badge/license-MIT_%2F_CC_BY_4.0-475569?style=flat" alt="${lang === 'zh' ? '开源协议' : 'License'} MIT / CC BY 4.0">
</p>`;
}

function buildPulseTable(lang) {
  const header = lang === 'zh'
    ? '| 日期 | 方向 | 进展 | 核心要点 |\n|---|---|---|---|'
    : '| Date | Track | Milestone | Verified Breakthrough & Why It Matters |\n|---|---|---|---|';
  const rows = latestPulse.map(p => {
    const title = lang === 'zh' ? p.titleZh : p.title;
    const tag = lang === 'zh' ? p.tagZh : p.tag;
    const detail = lang === 'zh' ? p.detailZh : p.detail;
    return `| **${p.date}** | **${mdCell(tag)}** | [**${mdCell(title)}**](${p.urls[0]}) | ${mdCell(detail)} |`;
  });
  return [header, ...rows].join('\n');
}

function buildTop10Table(lang) {
  const byId = new Map(papers.map(p => [p.id, p]));
  const header = lang === 'zh'
    ? '| # | 年份 | 里程碑论文 | 家族 | 一句话必读理由 | 开源代码 |\n|---:|---:|---|---|---|---|'
    : '| # | Year | Landmark Paper | Family | Why It Matters | Open Code |\n|---:|---:|---|---|---|---|';
  const rows = mustReadTop10.map(item => {
    const p = byId.get(item.paperId);
    const fam = families.find(f => f.code === p.family);
    const famLabel = lang === 'zh' ? `${fam.code} ${fam.nameZh}` : `${fam.code} ${fam.nameEn}`;
    const why = lang === 'zh' ? item.whyZh : item.whyEn;
    const code = p.codeUrl ? `[GitHub ↗](${p.codeUrl})` : '—';
    return `| ${item.rank} | ${p.year} | [**${mdCell(p.shortName)}**](${p.paperUrl}) | ${mdCell(famLabel)} | ${mdCell(why)} | ${code} |`;
  });
  return [header, ...rows].join('\n');
}

function buildTopReposTable(lang) {
  const top = [...repos]
    .filter(r => typeof r.stars === 'number')
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 12);
  const header = lang === 'zh'
    ? '| 仓库 | 维护方 | 对应方法 | Stars (实时核验) | License | 推荐用途 |\n|---|---|---|---:|---|---|'
    : '| Repository | Maintainer | Method | Stars (Verified) | License | Best For |\n|---|---|---|---:|---|---|';
  const rows = top.map(r =>
    `| [**\`${mdCell(r.repo)}\`**](${r.url}) | ${mdCell(r.maintainer)} | ${mdCell(r.method)} | **${r.stars.toLocaleString('en-US')}** | \`${mdCell(r.license)}\` | ${mdCell(r.useCaseZh)} |`
  );
  return [header, ...rows].join('\n');
}

function buildCatalogMarkdown() {
  const famSummary = families.map(f => {
    const count = papers.filter(p => p.family === f.code).length;
    return `| **${f.code}** | ${mdCell(f.nameEn)} | ${mdCell(f.nameZh)} | **${count}** | ${mdCell(f.representatives)} | ${mdCell(f.antiCollapseZh)} |`;
  }).join('\n');

  const paperRows = [...papers].reverse().map(p => {
    const stars = '★'.repeat(p.rating);
    const links = [
      p.paperUrl ? `[Paper](${p.paperUrl})` : '',
      p.codeUrl ? `[Code](${p.codeUrl})` : ''
    ].filter(Boolean).join(' · ');
    return `| ${p.id} | ${p.date} | **${mdCell(p.shortName)}** | ${mdCell(p.title)} | ${p.family} | ${mdCell(p.venue)} | ${mdCell(p.antiCollapse || '—')} | ${stars} | ${links} |`;
  }).join('\n');

  const repoRows = repos.map(r => {
    const st = typeof r.stars === 'number' ? r.stars.toLocaleString('en-US') : '—';
    return `| ${mdCell(r.categoryEn)} | [**\`${mdCell(r.repo)}\`**](${r.url}) | ${mdCell(r.maintainer)} | ${mdCell(r.method)} | ${st} | \`${mdCell(r.license)}\` | ${mdCell(r.descriptionZh)} |`;
  }).join('\n');

  const modelRows = models.map(m =>
    `| **${mdCell(m.series)}** | [${mdCell(m.checkpoint)}](${m.url}) | ${mdCell(m.scale)} | ${mdCell(m.data)} | ${mdCell(m.publisher)} | ${mdCell(m.notesZh)} |`
  ).join('\n');

  const designRows = designSpace.map(d =>
    `| **${mdCell(d.method)}** | ${d.year} | ${mdCell(d.contextEncoder)} | ${mdCell(d.targetEncoder)} | ${mdCell(d.predictor)} | ${mdCell(d.conditionZ)} | ${mdCell(d.loss)} | ${mdCell(d.antiCollapse)} | ${mdCell(d.keyResult)} |`
  ).join('\n');

  return `# JEPA Horizon — Master Catalog (As of ${asOf})

> Auto-generated from single-source-of-truth datasets in \`data/\`. Browse interactively at [JEPA Horizon Observatory](${pagesUrl}).

- **Verified Papers:** ${papers.length} (1993–2026)
- **Open-Source Repositories:** ${repos.length} (live GitHub star snapshot as of ${asOf})
- **Public Checkpoint Suites:** ${models.length}
- **Methodology Families:** ${families.length} (\`F0\`–\`F14\`)
- **Benchmarks & Datasets:** ${benchmarks.length}

---

## 1. Methodology Families (F0–F14)

| Code | Family (EN) | 家族 (ZH) | Papers | Representative Methods | Anti-Collapse |
|---|---|---|---:|---|---|
${famSummary}

---

## 2. Key Design-Space Matrix (${designSpace.length} Canonical Methods)

| Method | Year | Context Encoder | Target Encoder | Predictor | Condition z | Loss | Anti-Collapse | Representative Result |
|---|---:|---|---|---|---|---|---|---|
${designRows}

---

## 3. Public Pretrained Model Weights (${models.length} Suites)

| Series | Checkpoint | Scale | Pretraining Data | Publisher | Notes |
|---|---|---|---|---|---|
${modelRows}

---

## 4. Open-Source Repositories (${repos.length} Repos)

| Category | Repository | Maintainer | Method | Stars | License | Description |
|---|---|---|---|---:|---|---|
${repoRows}

---

## 5. Complete Paper Index (${papers.length} Papers, Newest First)

| ID | Date | Short Name | Full Title | Family | Venue | Anti-Collapse | Rating | Links |
|---|---|---|---|---|---|---|---|---|
${paperRows}
`;
}

function buildGlossaryMarkdown(lang) {
  const isZh = lang === 'zh';
  const title = isZh ? '# JEPA 术语与缩写对照表' : '# JEPA Glossary & Naming Conflicts';
  const intro = isZh
    ? `> 由 \`data/resources.json\` 自动生成（快照日期：${asOf}，共收录 ${glossary.length} 条术语与 ${namingConflicts.length} 组同名缩写提示）。`
    : `> Auto-generated from \`data/resources.json\` (Snapshot: ${asOf} · ${glossary.length} terms & ${namingConflicts.length} acronym disambiguations).`;

  const rows = glossary.map(g => `| **${mdCell(g.term)}** | ${mdCell(g.fullEn)} | ${mdCell(g.descZh)} |`).join('\n');
  const conflictRows = namingConflicts.map(c => {
    const list = isZh ? c.meaningsZh : c.meaningsEn;
    return `| **${mdCell(c.acronym)}** | ${mdCell(list.join(' ; '))} |`;
  }).join('\n');

  return `${title}

${intro}

## ${isZh ? '一、核心缩写与术语' : '1. Acronyms & Technical Terms'}

| ${isZh ? '缩写' : 'Term'} | ${isZh ? '英文全称' : 'Full Name (EN)'} | ${isZh ? '释义（中文）' : 'Explanation (ZH / Context)'} |
|---|---|---|
${rows}

## ${isZh ? '二、高频命名冲突提示（引用前务必核对 arXiv ID）' : '2. Acronym Collision Disambiguator (Always Verify arXiv ID)'}

| ${isZh ? '缩写' : 'Acronym'} | ${isZh ? '不同含义区分' : 'Distinct Papers / Meanings'} |
|---|---|
${conflictRows}
`;
}

function buildPapersCsv() {
  const cols = ['id', 'date', 'year', 'shortName', 'title', 'firstAuthor', 'lineage', 'family', 'venue', 'antiCollapse', 'rating', 'paperUrl', 'codeUrl'];
  const header = cols.join(',');
  const lines = papers.map(p => cols.map(c => csvCell(p[c])).join(','));
  return [header, ...lines].join('\n') + '\n';
}

export async function runBuild({ checkOnly = false } = {}) {
  validateData();

  const ctx = {
    asOf,
    paperCount: papers.length,
    repoCount: repos.length,
    familyCount: families.length,
    papers,
    repos,
    families
  };

  // 1. SVGs (6 core + 5 panorama = 11 deterministic SVGs)
  const svgs = {
    ...buildAllSVGs(ctx),
    ...buildPanoramaSVGs(ctx)
  };
  for (const [relPath, content] of Object.entries(svgs)) {
    validateSvgContent(relPath, content);
    await emitOrCheck(relPath, content + '\n', checkOnly);
  }

  // 2. Browser zero-fetch bundle
  const growthTreeNodes = layoutGrowthTree(papers);
  const bundlePayload = {
    asOf,
    repoUrl,
    pagesUrl,
    stats: {
      papers: papers.length,
      repos: repos.length,
      timeline: timeline.length,
      families: families.length,
      models: models.length,
      benchmarks: benchmarks.length,
      learning: learning.length,
      glossary: glossary.length,
      mustRead: papers.filter(p => p.rating === 5).length,
      year2026: papers.filter(p => p.year === 2026).length,
      totalStarsTop: repos.reduce((acc, r) => acc + (r.stars || 0), 0)
    },
    growthTrunks: GROWTH_TRUNKS,
    growthTreeNodes,
    growthTreeSvgEn: svgs['assets/jepa-growth-tree.svg'],
    growthTreeSvgZh: svgs['assets/jepa-growth-tree-zh.svg'],
    lineages,
    stages,
    families,
    papers,
    repos,
    timeline,
    designSpace,
    models,
    benchmarks,
    learning,
    glossary,
    mustReadTop10,
    namingConflicts,
    pulseWindow,
    latestPulse,
    archBlueprints,
    paradigmMatrix,
    recommendations,
    openProblems,
    paperDeepDives
  };
  const bundleJs = `// Auto-generated by scripts/build.mjs — do not edit manually.\nwindow.JEPA_HORIZON = ${JSON.stringify(bundlePayload)};\n`;
  await emitOrCheck('assets/bundle.js', bundleJs, checkOnly);

  // 3. Generated docs & exports
  await emitOrCheck('CATALOG.md', buildCatalogMarkdown(), checkOnly);
  await emitOrCheck('docs/glossary.en.md', buildGlossaryMarkdown('en'), checkOnly);
  await emitOrCheck('docs/glossary.zh-CN.md', buildGlossaryMarkdown('zh'), checkOnly);
  await emitOrCheck('data/exports/jepa-papers.json', JSON.stringify(papers, null, 2) + '\n', checkOnly);
  await emitOrCheck('data/exports/jepa-papers.csv', buildPapersCsv(), checkOnly);
  await emitOrCheck('data/exports/jepa-repos.json', JSON.stringify(repos, null, 2) + '\n', checkOnly);

  // 4. Sync AUTO blocks in README.md and README.zh-CN.md if present
  for (const [relPath, lang] of [['README.md', 'en'], ['README.zh-CN.md', 'zh']]) {
    const fileUrl = new URL(relPath, root);
    let doc;
    try {
      doc = await readFile(fileUrl, 'utf8');
    } catch {
      if (checkOnly) throw new Error(`Missing required file: ${relPath}`);
      continue;
    }
    let next = doc;
    next = replaceAutoBlock(next, 'BADGES', buildBadgesHtml(lang));
    next = replaceAutoBlock(next, 'PULSE', buildPulseTable(lang));
    next = replaceAutoBlock(next, 'TOP10', buildTop10Table(lang));
    next = replaceAutoBlock(next, 'TOP_REPOS', buildTopReposTable(lang));
    await emitOrCheck(relPath, next, checkOnly);
  }

  return {
    asOf,
    svgs: Object.keys(svgs).length,
    papers: papers.length,
    repos: repos.length
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const checkOnly = process.argv.includes('--check');
  runBuild({ checkOnly })
    .then(res => {
      console.log(`${checkOnly ? 'Check OK' : 'Build OK'} · snapshot=${res.asOf} · papers=${res.papers} · repos=${res.repos} · svgs=${res.svgs}`);
    })
    .catch(err => {
      console.error(err.message || err);
      process.exit(1);
    });
}
