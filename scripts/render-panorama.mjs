const SANS = `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif`;
const SERIF = `Georgia, "Times New Roman", "Songti SC", "Noto Serif SC", serif`;
const MONO = `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;

const esc = s => String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

// 6 Canonical Analytical Canopy Trunks (A–F) for the JEPA Growth Tree
export const GROWTH_TRUNKS = [
  {
    code: 'A',
    nameEn: 'Theory & Anti-Collapse',
    nameZh: '理论与防坍塌目标',
    subEn: 'EBM · VICReg · SIGReg · Identifiability',
    subZh: '能量模型 · SIGReg · 可辨识性',
    color: '#a78bfa',
    x: 278,
    families: ['F0', 'F1']
  },
  {
    code: 'B',
    nameEn: 'Image & Spatial Vision',
    nameZh: '图像与空间视觉',
    subEn: 'Multi-Block · IWM · Equivariance',
    subZh: '块掩码 · 变换世界模型 · 跨域检测',
    color: '#38bdf8',
    x: 590,
    families: ['F2']
  },
  {
    code: 'C',
    nameEn: 'Video & Intuitive Physics',
    nameZh: '视频与直觉物理',
    subEn: 'V-JEPA 1/2/2.1 · VoE · Scaling Laws',
    subZh: '特征预测 · 物理直觉 · 缩放定律',
    color: '#2dd4bf',
    x: 902,
    families: ['F3']
  },
  {
    code: 'D',
    nameEn: 'World Models & Planning',
    nameZh: '世界模型与长程规划',
    subEn: 'MPC · LeWM · H-JEPA · WARP · Drift',
    subZh: '单卡端到端 · 分层规划 · 具身控制',
    color: '#fbbf24',
    x: 1214,
    families: ['F4']
  },
  {
    code: 'E',
    nameEn: 'Language & Multimodal',
    nameZh: '语言潜推理与多模态',
    subEn: 'LLM-JEPA · VL-JEPA · StepJEPA',
    subZh: '嵌入预测 VLM · 步级潜推理',
    color: '#f472b6',
    x: 1526,
    families: ['F5']
  },
  {
    code: 'F',
    nameEn: 'Science, Bio, Audio & 3D',
    nameZh: '跨模态科学、医疗与生成',
    subEn: 'Brain · Echo · DNA · Audio · 3D · EO',
    subZh: '脑/心/超声/基因 · 音频 · 遥感 · 3D',
    color: '#4ade80',
    x: 1812,
    families: ['F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'F13']
  }
];

// Curated 61 landmark + frontier nodes on the Living Growth Tree (every node grounded in papers.json!)
export const GROWTH_TREE_NODES = [
  // Trunk A: Theory & Anti-Collapse (12 nodes)
  { id: 'P004', trunk: 'A', label: 'BYOL', inst: 'DM', star: false },
  { id: 'P009', trunk: 'A', label: 'VICReg', inst: 'META', star: false },
  { id: 'P015', trunk: 'A', label: 'Slow Feat', inst: 'NYU', star: false },
  { id: 'P020', trunk: 'A', label: 'EBM Guide', inst: 'NYU', star: false },
  { id: 'P026', trunk: 'A', label: 'LiDAR', inst: 'APPL', star: false },
  { id: 'P036', trunk: 'A', label: 'Imp. Bias', inst: 'APPL', star: false },
  { id: 'P046', trunk: 'A', label: 'C-JEPA', inst: 'CMU', star: false },
  { id: 'P078', trunk: 'A', label: 'LeJEPA', inst: 'NYU', star: true },
  { id: 'P099', trunk: 'A', label: 'EB-JEPA', inst: 'META', star: false },
  { id: 'P119', trunk: 'A', label: 'Identif.', inst: 'AMI', star: true },
  { id: 'P141', trunk: 'A', label: 'Platonic', inst: 'NYU', star: false },
  { id: 'P143', trunk: 'A', label: 'SADL', inst: 'ZJU', star: false },
  { id: 'P152', trunk: 'A', label: 'Why Fail', inst: 'LEAN', star: false },

  // Trunk B: Image & Spatial Vision (9 nodes)
  { id: 'P017', trunk: 'B', label: 'I-JEPA', inst: 'META', star: true },
  { id: 'P022', trunk: 'B', label: 'StoP', inst: 'META', star: false },
  { id: 'P028', trunk: 'B', label: 'IWM', inst: 'META', star: true },
  { id: 'P034', trunk: 'B', label: 'DMT-JEPA', inst: 'CMU', star: false },
  { id: 'P061', trunk: 'B', label: 'seq-JEPA', inst: 'COMM', star: false },
  { id: 'P080', trunk: 'B', label: 'DSeq-JEPA', inst: 'COMM', star: false },
  { id: 'P115', trunk: 'B', label: 'TC-JEPA', inst: 'APPL', star: false },
  { id: 'P149', trunk: 'B', label: 'HieraJEPA', inst: 'COMM', star: false },
  { id: 'P151', trunk: 'B', label: '360°-JEPA', inst: 'WHU', star: false },

  // Trunk C: Video & Intuitive Physics (9 nodes)
  { id: 'P021', trunk: 'C', label: 'MC-JEPA', inst: 'META', star: false },
  { id: 'P027', trunk: 'C', label: 'V-JEPA', inst: 'META', star: true },
  { id: 'P048', trunk: 'C', label: 'VJ-VCR', inst: 'NYU', star: false },
  { id: 'P055', trunk: 'C', label: 'IntPhys 98%', inst: 'META', star: true },
  { id: 'P062', trunk: 'C', label: 'V-JEPA 2', inst: 'META', star: true },
  { id: 'P072', trunk: 'C', label: 'SALT', inst: 'APPL', star: false },
  { id: 'P109', trunk: 'C', label: 'V-JEPA 2.1', inst: 'META', star: true },
  { id: 'P132', trunk: 'C', label: 'MotionJEPA', inst: 'NYU', star: false },
  { id: 'P146', trunk: 'C', label: 'LeVJEPA', inst: 'NYU', star: true },

  // Trunk D: World Models & Planning (12 nodes)
  { id: 'P047', trunk: 'D', label: 'DINO-WM', inst: 'NYU', star: true },
  { id: 'P056', trunk: 'D', label: 'PLDM', inst: 'NYU', star: false },
  { id: 'P074', trunk: 'D', label: 'TD-JEPA', inst: 'META', star: false },
  { id: 'P088', trunk: 'D', label: 'JEPA-WMs', inst: 'META', star: true },
  { id: 'P101', trunk: 'D', label: 'VLA-JEPA', inst: 'COMM', star: false },
  { id: 'P102', trunk: 'D', label: 'Causal-JEPA', inst: 'NYU', star: false },
  { id: 'P108', trunk: 'D', label: 'LeWM 15M', inst: 'MILA', star: true },
  { id: 'P127', trunk: 'D', label: 'INTACT', inst: 'ZJU', star: false },
  { id: 'P137', trunk: 'D', label: 'H-JEPA 73%', inst: 'AMI', star: true },
  { id: 'P138', trunk: 'D', label: 'RoboJEPA', inst: 'META', star: true },
  { id: 'P148', trunk: 'D', label: 'WARP-JEPA', inst: 'COMM', star: false },
  { id: 'P150', trunk: 'D', label: 'Drift-JEPA', inst: 'COMM', star: true },
  { id: 'P170', trunk: 'D', label: 'Roll-JEPA', inst: 'COMM', star: false },

  // Trunk E: Language & Multimodal (8 nodes)
  { id: 'P039', trunk: 'E', label: 'M3-JEPA', inst: 'COMM', star: false },
  { id: 'P058', trunk: 'E', label: 'TI-JEPA', inst: 'COMM', star: false },
  { id: 'P068', trunk: 'E', label: 'LLM-JEPA', inst: 'NYU', star: true },
  { id: 'P084', trunk: 'E', label: 'VL-JEPA', inst: 'META', star: true },
  { id: 'P086', trunk: 'E', label: 'Reasoner', inst: 'COMM', star: false },
  { id: 'P091', trunk: 'E', label: 'BERT-JEPA', inst: 'COMM', star: false },
  { id: 'P118', trunk: 'E', label: 'DLLM-JEPA', inst: 'COMM', star: false },
  { id: 'P145', trunk: 'E', label: 'StepJEPA', inst: 'COMM', star: true },
  { id: 'P163', trunk: 'E', label: 'Lang-JEPA', inst: 'ICLR', star: false },

  // Trunk F: Science, Bio, Audio, 3D & Generative (13 nodes)
  { id: 'P023', trunk: 'F', label: 'Graph-JEPA', inst: 'COMM', star: false },
  { id: 'P025', trunk: 'F', label: 'A-JEPA', inst: 'COMM', star: false },
  { id: 'P031', trunk: 'F', label: 'Point-JEPA', inst: 'COMM', star: false },
  { id: 'P041', trunk: 'F', label: 'Brain-JEPA', inst: 'COMM', star: true },
  { id: 'P043', trunk: 'F', label: 'D-JEPA', inst: 'COMM', star: false },
  { id: 'P044', trunk: 'F', label: 'T-JEPA', inst: 'COMM', star: false },
  { id: 'P049', trunk: 'F', label: 'AnySat', inst: 'COMM', star: false },
  { id: 'P051', trunk: 'F', label: 'AD-L-JEPA', inst: 'COMM', star: false },
  { id: 'P071', trunk: 'F', label: 'WavJEPA', inst: 'COMM', star: false },
  { id: 'P097', trunk: 'F', label: 'EchoJEPA', inst: 'UHN', star: true },
  { id: 'P103', trunk: 'F', label: 'JEPA-DNA', inst: 'NVDA', star: false },
  { id: 'P122', trunk: 'F', label: 'MJEPA', inst: 'META', star: false },
  { id: 'P164', trunk: 'F', label: 'WorldFlow', inst: 'KLNG', star: false },
  { id: 'P172', trunk: 'F', label: 'ERP-JEPA', inst: 'COMM', star: false }
];

// Era bands (bottom to top, publication-density calibrated!)
const ERA_BANDS = [
  { id: 'pre',   label: '≤2022',   start: '2018-01-01', end: '2022-12-31', yBot: 1164, yTop: 1058 },
  { id: '2023',  label: '2023',    start: '2023-01-01', end: '2023-12-31', yBot: 1058, yTop: 938 },
  { id: '24h1',  label: '2024 H1', start: '2024-01-01', end: '2024-06-30', yBot: 938,  yTop: 848 },
  { id: '24h2',  label: '2024 H2', start: '2024-07-01', end: '2024-12-31', yBot: 848,  yTop: 748 },
  { id: '25h1',  label: '2025 H1', start: '2025-01-01', end: '2025-06-30', yBot: 748,  yTop: 652 },
  { id: '25h2',  label: '2025 H2', start: '2025-07-01', end: '2025-12-31', yBot: 652,  yTop: 522 },
  { id: '26h1',  label: '2026 H1', start: '2026-01-01', end: '2026-06-30', yBot: 522,  yTop: 352 },
  { id: '26h2',  label: '2026 H2', start: '2026-07-01', end: '2026-12-31', yBot: 352,  yTop: 158 }
];

function dateToY(dateStr) {
  const iso = dateStr.length === 10 ? dateStr : dateStr.length === 7 ? `${dateStr}-15` : `${dateStr}-07-01`;
  const t = Date.parse(iso);
  for (const b of ERA_BANDS) {
    const s = Date.parse(b.start), e = Date.parse(b.end);
    if (t <= e) {
      const frac = Math.max(0, Math.min(1, (t - s) / Math.max(1, e - s)));
      return b.yBot - frac * (b.yBot - b.yTop);
    }
  }
  return 125;
}

/**
 * Compute collision-free coordinates for every node on the JEPA Growth Tree.
 * Exported so BOTH static SVG and the interactive web Observatory share exact geometry!
 */
export function layoutGrowthTree(papers) {
  const byId = new Map(papers.map(p => [p.id, p]));
  const trunkMap = new Map(GROWTH_TRUNKS.map(t => [t.code, t]));
  const positioned = [];

  for (const trunk of GROWTH_TRUNKS) {
    const raw = GROWTH_TREE_NODES
      .filter(n => n.trunk === trunk.code && byId.has(n.id))
      .map(n => {
        const p = byId.get(n.id);
        return {
          ...n,
          date: p.date,
          year: p.year,
          title: p.title,
          shortName: p.shortName,
          venue: p.venue,
          family: p.family,
          antiCollapse: p.antiCollapse,
          summaryZh: p.summaryZh,
          paperUrl: p.paperUrl,
          codeUrl: p.codeUrl,
          rating: p.rating,
          color: trunk.color,
          trunkX: trunk.x,
          targetY: dateToY(p.date)
        };
      })
      .sort((a, b) => b.targetY - a.targetY); // bottom (oldest) to top (newest)

    // Alternate left / right sides so each side has generous vertical room
    const leftSide = [];
    const rightSide = [];
    raw.forEach((node, idx) => {
      const side = idx % 2 === 0 ? 'left' : 'right';
      node.side = side;
      (side === 'left' ? leftSide : rightSide).push(node);
    });

    // Enforce minimum 42px vertical separation on each side (top-down & bottom-up relaxation)
    const minGap = 42;
    const minY = 166;
    const maxY = 1148;
    for (const group of [leftSide, rightSide]) {
      // group is sorted bottom (largest Y) -> top (smallest Y)
      for (let i = 0; i < group.length; i++) {
        group[i].y = Math.max(minY, Math.min(maxY, group[i].targetY));
      }
      // Push upward if overlapping (older stays lower, newer moves higher)
      for (let i = 1; i < group.length; i++) {
        if (group[i - 1].y - group[i].y < minGap) {
          group[i].y = group[i - 1].y - minGap;
        }
      }
      // If topmost overflowed above minY, push downward
      if (group.length > 0 && group[group.length - 1].y < minY) {
        group[group.length - 1].y = minY;
        for (let i = group.length - 2; i >= 0; i--) {
          if (group[i].y - group[i + 1].y < minGap) {
            group[i].y = group[i + 1].y + minGap;
          }
        }
      }
      for (const n of group) {
        n.y = +n.y.toFixed(1);
        positioned.push(n);
      }
    }
  }

  return positioned.sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * 1. Wide Cinematic JEPA Hero Banner (1440 x 430) — Energy-Well Contours & Live Latent Flow
 */
export function renderJepaHeroBannerSVG({ asOf, paperCount, repoCount, familyCount }) {
  const W = 1440, H = 430;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="JEPA Horizon — Predict in representation space, discard pixel noise, plan in latent worlds">
  <defs>
    <style>
      .hb-s { font-family: ${SANS}; }
      .hb-f { font-family: ${SERIF}; }
      .hb-m { font-family: ${MONO}; }
      @keyframes hbFlow { to { stroke-dashoffset: -40; } }
      @keyframes hbPulse { 0%,100% { opacity: 0.35; } 50% { opacity: 0.95; } }
      .hb-flow { stroke-dasharray: 8 6; animation: hbFlow 1.7s linear infinite; }
      .hb-pulse { animation: hbPulse 2.8s ease-in-out infinite; }
    </style>
    <linearGradient id="hb-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050b16"/>
      <stop offset="52%" stop-color="#0a1628"/>
      <stop offset="100%" stop-color="#071222"/>
    </linearGradient>
    <radialGradient id="hb-aura-teal" cx="76%" cy="50%" r="38%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#38bdf8" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#050b16" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hb-aura-violet" cx="18%" cy="22%" r="36%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#050b16" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hb-accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#2dd4bf"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
    <marker id="hb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 z" fill="#2dd4bf"/>
    </marker>
    <marker id="hb-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 z" fill="#fbbf24"/>
    </marker>
  </defs>

  <rect width="${W}" height="${H}" rx="22" fill="url(#hb-bg)"/>
  <rect width="${W}" height="${H}" rx="22" fill="url(#hb-aura-teal)"/>
  <rect width="${W}" height="${H}" rx="22" fill="url(#hb-aura-violet)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="21" fill="none" stroke="#1d3552" stroke-width="1.5"/>

  <!-- Subtle topographic energy-well contours on right hemisphere -->
  <g fill="none" stroke="#2dd4bf" opacity="0.18">
    <ellipse cx="1110" cy="215" rx="250" ry="155" stroke-width="1"/>
    <ellipse cx="1110" cy="215" rx="195" ry="120" stroke-width="1.1"/>
    <ellipse cx="1110" cy="215" rx="140" ry="86" stroke-width="1.2"/>
    <ellipse cx="1110" cy="215" rx="88" ry="54" stroke-width="1.4" stroke="#fbbf24" opacity="0.5"/>
    <ellipse cx="1110" cy="215" rx="42" ry="26" stroke-width="1.6" stroke="#2dd4bf" opacity="0.8"/>
  </g>

  <!-- Left Editorial Identity -->
  <rect x="52" y="40" width="424" height="30" rx="15" fill="#0d233a" stroke="#1f4668"/>
  <circle cx="71" cy="55" r="4.5" fill="#2dd4bf" class="hb-pulse"/>
  <text x="85" y="59" class="hb-m" fill="#7dd3fc" font-size="11.5" font-weight="700" letter-spacing="1.4">EVIDENCE-GROUNDED OBSERVATORY · ${esc(asOf)}</text>

  <text x="52" y="136" class="hb-f" fill="#f8fafc" font-size="60" font-weight="700" letter-spacing="-1">JEPA <tspan fill="url(#hb-accent)">Horizon</tspan></text>
  <text x="52" y="176" class="hb-s" fill="#e2e8f0" font-size="18.5" font-weight="650">Predict in representation space. Discard pixel noise. Plan in latent worlds.</text>
  <text x="52" y="206" class="hb-s" fill="#94a3b8" font-size="13.8">Joint Embedding Predictive Architectures &amp; World Models (1993–2026) · Bilingual Atlas &amp; Growth Tree</text>

  <!-- Formula Strip -->
  <rect x="52" y="234" width="668" height="46" rx="11" fill="#0b1c30" stroke="#1e3d5d"/>
  <text x="72" y="262" class="hb-m" fill="#cbd5e1" font-size="13.5">
    <tspan fill="#2dd4bf" font-weight="700">E(x, y, z)</tspan> = D( g_φ( f_θ(x), z ), sg( f_target(y) ) )  +  <tspan fill="#a78bfa" font-weight="700">λ · SIGReg(Z)</tspan>
  </text>

  <!-- Live KPI Pill Strip -->
  <g transform="translate(52, 304)">
    <rect x="0" y="0" width="148" height="72" rx="12" fill="#0d2036" stroke="#223e5c"/>
    <text x="18" y="34" class="hb-m" fill="#38bdf8" font-size="26" font-weight="800">${paperCount}</text>
    <text x="18" y="56" class="hb-s" fill="#94a3b8" font-size="11.5">Verified Papers</text>

    <rect x="162" y="0" width="148" height="72" rx="12" fill="#0d2036" stroke="#223e5c"/>
    <text x="180" y="34" class="hb-m" fill="#2dd4bf" font-size="26" font-weight="800">${repoCount}</text>
    <text x="180" y="56" class="hb-s" fill="#94a3b8" font-size="11.5">Live-Audited Repos</text>

    <rect x="324" y="0" width="148" height="72" rx="12" fill="#0d2036" stroke="#223e5c"/>
    <text x="342" y="34" class="hb-m" fill="#a78bfa" font-size="26" font-weight="800">${familyCount}</text>
    <text x="342" y="56" class="hb-s" fill="#94a3b8" font-size="11.5">Research Families</text>

    <rect x="486" y="0" width="182" height="72" rx="12" fill="#0d2036" stroke="#223e5c"/>
    <text x="504" y="34" class="hb-m" fill="#fbbf24" font-size="26" font-weight="800">6 · 29</text>
    <text x="504" y="56" class="hb-s" fill="#94a3b8" font-size="11.5">Deep Dives · Orig. Figs</text>
  </g>

  <!-- Right Hemisphere: Iconic Animated Latent Energy Topology -->
  <!-- Context x -> f_theta -->
  <rect x="794" y="76" width="154" height="74" rx="12" fill="#0c243b" stroke="#38bdf8" stroke-width="1.6"/>
  <text x="871" y="102" text-anchor="middle" class="hb-m" fill="#38bdf8" font-size="10.5" font-weight="700">CONTEXT x</text>
  <text x="871" y="128" text-anchor="middle" class="hb-m" fill="#f8fafc" font-size="14.5" font-weight="700">Enc(x) → s_x</text>

  <!-- Condition z -->
  <rect x="984" y="42" width="148" height="54" rx="10" fill="#1c163a" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="1058" y="64" text-anchor="middle" class="hb-m" fill="#c4b5fd" font-size="10" font-weight="700">CONDITION z</text>
  <text x="1058" y="83" text-anchor="middle" class="hb-s" fill="#e2e8f0" font-size="11.5">Pos · Action · Query</text>

  <!-- Predictor -->
  <rect x="974" y="130" width="168" height="80" rx="13" fill="#13264a" stroke="#2dd4bf" stroke-width="2"/>
  <text x="1058" y="156" text-anchor="middle" class="hb-m" fill="#5eead4" font-size="10.5" font-weight="700">PREDICTOR / WM</text>
  <text x="1058" y="182" text-anchor="middle" class="hb-m" fill="#ffffff" font-size="14.5" font-weight="700">g_φ(s_x, z) → ŝ_y</text>

  <!-- Target y -> f_bar -->
  <rect x="794" y="280" width="154" height="74" rx="12" fill="#241c13" stroke="#fbbf24" stroke-width="1.6"/>
  <text x="871" y="306" text-anchor="middle" class="hb-m" fill="#fbbf24" font-size="10.5" font-weight="700">TARGET y</text>
  <text x="871" y="332" text-anchor="middle" class="hb-m" fill="#f8fafc" font-size="14.5" font-weight="700">Tgt(y) → s_y</text>

  <!-- EMA / SIGReg vertical bridge -->
  <line x1="871" y1="150" x2="871" y2="278" stroke="#fbbf24" stroke-width="1.6" class="hb-flow" marker-end="url(#hb-arr-a)"/>
  <rect x="808" y="198" width="126" height="30" rx="8" fill="#122134" stroke="#fbbf24" stroke-width="1"/>
  <text x="871" y="217" text-anchor="middle" class="hb-m" fill="#fde68a" font-size="9.8" font-weight="700">EMA / SIGReg</text>

  <!-- Energy Well Focal Node -->
  <rect x="1198" y="164" width="194" height="106" rx="16" fill="#0b2833" stroke="#2dd4bf" stroke-width="2.2"/>
  <circle cx="1220" cy="187" r="5" fill="#2dd4bf" class="hb-pulse"/>
  <text x="1233" y="191" class="hb-m" fill="#5eead4" font-size="10.5" font-weight="700">ENERGY MINIMUM</text>
  <text x="1295" y="220" text-anchor="middle" class="hb-m" fill="#ffffff" font-size="16" font-weight="700">D( ŝ_y , s_y )</text>
  <text x="1295" y="246" text-anchor="middle" class="hb-m" fill="#6ee7b7" font-size="10.5">Low E = Plausible World</text>

  <!-- Animated Bezier Flows -->
  <path d="M948 113 C964 113 956 168 972 168" fill="none" stroke="#38bdf8" stroke-width="2.4" class="hb-flow" marker-end="url(#hb-arr)"/>
  <path d="M1058 96 L1058 128" fill="none" stroke="#a78bfa" stroke-width="2" class="hb-flow"/>
  <path d="M1142 170 C1170 170 1170 202 1196 202" fill="none" stroke="#2dd4bf" stroke-width="2.6" class="hb-flow" marker-end="url(#hb-arr)"/>
  <path d="M948 317 C1080 317 1118 236 1196 236" fill="none" stroke="#fbbf24" stroke-width="2.4" class="hb-flow" marker-end="url(#hb-arr-a)"/>

  <!-- Flowing luminous orbs -->
  <circle r="4.5" fill="#38bdf8">
    <animateMotion dur="2.6s" repeatCount="indefinite" path="M948,113 C964,113 956,168 972,168 L1142,170 C1170,170 1170,202 1196,202"/>
  </circle>
  <circle r="4.5" fill="#fbbf24">
    <animateMotion dur="3.0s" repeatCount="indefinite" path="M948,317 C1080,317 1118,236 1196,236"/>
  </circle>

  <!-- Bottom milestone ticker on right -->
  <text x="1095" y="388" text-anchor="middle" class="hb-m" fill="#64748b" font-size="10.8">I-JEPA · V-JEPA 2.1 · LeJEPA · VL-JEPA · LeWM · AMI Labs H-JEPA · WARP · Drift-JEPA</text>
</svg>`;
}

/**
 * 2. Living JEPA Growth Tree (1920 x 1280, EN & ZH) — Organic Trunk Canopy with Collision-Free Twigs
 */
export function renderJepaGrowthTreeSVG({ asOf, papers, lang = 'en' }) {
  const isZh = lang === 'zh';
  const W = 1980, H = 1320;
  const nodes = layoutGrowthTree(papers);
  const rootX = 1044, rootY = 1236;

  const title = isZh
    ? `JEPA 活体生长演化树 · 六大主干全景图谱（1993 → ${asOf}）`
    : `JEPA Living Growth Tree · Six-Trunk Research Canopy (1993 → ${asOf})`;
  const subtitle = isZh
    ? `从 1993 孪生网络与 LeCun 2022 立场论文生根发芽，经 8 个发表密度校准时间纪元生长为 ${papers.length} 篇核验文献（精选 ${nodes.length} 个里程碑节点 · 发光环 = ★5 核心突破）`
    : `Rooted in 1993 Siamese Networks & LeCun's 2022 AMI Manifesto across 8 density-calibrated eras (${nodes.length} landmarks from ${papers.length} verified papers · Glowing halo = ★5 inflection)`;

  const trunkGrads = GROWTH_TRUNKS.map(t => `
    <linearGradient id="gt-tr-${t.code}" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="${t.color}" stop-opacity="0.28"/>
      <stop offset="45%" stop-color="${t.color}" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="${t.color}" stop-opacity="0.98"/>
    </linearGradient>`).join('');

  const eraSvg = ERA_BANDS.map(b => `
    <g>
      <line x1="108" y1="${b.yTop}" x2="1956" y2="${b.yTop}" stroke="#1a3049" stroke-width="1.2" stroke-dasharray="6 7"/>
      <rect x="16" y="${b.yTop - 12}" width="78" height="24" rx="12" fill="#0d1d31" stroke="#223a56" stroke-width="1.2"/>
      <text x="55" y="${b.yTop + 4.5}" text-anchor="middle" class="gt-m" fill="#93adc7" font-size="11.5" font-weight="700">${esc(b.label)}</text>
    </g>`).join('');

  const trunkSvg = GROWTH_TRUNKS.map(t => `
    <g class="gt-trunk" data-trunk="${t.code}">
      <path d="M ${rootX} ${rootY} C ${rootX} 1176 ${t.x} 1196 ${t.x} 1142 L ${t.x} 150"
            fill="none" stroke="url(#gt-tr-${t.code})" stroke-width="10.5" stroke-linecap="round"/>
      <path d="M ${t.x - 10} 158 L ${t.x} 136 L ${t.x + 10} 158 Z" fill="${t.color}" opacity="0.95"/>
      <g transform="translate(${t.x}, 108)">
        <rect x="-140" y="-23" width="280" height="46" rx="12" fill="#0d1e33" stroke="${t.color}" stroke-width="1.7"/>
        <rect x="-124" y="-23" width="48" height="3.5" rx="2" fill="${t.color}"/>
        <text x="0" y="-1" text-anchor="middle" class="gt-s" fill="#f8fafc" font-size="14.5" font-weight="800">
          <tspan fill="${t.color}">${t.code} · </tspan>${esc(isZh ? t.nameZh : t.nameEn)}
        </text>
        <text x="0" y="16" text-anchor="middle" class="gt-s" fill="#8ca6c0" font-size="10.5">${esc(isZh ? t.subZh : t.subEn)}</text>
      </g>
    </g>`).join('');

  const nodesSvg = nodes.map(n => {
    const isLeft = n.side === 'left';
    const chipW = 30;
    const pillW = Math.min(138, Math.max(92, Math.ceil(n.label.length * 7.6 + chipW + 22)));
    const twigLen = 14;
    const xStart = isLeft ? n.trunkX - 5 : n.trunkX + 5;
    const xEnd = isLeft ? n.trunkX - 5 - twigLen : n.trunkX + 5 + twigLen;
    const pillX = isLeft ? xEnd - pillW : xEnd;
    const pillH = 30;
    const pillY = n.y - pillH / 2;
    const textX = pillX + 9;
    const chipX = pillX + pillW - chipW - 6;

    return `
    <g class="gt-node" data-paper-id="${esc(n.id)}" data-trunk="${n.trunk}" data-date="${esc(n.date)}" data-star="${n.star ? '1' : '0'}">
      <path d="M ${xStart} ${(n.y + 6).toFixed(1)} Q ${((xStart + xEnd) / 2).toFixed(1)} ${(n.y + 5).toFixed(1)} ${xEnd} ${n.y}"
            fill="none" stroke="${n.color}" stroke-width="${n.star ? 2.4 : 1.7}" stroke-opacity="0.88" stroke-linecap="round"/>
      <circle cx="${n.trunkX}" cy="${(n.y + 6).toFixed(1)}" r="${n.star ? 5.2 : 3.6}" fill="${n.star ? n.color : '#091525'}" stroke="${n.color}" stroke-width="2"/>
      ${n.star ? `<circle cx="${n.trunkX}" cy="${(n.y + 6).toFixed(1)}" r="9.5" fill="none" stroke="${n.color}" stroke-width="1.2" opacity="0.45" class="gt-pulse"/>` : ''}
      <rect x="${pillX.toFixed(1)}" y="${pillY.toFixed(1)}" width="${pillW.toFixed(1)}" height="${pillH}" rx="9"
            fill="${n.star ? '#12263f' : '#0c1b2e'}" stroke="${n.color}" stroke-width="${n.star ? 1.9 : 1.1}" stroke-opacity="${n.star ? 0.98 : 0.68}"/>
      <text x="${textX.toFixed(1)}" y="${(n.y + 4.3).toFixed(1)}" class="gt-s" fill="${n.star ? '#ffffff' : '#dce8f5'}" font-size="${n.star ? 11.6 : 11}" font-weight="${n.star ? 750 : 600}">${esc(n.label)}</text>
      <rect x="${chipX.toFixed(1)}" y="${(pillY + 7).toFixed(1)}" width="${chipW}" height="16" rx="4.5" fill="${n.color}" fill-opacity="0.18"/>
      <text x="${(chipX + chipW / 2).toFixed(1)}" y="${(pillY + 18).toFixed(1)}" text-anchor="middle" class="gt-m" fill="${n.color}" font-size="8.2" font-weight="800">${esc(n.inst)}</text>
    </g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}">
  <defs>
    <style>
      .gt-s { font-family: ${SANS}; }
      .gt-f { font-family: ${SERIF}; }
      .gt-m { font-family: ${MONO}; }
      @keyframes gtPulse { 0%,100% { opacity: 0.25; } 50% { opacity: 0.85; } }
      .gt-pulse { animation: gtPulse 2.6s ease-in-out infinite; }
      .gt-node { cursor: pointer; transition: opacity 0.2s; }
    </style>
    <linearGradient id="gt-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#060e1b"/>
      <stop offset="55%" stop-color="#0a1628"/>
      <stop offset="100%" stop-color="#071221"/>
    </linearGradient>
    <radialGradient id="gt-root-glow" cx="52.7%" cy="94%" r="32%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#8b5cf6" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#060e1b" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gt-root-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d3138"/>
      <stop offset="100%" stop-color="#172448"/>
    </linearGradient>
    <marker id="gt-axis-arr" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="7" markerHeight="7" orient="0">
      <path d="M1 9 L5 1 L9 9 z" fill="#2dd4bf"/>
    </marker>
    ${trunkGrads}
  </defs>

  <rect width="${W}" height="${H}" rx="24" fill="url(#gt-bg)"/>
  <rect width="${W}" height="${H}" rx="24" fill="url(#gt-root-glow)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="23" fill="none" stroke="#1e3652" stroke-width="1.5"/>

  <!-- Subtle energy contours radiating from the root seed -->
  <g fill="none" stroke="#2dd4bf" opacity="0.11">
    <ellipse cx="${rootX}" cy="${rootY}" rx="460" ry="70"/>
    <ellipse cx="${rootX}" cy="${rootY}" rx="640" ry="102"/>
  </g>

  <!-- Clean Two-Line Editorial Header (Zero Collision!) -->
  <text x="116" y="38" class="gt-f" fill="#f8fafc" font-size="25" font-weight="700">${esc(title)}</text>
  <text x="116" y="64" class="gt-s" fill="#92abc4" font-size="13">${esc(subtitle)}</text>

  <!-- Left Vertical Chronological Axis -->
  <line x1="100" y1="1214" x2="100" y2="124" stroke="#2dd4bf" stroke-opacity="0.72" stroke-width="2.4" marker-end="url(#gt-axis-arr)"/>
  <text x="55" y="114" text-anchor="middle" class="gt-m" fill="#2dd4bf" font-size="12" font-weight="800" letter-spacing="1.4">${isZh ? '时间 ↑' : 'TIME ↑'}</text>

  <!-- Era Grid Lines & Pills -->
  ${eraSvg}

  <!-- 6 Organic Rising Trunks -->
  ${trunkSvg}

  <!-- 61 Curated Method Twigs & Pills -->
  ${nodesSvg}

  <!-- Root Seed Pedestal -->
  <g transform="translate(${rootX}, ${rootY})">
    <rect x="-476" y="-38" width="952" height="74" rx="18" fill="url(#gt-root-card)" stroke="#2dd4bf" stroke-width="2"/>
    <text x="0" y="-8" text-anchor="middle" class="gt-s" fill="#ffffff" font-size="16" font-weight="800">
      ${isZh ? '思想根基：1993 Siamese → 2018 CPC → 2020 BYOL → 2021 VICReg → 2022-06 Yann LeCun AMI 立场论文' : 'ROOT SEED · 1993 Siamese → 2018 CPC → 2020 BYOL → 2021 VICReg → 2022-06 Yann LeCun AMI Manifesto'}
    </text>
    <text x="0" y="18" text-anchor="middle" class="gt-m" fill="#99f6e4" font-size="12">
      ${isZh ? '核心主张：放弃像素/Token 重建，以能量模型在学到的抽象表示空间中预测并规划 · 分支表达研究谱系归类' : 'Core Thesis: Abandon pixel/token reconstruction; predict &amp; plan via energy models in learned representation space'}
    </text>
  </g>

  <!-- Legend Footer -->
  <text x="1952" y="1296" text-anchor="end" class="gt-m" fill="#64748b" font-size="11">
    META=FAIR · AMI=AMI Labs · NYU=LeCun/Balestriero · APPL=Apple MLR · ZJU=3DV · NVDA=BioNeMo · MILA=Mila
  </text>
</svg>`;
}

/**
 * 3. Five Independent Coordinates to Read Any JEPA Paper (1280 x 860, EN & ZH)
 */
export function renderJepaCoordinatesSVG({ lang = 'en' }) {
  const isZh = lang === 'zh';
  const W = 1280, H = 860;

  const cards = [
    { code: 'A', col: '#a78bfa', titleEn: 'Theory & Objectives', titleZh: '理论与目标函数', l1En: 'Energy & Collapse', l1Zh: '能量模型与坍塌', l2En: 'SIGReg · Identifiability', l2Zh: 'SIGReg · 线性可辨识' },
    { code: 'B', col: '#38bdf8', titleEn: 'Image & Spatial', titleZh: '图像与空间视觉', l1En: 'Multi-Block Masks', l1Zh: '大块语义掩码', l2En: 'I-JEPA · IWM · Hiera', l2Zh: 'I-JEPA · IWM · 检测' },
    { code: 'C', col: '#2dd4bf', titleEn: 'Video & Physics', titleZh: '视频与直觉物理', l1En: '90% Tube Masking', l1Zh: '90% 时空管掩码', l2En: 'V-JEPA 2.1 · VoE 98%', l2Zh: 'V-JEPA 2.1 · 缩放律' },
    { code: 'D', col: '#fbbf24', titleEn: 'World Models', titleZh: '世界模型与规划', l1En: 'Action Rollout MPC', l1Zh: '动作条件潜展开', l2En: 'LeWM · H-JEPA · Drift', l2Zh: 'LeWM · H-JEPA · 漂移' },
    { code: 'E', col: '#f472b6', titleEn: 'Language & VLM', titleZh: '语言与多模态', l1En: 'Text-Embed Pred', l1Zh: '连续文本嵌入预测', l2En: 'VL-JEPA · StepJEPA', l2Zh: 'VL-JEPA · 步级潜推理' },
    { code: 'F', col: '#4ade80', titleEn: 'Science & Cross', titleZh: '跨模态与科学', l1En: 'Noisy Signals', l1Zh: '高噪稀缺标注模态', l2En: 'Brain · Echo · DNA · 6G', l2Zh: '医疗 · 音频 · 遥感 · 3D' }
  ];

  const coords = [
    {
      num: '2', col: '#38bdf8',
      labelEn: '2 · View Geometry (x, y, z)',
      labelZh: '2 · 视图几何与条件 (x, y, z)',
      qEn: 'What is masked or predicted, and what uncertainty does z carry?',
      qZh: '哪些部分作为上下文 x 与目标 y？条件变量 z 编码什么不确定性？',
      dEn: 'Spatial blocks, 90% video tubes, 7-DoF actions (AdaLN), text queries, or stochastic latent z ~ p(z).',
      dZh: '空间块、90% 时空管、机械臂动作（AdaLN）、文本查询或概率潜变量 z — 掩码几何直接决定学到的语义。'
    },
    {
      num: '3', col: '#2dd4bf',
      labelEn: '3 · Anti-Collapse Regime',
      labelZh: '3 · 防坍塌机制谱系',
      qEn: 'How does the objective prevent constant, dimensional, or temporal collapse?',
      qZh: '目标函数靠什么防止完全坍塌、维度坍塌与时间特征坍塌？',
      dEn: 'EMA+SG (V-JEPA 2.1), VICReg (PLDM), frozen teachers (SALT), InfoNCE (VL-JEPA), or provable SIGReg (LeJEPA/LeWM).',
      dZh: '明确区分启发式 EMA+SG、方差协方差 VICReg、冻结教师、InfoNCE 与单超参可证明 SIGReg（并注意 SADL 诊断）。'
    },
    {
      num: '4', col: '#fbbf24',
      labelEn: '4 · Inference & Action Loop',
      labelZh: '4 · 推理与行动闭环层级',
      qEn: 'Does it stop at frozen probing, or close a Mode-2 planning / selective-decoding loop?',
      qZh: '模型是仅输出冻结表征，还是闭环支持 Mode-2 潜规划 / 选择性解码？',
      dEn: 'Attentive probe ≠ flat CEM rollout (<25 steps) ≠ multi-timescale H-JEPA ≠ amortized proposers (WARP / INTACT).',
      dZh: '区分冻结探测（理解）、短程扁平 MPC（<25 步）、三层分层子目标（H-JEPA）与摊销高速控制器（WARP / INTACT）。'
    },
    {
      num: '5', col: '#f472b6',
      labelEn: '5 · Evidence, Drift & Budget',
      labelZh: '5 · 证据边界、漂移与算力',
      qEn: 'Do gains survive OOD rollouts, real-world diversity, and realistic GPU budgets?',
      qZh: '收益能否扛住长程展开漂移、真实场景多样性与真实算力预算？',
      dEn: 'Check sim saturation (JEPA-WMs), DROID slow-feature collapse (IDM), rollout decay (Drift-JEPA), and GPU scale.',
      dZh: '核查仿真饱和（JEPA-WMs）、DROID 慢特征坍塌（IDM）、长程步数衰减（Drift-JEPA）与单卡 15M vs 十亿级成本。'
    }
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Five Independent Coordinates to Read Any JEPA Paper">
  <defs>
    <style>
      .co-s { font-family: ${SANS}; }
      .co-f { font-family: ${SERIF}; }
      .co-m { font-family: ${MONO}; }
    </style>
    <linearGradient id="co-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#060f1d"/>
      <stop offset="100%" stop-color="#0c1b30"/>
    </linearGradient>
    <radialGradient id="co-glow" cx="84%" cy="14%" r="52%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="co-card" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#12243b"/>
      <stop offset="100%" stop-color="#0d1b2e"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" rx="24" fill="url(#co-bg)"/>
  <rect width="${W}" height="${H}" rx="24" fill="url(#co-glow)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="23" fill="none" stroke="#1f3650" stroke-width="1.5"/>

  <text x="640" y="54" text-anchor="middle" class="co-f" fill="#f8fafc" font-size="30" font-weight="700">
    ${isZh ? '阅读任意 JEPA 论文的五个独立坐标' : 'Five Independent Coordinates to Read Any JEPA Paper'}
  </text>
  <text x="640" y="86" text-anchor="middle" class="co-s" fill="#95adc5" font-size="14.5">
    ${isZh ? '模态分支（A–F）、防坍塌机制与世界模型规划能力彼此正交——切勿将“用了 JEPA 命名”直接等同于可规划世界模型。' : 'Domain branch (A–F), anti-collapse objective, and world-model planning readiness are orthogonal — never conflate them.'}
  </text>

  <text x="36" y="132" class="co-m" fill="#2dd4bf" font-size="13" font-weight="800" letter-spacing="1.4">
    ${isZh ? '1 · 研究领域与主干分支（A–F 六大树干）' : '1 · DOMAIN &amp; CANOPY BRANCH (A–F SIX TRUNKS)'}
  </text>

  ${cards.map((c, idx) => {
    const x = 34 + idx * 204;
    return `
    <g transform="translate(${x}, 148)">
      <rect width="190" height="156" rx="14" fill="url(#co-card)" stroke="#243d58"/>
      <rect x="16" y="0" width="48" height="3.8" rx="2" fill="${c.col}"/>
      <text x="18" y="36" class="co-m" fill="${c.col}" font-size="24" font-weight="800">${c.code}</text>
      <text x="95" y="72" text-anchor="middle" class="co-s" fill="#f8fafc" font-size="14.5" font-weight="700">${esc(isZh ? c.titleZh : c.titleEn)}</text>
      <text x="95" y="106" text-anchor="middle" class="co-s" fill="#b4c8dc" font-size="12.5">${esc(isZh ? c.l1Zh : c.l1En)}</text>
      <text x="95" y="130" text-anchor="middle" class="co-s" fill="#829cb6" font-size="11.5">${esc(isZh ? c.l2Zh : c.l2En)}</text>
    </g>`;
  }).join('')}

  ${coords.map((c, idx) => {
    const y = 336 + idx * 100;
    return `
    <g transform="translate(34, ${y})">
      <rect width="1212" height="86" rx="14" fill="url(#co-card)" stroke="#223953"/>
      <rect x="0" y="14" width="4.5" height="58" rx="2" fill="${c.col}"/>
      <text x="24" y="49" class="co-s" fill="${c.col}" font-size="18" font-weight="750">${esc(isZh ? c.labelZh : c.labelEn)}</text>
      <line x1="348" y1="16" x2="348" y2="70" stroke="#263f5b"/>
      <text x="372" y="36" class="co-s" fill="#f1f6fc" font-size="15" font-weight="650">${esc(isZh ? c.qZh : c.qEn)}</text>
      <text x="372" y="63" class="co-s" fill="#94adc5" font-size="13.2">${esc(isZh ? c.dZh : c.dEn)}</text>
    </g>`;
  }).join('')}

  <line x1="34" y1="766" x2="1246" y2="766" stroke="#1c324a"/>
  <text x="640" y="798" text-anchor="middle" class="co-s" fill="#b8cce0" font-size="14" font-weight="600">
    ${isZh ? 'I-JEPA（无增广表征）· V-JEPA 2.1（视频与物理）· LeJEPA（可证明正则）· VL-JEPA（嵌入 VLM）· LeWM / H-JEPA（潜空间规划）' : 'I-JEPA (SSL) · V-JEPA 2.1 (Video &amp; Physics) · LeJEPA (Provable Reg) · VL-JEPA (Embedding VLM) · LeWM / H-JEPA (Latent Planning)'}
  </text>
  <text x="640" y="826" text-anchor="middle" class="co-m" fill="#7c96b0" font-size="12">
    ${isZh ? 'JEPA Horizon 原创分析坐标系 · 所有论文、消融与局限均以 arXiv / OpenReview 一手文献为准' : 'JEPA Horizon Original Coordinate System · Primary-source evidence &amp; explicit failure boundaries'}
  </text>
</svg>`;
}

export function buildPanoramaSVGs(ctx) {
  return {
    'assets/jepa-hero-banner.svg': renderJepaHeroBannerSVG(ctx),
    'assets/jepa-growth-tree.svg': renderJepaGrowthTreeSVG({ ...ctx, lang: 'en' }),
    'assets/jepa-growth-tree-zh.svg': renderJepaGrowthTreeSVG({ ...ctx, lang: 'zh' }),
    'assets/jepa-coordinates-en.svg': renderJepaCoordinatesSVG({ lang: 'en' }),
    'assets/jepa-coordinates-zh.svg': renderJepaCoordinatesSVG({ lang: 'zh' })
  };
}
