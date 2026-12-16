import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  asOf, papers, repos, timeline, families, designSpace, models, benchmarks, learning, glossary, mustReadTop10, namingConflicts
} from '../data/catalog.mjs';
import { latestPulse, archBlueprints, recommendations, openProblems, paperDeepDives } from '../data/insights.mjs';
import { validateData, validateSvgContent, runBuild } from '../scripts/build.mjs';
import { buildAllSVGs } from '../scripts/render-svgs.mjs';

const root = new URL('../', import.meta.url);

test('SSOT data invariants pass strict validation', () => {
  assert.doesNotThrow(() => validateData());
  assert.ok(papers.length >= 150, `Expected >=150 papers, got ${papers.length}`);
  assert.ok(repos.length >= 66, `Expected >=66 repos, got ${repos.length}`);
  assert.equal(families.length, 15);
  assert.equal(mustReadTop10.length, 10);
  assert.ok(timeline.length >= 60);
  assert.ok(models.length >= 18);
  assert.ok(designSpace.length >= 16);
  assert.ok(benchmarks.length >= 23);
  assert.ok(learning.length >= 57);
  assert.ok(glossary.length >= 67);
  assert.ok(namingConflicts.length >= 6);
  assert.ok(latestPulse.length >= 6);
  assert.equal(archBlueprints.length, 6);
  assert.ok(recommendations.length >= 5);
  assert.equal(openProblems.length, 6);
});

test('Newly verified Q4 2026 breakthroughs are indexed with primary URLs', () => {
  const byName = new Map(papers.map(p => [p.shortName, p]));
  for (const name of ['WARP-JEPA', 'HieraJEPA', 'Drift-JEPA', 'H-JEPA（分层世界模型）', 'LeWorldModel（LeWM）', 'V-JEPA 2.1', 'LeJEPA']) {
    const p = byName.get(name);
    assert.ok(p, `Missing paper: ${name}`);
    assert.match(p.paperUrl, /^https:\/\/arxiv\.org\/abs\//);
  }
});

test('All 6 animated SVGs render cleanly with zero NaN/undefined', () => {
  const svgs = buildAllSVGs({
    asOf, paperCount: papers.length, repoCount: repos.length, papers, repos, families
  });
  assert.equal(Object.keys(svgs).length, 6);
  for (const [name, content] of Object.entries(svgs)) {
    assert.doesNotThrow(() => validateSvgContent(name, content));
    assert.match(content, /@keyframes|animateMotion/, `Expected animation in ${name}`);
  }
});

test('Deterministic build --check succeeds against committed artifacts', async () => {
  const res = await runBuild({ checkOnly: true });
  assert.equal(res.asOf, asOf);
  assert.equal(res.papers, papers.length);
  assert.equal(res.repos, repos.length);
});

test('Interactive observatory HTML has zero external CDN runtime dependencies', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  assert.doesNotMatch(html, /https?:\/\/(cdn\.|unpkg\.|cdnjs\.|fonts\.googleapis)/i);
  assert.match(html, /assets\/bundle\.js/);
  assert.match(html, /assets\/app\.js/);
  assert.match(html, /id="live-blueprint-svg"/);
  assert.match(html, /id="replay-slider"/);
  assert.match(html, /id="paper-search"/);
});

test('Bilingual READMEs contain populated AUTO blocks', async () => {
  for (const file of ['README.md', 'README.zh-CN.md']) {
    const md = await readFile(new URL(file, root), 'utf8');
    for (const tag of ['BADGES', 'PULSE', 'TOP10', 'TOP_REPOS']) {
      assert.match(md, new RegExp(`<!-- AUTO:${tag}:START -->[\\s\\S]+?<!-- AUTO:${tag}:END -->`), `Missing ${tag} in ${file}`);
    }
  }
});

test('Illustrated paper deep dives exist with local attributed figures', async () => {
  assert.ok(paperDeepDives.length >= 6);
  for (const d of paperDeepDives) {
    const md = await readFile(new URL(d.docPath, root), 'utf8');
    assert.match(md, /出处/, `Missing figure attribution notice in ${d.docPath}`);
    const imgBuf = await readFile(new URL(d.previewImg, root));
    assert.ok(imgBuf.byteLength > 1024, `Preview figure too small: ${d.previewImg}`);
  }
});
