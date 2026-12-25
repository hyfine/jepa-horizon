import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const SANS = `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`;
const SERIF = `Georgia, "Times New Roman", "Songti SC", "Noto Serif SC", serif`;
const MONO = `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;

const CSS = `
  .s { font-family: ${SANS}; }
  .f { font-family: ${SERIF}; }
  .m { font-family: ${MONO}; }
  @keyframes gFlow { to { stroke-dashoffset: -36; } }
  @keyframes gPulse { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
  .flow { stroke-dasharray: 7 5; animation: gFlow 1.7s linear infinite; }
  .flow-s { stroke-dasharray: 5 5; animation: gFlow 2.6s linear infinite; }
  .pulse { animation: gPulse 2.5s ease-in-out infinite; }
`;

function defs(p) {
  return `<defs>
    <linearGradient id="${p}-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#07111f"/>
      <stop offset="55%" stop-color="#0b1a2d"/>
      <stop offset="100%" stop-color="#081424"/>
    </linearGradient>
    <pattern id="${p}-grid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M28 0 L0 0 0 28" fill="none" stroke="#18304c" stroke-width="0.6" opacity="0.45"/>
    </pattern>
    <marker id="${p}-ac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 1 L9 5 L0 9 z" fill="#38bdf8"/>
    </marker>
    <marker id="${p}-at" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 1 L9 5 L0 9 z" fill="#2dd4bf"/>
    </marker>
    <marker id="${p}-aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 1 L9 5 L0 9 z" fill="#fbbf24"/>
    </marker>
    <marker id="${p}-av" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 1 L9 5 L0 9 z" fill="#a78bfa"/>
    </marker>
    <marker id="${p}-ap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 1 L9 5 L0 9 z" fill="#f472b6"/>
    </marker>
  </defs>`;
}

/**
 * FIG G1: Dual-Cortex Division — Why JEPA Complements Rather Than Replaces Frontier LLMs
 */
function renderG1DualCortex() {
  const W = 1200, H = 580;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="双皮层分工：前沿大模型与 JEPA 的本质边界与四大融合接口">
  <style>${CSS}</style>
  ${defs('g1')}
  <rect width="${W}" height="${H}" rx="20" fill="url(#g1-bg)"/>
  <rect width="${W}" height="${H}" rx="20" fill="url(#g1-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="19" fill="none" stroke="#1e3856" stroke-width="1.5"/>

  <text x="36" y="40" class="m" fill="#2dd4bf" font-size="11.5" font-weight="700" letter-spacing="2">FIG G1 · DUAL-CORTEX DIVISION · WHY JEPA COMPLEMENTS FRONTIER LLMs</text>
  <text x="36" y="72" class="f" fill="#f8fafc" font-size="25" font-weight="700">双皮层分工：为什么 JEPA 不会取代顶尖 LLM，而是补齐物理 AI 的半壁江山</text>

  <!-- Left Hemisphere: Frontier LLM (Language & Symbolic Cortex) -->
  <rect x="36" y="102" width="404" height="346" rx="16" fill="#0d1e34" stroke="#a78bfa" stroke-width="1.8"/>
  <rect x="36" y="102" width="404" height="44" rx="16" fill="#1d1842"/>
  <rect x="36" y="130" width="404" height="16" fill="#1d1842"/>
  <text x="56" y="130" class="s" fill="#e9d5ff" font-size="15.5" font-weight="800">左侧 · 符号与语言中枢（Frontier LLMs）</text>

  <text x="56" y="172" class="m" fill="#c4b5fd" font-size="11" font-weight="700">信号本质 · 人类已高度压缩的低熵离散符号</text>
  <text x="56" y="196" class="s" fill="#cbd5e1" font-size="12.8">• Next-Token Prediction + 可验证 RL 已极度高效</text>
  <text x="56" y="218" class="s" fill="#cbd5e1" font-size="12.8">• 离散 Token = 可审查外部工作记忆 &amp; 工具接口</text>
  <text x="56" y="240" class="s" fill="#cbd5e1" font-size="12.8">• 绝对主场：代码、数学、长上下文逻辑、API 编排</text>

  <rect x="56" y="260" width="364" height="72" rx="10" fill="#151430" stroke="#7c3aed" stroke-width="1.1"/>
  <text x="72" y="283" class="m" fill="#fda4af" font-size="10.8" font-weight="700">物理 AI 的天然短板</text>
  <text x="72" y="304" class="s" fill="#e2e8f0" font-size="12.2">• 对连续时空、重力/碰撞/接触力缺乏原生直觉</text>
  <text x="72" y="322" class="s" fill="#e2e8f0" font-size="12.2">• MLLM 在 IntPhys 直觉物理评测上仅接近随机</text>

  <rect x="56" y="348" width="364" height="80" rx="10" fill="#091526" stroke="#312e81"/>
  <text x="72" y="370" class="m" fill="#a5b4fc" font-size="10.5" font-weight="700">纯 JEPA 替代不了的硬边界（2026-12 证据）</text>
  <text x="72" y="391" class="s" fill="#94a3b8" font-size="11.8">• Why JEPA Can Fail (Lean 4): 无任务信号时全局最优可丢判别信息</text>
  <text x="72" y="411" class="s" fill="#94a3b8" font-size="11.8">• 开放式长文、严格语法代码与精确工具参数仍需生成解码器</text>

  <!-- Right Hemisphere: JEPA (Sensory & Physical World Cortex) -->
  <rect x="760" y="102" width="404" height="346" rx="16" fill="#0b2231" stroke="#2dd4bf" stroke-width="2"/>
  <rect x="760" y="102" width="404" height="44" rx="16" fill="#0d3b3e"/>
  <rect x="760" y="130" width="404" height="16" fill="#0d3b3e"/>
  <text x="780" y="130" class="s" fill="#99f6e4" font-size="15.5" font-weight="800">右侧 · 感知与物理皮层（JEPA 世界模型）</text>

  <text x="780" y="172" class="m" fill="#5eead4" font-size="11" font-weight="700">信号本质 · 连续、高维、充满不可预测噪声的物理流</text>
  <text x="780" y="196" class="s" fill="#e2e8f0" font-size="12.8">• 主动丢弃树叶纹理、光影反光与传感器散斑噪声</text>
  <text x="780" y="218" class="s" fill="#e2e8f0" font-size="12.8">• 互联网百万小时无动作视频 → 零样本直觉物理 98%</text>
  <text x="780" y="240" class="s" fill="#e2e8f0" font-size="12.8">• 紧凑潜空间展开：10–300× 规划加速，满足 50Hz 闭环</text>

  <rect x="780" y="260" width="364" height="72" rx="10" fill="#0b2c32" stroke="#14b8a6" stroke-width="1.1"/>
  <text x="796" y="283" class="m" fill="#6ee7b7" font-size="10.8" font-weight="700">具身智能 / 物理 AI 的结构性突破</text>
  <text x="796" y="304" class="s" fill="#f1f5f9" font-size="12.2">• V-JEPA 2-AC / 2.1 真机零样本 · RoboJEPA 8B 幂律缩放</text>
  <text x="796" y="322" class="s" fill="#f1f5f9" font-size="12.2">• DR-JEPA 盲操航位推算 · Roll-JEPA 40 任务 LIBERO 96.7%</text>

  <rect x="780" y="348" width="364" height="80" rx="10" fill="#091826" stroke="#164e63"/>
  <text x="796" y="370" class="m" fill="#fbbf24" font-size="10.5" font-weight="700">当前深水区挑战（2026-12 诊断）</text>
  <text x="796" y="391" class="s" fill="#cbd5e1" font-size="11.8">• 预训练不坍塌 ≠ 动作敏感（LeWM Action Audit / A²-JEPA）</text>
  <text x="796" y="411" class="s" fill="#cbd5e1" font-size="11.8">• 扁平长程漂移与闭环停滞（H-JEPA / Drift-JEPA / ECP）</text>

  <!-- Center Convergence Bridge: 4 Golden Fusion Interfaces -->
  <rect x="468" y="102" width="264" height="346" rx="16" fill="#102138" stroke="#fbbf24" stroke-width="1.8"/>
  <text x="600" y="131" text-anchor="middle" class="m" fill="#fbbf24" font-size="11.5" font-weight="800" letter-spacing="1.2">四大高潜力融合接口</text>

  <rect x="484" y="148" width="232" height="62" rx="10" fill="#142947" stroke="#38bdf8" stroke-width="1.2"/>
  <text x="498" y="170" class="s" fill="#7dd3fc" font-size="12.5" font-weight="800">① 步级语言潜推理</text>
  <text x="498" y="189" class="s" fill="#cbd5e1" font-size="11.2">StepJEPA (+25pp) · Lang-JEPA</text>
  <text x="498" y="203" class="m" fill="#94a3b8" font-size="9.8">落笔前在潜空间预演推理后果</text>

  <rect x="484" y="220" width="232" height="62" rx="10" fill="#142947" stroke="#a78bfa" stroke-width="1.2"/>
  <text x="498" y="242" class="s" fill="#d8b4fe" font-size="12.5" font-weight="800">② 选择性解码流式 VLM</text>
  <text x="498" y="261" class="s" fill="#cbd5e1" font-size="11.2">VL-JEPA (-50% 参数 / 2.85× 少解码)</text>
  <text x="498" y="275" class="m" fill="#94a3b8" font-size="9.8">持续潜理解 + 跳变时按需解码</text>

  <rect x="484" y="292" width="232" height="62" rx="10" fill="#132e35" stroke="#2dd4bf" stroke-width="1.5"/>
  <text x="498" y="314" class="s" fill="#5eead4" font-size="12.5" font-weight="800">③ VLA / WAM 潜动力学桥 ★</text>
  <text x="498" y="333" class="s" fill="#e2e8f0" font-size="11.2">π0.5+JEPA (4×) · DexPrism · LeWAM</text>
  <text x="498" y="347" class="m" fill="#99f6e4" font-size="9.8">VLM 拆意图 + JEPA 预测 + Flow 执行</text>

  <rect x="484" y="364" width="232" height="66" rx="10" fill="#231c18" stroke="#fbbf24" stroke-width="1.2"/>
  <text x="498" y="386" class="s" fill="#fde68a" font-size="12.5" font-weight="800">④ 先状态、后像素生成</text>
  <text x="498" y="405" class="s" fill="#cbd5e1" font-size="11.2">WorldFlow (V-JEPA 流形) · 物理奖励</text>
  <text x="498" y="420" class="m" fill="#94a3b8" font-size="9.8">原生 JEPA 世界状态 → 多模态渲染</text>

  <!-- Animated Bidirectional Bridge Arrows -->
  <path d="M440 200 L466 200" stroke="#a78bfa" stroke-width="2.4" class="flow" marker-end="url(#g1-av)"/>
  <path d="M440 340 L466 340" stroke="#a78bfa" stroke-width="2.4" class="flow" marker-end="url(#g1-av)"/>
  <path d="M760 200 L734 200" stroke="#2dd4bf" stroke-width="2.4" class="flow" marker-end="url(#g1-at)"/>
  <path d="M760 340 L734 340" stroke="#2dd4bf" stroke-width="2.4" class="flow" marker-end="url(#g1-at)"/>

  <!-- Bottom takeaway bar -->
  <rect x="36" y="472" width="1128" height="78" rx="14" fill="#0c1d32" stroke="#1e3c5e"/>
  <text x="58" y="500" class="m" fill="#fbbf24" font-size="11.5" font-weight="800">STRATEGIC CONCLUSION · 2027–2028 终局形态</text>
  <text x="58" y="528" class="s" fill="#e2e8f0" font-size="12.6">大脑从不用视觉皮层取代语言中枢：<tspan fill="#c4b5fd" font-weight="700">LLM 负责符号推理、意图拆解与工具接口</tspan>，<tspan fill="#5eead4" font-weight="700">JEPA 负责高维感知去噪、物理推演与潜规划</tspan>，<tspan fill="#fbbf24" font-weight="700">Flow/Diffusion 负责像素与 50Hz 连续动作解码</tspan>。</text>
</svg>`;
}

/**
 * FIG G2: 4-Module VLA/WAM Architecture Anatomy & JEPA Leverage Map (Explicitly Answering Action Expert!)
 */
function renderG2VlaWamAnatomy() {
  const W = 1240, H = 680;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="VLA 与 WAM 四大模块解构及 JEPA 最具爆发力的三个卡位">
  <style>${CSS}</style>
  ${defs('g2')}
  <rect width="${W}" height="${H}" rx="20" fill="url(#g2-bg)"/>
  <rect width="${W}" height="${H}" rx="20" fill="url(#g2-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="19" fill="none" stroke="#1e3856" stroke-width="1.5"/>

  <text x="36" y="40" class="m" fill="#38bdf8" font-size="11.5" font-weight="700" letter-spacing="2">FIG G2 · VLA / WAM FOUR-MODULE ANATOMY &amp; JEPA LEVERAGE HEATMAP</text>
  <text x="36" y="72" class="f" fill="#f8fafc" font-size="25" font-weight="700">拆解现代 VLA / WAM 四大模块：JEPA 在哪里最出彩？Action Expert 怎么配合？</text>

  <!-- Top Row: 4 Standard VLA/WAM Modules -->
  <!-- Module 1: Vision Backbone -->
  <rect x="36" y="106" width="256" height="248" rx="15" fill="#0d2339" stroke="#38bdf8" stroke-width="1.9"/>
  <rect x="36" y="106" width="256" height="34" rx="15" fill="#0c3c59"/>
  <rect x="36" y="126" width="256" height="14" fill="#0c3c59"/>
  <text x="52" y="128" class="m" fill="#7dd3fc" font-size="11" font-weight="800">🥈 SLOT 1 · 视觉感知底座</text>
  <text x="52" y="164" class="s" fill="#f8fafc" font-size="17" font-weight="800">① Vision Encoder</text>
  <text x="52" y="187" class="s" fill="#94a3b8" font-size="12">现状：CLIP / SigLIP 偏图文语义</text>
  <text x="52" y="207" class="s" fill="#94a3b8" font-size="12">短板：缺运动、接触、3D 空间几何</text>
  <rect x="50" y="222" width="228" height="116" rx="10" fill="#081728" stroke="#0284c7"/>
  <text x="62" y="243" class="m" fill="#38bdf8" font-size="10.5" font-weight="700">JEPA 升级方案（立即可落地）</text>
  <text x="62" y="264" class="s" fill="#e2e8f0" font-size="11.8">• V-JEPA 2.1（稠密+深层监督）</text>
  <text x="62" y="283" class="s" fill="#e2e8f0" font-size="11.8">• 与 DINOv3 / SigLIP 双流融合</text>
  <text x="62" y="302" class="s" fill="#e2e8f0" font-size="11.8">• MV-JEPA 跨相机视角对齐</text>
  <text x="62" y="324" class="m" fill="#6ee7b7" font-size="10">杠杆评级：★★★★☆（最稳健）</text>

  <!-- Module 2: VLM Semantic Trunk -->
  <rect x="334" y="106" width="252" height="248" rx="15" fill="#131c35" stroke="#a78bfa" stroke-width="1.5"/>
  <rect x="334" y="106" width="252" height="34" rx="15" fill="#231c49"/>
  <rect x="334" y="126" width="252" height="14" fill="#231c49"/>
  <text x="350" y="128" class="m" fill="#d8b4fe" font-size="11" font-weight="800">AUX · 语义指令主干</text>
  <text x="350" y="164" class="s" fill="#f8fafc" font-size="17" font-weight="800">② VLM Semantic Trunk</text>
  <text x="350" y="187" class="s" fill="#94a3b8" font-size="12">职责：听懂指令、跨物体常识推理</text>
  <text x="350" y="207" class="s" fill="#94a3b8" font-size="12">注意：纯作前缀注入组合泛化偏弱</text>
  <rect x="348" y="222" width="224" height="116" rx="10" fill="#0d1328" stroke="#6d28d9"/>
  <text x="360" y="243" class="m" fill="#c4b5fd" font-size="10.5" font-weight="700">JEPA 辅助用法（仅训练期）</text>
  <text x="360" y="264" class="s" fill="#e2e8f0" font-size="11.8">• DexPrism：VLM 未来查询对齐</text>
  <text x="360" y="283" class="s" fill="#e2e8f0" font-size="11.8">• Juno：解耦推理分支防干扰</text>
  <text x="360" y="302" class="s" fill="#e2e8f0" font-size="11.8">• ThinkJEPA：提供高层语义子目标</text>
  <text x="360" y="324" class="m" fill="#cbd5e1" font-size="10">杠杆评级：★★★☆☆（辅助增效）</text>

  <!-- Module 3: Latent Dynamics Bridge (GOLD #1!) -->
  <rect x="628" y="96" width="276" height="268" rx="16" fill="#0a292d" stroke="#2dd4bf" stroke-width="2.6"/>
  <rect x="628" y="96" width="276" height="36" rx="16" fill="#0f766e"/>
  <rect x="628" y="118" width="276" height="14" fill="#0f766e"/>
  <text x="644" y="120" class="m" fill="#ffffff" font-size="11.2" font-weight="800">🥇 #1 最大爆发卡位 · 物理中脑</text>
  <text x="644" y="158" class="s" fill="#ffffff" font-size="17.5" font-weight="800">③ Latent Dynamics Bridge</text>
  <text x="644" y="180" class="s" fill="#99f6e4" font-size="12">潜未来状态预测桥 + 分层子目标</text>
  <rect x="642" y="196" width="248" height="154" rx="10" fill="#071e22" stroke="#2dd4bf" stroke-width="1.3"/>
  <text x="654" y="217" class="m" fill="#5eead4" font-size="10.5" font-weight="700">四大杀手级能力（一手实证）</text>
  <text x="654" y="238" class="s" fill="#f1f5f9" font-size="11.8">• 直喂 Action Expert：组合泛化 4× (π0.5)</text>
  <text x="654" y="258" class="s" fill="#f1f5f9" font-size="11.8">• Roll-JEPA：隐式去噪压缩，LIBERO 96.7%</text>
  <text x="654" y="278" class="s" fill="#f1f5f9" font-size="11.8">• HA-WAM：浅层 VAE + 中层 DINO 监督</text>
  <text x="654" y="298" class="s" fill="#f1f5f9" font-size="11.8">• H-JEPA + ECP + DR-JEPA：分层/防卡死/盲操</text>
  <text x="654" y="334" class="m" fill="#fbbf24" font-size="10.8" font-weight="800">杠杆评级：★★★★★（头号研究金矿！）</text>

  <!-- Module 4: Action Expert (Nuanced Answer!) -->
  <rect x="946" y="106" width="258" height="248" rx="15" fill="#221b14" stroke="#fbbf24" stroke-width="1.9"/>
  <rect x="946" y="106" width="258" height="34" rx="15" fill="#4d3210"/>
  <rect x="946" y="126" width="258" height="14" fill="#4d3210"/>
  <text x="962" y="128" class="m" fill="#fde68a" font-size="11" font-weight="800">⚡ SLOT 4 · 50Hz 连续动作小脑</text>
  <text x="962" y="164" class="s" fill="#f8fafc" font-size="17" font-weight="800">④ Action Expert</text>
  <text x="962" y="187" class="s" fill="#fca5a5" font-size="12" font-weight="700">✗ 不建议用纯 JEPA 取代 Flow 头！</text>
  <text x="962" y="206" class="s" fill="#cbd5e1" font-size="11.5">多峰动作需 Flow Matching / Diffusion</text>
  <rect x="960" y="222" width="230" height="116" rx="10" fill="#17120c" stroke="#d97706"/>
  <text x="972" y="243" class="m" fill="#fbbf24" font-size="10.5" font-weight="700">✓ 最佳配合：JEPA 赋能 Flow 头</text>
  <text x="972" y="264" class="s" fill="#f1f5f9" font-size="11.8">• 直接条件化：吃 (s_t, ŝ_{t+Δ})</text>
  <text x="972" y="283" class="s" fill="#f1f5f9" font-size="11.8">• LeWAM：潜预测 + 动作流联合训</text>
  <text x="972" y="302" class="s" fill="#f1f5f9" font-size="11.8">• DexPrism：特权流速度残差修正</text>
  <text x="972" y="324" class="m" fill="#fde68a" font-size="10">结论：Flow 输出 + JEPA 条件与正则</text>

  <!-- Main horizontal pipeline arrows -->
  <path d="M292 230 L332 230" stroke="#38bdf8" stroke-width="2.6" class="flow" marker-end="url(#g2-ac)"/>
  <path d="M586 230 L626 230" stroke="#a78bfa" stroke-width="2.6" class="flow" marker-end="url(#g2-av)"/>
  <path d="M904 230 L944 230" stroke="#2dd4bf" stroke-width="3" class="flow" marker-end="url(#g2-at)"/>

  <!-- Direct shortcut arrow: Vision JEPA -> Action Expert (arXiv:2612.33834 finding!) -->
  <path d="M164 354 L164 410 L1075 410 L1075 356" fill="none" stroke="#fbbf24" stroke-width="2.2" class="flow-s" marker-end="url(#g2-aa)"/>
  <rect x="356" y="394" width="528" height="32" rx="16" fill="#231c12" stroke="#fbbf24" stroke-width="1.3"/>
  <text x="620" y="414" text-anchor="middle" class="s" fill="#fde68a" font-size="12" font-weight="700">★ 关键实证 (arXiv:2612.33834)：JEPA 表征直连 Action Expert 比仅做 VLM 前缀组合泛化高 ~4×</text>

  <!-- Bottom Comparative Table: 4 Integration Paradigms -->
  <rect x="36" y="454" width="1168" height="196" rx="15" fill="#0c1c31" stroke="#1e3c5e"/>
  <text x="58" y="484" class="m" fill="#2dd4bf" font-size="11.5" font-weight="800" letter-spacing="1.2">FOUR PROVEN JEPA × VLA/WAM WIRING PATTERNS (2026 PRIMARY EVIDENCE)</text>

  <g transform="translate(56, 500)">
    <rect x="0" y="0" width="268" height="130" rx="10" fill="#10253f" stroke="#38bdf8" stroke-width="1.2"/>
    <text x="14" y="24" class="s" fill="#7dd3fc" font-size="13" font-weight="800">模式 A · 预训练底座 / 双流融合</text>
    <text x="14" y="46" class="m" fill="#94a3b8" font-size="10.2">VLA-JEPA · V-JEPA 2.1 · Juno</text>
    <text x="14" y="70" class="s" fill="#cbd5e1" font-size="11.5">防泄漏潜状态预训练，去掉外观捷径</text>
    <text x="14" y="90" class="s" fill="#cbd5e1" font-size="11.5">Juno 真机分布偏移保 70-75% vs 0%</text>
    <text x="14" y="114" class="m" fill="#6ee7b7" font-size="10">推理开销：≈ 0 额外延迟</text>

    <rect x="286" y="0" width="268" height="130" rx="10" fill="#0d2c30" stroke="#2dd4bf" stroke-width="1.5"/>
    <text x="300" y="24" class="s" fill="#5eead4" font-size="13" font-weight="800">模式 B · 隐式压缩 + 联合动作头</text>
    <text x="300" y="46" class="m" fill="#99f6e4" font-size="10.2">Roll-JEPA · LeWAM · Beyond Collapse</text>
    <text x="300" y="70" class="s" fill="#e2e8f0" font-size="11.5">潜预测压缩噪声 + 动作梯度防坍塌</text>
    <text x="300" y="90" class="s" fill="#e2e8f0" font-size="11.5">20M LIBERO 96.7% · 接触 28→89.7%</text>
    <text x="300" y="114" class="m" fill="#fbbf24" font-size="10">★ 微调期请关掉 SIGReg！</text>

    <rect x="572" y="0" width="268" height="130" rx="10" fill="#1b1a38" stroke="#a78bfa" stroke-width="1.2"/>
    <text x="586" y="24" class="s" fill="#d8b4fe" font-size="13" font-weight="800">模式 C · 仅训练期特权辅助蒸馏</text>
    <text x="586" y="46" class="m" fill="#c4b5fd" font-size="10.2">DexPrism · HA-WAM</text>
    <text x="586" y="70" class="s" fill="#cbd5e1" font-size="11.5">训练期用未来潜态/VAE/DINO 监督</text>
    <text x="586" y="90" class="s" fill="#cbd5e1" font-size="11.5">部署丢弃教师，仅留轻量残差速度头</text>
    <text x="586" y="114" class="m" fill="#6ee7b7" font-size="10">DexJoCo +10.6pp · O6 +15.0pp</text>

    <rect x="858" y="0" width="268" height="130" rx="10" fill="#231c15" stroke="#fbbf24" stroke-width="1.2"/>
    <text x="872" y="24" class="s" fill="#fde68a" font-size="13" font-weight="800">模式 D · 分层中脑 + 航位推算</text>
    <text x="872" y="46" class="m" fill="#fbbf24" font-size="10.2">H-JEPA · DR-JEPA · ECP · LS-JEPA</text>
    <text x="872" y="70" class="s" fill="#cbd5e1" font-size="11.5">长程子目标分解 + 卡死历史纠偏</text>
    <text x="872" y="90" class="s" fill="#cbd5e1" font-size="11.5">遮挡/丢帧靠前向信念推演稳控</text>
    <text x="872" y="114" class="m" fill="#6ee7b7" font-size="10">AntMaze 73.3% · 1帧/50步 75.7%</text>
  </g>
</svg>`;
}

/**
 * FIG G3: End-to-End Training Recipe & 3-Timescale 50Hz Closed-Loop Execution Flowchart
 */
function renderG3TrainingExecutionFlow() {
  const W = 1240, H = 640;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="JEPA x VLA/WAM 端到端训练三阶段与三时间尺度 50Hz 闭环执行流程图">
  <style>${CSS}</style>
  ${defs('g3')}
  <rect width="${W}" height="${H}" rx="20" fill="url(#g3-bg)"/>
  <rect width="${W}" height="${H}" rx="20" fill="url(#g3-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="19" fill="none" stroke="#1e3856" stroke-width="1.5"/>

  <text x="36" y="40" class="m" fill="#2dd4bf" font-size="11.5" font-weight="700" letter-spacing="2">FIG G3 · RECOMMENDED END-TO-END TRAINING &amp; 50Hz EXECUTION FLOWCHART</text>
  <text x="36" y="72" class="f" fill="#f8fafc" font-size="24" font-weight="700">推荐系统蓝图：三阶段训练流水线 × 三时间尺度 50Hz 实时闭环控制流</text>

  <!-- UPPER BAND: 3-STAGE TRAINING PIPELINE -->
  <rect x="36" y="98" width="1168" height="226" rx="16" fill="#0c1c31" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="56" y="126" class="m" fill="#38bdf8" font-size="11.5" font-weight="800" letter-spacing="1.4">PART A · THREE-STAGE TRAINING RECIPE（离线预训练 → 具身对齐 → 联合动作微调）</text>

  <!-- Stage 1 -->
  <rect x="56" y="144" width="320" height="160" rx="12" fill="#0f253e" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="72" y="169" class="m" fill="#7dd3fc" font-size="11" font-weight="800">STAGE 1 · 被动视频物理底座</text>
  <text x="72" y="193" class="s" fill="#f8fafc" font-size="13.5" font-weight="700">互联网海量视频 + 稠密潜预测</text>
  <text x="72" y="216" class="s" fill="#cbd5e1" font-size="11.8">• 数据：人类日常操作 / 第一人称视频</text>
  <text x="72" y="236" class="s" fill="#cbd5e1" font-size="11.8">• 目标：V-JEPA 2.1 稠密损失或 SIGReg</text>
  <text x="72" y="256" class="s" fill="#cbd5e1" font-size="11.8">• 产出：具物理直觉与 3D 几何的编码器</text>
  <rect x="72" y="270" width="288" height="22" rx="5" fill="#0c3a56"/>
  <text x="216" y="285" text-anchor="middle" class="m" fill="#bae6fd" font-size="10">防坍塌开启：EMA+SG 或 SIGReg</text>

  <!-- Stage 2 -->
  <rect x="424" y="144" width="348" height="160" rx="12" fill="#102935" stroke="#2dd4bf" stroke-width="1.6"/>
  <text x="440" y="169" class="m" fill="#5eead4" font-size="11" font-weight="800">STAGE 2 · 具身动力学与特权辅助对齐</text>
  <text x="440" y="193" class="s" fill="#f8fafc" font-size="13.5" font-weight="700">多本体交互轨迹 + 因果动作激励</text>
  <text x="440" y="216" class="s" fill="#cbd5e1" font-size="11.8">• 损失：前向展开 + 残差 + 逆动力学 (IDM)</text>
  <text x="440" y="236" class="s" fill="#cbd5e1" font-size="11.8">• HA-WAM：浅层头视角 VAE + 中层腕视角 DINO</text>
  <text x="440" y="256" class="s" fill="#cbd5e1" font-size="11.8">• A²-JEPA / Drift：动作扰动与漂移恢复训练</text>
  <rect x="440" y="270" width="316" height="22" rx="5" fill="#0f4742"/>
  <text x="598" y="285" text-anchor="middle" class="m" fill="#99f6e4" font-size="10">关键：加 IDM 防止 DROID 慢特征背景坍塌</text>

  <!-- Stage 3 -->
  <rect x="820" y="144" width="364" height="160" rx="12" fill="#231c15" stroke="#fbbf24" stroke-width="1.8"/>
  <text x="836" y="169" class="m" fill="#fbbf24" font-size="11" font-weight="800">STAGE 3 · 联合世界-动作微调（WAM）</text>
  <text x="836" y="193" class="s" fill="#f8fafc" font-size="13.5" font-weight="700">未来潜预测 + Flow Action Expert 联训</text>
  <text x="836" y="216" class="s" fill="#e2e8f0" font-size="11.8">• L = L_flow(a | s_t, ŝ_{t+Δ}, l) + α·L_jepa_roll</text>
  <text x="836" y="236" class="s" fill="#e2e8f0" font-size="11.8">• DexPrism：特权流蒸馏至轻量因果速度残差头</text>
  <text x="836" y="256" class="s" fill="#e2e8f0" font-size="11.8">• 部署期丢弃全部辅助教师与未来查询（零开销）</text>
  <rect x="836" y="270" width="332" height="22" rx="5" fill="#4f2d0d"/>
  <text x="1002" y="285" text-anchor="middle" class="m" fill="#fde68a" font-size="10">⚠ 关闭/退火 SIGReg，允许接触特征各向异性特化</text>

  <path d="M376 224 L422 224" stroke="#38bdf8" stroke-width="2.6" class="flow" marker-end="url(#g3-ac)"/>
  <path d="M772 224 L818 224" stroke="#2dd4bf" stroke-width="2.6" class="flow" marker-end="url(#g3-at)"/>

  <!-- LOWER BAND: 3-TIMESCALE 50Hz REAL-TIME CLOSED-LOOP EXECUTION -->
  <rect x="36" y="346" width="1168" height="262" rx="16" fill="#0b1f2d" stroke="#2dd4bf" stroke-width="1.8"/>
  <text x="56" y="374" class="m" fill="#2dd4bf" font-size="11.5" font-weight="800" letter-spacing="1.4">PART B · THREE-TIMESCALE CLOSED-LOOP DEPLOYMENT（0.5Hz 意图 → 5Hz 物理规划 → 50Hz 闭环执行）</text>

  <!-- Tier 1: Slow VLM -->
  <rect x="56" y="394" width="240" height="148" rx="12" fill="#1a173b" stroke="#a78bfa" stroke-width="1.6"/>
  <text x="72" y="418" class="m" fill="#c4b5fd" font-size="10.8" font-weight="800">SLOW · 0.5–1 Hz（大脑）</text>
  <text x="72" y="442" class="s" fill="#f8fafc" font-size="15" font-weight="800">VLM / 语义任务拆解</text>
  <text x="72" y="466" class="s" fill="#cbd5e1" font-size="11.8">• 输入：用户语言指令 + 关键帧</text>
  <text x="72" y="486" class="s" fill="#cbd5e1" font-size="11.8">• 输出：物体/目标跨视角查询</text>
  <text x="72" y="506" class="s" fill="#cbd5e1" font-size="11.8">• 仅在阶段切换或异常时重调用</text>
  <text x="72" y="528" class="m" fill="#a5b4fc" font-size="9.8">ThinkJEPA · JEPA Dots 2</text>

  <!-- Tier 2: Mid H-JEPA + ECP -->
  <rect x="348" y="394" width="292" height="148" rx="12" fill="#0d2c36" stroke="#2dd4bf" stroke-width="1.9"/>
  <text x="364" y="418" class="m" fill="#5eead4" font-size="10.8" font-weight="800">MID · 2–5 Hz（物理中脑）</text>
  <text x="364" y="442" class="s" fill="#ffffff" font-size="15" font-weight="800">H-JEPA 分层子目标 + ECP 哨兵</text>
  <text x="364" y="466" class="s" fill="#e2e8f0" font-size="11.8">• 高层潜空间规划 20–80 步宏子目标</text>
  <text x="364" y="486" class="s" fill="#e2e8f0" font-size="11.8">• WARP/LS-JEPA：免梯度高速提议候选</text>
  <text x="364" y="506" class="s" fill="#e2e8f0" font-size="11.8">• ECP 哨兵：检测潜位移停滞→强制换路</text>
  <text x="364" y="528" class="m" fill="#6ee7b7" font-size="9.8">输出：物理可达短跳潜目标 g_{t+Δ}</text>

  <!-- Tier 3: Fast Belief + Action Expert -->
  <rect x="692" y="394" width="296" height="148" rx="12" fill="#251d14" stroke="#fbbf24" stroke-width="1.9"/>
  <text x="708" y="418" class="m" fill="#fde68a" font-size="10.8" font-weight="800">FAST · 20–50 Hz（实时小脑）</text>
  <text x="708" y="442" class="s" fill="#ffffff" font-size="15" font-weight="800">DR-JEPA 信念滤波 + Flow Expert</text>
  <text x="708" y="466" class="s" fill="#f1f5f9" font-size="11.8">• 相机正常：编码当前帧刷新信念 b_t</text>
  <text x="708" y="486" class="s" fill="#f1f5f9" font-size="11.8">• 遮挡/丢帧：前向预测器航位推算 b_t</text>
  <text x="708" y="506" class="s" fill="#f1f5f9" font-size="11.8">• Flow Matching + 残差速度头出动作块</text>
  <text x="708" y="528" class="m" fill="#fbbf24" font-size="9.8">输出：7-DoF / 灵巧手连续关节轨迹</text>

  <!-- Physical Robot & TTA -->
  <rect x="1036" y="394" width="148" height="148" rx="12" fill="#132542" stroke="#f472b6" stroke-width="1.6"/>
  <text x="1110" y="424" text-anchor="middle" class="m" fill="#f9a8d4" font-size="10.5" font-weight="800">PHYSICAL WORLD</text>
  <text x="1110" y="454" text-anchor="middle" class="s" fill="#ffffff" font-size="16" font-weight="800">真实机器人</text>
  <text x="1110" y="480" text-anchor="middle" class="s" fill="#cbd5e1" font-size="11.5">RGB + 本体感觉</text>
  <text x="1110" y="500" text-anchor="middle" class="s" fill="#cbd5e1" font-size="11.5">接触力 / 触觉</text>
  <text x="1110" y="526" text-anchor="middle" class="m" fill="#f472b6" font-size="9.5">含失败轨迹回流</text>

  <!-- Forward arrows -->
  <path d="M296 468 L346 468" stroke="#a78bfa" stroke-width="2.4" class="flow" marker-end="url(#g3-av)"/>
  <path d="M640 468 L690 468" stroke="#2dd4bf" stroke-width="2.6" class="flow" marker-end="url(#g3-at)"/>
  <path d="M988 468 L1034 468" stroke="#fbbf24" stroke-width="2.6" class="flow" marker-end="url(#g3-aa)"/>

  <!-- Feedback / Test-Time Adaptation loop at bottom -->
  <path d="M1110 542 L1110 582 L494 582 L494 544" fill="none" stroke="#f472b6" stroke-width="2.2" class="flow-s" marker-end="url(#g3-ap)"/>
  <path d="M840 582 L840 544" fill="none" stroke="#f472b6" stroke-width="2" class="flow-s" marker-end="url(#g3-ap)"/>
  <rect x="546" y="566" width="510" height="28" rx="14" fill="#23122a" stroke="#f472b6" stroke-width="1.2"/>
  <text x="801" y="584" text-anchor="middle" class="s" fill="#fbcfe8" font-size="11.5" font-weight="700">闭环观测 + 无监督测试时世界模型自适应（Juno / AdaJEPA：利用成功与失败轨迹在线校准）</text>
</svg>`;
}

/**
 * FIG G4: 2027 High-Potential Research Opportunity Matrix (6 Bets for Researchers & Robotics Teams)
 */
function renderG4OpportunityMatrix() {
  const W = 1200, H = 560;
  const bets = [
    {
      x: 36, y: 108, col: '#2dd4bf', num: 'BET 01 · 最高工程回报',
      title: 'Action-Sensitive JEPA 几何',
      gap1: '痛点：SIGReg/EMA 只保视觉不坍塌，动作',
      gap2: '编码器常忽视接触微位移 (LeWM Audit)',
      idea1: '方向：预训练正则 + 微调退火 + 接触敏感',
      idea2: '潜残差/动作监督联训 (Roll-JEPA + Res)',
      bench: '验证：LIBERO-Plus · DexJoCo · 真机接触'
    },
    {
      x: 416, y: 108, col: '#38bdf8', num: 'BET 02 · 最高顶会潜力',
      title: '非高斯因果世界辨识理论',
      gap1: '痛点：Lean 4 不可能定理证明纯预测可丢',
      gap2: '判别状态；高斯先验难适配物体因果结构',
      idea1: '方向：干预动作激励 (A²-JEPA) + 对象槽位',
      idea2: '(Causal-JEPA) + 可控仿射谱几何约束',
      bench: '验证：CausalVQA · IntPhys 2 · 干预审计'
    },
    {
      x: 796, y: 108, col: '#fbbf24', num: 'BET 03 · 具身长程破局',
      title: '百步「分层+摊销+抗漂移」闭环',
      gap1: '痛点：扁平展开 25 步后漂移、无记忆 MPC',
      gap2: '易陷入极限环停滞、梯度搜索占 97.7% 耗时',
      idea1: '方向：H-JEPA 子目标 + Drift 恢复训练 +',
      idea2: 'ECP 停滞哨兵 + WARP/LS-JEPA 高速提议',
      bench: '验证：AntMaze · OGBench · RoboCasa365'
    },
    {
      x: 36, y: 332, col: '#a78bfa', num: 'BET 04 · 端侧实时杀手级',
      title: '跨视角盲操 + 多传感 JEPA WAM',
      gap1: '痛点：真机部署常遇手腕遮挡、相机延迟',
      gap2: '与视角漂移，缺视觉-触觉-本体统一潜空间',
      idea1: '方向：DR-JEPA 航位推算 + MV-JEPA 跨视',
      idea2: '角对齐 + 视觉/触觉/力矩联合潜预测',
      bench: '验证：LIBERO-VPro 延迟流 · 真机遮挡抓放'
    },
    {
      x: 416, y: 332, col: '#f472b6', num: 'BET 05 · 大模型交叉前沿',
      title: '潜空间规划增强推理 LLM / Agent',
      gap1: '痛点：显式 CoT Token 冗长，且 GUI/企业',
      gap2: '软件隐藏后端数据库状态无法从页面直读',
      idea1: '方向：融合 StepJEPA + Language-Reasoning',
      idea2: 'JEPA + ERP-JEPA，在行动前潜推演状态',
      bench: '验证：iGSM / GSM8K · ERP-200k · OSWorld'
    },
    {
      x: 796, y: 332, col: '#4ade80', num: 'BET 06 · 算力与部署红利',
      title: '无监督在线自适应 + 2-Bit 边缘部署',
      gap1: '痛点：真机换背景/高度即归零；端侧算力',
      gap2: '受限且标量量化误差在展开中 1.57× 放大',
      idea1: '方向：Juno/AdaJEPA 利用失败轨迹无奖励',
      idea2: '在线校准 + Leech 格 2-bit 量化世界模型',
      bench: '验证：SimplerEnv OOD · 真机跨背景零样本'
    }
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="2027 JEPA × 具身智能六大高潜力探索研究方向地图">
  <style>${CSS}</style>
  ${defs('g4')}
  <rect width="${W}" height="${H}" rx="20" fill="url(#g4-bg)"/>
  <rect width="${W}" height="${H}" rx="20" fill="url(#g4-grid)"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="19" fill="none" stroke="#1e3856" stroke-width="1.5"/>

  <text x="36" y="40" class="m" fill="#fbbf24" font-size="11.5" font-weight="700" letter-spacing="2">FIG G4 · 2027 HIGH-POTENTIAL RESEARCH OPPORTUNITY MAP (6 ACTIONABLE BETS)</text>
  <text x="36" y="72" class="f" fill="#f8fafc" font-size="25" font-weight="700">2027 六大高潜力研究切入点：精准瞄准当前空白与真机硬瓶颈</text>

  ${bets.map(b => `
    <g transform="translate(${b.x}, ${b.y})">
      <rect width="368" height="202" rx="14" fill="#0d1f35" stroke="${b.col}" stroke-width="1.6"/>
      <rect x="16" y="0" width="66" height="4" rx="2" fill="${b.col}"/>
      <text x="18" y="28" class="m" fill="${b.col}" font-size="10.8" font-weight="800">${b.num}</text>
      <text x="18" y="54" class="s" fill="#ffffff" font-size="16" font-weight="800">${b.title}</text>
      <text x="18" y="80" class="s" fill="#fda4af" font-size="11.5">${b.gap1}</text>
      <text x="18" y="98" class="s" fill="#fda4af" font-size="11.5">${b.gap2}</text>
      <text x="18" y="124" class="s" fill="#e2e8f0" font-size="11.6" font-weight="600">${b.idea1}</text>
      <text x="18" y="142" class="s" fill="#e2e8f0" font-size="11.6" font-weight="600">${b.idea2}</text>
      <rect x="14" y="160" width="340" height="28" rx="7" fill="#081526" stroke="${b.col}" stroke-opacity="0.45"/>
      <text x="24" y="178" class="m" fill="${b.col}" font-size="10.5" font-weight="700">${b.bench}</text>
    </g>
  `).join('')}
</svg>`;
}

export async function buildGuideSVGs() {
  const outDir = new URL('../docs/figures/', import.meta.url);
  await mkdir(outDir, { recursive: true });
  const files = {
    'guide_01_llm_vs_jepa_cortex.svg': renderG1DualCortex(),
    'guide_02_vla_wam_leverage_map.svg': renderG2VlaWamAnatomy(),
    'guide_03_training_execution_flow.svg': renderG3TrainingExecutionFlow(),
    'guide_04_research_opportunity_matrix.svg': renderG4OpportunityMatrix()
  };
  for (const [name, content] of Object.entries(files)) {
    if (/\bNaN\b|\bundefined\b/.test(content)) throw new Error(`Invalid token in ${name}`);
    await writeFile(new URL(name, outDir), content + '\n', 'utf8');
  }
  return Object.keys(files);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildGuideSVGs().then(list => console.log('Rendered guide SVGs:', list.join(', ')));
}
