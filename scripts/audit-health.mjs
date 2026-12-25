import { access, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { asOf, papers, repos } from '../data/catalog.mjs';
import { latestPulse } from '../data/insights.mjs';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const checkUrls = process.argv.includes('--check-urls');

async function exists(absPath) {
  try {
    await access(absPath);
    return true;
  } catch {
    return false;
  }
}

async function auditRelativeLinks(relFiles) {
  const missing = [];
  const mdLinkRe = /!?\[[^\]]*\]\(([^)]+)\)/g;
  const htmlAttrRe = /(?:src|href)="([^"]+)"/g;

  for (const rel of relFiles) {
    const abs = resolve(rootDir, rel);
    if (!(await exists(abs))) {
      missing.push(`Missing file: ${rel}`);
      continue;
    }
    const text = await readFile(abs, 'utf8');
    const re = rel.endsWith('.html') ? htmlAttrRe : mdLinkRe;
    for (const match of text.matchAll(re)) {
      const raw = match[1].trim().split(/\s+/)[0];
      if (!raw || raw.startsWith('#') || /^https?:\/\//i.test(raw) || raw.startsWith('mailto:')) continue;
      const targetRel = raw.split('#')[0].split('?')[0];
      if (!targetRel) continue;
      const targetAbs = resolve(dirname(abs), targetRel);
      if (!(await exists(targetAbs))) {
        missing.push(`${rel} -> broken relative link: ${raw}`);
      }
    }
  }
  return missing;
}

async function auditMetadata() {
  const errors = [];
  const pkg = JSON.parse(await readFile(resolve(rootDir, 'package.json'), 'utf8'));
  const expectedVer = asOf.replaceAll('-', '.');
  if (pkg.version !== expectedVer) {
    errors.push(`package.json version (${pkg.version}) !== expected (${expectedVer})`);
  }
  const cffPath = resolve(rootDir, 'CITATION.cff');
  if (await exists(cffPath)) {
    const cff = await readFile(cffPath, 'utf8');
    if (!cff.includes(`date-released: "${asOf}"`) && !cff.includes(`date-released: ${asOf}`)) {
      errors.push(`CITATION.cff date-released does not match asOf (${asOf})`);
    }
  }
  const evPath = resolve(rootDir, 'EVIDENCE.md');
  if (await exists(evPath)) {
    const ev = await readFile(evPath, 'utf8');
    if (!ev.includes(`\`${asOf}\``)) {
      errors.push(`EVIDENCE.md snapshot date does not match asOf (${asOf})`);
    }
  }
  const idxPath = resolve(rootDir, 'index.html');
  if (await exists(idxPath)) {
    const idx = await readFile(idxPath, 'utf8');
    if (!idx.includes(`As of ${asOf}`) || !idx.includes(`Snapshot ${asOf}`)) {
      errors.push(`index.html fallback snapshot date does not match asOf (${asOf})`);
    }
  }
  return errors;
}

async function probeRecentUrls() {
  const sample = [
    ...latestPulse.flatMap(p => p.urls),
    ...repos.slice(0, 6).map(r => r.url)
  ];
  const unique = [...new Set(sample)];
  const failures = [];
  for (const url of unique) {
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(10000) });
      if (res.status >= 400 && res.status !== 405 && res.status !== 403) {
        failures.push(`${res.status} ${url}`);
      }
    } catch (e) {
      failures.push(`ERR ${url}: ${e.message}`);
    }
  }
  return { checked: unique.length, failures };
}

async function main() {
  const relFiles = [
    'README.md',
    'README.zh-CN.md',
    'CATALOG.md',
    'index.html',
    'EVIDENCE.md',
    'docs/architecture-guide.en.md',
    'docs/architecture-guide.zh-CN.md',
    'docs/reading-roadmap.en.md',
    'docs/reading-roadmap.zh-CN.md',
    'docs/deep-dive-survey.zh-CN.md',
    'docs/glossary.en.md',
    'docs/glossary.zh-CN.md',
    'docs/papers/README.md',
    'docs/papers/lecun-2022-ami-jepa.md',
    'docs/papers/i-jepa-2023.md',
    'docs/papers/v-jepa-2-2025.md',
    'docs/papers/lejepa-sigreg-2025.md',
    'docs/papers/vl-jepa-2025.md',
    'docs/papers/h-jepa-lewm-2026.md',
    'docs/jepa-embodied-vla-wam-research-guide.zh-CN.md'
  ];

  const linkErrors = await auditRelativeLinks(relFiles);
  const metaErrors = await auditMetadata();
  const allErrors = [...linkErrors, ...metaErrors];

  if (allErrors.length > 0) {
    console.error('Health audit failed:\n' + allErrors.map(e => `  - ${e}`).join('\n'));
    process.exit(1);
  }

  console.log(`Health audit OK · checked ${relFiles.length} docs/pages · ${papers.length} papers · ${repos.length} repos · snapshot ${asOf}`);

  if (checkUrls) {
    const { checked, failures } = await probeRecentUrls();
    console.log(`URL probe checked ${checked} primary URLs (${failures.length} failures)`);
    if (failures.length) {
      console.warn(failures.map(f => `  - ${f}`).join('\n'));
    }
  }
}

main();
