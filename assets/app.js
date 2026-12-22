(() => {
  const DATA = window.JEPA_HORIZON;
  if (!DATA) return;

  const DEEP_DIVE_BY_PAPER = {
    P014: 'docs/papers/lecun-2022-ami-jepa.md',
    P017: 'docs/papers/i-jepa-2023.md',
    P062: 'docs/papers/v-jepa-2-2025.md',
    P078: 'docs/papers/lejepa-sigreg-2025.md',
    P084: 'docs/papers/vl-jepa-2025.md',
    P108: 'docs/papers/h-jepa-lewm-2026.md',
    P137: 'docs/papers/h-jepa-lewm-2026.md'
  };

  const I18N = {
    en: {
      brand_sub: `Latent Energy Observatory · As of ${DATA.asOf}`,
      nav_deep_dives: 'Paper Deep Dives',
      nav_catalog_md: 'Catalog MD',
      nav_survey: 'Deep Survey',
      tab_panorama: '01 Growth Tree & Panorama',
      tab_arch: '02 Architecture Lab',
      tab_coords: '03 5 Coordinates & Design Space',
      tab_papers: `04 Deep Dives & ${DATA.stats.papers} Papers`,
      tab_eco: '05 Repos & Weights',
      tab_timeline: '06 Timeline Replay',
      tab_learn: '07 Roadmap & Glossary',
      cta_tree: 'Explore Living Growth Tree ↓',
      cta_lab: 'Interactive Architecture Lab',
      cta_dd: '6 Illustrated Deep Dives',
      cta_repos: `${DATA.stats.repos} Repos & Weights`,
      gt_eyebrow: `VISUAL PANORAMA · INTERACTIVE LIVING GROWTH TREE (1993 → ${DATA.asOf})`,
      gt_title: 'Six-Trunk JEPA Research Canopy',
      gt_star_only: '★5 Landmarks Only',
      plate_hero_tag: 'FIG 01 · UNIFIED JEPA CORE ENERGY ARCHITECTURE',
      plate_tri_tag: 'FIG 02 · THREE SELF-SUPERVISED LEARNING PARADIGMS',
      plate_ac_tag: 'FIG 04 · ANTI-COLLAPSE MECHANISM SPECTRUM',
      plate_coord_tag: 'PANORAMA · FIVE INDEPENDENT COORDINATES TO READ ANY JEPA PAPER',
      plate_wm_tag: 'FIG 05 · FLAT MPC ROLLOUT VS 3-LEVEL H-JEPA HIERARCHICAL PLANNING',
      open_svg: 'Open SVG ↗',
      rec_eyebrow: 'JEPA DECISION COMPASS · DEC 2026',
      rec_title: 'Which JEPA Architecture Fits Your Problem?',
      pulse_eyebrow: `JEPA FRONTIER PULSE · ${DATA.pulseWindow.from} → ${DATA.pulseWindow.through}`,
      pulse_title: 'Latest Breakthroughs & Verified Papers',
      pulse_note: 'Primary-source arXiv & GitHub verified milestones from H-JEPA and RoboJEPA 8B through StepJEPA, LeVJEPA scaling laws, WARP-JEPA, and Drift-JEPA.',
      lab_eyebrow: '02 · INTERACTIVE ANIMATED ARCHITECTURE LAB',
      lab_title: 'Inside Six Canonical JEPA Blueprints',
      lab_note: 'Select any milestone to dynamically rewire the animated JEPA dataflow, objective formula, condition variable z, and anti-collapse mechanism.',
      ds_eyebrow: '03 · INDEPENDENT COORDINATES, 15 FAMILIES & WORLD MODELS',
      ds_title: 'Five Orthogonal Lenses, Latent Planning & 16-Method Design Space',
      fm_eyebrow: 'TAXONOMY (F0–F14)',
      fm_title: '15 Methodology Families Explorer',
      ds_matrix_title: `${DATA.designSpace.length} Canonical JEPA Methods — Architectural Design Space`,
      p7_title: '7-Paradigm Comparison: JEPA vs MAE, DINO, CLIP, LLM, Gen-WM & RL-WM',
      bm_list_title: `${DATA.stats.benchmarks} Core Benchmarks & Datasets`,
      conflict_title: '⚠ Acronym Collision Disambiguator',
      conflict_note: 'Rapid JEPA proliferation caused multiple identical acronyms. Always verify full title and arXiv ID before citing.',
      pp_eyebrow: '04 · ILLUSTRATED DEEP DIVES & MASTER PAPER EXPLORER',
      pp_title: `6 Landmark Deep Dives & ${DATA.stats.papers} Verified Papers`,
      dd_eyebrow: 'ILLUSTRATED DEEP DIVES · 29 ORIGINAL PAPER FIGURES WITH FULL ATTRIBUTION',
      dd_title: '6 Landmark Paper Deep Dives (LeCun 2022 → H-JEPA 2026)',
      dd_all_link: 'Browse All on GitHub ↗',
      top10_eyebrow: 'CURATED SEQUENCE',
      top10_title: 'Top 10 Must-Read Landmark Papers',
      flt_code: 'With Code',
      ec_eyebrow: '05 · OPEN-SOURCE ECOSYSTEM & PRETRAINED WEIGHTS',
      ec_title: `${DATA.stats.repos} Live-Verified Repositories & ${DATA.stats.models} Checkpoint Suites`,
      models_title: `${DATA.stats.models} Public Pretrained Checkpoint Suites`,
      tl_eyebrow: '06 · CHRONOLOGICAL SWIMLANES & EVENT REPLAY',
      tl_title: 'From 1993 Siamese Networks to 2026 Hierarchical World Models',
      ln_eyebrow: '07 · OPEN PROBLEMS, LEARNING ROADMAP & GLOSSARY',
      ln_title: `2026–2027 Frontiers, ${DATA.stats.learning} Curated Resources & ${DATA.stats.glossary} Terms`,
      open_prob_title: 'Six Open Problems Shaping JEPA in 2026–2027',
      res_list_title: `${DATA.stats.learning} Curated Learning Resources (Blogs · Talks · Courses · Surveys)`,
      gloss_title: `${DATA.stats.glossary}-Term Bilingual JEPA Glossary`,
      th_method: 'Method', th_year: 'Year', th_ctx: 'Context Enc', th_tgt: 'Target Enc', th_pred: 'Predictor',
      th_cond: 'Condition z', th_loss: 'Loss / Anti-Collapse', th_res: 'Key Verified Result',
      th_dim: 'Dimension', th_bench: 'Benchmark', th_type: 'Type', th_usage: 'Role in JEPA',
      th_date: 'Date', th_paper: 'Paper & Authors', th_fam: 'Family', th_ac: 'Anti-Collapse',
      th_summary: 'Core Contribution', th_links: 'Links',
      th_series: 'Series', th_ckpt: 'Checkpoint / Hub ID', th_scale: 'Scale', th_data: 'Pretraining Data',
      th_pub: 'Publisher', th_notes: 'Notes',
      lang_btn: '中文',
      kpi: [
        [DATA.stats.papers, 'Papers'],
        [DATA.stats.repos, 'Repos'],
        [DATA.stats.models, 'Weight Suites'],
        [DATA.stats.year2026, '2026 Frontier']
      ]
    },
    zh: {
      brand_sub: `潜空间能量观测台 · 快照 ${DATA.asOf}`,
      nav_deep_dives: '经典论文精读',
      nav_catalog_md: '总目录 MD',
      nav_survey: '万字深度综述',
      tab_panorama: '01 生长演化树与全景',
      tab_arch: '02 动态架构实验室',
      tab_coords: '03 五大坐标与设计空间',
      tab_papers: `04 精读与 ${DATA.stats.papers} 篇论文`,
      tab_eco: '05 开源仓库与权重',
      tab_timeline: '06 时间线回放',
      tab_learn: '07 路线图与术语表',
      cta_tree: '交互探索 JEPA 生长树 ↓',
      cta_lab: '动态架构实验室',
      cta_dd: '6 篇原图深度精读',
      cta_repos: `${DATA.stats.repos} 开源仓库与权重`,
      gt_eyebrow: `视觉全景 · 交互式活体 JEPA 生长演化树（1993 → ${DATA.asOf}）`,
      gt_title: 'JEPA 六大主干研究谱系冠层（点击任意节点查看论文档案）',
      gt_star_only: '仅突出 ★5 核心突破',
      plate_hero_tag: '图 01 · JEPA 统一核心能量架构动态流图',
      plate_tri_tag: '图 02 · 自监督学习三大范式对比',
      plate_ac_tag: '图 04 · 防表示坍塌机制演进谱系',
      plate_coord_tag: '全景坐标系 · 阅读任意 JEPA 论文的五个独立坐标',
      plate_wm_tag: '图 05 · 扁平潜空间 MPC 规划 vs H-JEPA 三层分层规划',
      open_svg: '全屏打开 SVG ↗',
      rec_eyebrow: 'JEPA 工程选型罗盘 · 2026 年 12 月',
      rec_title: '你的场景最适合哪条 JEPA 技术路线？',
      pulse_eyebrow: `JEPA 前沿脉搏 · ${DATA.pulseWindow.from} → ${DATA.pulseWindow.through}`,
      pulse_title: '最新核心突破与一手论文动态',
      pulse_note: '全部经 arXiv 与 GitHub 原页核验：涵盖 H-JEPA、RoboJEPA 8B、StepJEPA、LeVJEPA 缩放律、WARP-JEPA 与 Drift-JEPA。',
      lab_eyebrow: '02 · 交互式动态架构实验室',
      lab_title: '六大里程碑 JEPA 架构实时拆解',
      lab_note: '点击下方任意里程碑，实时切换动态数据流架构图、统一目标函数、条件变量 z 与防坍塌机制。',
      ds_eyebrow: '03 · 五大独立坐标、15 大方法论家族与世界模型',
      ds_title: '五维正交分析坐标系、潜空间规划与 16 方法设计矩阵',
      fm_eyebrow: '方法论谱系（F0–F14）',
      fm_title: '15 大研究家族交互浏览器',
      ds_matrix_title: `${DATA.designSpace.length} 个代表性 JEPA 方法设计空间矩阵`,
      p7_title: '七大范式横向对比：JEPA vs MAE / DINO / CLIP / LLM / 生成式世界模型 / RL',
      bm_list_title: `${DATA.stats.benchmarks} 组核心数据集与评测基准`,
      conflict_title: '⚠ 高频同名缩写消歧提示',
      conflict_note: 'JEPA 变体爆发导致多组缩写撞名，引用与检索时请务必核对完整标题与 arXiv 编号。',
      pp_eyebrow: '04 · 原图论文精读库与全量论文检索',
      pp_title: `6 篇原图深度精读与 ${DATA.stats.papers} 篇核验论文`,
      dd_eyebrow: '原图精读库 · 29 张一手原论文高清图（均标注完整出处）',
      dd_title: '6 篇经典与前沿高价值论文深度精读（LeCun 2022 → H-JEPA 2026）',
      dd_all_link: '在 GitHub 查看全部精读 ↗',
      top10_eyebrow: '建议阅读顺序',
      top10_title: 'JEPA 十大必读里程碑论文',
      flt_code: '仅看含开源代码',
      ec_eyebrow: '05 · 开源代码生态与预训练权重中心',
      ec_title: `${DATA.stats.repos} 个实时核验开源仓库与 ${DATA.stats.models} 组公开权重`,
      models_title: `${DATA.stats.models} 组可下载预训练模型与权重`,
      tl_eyebrow: '06 · 演化泳道与交互式时间线回放',
      tl_title: '从 1993 孪生网络到 2026 分层世界模型与 AMI Labs',
      ln_eyebrow: '07 · 开放问题、学习路线与双语术语表',
      ln_title: `2026–2027 前沿趋势、${DATA.stats.learning} 条学习资源与 ${DATA.stats.glossary} 条术语`,
      open_prob_title: '2026–2027 塑造 JEPA 格局的六大开放问题',
      res_list_title: `${DATA.stats.learning} 条精选学习资源（官方发布 · 课程 · 博客 · 视频 · 中文解读 · 综述）`,
      gloss_title: `${DATA.stats.glossary} 条 JEPA 核心术语与缩写对照`,
      th_method: '方法', th_year: '年份', th_ctx: '上下文编码器', th_tgt: '目标编码器', th_pred: '预测器',
      th_cond: '条件变量 z', th_loss: '损失与防坍塌', th_res: '代表性核验结果',
      th_dim: '对比维度', th_bench: '基准 / 数据集', th_type: '类型', th_usage: '在 JEPA 中的用途',
      th_date: '日期', th_paper: '论文与第一作者', th_fam: '家族', th_ac: '防坍塌机制',
      th_summary: '核心贡献', th_links: '链接',
      th_series: '系列', th_ckpt: '模型 / 权重标识', th_scale: '规模', th_data: '预训练数据',
      th_pub: '发布方', th_notes: '说明',
      lang_btn: 'EN',
      kpi: [
        [DATA.stats.papers, '核验论文'],
        [DATA.stats.repos, '开源仓库'],
        [DATA.stats.models, '公开权重组'],
        [DATA.stats.year2026, '2026 新进展']
      ]
    }
  };

  let state = {
    lang: localStorage.getItem('jepa_lang') || 'en',
    theme: localStorage.getItem('jepa_theme') || 'dark',
    recId: DATA.recommendations[0].id,
    blueprintId: DATA.archBlueprints[0].id,
    familyCode: 'F4',
    learnType: 'all',
    replayIdx: DATA.timeline.length,
    replayTimer: null,
    gtTrunk: 'all',
    gtStarOnly: false,
    gtCutoffIdx: (DATA.growthTreeNodes || []).length,
    gtSelectedId: 'P137',
    gtTimer: null
  };

  const esc = s => String(s ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

  function wrapLines(text, maxChars, maxLines = 2) {
    const str = String(text ?? '').trim();
    if (!str) return [''];
    const isCjk = /[\u4e00-\u9fff]/.test(str);
    const limit = isCjk ? Math.max(8, Math.floor(maxChars * 0.62)) : maxChars;
    if (str.length <= limit) return [str];
    const lines = [];
    let rest = str;
    while (rest.length > 0 && lines.length < maxLines) {
      if (rest.length <= limit) { lines.push(rest); break; }
      if (lines.length === maxLines - 1) {
        let cut = rest.slice(0, limit - 1);
        if (!isCjk && cut.includes(' ')) cut = cut.slice(0, cut.lastIndexOf(' '));
        lines.push(cut.replace(/[·,;(\s]+$/, '') + '…');
        break;
      }
      let cutAt = limit;
      if (!isCjk) {
        const sp = rest.lastIndexOf(' ', limit);
        if (sp > Math.floor(limit * 0.45)) cutAt = sp;
      }
      lines.push(rest.slice(0, cutAt).trim());
      rest = rest.slice(cutAt).trim();
    }
    return lines;
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    localStorage.setItem('jepa_theme', state.theme);
  }

  function applyI18n() {
    const t = I18N[state.lang];
    const isZh = state.lang === 'zh';
    document.documentElement.lang = isZh ? 'zh-CN' : 'en';
    document.getElementById('brand-sub').textContent = t.brand_sub;
    const footerMeta = document.getElementById('footer-meta');
    if (footerMeta) {
      footerMeta.textContent = isZh
        ? `快照 ${DATA.asOf} · 零外部运行时依赖 · 由 SSOT 单一数据源构建`
        : `Snapshot ${DATA.asOf} · Zero external runtime dependencies · Built from SSOT data`;
    }
    document.getElementById('lang-toggle').textContent = t.lang_btn;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (t[k] !== undefined) el.innerHTML = t[k];
    });
    document.getElementById('hero-kpis').innerHTML = t.kpi.map(([val, lbl]) =>
      `<span><strong>${val}</strong> ${esc(lbl)}</span>`
    ).join('');

    const coordSrc = isZh ? 'assets/jepa-coordinates-zh.svg' : 'assets/jepa-coordinates-en.svg';
    const gtSrc = isZh ? 'assets/jepa-growth-tree-zh.svg' : 'assets/jepa-growth-tree.svg';
    const cImg = document.getElementById('coord-svg-img');
    if (cImg) cImg.src = coordSrc;
    const cL1 = document.getElementById('coord-svg-link');
    const cL2 = document.getElementById('coord-svg-link-2');
    if (cL1) cL1.href = coordSrc;
    if (cL2) cL2.href = coordSrc;
    const gL = document.getElementById('gt-svg-link');
    if (gL) gL.href = gtSrc;
  }

  function renderGrowthTree() {
    const isZh = state.lang === 'zh';
    const nodes = DATA.growthTreeNodes || [];
    const trunks = DATA.growthTrunks || [];

    const flt = document.getElementById('gt-trunk-filters');
    flt.innerHTML = [
      `<button type="button" class="chip ${state.gtTrunk === 'all' ? 'active' : ''}" data-tr="all">${isZh ? '全部 6 大主干' : 'All 6 Trunks'}</button>`,
      ...trunks.map(t => `<button type="button" class="chip ${state.gtTrunk === t.code ? 'active' : ''}" data-tr="${t.code}"><span style="color:${state.gtTrunk === t.code ? 'inherit' : t.color}">●</span> ${t.code} · ${esc(isZh ? t.nameZh : t.nameEn)}</button>`)
    ].join('');
    flt.querySelectorAll('button').forEach(b => {
      b.onclick = () => { state.gtTrunk = b.dataset.tr; renderGrowthTreeFiltersActive(); updateGrowthTreeVisibility(); renderGrowthTreeDossier(); };
    });

    const stage = document.getElementById('live-growth-tree');
    stage.innerHTML = isZh ? DATA.growthTreeSvgZh : DATA.growthTreeSvgEn;

    stage.querySelectorAll('.gt-node').forEach(g => {
      g.addEventListener('click', () => {
        state.gtSelectedId = g.getAttribute('data-paper-id');
        updateGrowthTreeVisibility();
        renderGrowthTreeDossier();
      });
    });

    const slider = document.getElementById('gt-slider');
    slider.max = String(Math.max(1, nodes.length));
    slider.value = String(state.gtCutoffIdx);
    updateGrowthTreeVisibility();
    renderGrowthTreeDossier();
  }

  function renderGrowthTreeFiltersActive() {
    document.querySelectorAll('#gt-trunk-filters button').forEach(b => {
      b.classList.toggle('active', b.dataset.tr === state.gtTrunk);
    });
  }

  function updateGrowthTreeVisibility() {
    const isZh = state.lang === 'zh';
    const nodes = DATA.growthTreeNodes || [];
    const cutoffNode = nodes[Math.min(nodes.length - 1, Math.max(0, state.gtCutoffIdx - 1))];
    const cutoffDate = cutoffNode ? cutoffNode.date : DATA.asOf;
    const allowedIds = new Set(nodes.slice(0, state.gtCutoffIdx).map(n => n.id));

    document.getElementById('gt-date').textContent = cutoffDate;
    document.getElementById('gt-count').textContent = `${state.gtCutoffIdx} / ${nodes.length} ${isZh ? '节点' : 'nodes'}`;

    const stage = document.getElementById('live-growth-tree');
    stage.querySelectorAll('.gt-node').forEach(g => {
      const id = g.getAttribute('data-paper-id');
      const tr = g.getAttribute('data-trunk');
      const isStar = g.getAttribute('data-star') === '1';
      const visible = allowedIds.has(id)
        && (state.gtTrunk === 'all' || tr === state.gtTrunk)
        && (!state.gtStarOnly || isStar);
      g.classList.toggle('dimmed', !visible);
      g.classList.toggle('selected', id === state.gtSelectedId);
    });
  }

  function renderGrowthTreeDossier() {
    const isZh = state.lang === 'zh';
    const byId = new Map(DATA.papers.map(p => [p.id, p]));
    const p = byId.get(state.gtSelectedId) || DATA.papers.find(x => x.id === 'P137') || DATA.papers[0];
    const ddPath = DEEP_DIVE_BY_PAPER[p.id];
    const ddUrl = ddPath ? `${DATA.repoUrl}/blob/main/${ddPath}` : null;

    document.getElementById('gt-dossier').innerHTML = `
      <div>
        <div class="card-meta" style="justify-content:flex-start;gap:10px">
          <span class="badge emerald mono">${esc(p.id)} · ${esc(p.date)}</span>
          <span class="badge violet">${esc(p.family)} · ${esc(p.venue)}</span>
          <span class="stars-cell">${'★'.repeat(p.rating)}</span>
        </div>
        <h4>${esc(p.shortName)} — <span class="muted" style="font-weight:500;font-size:14px">${esc(p.title)}</span></h4>
        <p>${esc(p.summaryZh)}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <div class="kv-row"><strong>${isZh ? '第一作者' : 'First Author'}:</strong> ${esc(p.firstAuthor)}</div>
        <div class="kv-row"><strong>${isZh ? '防坍塌 / 目标' : 'Anti-Collapse'}:</strong> ${esc(p.antiCollapse || '—')}</div>
        <div class="card-links" style="padding-top:4px">
          ${p.paperUrl ? `<a class="btn-primary sm" href="${p.paperUrl}" target="_blank" rel="noreferrer">${isZh ? '阅读原论文 ↗' : 'Primary Paper ↗'}</a>` : ''}
          ${p.codeUrl ? `<a class="pill-link" href="${p.codeUrl}" target="_blank" rel="noreferrer">GitHub ↗</a>` : ''}
          ${ddUrl ? `<a class="pill-link" href="${ddUrl}" target="_blank" rel="noreferrer">${isZh ? '📖 原图深度精读 ↗' : '📖 Illustrated Deep Dive ↗'}</a>` : ''}
        </div>
      </div>
    `;
  }

  function renderRecommender() {
    const isZh = state.lang === 'zh';
    const tabs = document.getElementById('rec-tabs');
    tabs.innerHTML = DATA.recommendations.map(r =>
      `<button type="button" class="chip ${r.id === state.recId ? 'active' : ''}" data-rec="${r.id}">${esc(isZh ? r.label.zh : r.label.en)}</button>`
    ).join('');
    tabs.querySelectorAll('button').forEach(btn => {
      btn.onclick = () => { state.recId = btn.dataset.rec; renderRecommender(); };
    });
    const cur = DATA.recommendations.find(r => r.id === state.recId) || DATA.recommendations[0];
    document.getElementById('rec-output').innerHTML = `
      <div>
        <span class="eyebrow">${isZh ? '推荐路线' : 'RECOMMENDED STACK'}</span>
        <div class="rec-pick">${esc(isZh ? cur.pick.zh : cur.pick.en)}</div>
        <p>${esc(isZh ? cur.why.zh : cur.why.en)}</p>
        <div class="card-links" style="margin-top:10px">
          ${cur.links.map(l => `<a class="pill-link" href="${l.url}" target="_blank" rel="noreferrer">${esc(l.label)} ↗</a>`).join('')}
        </div>
      </div>
      <div class="rec-caution">
        <strong>${isZh ? '工程注意点' : 'Engineering Caution'}:</strong><br>
        ${esc(isZh ? cur.caution.zh : cur.caution.en)}
      </div>
    `;
  }

  function renderPulse() {
    const isZh = state.lang === 'zh';
    document.getElementById('pulse-grid').innerHTML = DATA.latestPulse.map(p => `
      <article class="card">
        <div class="card-meta">
          <span class="mono muted">${esc(p.date)}</span>
          <span class="badge">${esc(isZh ? p.tagZh : p.tag)}</span>
        </div>
        <h4><a href="${p.urls[0]}" target="_blank" rel="noreferrer">${esc(isZh ? p.titleZh : p.title)}</a></h4>
        <p>${esc(isZh ? p.detailZh : p.detail)}</p>
        <div class="card-links">
          ${p.urls.map((u, i) => `<a href="${u}" target="_blank" rel="noreferrer">${i === 0 ? (isZh ? '论文 / 一手来源 ↗' : 'Primary Source ↗') : (u.includes('github.com') ? 'GitHub ↗' : 'Weights ↗')}</a>`).join('')}
        </div>
      </article>
    `).join('');
  }

  function renderBlueprintLab() {
    const isZh = state.lang === 'zh';
    const tabs = document.getElementById('blueprint-tabs');
    tabs.innerHTML = DATA.archBlueprints.map(b =>
      `<button type="button" class="chip ${b.id === state.blueprintId ? 'active' : ''}" data-bp="${b.id}">${esc(b.name)} <span class="mono" style="opacity:0.75">${esc(b.year)}</span></button>`
    ).join('');
    tabs.querySelectorAll('button').forEach(btn => {
      btn.onclick = () => { state.blueprintId = btn.dataset.bp; renderBlueprintLab(); };
    });

    const b = DATA.archBlueprints.find(x => x.id === state.blueprintId) || DATA.archBlueprints[0];
    const isShared = b.id === 'lejepa' || b.id === 'lewm' || b.id === 'hjepa';
    const bridgeLabel = isShared ? 'SHARED WEIGHTS + SIGReg (NO EMA!)' : b.id === 'vljepa' ? 'CONTRASTIVE InfoNCE ALIGNMENT' : 'EMA + STOP-GRADIENT / FROZEN';
    const ctxLines = wrapLines(b.ctxEnc, 24, 2);
    const tgtLines = wrapLines(b.tgtEnc, 24, 2);
    const condLines = wrapLines(isZh ? b.zCondZh : b.zCondEn, 30, 2);
    const predLines = wrapLines(b.predictor, 28, 2);
    const metricLine = wrapLines(isZh ? b.metricsZh : b.metricsEn, 88, 1)[0];

    document.getElementById('live-blueprint-svg').innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 430" width="740" height="430">
        <defs>
          <style>@keyframes lf { to { stroke-dashoffset: -28; } } .lf { stroke-dasharray: 6 5; animation: lf 1.4s linear infinite; }</style>
          <marker id="la" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="${b.color}"/></marker>
          <marker id="la2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#f59e0b"/></marker>
        </defs>
        <rect width="740" height="430" fill="#071222"/>
        <text x="24" y="32" font-family="monospace" font-size="11" font-weight="700" fill="${b.color}" letter-spacing="1.6">LIVE BLUEPRINT · ${esc(b.name.toUpperCase())} (${esc(b.year)})</text>
        <text x="24" y="54" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#f8fafc">${esc(isZh ? b.badgeZh : b.badgeEn)}</text>
        <rect x="24" y="82" width="180" height="82" rx="10" fill="#10253c" stroke="${b.color}" stroke-width="1.6"/>
        <text x="36" y="102" font-family="monospace" font-size="10" font-weight="700" fill="${b.color}">CONTEXT x → f_θ</text>
        <text x="36" y="124" font-family="sans-serif" font-size="11.2" font-weight="700" fill="#f8fafc">${esc(ctxLines[0] || '')}</text>
        <text x="36" y="142" font-family="sans-serif" font-size="10.2" fill="#94a3b8">${esc(ctxLines[1] || '')}</text>
        <rect x="24" y="246" width="180" height="82" rx="10" fill="#231c15" stroke="#f59e0b" stroke-width="1.6"/>
        <text x="36" y="266" font-family="monospace" font-size="10" font-weight="700" fill="#fbbf24">TARGET y → f_tgt</text>
        <text x="36" y="288" font-family="sans-serif" font-size="11.2" font-weight="700" fill="#f8fafc">${esc(tgtLines[0] || '')}</text>
        <text x="36" y="306" font-family="sans-serif" font-size="10.2" fill="#fde68a">${esc(tgtLines[1] || '')}</text>
        <line x1="114" y1="164" x2="114" y2="244" stroke="#f59e0b" stroke-width="1.8" class="lf" marker-end="url(#la2)"/>
        <rect x="24" y="190" width="180" height="28" rx="6" fill="#132236" stroke="#f59e0b" stroke-width="0.9"/>
        <text x="114" y="208" text-anchor="middle" font-family="monospace" font-size="8.6" font-weight="700" fill="#fde68a">${esc(bridgeLabel)}</text>
        <rect x="256" y="72" width="218" height="68" rx="10" fill="#1e183c" stroke="#a78bfa" stroke-width="1.5"/>
        <text x="365" y="92" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#c4b5fd">CONDITION z</text>
        <text x="365" y="111" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#f1f5f9">${esc(condLines[0] || '')}</text>
        <text x="365" y="127" text-anchor="middle" font-family="sans-serif" font-size="10.2" fill="#c4b5fd">${esc(condLines[1] || '')}</text>
        <rect x="256" y="168" width="218" height="92" rx="11" fill="#152546" stroke="${b.color}" stroke-width="2"/>
        <text x="365" y="190" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700" fill="${b.color}">PREDICTOR g_φ(s_x, z)</text>
        <text x="365" y="212" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">${esc(predLines[0] || '')}</text>
        <text x="365" y="230" text-anchor="middle" font-family="sans-serif" font-size="10.2" fill="#cbd5e1">${esc(predLines[1] || '')}</text>
        <text x="365" y="249" text-anchor="middle" font-family="monospace" font-size="10" fill="#7dd3fc">→ Predicted ŝ_y</text>
        <rect x="524" y="158" width="192" height="122" rx="12" fill="#0d2834" stroke="#2dd4bf" stroke-width="2"/>
        <text x="620" y="182" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700" fill="#2dd4bf">ENERGY &amp; LOSS</text>
        <text x="620" y="206" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="800" fill="#ffffff">D( ŝ_y , s_y )</text>
        <text x="620" y="229" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#6ee7b7">+ Anti-Collapse</text>
        <text x="620" y="250" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#a7f3d0">${esc(isShared ? 'SIGReg (1 hyperparam)' : b.id === 'vljepa' ? 'InfoNCE + Select Decode' : 'EMA+SG / Frozen')}</text>
        <path d="M204 123 L232 123 L232 212 L254 212" fill="none" stroke="${b.color}" stroke-width="2.2" class="lf" marker-end="url(#la)"/>
        <path d="M365 140 L365 166" stroke="#a78bfa" stroke-width="2" class="lf"/>
        <path d="M474 212 L522 212" stroke="${b.color}" stroke-width="2.4" class="lf" marker-end="url(#la)"/>
        <path d="M204 287 L498 287 L498 240 L522 240" fill="none" stroke="#f59e0b" stroke-width="2.2" class="lf" marker-end="url(#la2)"/>
        <circle r="4" fill="${b.color}"><animateMotion dur="2.2s" repeatCount="indefinite" path="M204,123 L232,123 L232,212 L522,212"/></circle>
        <circle r="4" fill="#fbbf24"><animateMotion dur="2.5s" repeatCount="indefinite" path="M204,287 L498,287 L498,240 L522,240"/></circle>
        <rect x="24" y="352" width="692" height="54" rx="10" fill="#0d2036" stroke="#1e3c5e"/>
        <text x="370" y="374" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#7dd3fc" font-weight="700">${esc(b.lossFormula)}</text>
        <text x="370" y="394" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#94a3b8">${esc(metricLine)}</text>
      </svg>
    `;

    document.getElementById('live-blueprint-card').innerHTML = `
      <div class="card-meta">
        <span class="badge" style="background:${b.color}22;color:${b.color}">${esc(isZh ? b.badgeZh : b.badgeEn)}</span>
        <span class="mono muted">${esc(b.year)}</span>
      </div>
      <h3 style="margin:0">${esc(b.name)}</h3>
      <div class="formula-box">${esc(b.lossFormula)}</div>
      <div class="kv-row"><strong>${isZh ? '上下文输入 x' : 'Context x'}:</strong> ${esc(isZh ? b.xInputZh : b.xInputEn)}</div>
      <div class="kv-row"><strong>${isZh ? '目标输入 y' : 'Target y'}:</strong> ${esc(isZh ? b.yInputZh : b.yInputEn)}</div>
      <div class="kv-row"><strong>${isZh ? '条件变量 z' : 'Condition z'}:</strong> ${esc(isZh ? b.zCondZh : b.zCondEn)}</div>
      <div class="kv-row"><strong>${isZh ? '防坍塌机制' : 'Anti-Collapse'}:</strong> ${esc(isZh ? b.antiCollapseZh : b.antiCollapseEn)}</div>
      <div class="kv-row"><strong>${isZh ? '核心结果' : 'Key Metrics'}:</strong> ${esc(isZh ? b.metricsZh : b.metricsEn)}</div>
      <p class="muted" style="font-size:13.2px;margin:4px 0 0">${esc(isZh ? b.insightZh : b.insightEn)}</p>
      <div class="card-links">
        <a class="pill-link" href="${b.paperUrl}" target="_blank" rel="noreferrer">${isZh ? '原论文 ↗' : 'Paper ↗'}</a>
        ${b.codeUrl ? `<a class="pill-link" href="${b.codeUrl}" target="_blank" rel="noreferrer">GitHub ↗</a>` : ''}
      </div>
    `;
  }

  function initTimelineControls() {
    const isZh = state.lang === 'zh';
    const sel = document.getElementById('tl-stage-filter');
    const prev = sel.value || 'all';
    sel.innerHTML = `<option value="all">${isZh ? '全部发展阶段 (1993–2026)' : 'All Stages (1993–2026)'}</option>` +
      DATA.stages.map(s => `<option value="${s.id}">${esc(isZh ? s.labelZh : s.labelEn)}</option>`).join('');
    sel.value = prev;
    sel.onchange = renderTimeline;
  }

  function renderTimeline() {
    const isZh = state.lang === 'zh';
    const stageVal = document.getElementById('tl-stage-filter').value || 'all';
    const filtered = DATA.timeline.filter(t => stageVal === 'all' || t.stage === stageVal);
    const slider = document.getElementById('replay-slider');
    slider.max = String(Math.max(1, filtered.length));
    if (state.replayIdx > filtered.length) state.replayIdx = filtered.length;
    slider.value = String(state.replayIdx);

    const visible = filtered.slice(0, state.replayIdx);
    const cur = visible[visible.length - 1];
    document.getElementById('replay-date').textContent = cur ? cur.date : '—';
    document.getElementById('replay-count').textContent = `${visible.length} / ${filtered.length} ${isZh ? '事件' : 'events'}`;

    const stageColor = new Map(DATA.stages.map(s => [s.id, s.color]));
    document.getElementById('timeline-feed').innerHTML = [...visible].reverse().map((t, idx) => `
      <div class="tl-item ${idx === 0 ? 'latest' : ''}" style="border-left-color:${stageColor.get(t.stage) || '#2dd4bf'}">
        <div class="card-meta"><strong class="mono">${esc(t.date)}</strong><span class="badge">${esc(t.typeZh)}</span></div>
        <div style="font-weight:700;margin:4px 0">${t.url ? `<a href="${t.url}" target="_blank" rel="noreferrer">${esc(t.eventZh)}</a>` : esc(t.eventZh)}</div>
        <div class="muted" style="font-size:12.2px">${esc(t.actor)} · ${esc(t.significanceZh)}</div>
      </div>
    `).join('');
  }

  function renderFamilies() {
    const isZh = state.lang === 'zh';
    const tabs = document.getElementById('family-tabs');
    tabs.innerHTML = DATA.families.map(f => {
      const cnt = DATA.papers.filter(p => p.family === f.code).length;
      return `<button type="button" class="chip ${f.code === state.familyCode ? 'active' : ''}" data-fam="${f.code}">${esc(f.code)} · ${esc(isZh ? f.nameZh : f.nameEn)} (${cnt})</button>`;
    }).join('');
    tabs.querySelectorAll('button').forEach(btn => {
      btn.onclick = () => { state.familyCode = btn.dataset.fam; renderFamilies(); };
    });

    const f = DATA.families.find(x => x.code === state.familyCode) || DATA.families[0];
    const famPapers = DATA.papers.filter(p => p.family === f.code).sort((a, b) => b.rating - a.rating || b.date.localeCompare(a.date)).slice(0, 6);
    document.getElementById('family-detail').innerHTML = `
      <div class="card-meta">
        <span class="badge violet">${esc(f.code)} · ${esc(f.nameEn)}</span>
        <span class="mono muted">${DATA.papers.filter(p => p.family === f.code).length} ${isZh ? '篇核验论文' : 'verified papers'}</span>
      </div>
      <h3 style="margin:6px 0">${esc(f.nameZh)} — ${esc(f.nameEn)}</h3>
      <div class="fam-grid">
        <div><strong>${isZh ? '核心问题' : 'Core Problem'}:</strong> ${esc(f.problemZh)}</div>
        <div><strong>${isZh ? '代表方法' : 'Representative Methods'}:</strong> ${esc(f.representatives)}</div>
        <div><strong>${isZh ? '预测目标与条件 z' : 'Prediction Target & z'}:</strong> ${esc(f.targetAndZZh)}</div>
        <div><strong>${isZh ? '主要防坍塌策略' : 'Anti-Collapse'}:</strong> ${esc(f.antiCollapseZh)}</div>
        <div><strong>${isZh ? '优势' : 'Strengths'}:</strong> <span style="color:var(--emerald)">${esc(f.strengthsZh)}</span></div>
        <div><strong>${isZh ? '局限与挑战' : 'Limitations'}:</strong> <span style="color:var(--amber)">${esc(f.limitationsZh)}</span></div>
      </div>
      <div style="margin-top:12px">
        <strong style="font-size:13px">${isZh ? '该家族代表论文：' : 'Top Papers in This Family:'}</strong>
        <div class="chip-row" style="margin-top:8px">
          ${famPapers.map(p => `<a class="pill-link" href="${p.paperUrl || '#'}" target="_blank" rel="noreferrer">${'★'.repeat(p.rating)} ${esc(p.shortName)} (${p.year}) ↗</a>`).join('')}
        </div>
      </div>
    `;
  }

  function renderDesignSpaceSection() {
    const isZh = state.lang === 'zh';
    document.getElementById('design-tbody').innerHTML = DATA.designSpace.map(d => `
      <tr>
        <td><strong>${esc(d.method)}</strong><br><span class="muted" style="font-size:11.5px">${esc(d.modalityZh)}</span></td>
        <td class="num mono">${d.year}</td>
        <td>${esc(d.contextEncoder)}</td>
        <td>${esc(d.targetEncoder)}</td>
        <td>${esc(d.predictor)}</td>
        <td>${esc(d.conditionZ)}</td>
        <td><strong>${esc(d.loss)}</strong><br><span class="muted" style="font-size:11.5px">${esc(d.antiCollapse)}</span></td>
        <td>${esc(d.keyResult)}</td>
      </tr>
    `).join('');

    document.getElementById('paradigm-tbody').innerHTML = DATA.paradigmMatrix.map(r => `
      <tr>
        <td><strong>${esc(isZh ? r.dimZh : r.dimEn)}</strong></td>
        <td style="background:color-mix(in srgb,var(--accent-soft) 55%,transparent);font-weight:600">${esc(isZh ? r.jepaZh : r.jepa)}</td>
        <td>${esc(isZh ? r.maeZh : r.mae)}</td>
        <td>${esc(isZh ? r.dinoZh : r.dino)}</td>
        <td>${esc(isZh ? r.clipZh : r.clip)}</td>
        <td>${esc(isZh ? r.llmZh : r.llm)}</td>
        <td>${esc(isZh ? r.genWmZh : r.genWm)}</td>
        <td>${esc(isZh ? r.rlWmZh : r.rlWm)}</td>
      </tr>
    `).join('');

    document.getElementById('benchmarks-tbody').innerHTML = DATA.benchmarks.map(b => `
      <tr>
        <td><strong>${esc(b.name)}</strong><br><span class="muted" style="font-size:11.5px">${esc(b.methods)}</span></td>
        <td><span class="badge">${esc(b.typeZh)}</span></td>
        <td>${esc(b.usageZh)}</td>
      </tr>
    `).join('');

    document.getElementById('conflicts-list').innerHTML = DATA.namingConflicts.map(c => `
      <div class="conflict-card">
        <strong class="mono">${esc(c.acronym)}</strong>
        <ul>${(isZh ? c.meaningsZh : c.meaningsEn).map(m => `<li>${esc(m)}</li>`).join('')}</ul>
      </div>
    `).join('');
  }

  function initPaperFilters() {
    const isZh = state.lang === 'zh';
    const famSel = document.getElementById('paper-family');
    const prevFam = famSel.value || 'all';
    famSel.innerHTML = `<option value="all">${isZh ? '全部 15 家族' : 'All 15 Families'}</option>` +
      DATA.families.map(f => `<option value="${f.code}">${esc(f.code)} · ${esc(isZh ? f.nameZh : f.nameEn)}</option>`).join('');
    famSel.value = prevFam;

    const linSel = document.getElementById('paper-lineage');
    const prevLin = linSel.value || 'all';
    linSel.innerHTML = `<option value="all">${isZh ? '全部研究谱系' : 'All Lineages'}</option>` +
      DATA.lineages.map(l => `<option value="${l.id}">${esc(isZh ? l.nameZh : l.nameEn)}</option>`).join('');
    linSel.value = prevLin;
  }

  function renderDeepDives() {
    const isZh = state.lang === 'zh';
    const box = document.getElementById('deepdives-grid');
    if (!box || !DATA.paperDeepDives) return;
    box.innerHTML = DATA.paperDeepDives.map(d => {
      const ghDocUrl = `${DATA.repoUrl}/blob/main/${d.docPath}`;
      return `
        <article class="card">
          <a class="dd-thumb" href="${ghDocUrl}" target="_blank" rel="noreferrer">
            <img src="${d.previewImg}" alt="${esc(isZh ? d.titleZh : d.titleEn)}" loading="lazy">
          </a>
          <div class="card-meta">
            <span class="mono muted">${esc(d.year)} · ${esc(d.venue)}</span>
            <span class="badge emerald">${d.figureCount} ${isZh ? '张原图' : 'orig. figs'}</span>
          </div>
          <h4><a href="${ghDocUrl}" target="_blank" rel="noreferrer">${esc(isZh ? d.titleZh : d.titleEn)}</a></h4>
          <p>${esc(isZh ? d.summaryZh : d.summaryEn)}</p>
          <div class="card-links">
            <a class="pill-link" href="${ghDocUrl}" target="_blank" rel="noreferrer">${isZh ? '阅读图文精读 ↗' : 'Read Deep Dive ↗'}</a>
            <a class="pill-link" href="${d.paperUrl}" target="_blank" rel="noreferrer">${isZh ? '原论文 ↗' : 'Primary Paper ↗'}</a>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderTop10() {
    const isZh = state.lang === 'zh';
    const byId = new Map(DATA.papers.map(p => [p.id, p]));
    document.getElementById('top10-grid').innerHTML = DATA.mustReadTop10.map(item => {
      const p = byId.get(item.paperId);
      return `
        <article class="card">
          <div class="card-meta">
            <span class="badge amber">#${item.rank} · ${p.year}</span>
            <span class="mono muted">${esc(p.family)} · ★★★★★</span>
          </div>
          <h4><a href="${p.paperUrl}" target="_blank" rel="noreferrer">${esc(p.shortName)}</a> — <span class="muted" style="font-weight:500;font-size:13px">${esc(p.title)}</span></h4>
          <p>${esc(isZh ? item.whyZh : item.whyEn)}</p>
          <div class="card-links">
            <a href="${p.paperUrl}" target="_blank" rel="noreferrer">${isZh ? '论文 ↗' : 'Paper ↗'}</a>
            ${p.codeUrl ? `<a href="${p.codeUrl}" target="_blank" rel="noreferrer">GitHub ↗</a>` : ''}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderPapersTable() {
    const q = (document.getElementById('paper-search').value || '').trim().toLowerCase();
    const fam = document.getElementById('paper-family').value || 'all';
    const yr = document.getElementById('paper-year').value || 'all';
    const lin = document.getElementById('paper-lineage').value || 'all';
    const minRating = Number(document.getElementById('paper-rating').value || 0);
    const onlyCode = document.getElementById('paper-has-code').checked;

    const list = [...DATA.papers].reverse().filter(p => {
      if (fam !== 'all' && p.family !== fam) return false;
      if (yr === 'pre' && p.year > 2022) return false;
      if (yr !== 'all' && yr !== 'pre' && String(p.year) !== yr) return false;
      if (lin !== 'all' && p.lineage !== lin) return false;
      if (p.rating < minRating) return false;
      if (onlyCode && !p.codeUrl) return false;
      if (q) {
        const hay = `${p.id} ${p.shortName} ${p.title} ${p.firstAuthor} ${p.venue} ${p.antiCollapse} ${p.summaryZh} ${p.modalityZh}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('paper-count').textContent = `${list.length} / ${DATA.papers.length}`;
    document.getElementById('papers-tbody').innerHTML = list.map(p => `
      <tr>
        <td class="mono">${esc(p.id)}<div class="stars-cell">${'★'.repeat(p.rating)}</div></td>
        <td class="mono" style="white-space:nowrap">${esc(p.date)}</td>
        <td><strong>${esc(p.shortName)}</strong> <span class="badge">${esc(p.venue)}</span><br><span style="font-size:12.4px">${esc(p.title)}</span><br><span class="muted" style="font-size:11.8px">${esc(p.firstAuthor)}</span></td>
        <td><span class="badge violet">${esc(p.family)}</span><br><span class="muted" style="font-size:11.5px">${esc(p.modalityZh)}</span></td>
        <td style="font-size:12.2px">${esc(p.antiCollapse || '—')}</td>
        <td style="font-size:12.5px;min-width:240px">${esc(p.summaryZh)}</td>
        <td style="white-space:nowrap">
          ${p.paperUrl ? `<a class="pill-link" href="${p.paperUrl}" target="_blank" rel="noreferrer">Paper ↗</a>` : ''}
          ${p.codeUrl ? `<div style="margin-top:5px"><a class="pill-link" href="${p.codeUrl}" target="_blank" rel="noreferrer">Code ↗</a></div>` : ''}
        </td>
      </tr>
    `).join('');
  }

  function initRepoFilters() {
    const isZh = state.lang === 'zh';
    const sel = document.getElementById('repo-cat');
    const prev = sel.value || 'all';
    const cats = [...new Map(DATA.repos.map(r => [r.category, isZh ? r.categoryZh : r.categoryEn])).entries()];
    sel.innerHTML = `<option value="all">${isZh ? '全部 8 个仓库类别' : 'All 8 Categories'}</option>` +
      cats.map(([id, label]) => `<option value="${id}">${esc(label)}</option>`).join('');
    sel.value = prev;
  }

  function renderReposAndModels() {
    const isZh = state.lang === 'zh';
    const q = (document.getElementById('repo-search').value || '').trim().toLowerCase();
    const cat = document.getElementById('repo-cat').value || 'all';

    const list = DATA.repos.filter(r => {
      if (cat !== 'all' && r.category !== cat) return false;
      if (q) {
        const hay = `${r.repo} ${r.maintainer} ${r.method} ${r.descriptionZh} ${r.useCaseZh}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => (b.stars || -1) - (a.stars || -1));

    document.getElementById('repo-count').textContent = `${list.length} / ${DATA.repos.length}`;
    document.getElementById('repos-grid').innerHTML = list.map(r => `
      <article class="card">
        <div class="card-meta">
          <span class="badge">${esc(isZh ? r.categoryZh : r.categoryEn)}</span>
          ${typeof r.stars === 'number' ? `<span class="badge amber mono">★ ${r.stars.toLocaleString('en-US')}</span>` : `<span class="mono muted">—</span>`}
        </div>
        <h4><a href="${r.url}" target="_blank" rel="noreferrer" class="mono">${esc(r.repo)}</a></h4>
        <p>${esc(r.descriptionZh)}</p>
        <div class="card-links"><span class="muted" style="font-size:12px">${esc(r.maintainer)} · <code>${esc(r.license)}</code>${r.archived ? ' · archived' : ''}</span></div>
      </article>
    `).join('');

    document.getElementById('models-tbody').innerHTML = DATA.models.map(m => `
      <tr>
        <td><strong>${esc(m.series)}</strong></td>
        <td><a class="mono" href="${m.url}" target="_blank" rel="noreferrer">${esc(m.checkpoint)} ↗</a></td>
        <td>${esc(m.scale)}</td>
        <td>${esc(m.data)}</td>
        <td>${esc(m.publisher)}</td>
        <td>${esc(m.notesZh)}</td>
      </tr>
    `).join('');
  }

  function renderLearningSection() {
    const isZh = state.lang === 'zh';
    document.getElementById('problems-grid').innerHTML = DATA.openProblems.map(p => `
      <article class="card"><h4>${esc(isZh ? p.titleZh : p.titleEn)}</h4><p>${esc(isZh ? p.descZh : p.descEn)}</p></article>
    `).join('');

    const types = [['all', isZh ? '全部' : 'All'], ...new Map(DATA.learning.map(l => [l.type, isZh ? l.typeZh : l.typeEn])).entries()];
    const tabs = document.getElementById('learn-tabs');
    tabs.innerHTML = types.map(([id, label]) =>
      `<button type="button" class="chip ${id === state.learnType ? 'active' : ''}" data-lt="${id}">${esc(label)}</button>`
    ).join('');
    tabs.querySelectorAll('button').forEach(btn => {
      btn.onclick = () => { state.learnType = btn.dataset.lt; renderLearningSection(); };
    });

    const filteredLearn = DATA.learning.filter(l => state.learnType === 'all' || l.type === state.learnType);
    document.getElementById('learning-grid').innerHTML = filteredLearn.map(l => `
      <article class="card">
        <div class="card-meta"><span class="badge">${esc(isZh ? l.typeZh : l.typeEn)}</span><span class="mono muted">${esc(l.date)} · ${l.lang.toUpperCase()}</span></div>
        <h4><a href="${l.url}" target="_blank" rel="noreferrer">${esc(l.title)}</a></h4>
        <p>${esc(l.author)} — ${esc(l.reasonZh)}</p>
      </article>
    `).join('');

    renderGlossary();
  }

  function renderGlossary() {
    const q = (document.getElementById('glossary-search').value || '').trim().toLowerCase();
    const list = DATA.glossary.filter(g => !q || `${g.term} ${g.fullEn} ${g.descZh}`.toLowerCase().includes(q));
    document.getElementById('glossary-grid').innerHTML = list.map(g => `
      <article class="card">
        <div class="card-meta"><strong class="mono" style="color:var(--accent-strong)">${esc(g.term)}</strong></div>
        <div style="font-size:12.5px;font-weight:600">${esc(g.fullEn)}</div>
        <p style="font-size:12.5px">${esc(g.descZh)}</p>
      </article>
    `).join('');
  }

  function renderAll() {
    applyI18n();
    renderGrowthTree();
    renderRecommender();
    renderPulse();
    renderBlueprintLab();
    initTimelineControls();
    renderTimeline();
    renderFamilies();
    renderDesignSpaceSection();
    initPaperFilters();
    renderDeepDives();
    renderTop10();
    renderPapersTable();
    initRepoFilters();
    renderReposAndModels();
    renderLearningSection();
  }

  document.getElementById('lang-toggle').onclick = () => {
    state.lang = state.lang === 'en' ? 'zh' : 'en';
    localStorage.setItem('jepa_lang', state.lang);
    renderAll();
  };

  document.getElementById('theme-toggle').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  };

  document.getElementById('gt-star-only').onchange = e => {
    state.gtStarOnly = e.target.checked;
    updateGrowthTreeVisibility();
  };
  document.getElementById('gt-slider').oninput = e => {
    state.gtCutoffIdx = Number(e.target.value);
    const nodes = DATA.growthTreeNodes || [];
    const cur = nodes[Math.min(nodes.length - 1, Math.max(0, state.gtCutoffIdx - 1))];
    if (cur) state.gtSelectedId = cur.id;
    updateGrowthTreeVisibility();
    renderGrowthTreeDossier();
  };
  document.getElementById('gt-grow-btn').onclick = () => {
    const btn = document.getElementById('gt-grow-btn');
    const nodes = DATA.growthTreeNodes || [];
    if (state.gtTimer) {
      clearInterval(state.gtTimer);
      state.gtTimer = null;
      btn.textContent = state.lang === 'zh' ? '▶ 生长回放' : '▶ Grow Canopy';
      return;
    }
    state.gtCutoffIdx = 1;
    btn.textContent = state.lang === 'zh' ? '⏸ 暂停' : '⏸ Pause';
    state.gtTimer = setInterval(() => {
      state.gtCutoffIdx += 2;
      if (state.gtCutoffIdx >= nodes.length) {
        state.gtCutoffIdx = nodes.length;
        clearInterval(state.gtTimer);
        state.gtTimer = null;
        btn.textContent = state.lang === 'zh' ? '▶ 生长回放' : '▶ Grow Canopy';
      }
      document.getElementById('gt-slider').value = String(state.gtCutoffIdx);
      const cur = nodes[state.gtCutoffIdx - 1];
      if (cur) state.gtSelectedId = cur.id;
      updateGrowthTreeVisibility();
      renderGrowthTreeDossier();
    }, 140);
  };

  document.getElementById('replay-slider').oninput = e => {
    state.replayIdx = Number(e.target.value);
    renderTimeline();
  };
  document.getElementById('replay-btn').onclick = () => {
    const btn = document.getElementById('replay-btn');
    if (state.replayTimer) {
      clearInterval(state.replayTimer);
      state.replayTimer = null;
      btn.textContent = '▶ Replay';
      return;
    }
    const maxVal = Number(document.getElementById('replay-slider').max);
    state.replayIdx = 1;
    btn.textContent = '⏸ Pause';
    renderTimeline();
    state.replayTimer = setInterval(() => {
      state.replayIdx += 1;
      if (state.replayIdx >= maxVal) {
        state.replayIdx = maxVal;
        clearInterval(state.replayTimer);
        state.replayTimer = null;
        btn.textContent = '▶ Replay';
      }
      renderTimeline();
    }, 220);
  };

  ['paper-search', 'paper-family', 'paper-year', 'paper-lineage', 'paper-rating', 'paper-has-code'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderPapersTable);
    document.getElementById(id).addEventListener('change', renderPapersTable);
  });

  ['repo-search', 'repo-cat'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderReposAndModels);
    document.getElementById(id).addEventListener('change', renderReposAndModels);
  });

  document.getElementById('glossary-search').addEventListener('input', renderGlossary);

  const navLinks = [...document.querySelectorAll('#main-nav a')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      }
    }
  }, { rootMargin: '-22% 0px -68% 0px' });
  sections.forEach(s => io.observe(s));

  applyTheme();
  renderAll();
})();
