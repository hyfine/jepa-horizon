const FONT = `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;

const esc = s => String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const SHARED_CSS = `
  .f { font-family: ${FONT}; }
  .m { font-family: ${MONO}; }
  @keyframes flowDash { to { stroke-dashoffset: -36; } }
  @keyframes flowDashRev { to { stroke-dashoffset: 36; } }
  @keyframes pulseGlow { 0%,100% { opacity: 0.45; } 50% { opacity: 1; } }
  @keyframes softFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-2.5px); } }
  .flow { stroke-dasharray: 7 5; animation: flowDash 1.6s linear infinite; }
  .flow-slow { stroke-dasharray: 6 6; animation: flowDash 2.6s linear infinite; }
  .flow-rev { stroke-dasharray: 5 5; animation: flowDashRev 2.2s linear infinite; }
  .pulse { animation: pulseGlow 2.4s ease-in-out infinite; }
`;

function frameDefs(idPrefix) {
  return `<defs>
    <linearGradient id="${idPrefix}-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#091322"/>
      <stop offset="55%" stop-color="#0d1c30"/>
      <stop offset="100%" stop-color="#0a1626"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#2dd4bf"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-amber" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#fb7185"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-violet" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8b5cf6"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
    <pattern id="${idPrefix}-grid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#18304d" stroke-width="0.6" opacity="0.42"/>
    </pattern>
    <marker id="${idPrefix}-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0 1 L9 5 L0 9 z" fill="#38bdf8"/>
    </marker>
    <marker id="${idPrefix}-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0 1 L9 5 L0 9 z" fill="#f59e0b"/>
    </marker>
    <marker id="${idPrefix}-arr-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0 1 L9 5 L0 9 z" fill="#a78bfa"/>
    </marker>
    <marker id="${idPrefix}-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0 1 L9 5 L0 9 z" fill="#34d399"/>
    </marker>
  </defs>`;
}

/**
 * FIG 01: Animated JEPA Core Energy Architecture
 */
export function renderHeroJepaCoreSVG({ asOf, paperCount, repoCount }) {
  const W = 1120, H = 640;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Animated JEPA Core Architecture: Representation-Space Prediction and Energy Minimization">
  <style>${SHARED_CSS}</style>
  ${frameDefs('hc')}
  <rect width="${W}" height="${H}" rx="18" fill="url(#hc-bg)"/>
  <rect width="${W}" height="${H}" rx="18" fill="url(#hc-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="17" fill="none" stroke="#1e3a5a" stroke-width="1.5"/>

  <!-- Header -->
  <text x="36" y="42" class="m" fill="#38bdf8" font-size="11.5" font-weight="700" letter-spacing="2">JEPA CORE ARCHITECTURE · REPRESENTATION-SPACE PREDICTION (AS OF ${esc(asOf)})</text>
  <text x="36" y="72" class="f" fill="#f1f5f9" font-size="25" font-weight="800">Predict Latent Representations — Never Unpredictable Pixels</text>
  <text x="36" y="96" class="f" fill="#94a3b8" font-size="13.5">Unified Energy-Based Formulation across ${paperCount} verified papers &amp; ${repoCount} open repositories (I-JEPA · V-JEPA 2/2.1 · LeJEPA · VL-JEPA · LeWM · H-JEPA)</text>

  <!-- Unified formula pill -->
  <rect x="36" y="114" width="1048" height="44" rx="10" fill="#0d2238" stroke="#1e4568" stroke-width="1.2"/>
  <text x="560" y="141" text-anchor="middle" class="m" fill="#e2e8f0" font-size="14" font-weight="600">
    L(θ, φ)  =  E[  D( g_φ( f_θ(x), z ) ,  sg( f̄_θ̄(y) ) )  ]   +   λ · R_anti-collapse( S_x , S_y )
  </text>

  <!-- Main Architectural Stage -->
  <!-- 1. Context Input x -->
  <rect x="36" y="186" width="174" height="124" rx="12" fill="#0f253c" stroke="#38bdf8" stroke-width="1.6"/>
  <text x="52" y="210" class="m" fill="#38bdf8" font-size="11" font-weight="700">CONTEXT INPUT  x</text>
  <text x="52" y="232" class="f" fill="#f8fafc" font-size="14" font-weight="700">Visible / Past View</text>
  <text x="52" y="254" class="f" fill="#94a3b8" font-size="11.5">• Unmasked image blocks</text>
  <text x="52" y="272" class="f" fill="#94a3b8" font-size="11.5">• Past video tubelets</text>
  <text x="52" y="290" class="f" fill="#94a3b8" font-size="11.5">• Current state o_t / Text</text>

  <!-- 2. Context Encoder f_theta -->
  <rect x="262" y="196" width="166" height="104" rx="12" fill="#102d47" stroke="#2dd4bf" stroke-width="1.8"/>
  <text x="345" y="224" text-anchor="middle" class="m" fill="#2dd4bf" font-size="11" font-weight="700">CONTEXT ENCODER</text>
  <text x="345" y="250" text-anchor="middle" class="f" fill="#f8fafc" font-size="18" font-weight="800">f_θ(x)</text>
  <text x="345" y="274" text-anchor="middle" class="f" fill="#cbd5e1" font-size="11.5">ViT / Shared Backbone</text>
  <text x="345" y="290" text-anchor="middle" class="m" fill="#38bdf8" font-size="10.5">s_x ∈ R^(N×D)</text>

  <!-- 3. Condition Variable z -->
  <rect x="492" y="176" width="212" height="72" rx="11" fill="#1d183b" stroke="#a78bfa" stroke-width="1.6"/>
  <text x="598" y="198" text-anchor="middle" class="m" fill="#c4b5fd" font-size="11" font-weight="700">CONDITION / LATENT  z</text>
  <text x="598" y="218" text-anchor="middle" class="f" fill="#f8fafc" font-size="12.5" font-weight="700">Mask Pos · Action a_t · Query · z~p(z)</text>
  <text x="598" y="236" text-anchor="middle" class="f" fill="#a5b4fc" font-size="10.5">Injected via Mask Tokens / AdaLN / Cross-Attn</text>

  <!-- 4. Predictor g_phi -->
  <rect x="492" y="280" width="212" height="114" rx="12" fill="#172448" stroke="#818cf8" stroke-width="2"/>
  <text x="598" y="306" text-anchor="middle" class="m" fill="#a5b4fc" font-size="11" font-weight="700">LATENT PREDICTOR (WORLD MODEL)</text>
  <text x="598" y="334" text-anchor="middle" class="f" fill="#ffffff" font-size="19" font-weight="800">g_φ( s_x , z )</text>
  <text x="598" y="357" text-anchor="middle" class="f" fill="#cbd5e1" font-size="11.5">Narrow ViT / Block-Causal Transformer</text>
  <text x="598" y="378" text-anchor="middle" class="m" fill="#38bdf8" font-size="11">→ Predicted Target ŝ_y</text>

  <!-- 5. Target Input y -->
  <rect x="36" y="392" width="174" height="124" rx="12" fill="#231c14" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="52" y="416" class="m" fill="#fbbf24" font-size="11" font-weight="700">TARGET INPUT  y</text>
  <text x="52" y="438" class="f" fill="#f8fafc" font-size="14" font-weight="700">Masked / Future View</text>
  <text x="52" y="460" class="f" fill="#cbd5e1" font-size="11.5">• Masked semantic targets</text>
  <text x="52" y="478" class="f" fill="#cbd5e1" font-size="11.5">• Future frames o_{t+Δ}</text>
  <text x="52" y="496" class="f" fill="#cbd5e1" font-size="11.5">• Paired code / text answer</text>

  <!-- 6. Target Encoder f_bar -->
  <rect x="262" y="402" width="166" height="104" rx="12" fill="#271e16" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="345" y="428" text-anchor="middle" class="m" fill="#fbbf24" font-size="11" font-weight="700">TARGET ENCODER</text>
  <text x="345" y="454" text-anchor="middle" class="f" fill="#f8fafc" font-size="18" font-weight="800">f̄_θ̄(y)</text>
  <text x="345" y="476" text-anchor="middle" class="f" fill="#fde68a" font-size="11">EMA+SG · Shared · Frozen</text>
  <text x="345" y="494" text-anchor="middle" class="m" fill="#fbbf24" font-size="10.5">s_y (discards pixel noise)</text>

  <!-- EMA / Shared Bridge between Context and Target Encoders -->
  <path d="M345 302 L345 400" stroke="#f59e0b" stroke-width="1.8" class="flow-slow" marker-end="url(#hc-arr-a)"/>
  <rect x="275" y="333" width="140" height="36" rx="8" fill="#162235" stroke="#f59e0b" stroke-width="1"/>
  <text x="345" y="349" text-anchor="middle" class="m" fill="#fde68a" font-size="10" font-weight="700">θ̄ ← mθ̄ + (1-m)θ</text>
  <text x="345" y="363" text-anchor="middle" class="f" fill="#94a3b8" font-size="9.5">or Shared + SIGReg</text>

  <!-- 7. Energy / Distance Node -->
  <rect x="768" y="256" width="316" height="148" rx="14" fill="#0d2633" stroke="#2dd4bf" stroke-width="2"/>
  <circle cx="792" cy="282" r="6" fill="#2dd4bf" class="pulse"/>
  <text x="808" y="286" class="m" fill="#2dd4bf" font-size="11.5" font-weight="700">ENERGY &amp; ANTI-COLLAPSE GATE</text>
  <text x="786" y="316" class="f" fill="#ffffff" font-size="17" font-weight="800">E(x, y, z) = D( ŝ_y , s_y )</text>
  <text x="786" y="339" class="f" fill="#cbd5e1" font-size="12">Low Energy → Compatible / Plausible Future</text>
  <text x="786" y="357" class="f" fill="#cbd5e1" font-size="12">High Energy → Violation of Expectation (VoE)</text>
  <rect x="786" y="369" width="280" height="24" rx="6" fill="#113641" stroke="#34d399" stroke-width="1"/>
  <text x="926" y="385" text-anchor="middle" class="m" fill="#6ee7b7" font-size="10.5" font-weight="700">+ λ · SIGReg / VICReg / InfoNCE (No Collapse!)</text>

  <!-- 8. Downstream Applications Box -->
  <rect x="768" y="426" width="316" height="90" rx="12" fill="#112238" stroke="#38bdf8" stroke-width="1.3"/>
  <text x="786" y="450" class="m" fill="#38bdf8" font-size="11" font-weight="700">DOWNSTREAM CAPABILITIES</text>
  <text x="786" y="472" class="f" fill="#e2e8f0" font-size="12">① Frozen Representations (Attentive / Linear Probe)</text>
  <text x="786" y="490" class="f" fill="#e2e8f0" font-size="12">② Zero-Shot Latent MPC / CEM / H-JEPA Planning</text>
  <text x="786" y="508" class="f" fill="#e2e8f0" font-size="12">③ Selective Decoding (VL-JEPA) &amp; Latent Reasoning</text>

  <!-- Animated Signal Flows -->
  <path d="M210 248 L260 248" stroke="#38bdf8" stroke-width="2.4" class="flow" marker-end="url(#hc-arr-c)"/>
  <path d="M428 248 L462 248 L462 332 L490 332" fill="none" stroke="#38bdf8" stroke-width="2.4" class="flow" marker-end="url(#hc-arr-c)"/>
  <path d="M598 248 L598 278" stroke="#a78bfa" stroke-width="2.2" class="flow" marker-end="url(#hc-arr-v)"/>
  <path d="M704 332 L766 332" stroke="#38bdf8" stroke-width="2.6" class="flow" marker-end="url(#hc-arr-c)"/>
  <path d="M210 454 L260 454" stroke="#f59e0b" stroke-width="2.4" class="flow" marker-end="url(#hc-arr-a)"/>
  <path d="M428 454 L736 454 L736 364 L766 364" fill="none" stroke="#f59e0b" stroke-width="2.4" class="flow" marker-end="url(#hc-arr-a)"/>
  <path d="M926 404 L926 424" stroke="#34d399" stroke-width="2" class="flow-slow" marker-end="url(#hc-arr-g)"/>

  <!-- Animated moving energy particles -->
  <circle r="4" fill="#38bdf8">
    <animateMotion dur="2.8s" repeatCount="indefinite" path="M210,248 L462,248 L462,332 L766,332"/>
  </circle>
  <circle r="4" fill="#fbbf24">
    <animateMotion dur="3.1s" repeatCount="indefinite" path="M210,454 L736,454 L736,364 L766,364"/>
  </circle>

  <!-- Bottom comparison strip -->
  <rect x="36" y="544" width="1048" height="68" rx="12" fill="#0c1d31" stroke="#1d3550" stroke-width="1.2"/>
  <text x="58" y="570" class="m" fill="#34d399" font-size="11" font-weight="700">WHY LATENT PREDICTION WINS</text>
  <text x="58" y="594" class="f" fill="#cbd5e1" font-size="12.5">
    <tspan fill="#38bdf8" font-weight="700">No Hand-Crafted Augs</tspan> (unlike SimCLR/DINO)   ·   <tspan fill="#fbbf24" font-weight="700">No Pixel-Detail Waste</tspan> (10× faster than MAE; 98% IntPhys)   ·   <tspan fill="#a78bfa" font-weight="700">Action-Ready World Models</tspan> (15M 1-GPU LeWM to 8B RoboJEPA)
  </text>
</svg>`;
}

/**
 * FIG 02: Animated 3-Paradigm SSL Triptych
 */
export function renderParadigmTriptychSVG() {
  const W = 1120, H = 430;
  const cols = [
    {
      x: 32, accent: '#60a5fa', tag: 'PARADIGM A · INVARIANCE (JEA)',
      title: 'Joint-Embedding Architecture',
      examples: 'Siamese · SimCLR · BYOL · DINO · VICReg',
      mech1: 'View 1 (Aug) → Encoder → s₁',
      mech2: 'View 2 (Aug) → Encoder → s₂',
      loss: 'Minimize D(s₁, s₂)  +  Repulsion / EMA',
      pro: '+ Strong semantic linear probing',
      con1: '− Relies on hand-crafted augmentations;',
      con2: '  blind to aug-erased spatial/color cues'
    },
    {
      x: 386, accent: '#f59e0b', tag: 'PARADIGM B · RECONSTRUCTION',
      title: 'Generative Architecture',
      examples: 'MAE · VideoMAE · BERT · Autoregressive LLM',
      mech1: 'Masked Input x → Encoder → Latent',
      mech2: 'Latent + z → Heavy Decoder → ŷ (pixels)',
      loss: 'Minimize ‖ ŷ − y ‖ in Pixel / Token Space',
      pro: '+ Naturally collapse-free; no augmentations',
      con1: '− Wastes capacity modeling unpredictable',
      con2: '  textures, sensor noise & surface phrasing'
    },
    {
      x: 740, accent: '#2dd4bf', tag: 'PARADIGM C · LATENT PREDICTION',
      title: 'JEPA (Joint Embedding Predictive)',
      examples: 'I-JEPA · V-JEPA 2 · LeJEPA · VL-JEPA · LeWM',
      mech1: 'Context x → f_θ → s_x → Predictor(s_x, z) → ŝ_y',
      mech2: 'Target y → f̄_θ̄ (EMA / SIGReg) → s_y',
      loss: 'Minimize D(ŝ_y, s_y) + λ · R_collapse',
      pro: '+ Augmentation-free, discards noise, native MPC',
      con1: '− Must prevent collapse; needs lightweight',
      con2: '  decoder only when pixels/text are required'
    }
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Three Self-Supervised Learning Paradigms: JEA vs Generative vs JEPA">
  <style>${SHARED_CSS}</style>
  ${frameDefs('pt')}
  <rect width="${W}" height="${H}" rx="18" fill="url(#pt-bg)"/>
  <rect width="${W}" height="${H}" rx="18" fill="url(#pt-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="17" fill="none" stroke="#1e3a5a" stroke-width="1.5"/>

  <text x="32" y="38" class="m" fill="#38bdf8" font-size="11.5" font-weight="700" letter-spacing="2">FIG 02 · THREE PARADIGMS OF SELF-SUPERVISED LEARNING</text>
  <text x="32" y="66" class="f" fill="#f8fafc" font-size="22" font-weight="800">Why JEPA Bridges Augmentation-Invariance and Pixel Reconstruction</text>

  ${cols.map((c, idx) => `
    <g transform="translate(${c.x}, 90)">
      <rect width="348" height="310" rx="14" fill="${idx === 2 ? '#0d2636' : '#0f1f33'}" stroke="${c.accent}" stroke-width="${idx === 2 ? 2.2 : 1.3}"/>
      <text x="20" y="28" class="m" fill="${c.accent}" font-size="10.5" font-weight="700">${esc(c.tag)}</text>
      <text x="20" y="54" class="f" fill="#f8fafc" font-size="17" font-weight="800">${esc(c.title)}</text>
      <text x="20" y="74" class="f" fill="#94a3b8" font-size="11">${esc(c.examples)}</text>

      <!-- Mini Flow Box -->
      <rect x="16" y="90" width="316" height="106" rx="10" fill="#091524" stroke="#1e3754" stroke-width="1"/>
      <text x="28" y="116" class="m" fill="#e2e8f0" font-size="10.8">${esc(c.mech1)}</text>
      <line x1="28" y1="130" x2="316" y2="130" stroke="${c.accent}" stroke-width="1.5" class="flow"/>
      <text x="28" y="152" class="m" fill="#cbd5e1" font-size="10.8">${esc(c.mech2)}</text>
      <rect x="26" y="164" width="296" height="24" rx="6" fill="#10253b" stroke="${c.accent}" stroke-width="0.9"/>
      <text x="174" y="180" text-anchor="middle" class="m" fill="${c.accent}" font-size="10.5" font-weight="700">${esc(c.loss)}</text>

      <!-- Tradeoffs -->
      <text x="20" y="226" class="f" fill="#6ee7b7" font-size="11.5" font-weight="600">${esc(c.pro)}</text>
      <text x="20" y="252" class="f" fill="#fca5a5" font-size="11.2">${esc(c.con1)}</text>
      <text x="20" y="269" class="f" fill="#fca5a5" font-size="11.2">${esc(c.con2)}</text>
      ${idx === 2 ? `<rect x="20" y="282" width="308" height="20" rx="5" fill="#134e4a"/><text x="174" y="296" text-anchor="middle" class="m" fill="#5eead4" font-size="10" font-weight="700">★ BEST FOR WORLD MODELS &amp; NOISY MODALITIES</text>` : ''}
    </g>
  `).join('')}
</svg>`;
}

/**
 * FIG 03: True-Scale Evolution Swimlanes (2022–2026)
 */
export function renderEvolutionTimelineSVG({ asOf }) {
  const W = 1180, H = 560;
  const x0 = 195, x1 = 1135;
  const startMs = Date.parse('2022-05-01');
  const endMs = Date.parse('2027-01-15');
  const xOf = d => {
    const iso = d.length === 7 ? `${d}-15` : d.length === 4 ? `${d}-07-01` : d;
    const t = Math.max(startMs, Math.min(endMs, Date.parse(iso)));
    return +(x0 + ((t - startMs) / (endMs - startMs)) * (x1 - x0)).toFixed(1);
  };

  const lanes = [
    {
      label: 'Vision & Theory', sub: 'EBM · SIGReg · Identifiability', y: 145, color: '#a78bfa',
      nodes: [
        { d: '2022-06-27', name: 'AMI Position', dy: -22, star: true },
        { d: '2023-06-05', name: 'EBM Tutorial', dy: 24 },
        { d: '2024-07-03', name: 'Implicit Bias', dy: -20 },
        { d: '2025-11-11', name: 'LeJEPA / SIGReg', dy: -22, star: true },
        { d: '2026-05-25', name: 'Identifiability', dy: 24 },
        { d: '2026-10-29', name: 'Platonic', dy: -20 },
        { d: '2026-11-16', name: 'SADL', dy: 24 }
      ]
    },
    {
      label: 'Image & Video', sub: 'I-JEPA · V-JEPA 1/2/2.1', y: 230, color: '#38bdf8',
      nodes: [
        { d: '2023-01-19', name: 'I-JEPA', dy: -20, star: true },
        { d: '2023-07-24', name: 'MC-JEPA', dy: 24 },
        { d: '2024-02-15', name: 'V-JEPA', dy: -20, star: true },
        { d: '2024-03-01', name: 'IWM', dy: 24 },
        { d: '2025-02-17', name: 'IntPhys 98%', dy: -20 },
        { d: '2025-06-11', name: 'V-JEPA 2 (1B)', dy: 24, star: true },
        { d: '2026-03-15', name: 'V-JEPA 2.1 (2B)', dy: -20, star: true },
        { d: '2026-12-03', name: 'LeVJEPA Laws', dy: 24 }
      ]
    },
    {
      label: 'World Models', sub: 'MPC · End-to-End · H-JEPA', y: 315, color: '#2dd4bf',
      nodes: [
        { d: '2024-11-07', name: 'DINO-WM', dy: -20 },
        { d: '2025-02-20', name: 'PLDM', dy: 24 },
        { d: '2025-06-11', name: 'V-JEPA 2-AC', dy: -20, star: true },
        { d: '2025-12-30', name: 'JEPA-WMs', dy: 24 },
        { d: '2026-03-13', name: 'LeWM (15M)', dy: -20, star: true },
        { d: '2026-10-05', name: 'H-JEPA', dy: -22, star: true },
        { d: '2026-10-07', name: 'RoboJEPA 8B', dy: 24 },
        { d: '2026-12-14', name: 'Drift-JEPA', dy: -20 }
      ]
    },
    {
      label: 'Language & VLM', sub: 'LLM · VLM · Latent CoT', y: 400, color: '#f472b6',
      nodes: [
        { d: '2024-09-09', name: 'M3-JEPA', dy: -20 },
        { d: '2025-09-11', name: 'LLM-JEPA', dy: -20, star: true },
        { d: '2025-12-11', name: 'VL-JEPA', dy: 24, star: true },
        { d: '2025-12-22', name: 'JEPA-Reasoner', dy: -20 },
        { d: '2026-05-24', name: 'DLLM-JEPA', dy: 24 },
        { d: '2026-11-30', name: 'StepJEPA', dy: -20, star: true }
      ]
    },
    {
      label: 'Science & Industry', sub: 'Bio · Audio · EO · AMI Labs', y: 485, color: '#fbbf24',
      nodes: [
        { d: '2023-09-27', name: 'Graph/A-JEPA', dy: -20 },
        { d: '2024-04-25', name: 'Point-JEPA', dy: 24 },
        { d: '2024-09-28', name: 'Brain-JEPA', dy: -20 },
        { d: '2024-12-18', name: 'AnySat', dy: 24 },
        { d: '2025-12-15', name: 'AMI Labs Founded', dy: -20, star: true },
        { d: '2026-02-02', name: 'EchoJEPA 18M', dy: 24 },
        { d: '2026-03-09', name: 'AMI $1.03B Seed', dy: -20, star: true },
        { d: '2026-06-23', name: 'MJEPA', dy: 24 }
      ]
    }
  ];

  const years = ['2022', '2023', '2024', '2025', '2026'];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="JEPA Evolution Swimlanes from 2022 to 2026">
  <style>${SHARED_CSS}</style>
  ${frameDefs('et')}
  <rect width="${W}" height="${H}" rx="18" fill="url(#et-bg)"/>
  <rect width="${W}" height="${H}" rx="18" fill="url(#et-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="17" fill="none" stroke="#1e3a5a" stroke-width="1.5"/>

  <text x="34" y="38" class="m" fill="#38bdf8" font-size="11.5" font-weight="700" letter-spacing="2">FIG 03 · TRUE-SCALE JEPA EVOLUTION SWIMLANES (2022-06 → ${esc(asOf)})</text>
  <text x="34" y="66" class="f" fill="#f8fafc" font-size="22" font-weight="800">From Position Paper to Provable Objectives, 8B World Models &amp; $1.03B AMI Labs</text>

  <!-- Vertical year grid lines -->
  ${years.map(yr => {
    const gx = xOf(`${yr}-01-01`);
    return `<line x1="${gx}" y1="96" x2="${gx}" y2="522" stroke="#1e3a5a" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="${gx + 6}" y="94" class="m" fill="#64748b" font-size="11" font-weight="700">${yr}</text>`;
  }).join('')}

  <!-- Current snapshot line -->
  <line x1="${xOf(asOf)}" y1="90" x2="${xOf(asOf)}" y2="525" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="4 3" class="pulse"/>
  <text x="${xOf(asOf) - 6}" y="94" text-anchor="end" class="m" fill="#2dd4bf" font-size="10.5" font-weight="700">${esc(asOf)}</text>

  <!-- Lanes -->
  ${lanes.map(l => {
    const pts = l.nodes.map(n => xOf(n.d));
    const minX = Math.min(...pts), maxX = Math.max(...pts);
    return `
      <rect x="24" y="${l.y - 34}" width="154" height="68" rx="10" fill="#0d2035" stroke="${l.color}" stroke-width="1.2"/>
      <text x="36" y="${l.y - 6}" class="f" fill="#f8fafc" font-size="13.5" font-weight="800">${esc(l.label)}</text>
      <text x="36" y="${l.y + 14}" class="f" fill="#94a3b8" font-size="10.2">${esc(l.sub)}</text>
      <line x1="${x0}" y1="${l.y}" x2="${x1}" y2="${l.y}" stroke="#19324e" stroke-width="2"/>
      <line x1="${minX}" y1="${l.y}" x2="${maxX}" y2="${l.y}" stroke="${l.color}" stroke-width="2.4" class="flow-slow" opacity="0.85"/>
      ${l.nodes.map(n => {
        const nx = xOf(n.d);
        return `
          <circle cx="${nx}" cy="${l.y}" r="${n.star ? 6.5 : 4.8}" fill="${n.star ? l.color : '#0c1c2e'}" stroke="${l.color}" stroke-width="2.2"/>
          ${n.star ? `<circle cx="${nx}" cy="${l.y}" r="11" fill="none" stroke="${l.color}" stroke-width="1" opacity="0.4" class="pulse"/>` : ''}
          <text x="${nx}" y="${l.y + n.dy}" text-anchor="middle" class="f" fill="${n.star ? '#f8fafc' : '#cbd5e1'}" font-size="${n.star ? 11.2 : 10.5}" font-weight="${n.star ? 700 : 500}">${esc(n.name)}</text>
        `;
      }).join('')}
    `;
  }).join('')}

  <text x="34" y="544" class="m" fill="#64748b" font-size="10.5">Filled glowing nodes = Landmark milestones (★5 / Industry inflection) · Replay all 60 events interactively in the Web Observatory</text>
</svg>`;
}

/**
 * FIG 04: Animated Collapse Prevention & Objective Spectrum
 */
export function renderAntiCollapseSpectrumSVG() {
  const W = 1120, H = 430;
  const stages = [
    {
      x: 32, color: '#38bdf8', num: '01', name: 'EMA + Stop-Grad',
      era: '2020–2026', ex: 'BYOL → I-JEPA → V-JEPA 2.1',
      formula: 'θ̄ ← mθ̄ + (1-m)θ,  sg(f̄)',
      pro: 'Scales to 2B+ ViT-G',
      con: 'Heuristic; momentum-sensitive'
    },
    {
      x: 248, color: '#a78bfa', num: '02', name: 'Variance-Covar',
      era: '2021–2026', ex: 'VICReg · MC-JEPA · PLDM · C-JEPA',
      formula: 'Var(Z)≥γ + Cov(Z)→0',
      pro: 'Explicit, no EMA needed',
      con: '3–6 loss hyperparams to tune'
    },
    {
      x: 464, color: '#fbbf24', num: '03', name: 'Frozen Teacher',
      era: '2024–2026', ex: 'DINO-WM · V-JEPA 2-AC · SALT',
      formula: '∇_θ̄ f̄ = 0 (pretrained)',
      pro: 'Zero collapse risk; fast',
      con: 'Not end-to-end task-adapted'
    },
    {
      x: 680, color: '#f472b6', num: '04', name: 'Contrastive InfoNCE',
      era: '2024–2026', ex: 'VL-JEPA · M3-JEPA',
      formula: '−log exp(s⁺/τ) / Σ exp(s⁻/τ)',
      pro: 'Ideal for cross-modal Y-enc',
      con: 'Needs batch negatives'
    },
    {
      x: 896, color: '#34d399', num: '05', name: 'SIGReg & Kernel',
      era: '2025–2026 ★', ex: 'LeJEPA · LeWM · KerJEPA · SADL',
      formula: 'L_pred + λ·EP_1D(Z·u, N(0,1))',
      pro: '1 hyperparam, O(N), provable!',
      con: 'Fixed prior may misfit sparse worlds'
    }
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="JEPA Anti-Collapse Mechanism Spectrum from Heuristic EMA to Provable SIGReg">
  <style>${SHARED_CSS}</style>
  ${frameDefs('ac')}
  <rect width="${W}" height="${H}" rx="18" fill="url(#ac-bg)"/>
  <rect width="${W}" height="${H}" rx="18" fill="url(#ac-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="17" fill="none" stroke="#1e3a5a" stroke-width="1.5"/>

  <text x="32" y="38" class="m" fill="#34d399" font-size="11.5" font-weight="700" letter-spacing="2">FIG 04 · ANTI-COLLAPSE SPECTRUM (HEURISTICS → PROVABLE OBJECTIVES)</text>
  <text x="32" y="66" class="f" fill="#f8fafc" font-size="22" font-weight="800">How JEPA Defeats Complete, Dimensional &amp; Temporal Representation Collapse</text>

  <!-- Evolution Spine Arrow -->
  <line x1="60" y1="106" x2="1060" y2="106" stroke="url(#ac-cyan)" stroke-width="2.6" class="flow" marker-end="url(#ac-arr-g)"/>
  <text x="560" y="98" text-anchor="middle" class="m" fill="#94a3b8" font-size="10.5">EMPIRICAL ASYMMETRY  ────────▶  EXPLICIT REGULARIZATION  ────────▶  PROVABLE IDENTIFIABILITY (NeurIPS 2026)</text>

  ${stages.map((s, i) => `
    <g transform="translate(${s.x}, 126)">
      <rect width="194" height="224" rx="12" fill="${i === 4 ? '#0c2927' : '#0f2035'}" stroke="${s.color}" stroke-width="${i === 4 ? 2.2 : 1.3}"/>
      <text x="14" y="26" class="m" fill="${s.color}" font-size="11" font-weight="700">${s.num} · ${esc(s.era)}</text>
      <text x="14" y="50" class="f" fill="#f8fafc" font-size="15.5" font-weight="800">${esc(s.name)}</text>
      <text x="14" y="70" class="f" fill="#94a3b8" font-size="10.3">${esc(s.ex)}</text>
      <rect x="12" y="84" width="170" height="36" rx="7" fill="#091524" stroke="#1e3a5a"/>
      <text x="97" y="106" text-anchor="middle" class="m" fill="${s.color}" font-size="9.5" font-weight="700">${esc(s.formula)}</text>
      <text x="14" y="146" class="f" fill="#6ee7b7" font-size="11" font-weight="600">+ ${esc(s.pro)}</text>
      <text x="14" y="170" class="f" fill="#fca5a5" font-size="10.8">− ${esc(s.con)}</text>
      ${i === 4 ? `<rect x="12" y="190" width="170" height="22" rx="6" fill="#065f46"/><text x="97" y="205" text-anchor="middle" class="m" fill="#a7f3d0" font-size="9.5" font-weight="700">LOSS CORRELATES W/ PROBE</text>` : ''}
    </g>
  `).join('')}

  <!-- Diagnostic Footer -->
  <rect x="32" y="366" width="1056" height="44" rx="10" fill="#0d2136" stroke="#1e4060"/>
  <text x="560" y="393" text-anchor="middle" class="m" fill="#e2e8f0" font-size="11.5">
    DIAGNOSTIC TRIAD:   ① Per-Dim Std σ_k &gt; 0   ·   ② Effective Rank exp(−Σ p_i log p_i)   ·   ③ Label-Free LiDAR   ·   ⚠ Check Encoder Pre-Projector (SADL)
  </text>
</svg>`;
}

/**
 * FIG 05: Animated Latent World Model & H-JEPA Planning Loop
 */
export function renderWorldModelPlanningSVG() {
  const W = 1120, H = 480;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="JEPA World Model Mode-2 MPC Rollout and 3-Level H-JEPA Hierarchical Planning">
  <style>${SHARED_CSS}</style>
  ${frameDefs('wm')}
  <rect width="${W}" height="${H}" rx="18" fill="url(#wm-bg)"/>
  <rect width="${W}" height="${H}" rx="18" fill="url(#wm-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="17" fill="none" stroke="#1e3a5a" stroke-width="1.5"/>

  <text x="34" y="38" class="m" fill="#2dd4bf" font-size="11.5" font-weight="700" letter-spacing="2">FIG 05 · LATENT WORLD MODELS &amp; HIERARCHICAL PLANNING (MODE-2 THINK BEFORE ACTING)</text>
  <text x="34" y="66" class="f" fill="#f8fafc" font-size="22" font-weight="800">From Flat MPC Rollouts (V-JEPA 2-AC / LeWM) to Top-Down H-JEPA Subgoals</text>

  <!-- Left Panel: Flat Latent MPC -->
  <rect x="34" y="92" width="516" height="356" rx="14" fill="#0d1e33" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="54" y="120" class="m" fill="#38bdf8" font-size="11" font-weight="700">A · FLAT LATENT MPC / CEM ROLLOUT</text>
  <text x="54" y="140" class="f" fill="#cbd5e1" font-size="12">V-JEPA 2-AC · DINO-WM · LeWM (48× faster) · Drift-JEPA (+22.2pp)</text>

  <!-- Rollout nodes -->
  <rect x="54" y="174" width="84" height="58" rx="9" fill="#102c46" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="96" y="198" text-anchor="middle" class="m" fill="#38bdf8" font-size="12" font-weight="700">s_t</text>
  <text x="96" y="218" text-anchor="middle" class="f" fill="#94a3b8" font-size="10">Obs o_t</text>

  <rect x="180" y="174" width="88" height="58" rx="9" fill="#132949" stroke="#818cf8" stroke-width="1.5"/>
  <text x="224" y="198" text-anchor="middle" class="m" fill="#a5b4fc" font-size="12" font-weight="700">ŝ_{t+1}</text>
  <text x="224" y="218" text-anchor="middle" class="f" fill="#94a3b8" font-size="10">g_φ(s_t, a_t)</text>

  <rect x="310" y="174" width="88" height="58" rx="9" fill="#132949" stroke="#818cf8" stroke-width="1.5"/>
  <text x="354" y="198" text-anchor="middle" class="m" fill="#a5b4fc" font-size="12" font-weight="700">ŝ_{t+H}</text>
  <text x="354" y="218" text-anchor="middle" class="f" fill="#94a3b8" font-size="10">Horizon H</text>

  <rect x="440" y="174" width="88" height="58" rx="9" fill="#251d14" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="484" y="198" text-anchor="middle" class="m" fill="#fbbf24" font-size="12" font-weight="700">s_goal</text>
  <text x="484" y="218" text-anchor="middle" class="f" fill="#fde68a" font-size="10">Goal Img</text>

  <path d="M138 203 L178 203" stroke="#38bdf8" stroke-width="2.2" class="flow" marker-end="url(#wm-arr-c)"/>
  <path d="M268 203 L308 203" stroke="#818cf8" stroke-width="2.2" class="flow" marker-end="url(#wm-arr-v)"/>
  <path d="M398 203 L438 203" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>

  <!-- Action Optimization Loop -->
  <rect x="88" y="274" width="406" height="62" rx="10" fill="#091829" stroke="#2dd4bf" stroke-width="1.4"/>
  <text x="291" y="299" text-anchor="middle" class="m" fill="#2dd4bf" font-size="11.5" font-weight="700">CEM / MPPI / WARP Amortized Proposer</text>
  <text x="291" y="320" text-anchor="middle" class="m" fill="#e2e8f0" font-size="11">a*_{1:H} = argmin  ‖ ŝ_{t+H}(a_{1:H}) − s_goal ‖₁/₂</text>
  <path d="M354 234 L354 272" stroke="#2dd4bf" stroke-width="1.8" class="flow" marker-end="url(#wm-arr-g)"/>
  <path d="M224 274 L224 234" stroke="#a78bfa" stroke-width="1.8" class="flow" marker-end="url(#wm-arr-v)"/>

  <!-- Flat warning / Drift-JEPA note -->
  <rect x="54" y="356" width="474" height="74" rx="10" fill="#1b1b2f" stroke="#f43f5e" stroke-width="1.1"/>
  <text x="70" y="378" class="m" fill="#fda4af" font-size="10.5" font-weight="700">LONG-HORIZON BOTTLENECK (DEC 2026 EVIDENCE)</text>
  <text x="70" y="398" class="f" fill="#e2e8f0" font-size="11.5">• Short Hops, Long Plans: Push-T drops 92% (25 steps) → 17% (75 steps)</text>
  <text x="70" y="416" class="f" fill="#6ee7b7" font-size="11.5">• Fixes: Drift-JEPA recovery (+22.2pp) · INTACT search-free (300× faster)</text>

  <!-- Right Panel: 3-Level H-JEPA -->
  <rect x="570" y="92" width="516" height="356" rx="14" fill="#0d2331" stroke="#2dd4bf" stroke-width="1.8"/>
  <text x="590" y="120" class="m" fill="#2dd4bf" font-size="11" font-weight="700">B · H-JEPA MULTI-TIMESCALE HIERARCHY (AMI LABS 2026)</text>
  <text x="590" y="140" class="f" fill="#cbd5e1" font-size="12">Visual AntMaze: 18.0% → 73.3% · FourRoom Distractors: 40.7% → 96.0%</text>

  <!-- Level 3 -->
  <rect x="596" y="160" width="464" height="58" rx="10" fill="#27173a" stroke="#c084fc" stroke-width="1.6"/>
  <text x="614" y="184" class="m" fill="#d8b4fe" font-size="11" font-weight="700">LEVEL 3 · MACRO HORIZON (Δ = 16–32 steps)</text>
  <text x="614" y="204" class="f" fill="#f1f5f9" font-size="12">Abstract Latent MLP · Plans coarse macro-waypoints toward s_goal^(3)</text>

  <!-- Level 2 -->
  <rect x="596" y="242" width="464" height="58" rx="10" fill="#142b47" stroke="#38bdf8" stroke-width="1.6"/>
  <text x="614" y="266" class="m" fill="#7dd3fc" font-size="11" font-weight="700">LEVEL 2 · MID HORIZON (Δ = 4–8 steps)</text>
  <text x="614" y="286" class="f" fill="#f1f5f9" font-size="12">Tracks Level-3 Subgoal g^(2) · Outputs intermediate trajectory targets</text>

  <!-- Level 1 -->
  <rect x="596" y="324" width="464" height="58" rx="10" fill="#0f3134" stroke="#2dd4bf" stroke-width="1.6"/>
  <text x="614" y="348" class="m" fill="#5eead4" font-size="11" font-weight="700">LEVEL 1 · PRIMITIVE CONTROL (Δ = 1 step · Pixels → Actions)</text>
  <text x="614" y="368" class="f" fill="#f1f5f9" font-size="12">ViT-Tiny + Causal Transformer · Executes low-level primitive action a_t</text>

  <!-- Top-Down Subgoal Arrows (right side) & Bottom-Up Encoding Arrows (left side) -->
  <path d="M980 218 L980 240" stroke="#f59e0b" stroke-width="2.4" class="flow" marker-end="url(#wm-arr-a)"/>
  <path d="M980 300 L980 322" stroke="#f59e0b" stroke-width="2.4" class="flow" marker-end="url(#wm-arr-a)"/>
  <text x="990" y="234" class="m" fill="#fbbf24" font-size="9.5" font-weight="700">Subgoal</text>
  <text x="990" y="316" class="m" fill="#fbbf24" font-size="9.5" font-weight="700">Subgoal</text>

  <path d="M645 324 L645 302" stroke="#34d399" stroke-width="2" class="flow" marker-end="url(#wm-arr-g)"/>
  <path d="M645 242 L645 220" stroke="#34d399" stroke-width="2" class="flow" marker-end="url(#wm-arr-g)"/>
  <text x="655" y="316" class="m" fill="#6ee7b7" font-size="9.5">Encode ↑</text>
  <text x="655" y="234" class="m" fill="#6ee7b7" font-size="9.5">Encode ↑</text>

  <!-- WARP-JEPA badge -->
  <rect x="596" y="396" width="464" height="34" rx="8" fill="#10362f" stroke="#34d399" stroke-width="1.2"/>
  <text x="828" y="418" text-anchor="middle" class="m" fill="#a7f3d0" font-size="11" font-weight="700">
    + WARP-JEPA (Nov 2026): 9.6–18.8× Faster Frozen H-JEPA Inference &amp; +33.3pp Success
  </text>
</svg>`;
}

/**
 * FIG 06: Data-Driven Taxonomy, Growth & Live Ecosystem Atlas
 */
export function renderFamilyDistributionSVG({ asOf, papers, repos, families }) {
  const W = 1180, H = 560;
  const famCounts = families.map(f => ({
    code: f.code,
    name: f.nameEn,
    count: papers.filter(p => p.family === f.code).length
  }));
  const maxFam = Math.max(...famCounts.map(f => f.count), 1);

  const yearBuckets = [
    { label: '≤2022', count: papers.filter(p => p.year <= 2022).length, color: '#64748b' },
    { label: '2023', count: papers.filter(p => p.year === 2023).length, color: '#38bdf8' },
    { label: '2024', count: papers.filter(p => p.year === 2024).length, color: '#818cf8' },
    { label: '2025', count: papers.filter(p => p.year === 2025).length, color: '#2dd4bf' },
    { label: '2026', count: papers.filter(p => p.year === 2026).length, color: '#f59e0b' }
  ];
  const maxYr = Math.max(...yearBuckets.map(b => b.count), 1);

  const topRepos = [...repos]
    .filter(r => typeof r.stars === 'number' && r.stars > 0)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 7);
  const maxStar = Math.max(...topRepos.map(r => r.stars), 1);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="JEPA Horizon Dataset Atlas: 15 Families, Publication Growth, and Top Open-Source Repos">
  <style>${SHARED_CSS}</style>
  ${frameDefs('fd')}
  <rect width="${W}" height="${H}" rx="18" fill="url(#fd-bg)"/>
  <rect width="${W}" height="${H}" rx="18" fill="url(#fd-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="17" fill="none" stroke="#1e3a5a" stroke-width="1.5"/>

  <text x="34" y="38" class="m" fill="#38bdf8" font-size="11.5" font-weight="700" letter-spacing="2">FIG 06 · SSOT EVIDENCE ATLAS (${papers.length} CURATED PAPERS · ${repos.length} REPOS · AS OF ${esc(asOf)})</text>
  <text x="34" y="66" class="f" fill="#f8fafc" font-size="22" font-weight="800">15 Methodology Families, Rapid 2025–2026 Expansion &amp; Open-Source Traction</text>

  <!-- Left: 15 Families horizontal bars -->
  <rect x="34" y="88" width="600" height="444" rx="14" fill="#0d1e33" stroke="#1e3b5a"/>
  <text x="54" y="114" class="m" fill="#2dd4bf" font-size="11" font-weight="700">METHODOLOGY FAMILIES (F0–F14)</text>
  ${famCounts.map((f, idx) => {
    const y = 132 + idx * 25.5;
    const bw = Math.max(8, Math.round((f.count / maxFam) * 280));
    const palette = ['#64748b', '#a78bfa', '#38bdf8', '#0ea5e9', '#2dd4bf', '#f472b6', '#fb923c', '#34d399', '#60a5fa', '#c084fc', '#fb7185', '#4ade80', '#facc15', '#818cf8', '#94a3b8'];
    const col = palette[idx % palette.length];
    return `
      <text x="54" y="${y + 13}" class="m" fill="${col}" font-size="10.5" font-weight="700">${esc(f.code)}</text>
      <text x="86" y="${y + 13}" class="f" fill="#cbd5e1" font-size="11.2">${esc(f.name.length > 26 ? f.name.slice(0, 25) + '…' : f.name)}</text>
      <rect x="292" y="${y + 2}" width="${bw}" height="14" rx="4" fill="${col}" opacity="0.9"/>
      <text x="${298 + bw}" y="${y + 13}" class="m" fill="#f8fafc" font-size="10.8" font-weight="700">${f.count}</text>
    `;
  }).join('')}

  <!-- Right Top: Yearly Growth -->
  <rect x="654" y="88" width="492" height="202" rx="14" fill="#0d1e33" stroke="#1e3b5a"/>
  <text x="674" y="114" class="m" fill="#fbbf24" font-size="11" font-weight="700">CURATED PAPERS BY YEAR (1993 → 2026)</text>
  ${yearBuckets.map((b, idx) => {
    const bx = 684 + idx * 88;
    const bh = Math.max(12, Math.round((b.count / maxYr) * 116));
    const by = 252 - bh;
    return `
      <rect x="${bx}" y="${by}" width="54" height="${bh}" rx="6" fill="${b.color}" opacity="0.92"/>
      <text x="${bx + 27}" y="${by - 6}" text-anchor="middle" class="m" fill="#f8fafc" font-size="12" font-weight="700">${b.count}</text>
      <text x="${bx + 27}" y="272" text-anchor="middle" class="m" fill="#94a3b8" font-size="11">${esc(b.label)}</text>
    `;
  }).join('')}

  <!-- Right Bottom: Top Open-Source Repos (Live Verified Stars) -->
  <rect x="654" y="308" width="492" height="224" rx="14" fill="#0d1e33" stroke="#1e3b5a"/>
  <text x="674" y="334" class="m" fill="#38bdf8" font-size="11" font-weight="700">TOP OPEN-SOURCE JEPA REPOS (LIVE GITHUB STARS · ${esc(asOf)})</text>
  ${topRepos.map((r, idx) => {
    const y = 352 + idx * 24.5;
    const bw = Math.max(10, Math.round((r.stars / maxStar) * 192));
    const shortRepo = r.repo.length > 26 ? r.repo.slice(0, 25) + '…' : r.repo;
    return `
      <text x="674" y="${y + 12}" class="m" fill="#e2e8f0" font-size="10.2">${esc(shortRepo)}</text>
      <rect x="886" y="${y + 2}" width="${bw}" height="13" rx="4" fill="url(#fd-cyan)" opacity="0.92"/>
      <text x="${892 + bw}" y="${y + 12}" class="m" fill="#f8fafc" font-size="10.2" font-weight="700">★ ${r.stars.toLocaleString('en-US')}</text>
    `;
  }).join('')}
</svg>`;
}

export function buildAllSVGs(ctx) {
  return {
    'assets/hero-jepa-core.svg': renderHeroJepaCoreSVG(ctx),
    'assets/paradigm-triptych.svg': renderParadigmTriptychSVG(ctx),
    'assets/evolution-timeline.svg': renderEvolutionTimelineSVG(ctx),
    'assets/anticollapse-spectrum.svg': renderAntiCollapseSpectrumSVG(ctx),
    'assets/world-model-planning.svg': renderWorldModelPlanningSVG(ctx),
    'assets/family-distribution.svg': renderFamilyDistributionSVG(ctx)
  };
}
