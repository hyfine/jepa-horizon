export const pulseWindow = {
  from: '2026-11-22',
  through: '2026-12-22'
};

export const latestPulse = [
  {
    date: '2026-12-21',
    tag: 'JEPA × Video Gen',
    tagZh: '表示空间文生视频',
    title: 'WorldFlow (ICLR 2027): States Before Pixels in Native V-JEPA Space',
    titleZh: 'WorldFlow（ICLR 2027）：先在原生 V-JEPA 空间生成世界状态，再渲染视频',
    detail: 'KlingAI Research decouples world-state modeling from pixel rendering: a Riemannian flow model generates unified world states directly in native V-JEPA space before VAE rendering, yielding aligned RGB, depth, flow, segmentation, and pose.',
    detailZh: '快手 KlingAI 提出“先状态、后像素”两阶段文生视频：第一阶段在原生 V-JEPA 表示流形做黎曼流匹配生成时空世界状态，再渲染像素视频及对齐的深度、光流、分割与姿态。',
    urls: ['https://arxiv.org/abs/2612.35523', 'https://github.com/KlingAIResearch/WorldFlow']
  },
  {
    date: '2026-12-21',
    tag: 'Language Planning',
    tagZh: '语言潜空间规划',
    title: 'Language-Reasoning JEPA (ICLR 2027): Latent World Model for Language',
    titleZh: 'Language-Reasoning JEPA（ICLR 2027）：用潜世界模型在语言推理上做规划',
    detail: 'Transfers action-conditioned JEPA world-model planning to natural-language reasoning: predicts post-step latent problem states before committing tokens so planners search over semantically equivalent trajectories.',
    detailZh: '将动作条件 JEPA 潜世界模型规划完整迁移至语言推理：在生成推理句之前先在潜空间预测各候选步的语义后果，克服单句部分可观与同义多表述难题。',
    urls: ['https://arxiv.org/abs/2612.35332']
  },
  {
    date: '2026-12-21',
    tag: 'Embodied Control',
    tagZh: '抗视觉失效操作',
    title: 'DR-JEPA: 30M Dead-Reckoning JEPA Across All 40 LIBERO Tasks',
    titleZh: 'DR-JEPA：30M 航位推算世界模型覆盖 40 项 LIBERO 任务，单相机抗延迟夺冠',
    detail: 'Jointly trains forward & inverse dynamics without BC or online search: maintains a forward belief state during missing/stale frames, reaching 75.7% on LIBERO with 1 image/50 steps and #1 (58.9%) on stale-camera LIBERO-VPro.',
    detailZh: '30M 轻量前向+逆动力学世界模型无需行为克隆与在线搜索，靠航位推算信念状态在每 50 步仅 1 帧时仍达 75.7%，在过时相机流 LIBERO-VPro 上单相机夺冠（58.9%）。',
    urls: ['https://arxiv.org/abs/2612.35193']
  },
  {
    date: '2026-12-20',
    tag: 'WM Diagnostics',
    tagZh: '世界模型动作审计',
    title: 'How World Models Misjudge Actions (ICLR 2027): Causal Audit of LeWM',
    titleZh: 'How World Models Misjudge Actions（ICLR 2027）：LeWM 动作失配因果审计',
    detail: 'Controlled interventions on LeWM across 4 benchmarks show realized-endpoint scoring outranks predicted-endpoint scoring, exposing bidirectional action-encoder blind spots on Cube and over-sensitivity on TwoRoom.',
    detailZh: '对 LeWM 开展四任务受控干预，揭示预测终点排序弱于真实终点、Cube 动作编码器几乎忽略推物动作差异而 TwoRoom 对无关指令过度敏感的双向失配。',
    urls: ['https://arxiv.org/abs/2612.32755']
  },
  {
    date: '2026-12-17',
    tag: 'Sparse JEPA',
    tagZh: '96% 稀疏表示',
    title: 'S²-JEPA (ICLR 2027): Self-Sparsifying JEPA at 96% Sparsity',
    titleZh: 'S²-JEPA（ICLR 2027）：按曲率自控稀疏节奏，96% 稀疏下反超固定稀疏 +14.5pp',
    detail: 'Fixes gradient shrinkage in extreme-sparsity JEPA by pacing sparsity via loss curvature & code density: +14.5pp over fixed-sparse (+10.0pp on IN-1K), with 11.4× faster exact CPU retrieval and 10× smaller index.',
    detailZh: '破解极端稀疏 JEPA 的梯度萎缩，无标签动态调控稀疏与优化强度；96% 稀疏下较固定稀疏高 14.5pp（IN-1K 高 10.0pp），CPU 精确检索提速 11.4× 且索引缩小 10×。',
    urls: ['https://arxiv.org/abs/2612.29447']
  },
  {
    date: '2026-12-16',
    tag: 'Formal Theory',
    tagZh: 'Lean 4 不可能定理',
    title: 'Why JEPA and LeJEPA Can Fail at Every Global Optimum (Lean 4)',
    titleZh: 'Why JEPA & LeJEPA Can Fail：带 Lean 4 证明的预测表示数学不可能定理',
    detail: 'Constructs a stationary process where inputs allow 99% accuracy yet every non-constant global optimum of white self-prediction and two-view LeJEPA+SIGReg yields only 1% accuracy (990,001 distinct accuracies at equal loss).',
    detailZh: '附 Lean 4 形式化证明：构造平稳过程使输入可达 99% 准确率，但白化自预测与双视图 LeJEPA+SIGReg 的所有非平凡全局最优解均仅得 1%，划清预测目标的严格理论边界。',
    urls: ['https://arxiv.org/abs/2612.26987', 'https://github.com/jsmy-CTH/why-jepa-can-fail']
  },
  {
    date: '2026-12-14',
    tag: 'Panoramic Vision',
    tagZh: '全景潜预测',
    title: '360°-JEPA: 1.5 GPU-Hr Ray-Aligned Panoramic Adaptation (1.25k★)',
    titleZh: '360°-JEPA（1,256★ MIT）：1.5 GPU 小时消除全景旋转鸿沟并开源 360RepBench',
    detail: 'Predicts momentum-teacher embeddings along exact 3D spherical rays across rotated frames; scales DINOv3 (21M–6.7B) to 54.98 upright / 54.49 rotated mIoU with MIT code, HF weights, and 360RepBench.',
    detailZh: '沿球面精确物理射线做动量教师潜预测，1.5 GPU 小时即可适配 21M–6.7B DINOv3 骨干至全景视觉（正/旋转 mIoU 54.98/54.49），同步开源权重与 360RepBench。',
    urls: ['https://arxiv.org/abs/2612.22573', 'https://github.com/DeepCybo-PhysAI/360-JEPA', 'https://huggingface.co/Sofilyzia/360-JEPA']
  },
  {
    date: '2026-12-14',
    tag: 'World Models',
    tagZh: '长程漂移恢复',
    title: 'Drift-JEPA (AAAI 2027): Drift-Aware Long-Horizon Planning (+22.2pp)',
    titleZh: 'Drift-JEPA（AAAI 2027）：漂移经验池恢复训练，六任务成功率 69.9%',
    detail: 'Tackles the clean-feature training vs drifted-rollout inference mismatch via a drift experience pool & context/action risk estimator. Hits 69.9% avg success across 6 benchmarks (+22.2pp over JEPA-WM) with zero inference overhead.',
    detailZh: '直击自回归展开时的特征漂移失配，以漂移经验池 + 条件风险估计器开展恢复训练；零额外推理开销下六项任务平均规划成功率达 69.9%（超 JEPA-WM +22.2pp）。',
    urls: ['https://arxiv.org/abs/2612.22331']
  },
  {
    date: '2026-12-03',
    tag: 'Scaling Laws',
    tagZh: '缩放定律',
    title: 'LeVJEPA Scaling Laws (5.5M–1.01B, 170K hrs Video)',
    titleZh: 'LeVJEPA 缩放定律：首个系统化端到端视频 JEPA 预训练缩放规律',
    detail: 'Reducible loss scales as C^-0.176 (steeper than Chinchilla C^-0.154); optimal clips scale as N^0.49 vs N^1.19; test loss correlates with ImageNet-1K, SSv2, and LIBERO at |r| = 0.87–0.99.',
    detailZh: '覆盖 5.5M–1.01B 编码器与 17 万小时视频：可约损失按 C^-0.176 下降（陡于 Chinchilla 的 C^-0.154），最优数据按 N^0.49 增长，测试损失与三大下游任务高度相关（|r|=0.87–0.99）。',
    urls: ['https://arxiv.org/abs/2612.06223']
  }
];

export const archBlueprints = [
  {
    id: 'ijepa',
    name: 'I-JEPA',
    year: '2023',
    badgeEn: 'Image SSL Foundation',
    badgeZh: '图像自监督奠基',
    color: '#0284c7',
    xInputEn: 'Single Large Context Block (85–100% scale, target overlaps removed)',
    xInputZh: '单个大上下文块（尺度 0.85–1.0，移除目标重叠区）',
    yInputEn: 'Full Image → Gather 4 Target Blocks (15–20% scale each)',
    yInputZh: '完整图像编码 → 取出 4 个目标块（各 0.15–0.20 尺度）',
    zCondEn: 'Mask Token + 2D Target Block Position Embeddings',
    zCondZh: '可学习 Mask Token + 目标块二维位置编码',
    ctxEnc: 'ViT-H/14 (visible patches only)',
    tgtEnc: 'EMA ViT-H/14 + Stop-Gradient + LayerNorm',
    predictor: 'Narrow ViT (384-dim bottleneck)',
    lossFormula: 'L = (1/M) Σ ‖ g_φ(s_x, pos_i) − sg(s_y,i) ‖₂²',
    antiCollapseEn: 'EMA Target Encoder + Stop-Gradient + Predictor Asymmetry',
    antiCollapseZh: 'EMA 目标编码器 + 停止梯度 + 窄预测器非对称性',
    metricsEn: 'IN-1K Linear 79.3% (81.1% @448) · 16×A100 <72h (>10× faster than MAE) · 1% label: 66.9 vs 40.7 (pixel)',
    metricsZh: 'IN-1K 线性 79.3%（448 分辨率 81.1%）· 16×A100 <72h（比 MAE 快 10×+）· 1% 标签：66.9 vs 40.7（像素）',
    insightEn: 'Proved that predicting large semantic blocks in latent space eliminates hand-crafted image augmentations while dramatically beating pixel MAE in efficiency and semantic quality.',
    insightZh: '首次在主流视觉基准证明“表示空间 multi-block 预测”无需手工数据增广即可兼具高语义性与超高训练效率。',
    paperUrl: 'https://arxiv.org/abs/2301.08243',
    codeUrl: 'https://github.com/facebookresearch/ijepa'
  },
  {
    id: 'vjepa2',
    name: 'V-JEPA 2 / 2-AC & 2.1',
    year: '2025–2026',
    badgeEn: '1B–2B Video & Robot World Model',
    badgeZh: '十亿级视频与真机世界模型',
    color: '#0891b2',
    xInputEn: 'Stage 1: ~10% Visible Video Tubelets · Stage 2: History Frames z_{1:k}',
    xInputZh: '阶段一：约 10% 可见视频 Tubelet · 阶段二：历史帧特征 z_{1:k}',
    yInputEn: 'Stage 1: ~90% Masked Spatiotemporal Blocks · Stage 2: Next Frame z_{k+1}',
    yInputZh: '阶段一：约 90% 时空掩码块 · 阶段二：下一时刻观测表示 z_{k+1}',
    zCondEn: 'Stage 1: 3D Spatiotemporal Positions · Stage 2: 7-DoF Robot Action a_k + Proprioception s_k',
    zCondZh: '阶段一：三维时空位置 · 阶段二：7 自由度机械臂动作 a_k + 末端状态 s_k',
    ctxEnc: 'ViT-g (1B) / V-JEPA 2.1 ViT-G (2B, Deep Self-Supervision)',
    tgtEnc: 'Stage 1: EMA Target · Stage 2: Frozen Pretrained Encoder',
    predictor: '300M Block-Causal Transformer (24L, 1024d) + Teacher-Forcing & 2-Step Rollout',
    lossFormula: 'L = L_tf(L1) + L_rollout(L1)  |  Plan: argmin_a ‖ g_φ(a_{1:T}; s_k, z_k) − z_goal ‖₁',
    antiCollapseEn: 'EMA+SG (Stage 1) → Frozen Encoder (Stage 2) + Dense Loss (v2.1)',
    antiCollapseZh: '阶段一 EMA+SG → 阶段二冻结编码器 + 2.1 版稠密/深层自监督',
    metricsEn: '1M+ hrs VideoMix22M + <62h DROID · SSv2 77.3 · EK100 39.7→40.8 · IntPhys VoE 98% · Zero-Shot Franka Pick-and-Place (+20% in v2.1)',
    metricsZh: '超 100 万小时视频 + <62h DROID · SSv2 77.3 · EK100 39.7→40.8 · IntPhys 98% · 双实验室 Franka 真机零样本抓取（2.1 版再 +20%）',
    insightEn: 'Closed LeCun\'s Mode-2 loop on real hardware: observe 1M hours of passive video to build physical intuition, post-train on 62h unlabeled robot interaction, and plan zero-shot via CEM.',
    insightZh: '首次在真实机械臂跑通 Mode-2 闭环：海量无动作视频涌现物理直觉 + 极少量交互数据后训练动作预测器 + 目标图像 MPC 零样本规划。',
    paperUrl: 'https://arxiv.org/abs/2506.09985',
    codeUrl: 'https://github.com/facebookresearch/vjepa2'
  },
  {
    id: 'lejepa',
    name: 'LeJEPA + SIGReg',
    year: '2025–2026',
    badgeEn: 'Provable & Heuristic-Free',
    badgeZh: '可证明·去启发式目标函数',
    color: '#059669',
    xInputEn: 'Multi-View / Context Observations x (Any Backbone: ViT / ResNet / ConvNet)',
    xInputZh: '多视图 / 上下文观测 x（适配 60+ 任意骨干：ViT / ResNet / ConvNet）',
    yInputEn: 'Target Views y Encoded by the EXACT SAME Shared Encoder (No EMA!)',
    yInputZh: '目标视图 y 经同一共享编码器编码（彻底取消 EMA 与教师网络！）',
    zCondEn: 'View Alignment / Target Position (Minimal Conditioning)',
    zCondZh: '视图对齐 / 目标位置（无需复杂非对称调度）',
    ctxEnc: 'Shared Encoder f_θ (No Stop-Gradient)',
    tgtEnc: 'Same Shared Encoder f_θ (Identical Weights)',
    predictor: 'Lightweight Predictor / View Alignment Head',
    lossFormula: 'L = L_pred(s_x, s_y) + λ · SIGReg(Z),  SIGReg = E_u[ EP_1D(Z·u, N(0,1)) ]',
    antiCollapseEn: 'SIGReg: 256 Random 1D Projections + Epps-Pulley Characteristic-Function Gaussianity Test (1 Hyperparam λ)',
    antiCollapseZh: 'SIGReg：256 个随机一维投影 + Epps-Pulley 特征函数正态性检验（唯一超参 λ，线性复杂度）',
    metricsEn: 'IN-1K Linear 79% (ViT-H/14) · ~50 lines of code · Linear O(N) time/memory · Provably linearly identifiable (NeurIPS 2026)',
    metricsZh: 'IN-1K 线性 79%（ViT-H/14）· 核心仅 ~50 行代码 · 批大小线性复杂度 · NeurIPS 2026 证明高斯为唯一线性可辨识先验',
    insightEn: 'Derived from first principles: isotropic Gaussian minimizes worst-case downstream probing risk; Cramér–Wold 1D sketching makes high-D Gaussian regularization fast, stable, and loss-selectable.',
    insightZh: '从第一性原理推导“各向同性高斯”为最优嵌入先验，用超球 Cramér–Wold 草图投影终结了 EMA/SG 启发式调参时代，且训练损失可直接做无监督模型选择。',
    paperUrl: 'https://arxiv.org/abs/2511.08544',
    codeUrl: 'https://github.com/galilai-group/lejepa'
  },
  {
    id: 'vljepa',
    name: 'VL-JEPA',
    year: '2025',
    badgeEn: 'Non-Autoregressive VLM',
    badgeZh: '嵌入预测视觉-语言模型',
    color: '#7c3aed',
    xInputEn: 'Visual Stream / Image → Frozen V-JEPA 2 ViT-L (304M)',
    xInputZh: '视觉视频流 / 图像 → 冻结 V-JEPA 2 ViT-L（304M）',
    yInputEn: 'Target Text Answer → Trainable Y-Encoder (EmbeddingGemma-300M)',
    yInputZh: '目标文本答案 → 可训练 Y-Encoder（EmbeddingGemma-300M）',
    zCondEn: 'Natural-Language Query Tokens',
    zCondZh: '自然语言查询指令 Token',
    ctxEnc: 'Frozen V-JEPA 2 ViT-L (304M)',
    tgtEnc: 'Trainable EmbeddingGemma-300M (Y-Encoder)',
    predictor: 'Llama-3.2-1B Last 8 Layers (490M Trainable) + On-Demand Lightweight Y-Decoder',
    lossFormula: 'L = InfoNCE( g_φ(s_vis, query), s_text )  |  Decode ONLY when Δs_y > τ',
    antiCollapseEn: 'Contrastive InfoNCE in Joint Embedding Space',
    antiCollapseZh: '嵌入空间 InfoNCE 对比学习（防止可训练文本编码器坍塌）',
    metricsEn: '1.6B total (490M trainable) · 50% fewer trainable params than token-space VLM · ~2.85× fewer decodes via Selective Decoding',
    metricsZh: '总计 1.6B（可训练 490M）· 同数据下比 token VLM 少 50% 可训练参数且更强 · 选择性解码减少约 2.85× 解码次数',
    insightEn: 'Separates semantic prediction from surface phrasing: predicts continuous answer embeddings continuously and triggers the text decoder only when semantic state shifts.',
    insightZh: '将语义预测与表面措辞解耦：持续输出连续语义嵌入，仅在视频流语义发生显著跳变时才按需唤醒轻量解码器。',
    paperUrl: 'https://arxiv.org/abs/2512.10942',
    codeUrl: 'https://github.com/JosefAlbers/vl-jepa'
  },
  {
    id: 'lewm',
    name: 'LeWorldModel (LeWM)',
    year: '2026',
    badgeEn: '1-GPU End-to-End Pixel WM',
    badgeZh: '单卡像素端到端世界模型',
    color: '#d97706',
    xInputEn: 'Raw RGB Pixel Observation o_t (No Frozen Foundation Model Needed!)',
    xInputZh: '原始 RGB 像素观测 o_t（无需冻结外部基础模型！）',
    yInputEn: 'Next Pixel Observation o_{t+1} via Shared End-to-End Encoder',
    yInputZh: '下一帧像素观测 o_{t+1}，经同一端到端编码器编码',
    zCondEn: 'Action a_t injected via Zero-Init AdaLN',
    zCondZh: '动作 a_t（通过零初始化 AdaLN 注入预测器）',
    ctxEnc: 'Compact ViT Encoder (~15M total model, trained end-to-end)',
    tgtEnc: 'Shared Same Encoder (No EMA, No Stop-Gradient)',
    predictor: 'Causal Latent Dynamics Transformer + CEM Planner',
    lossFormula: 'L = ‖ g_φ(s_t, a_t) − s_{t+1} ‖² + λ · SIGReg(S)   (Only 2 terms, 1 hyperparam!)',
    antiCollapseEn: 'SIGReg Alone (Cuts Tunable Loss Hyperparams from 6 in PLDM to 1)',
    antiCollapseZh: '纯 SIGReg 正则（将 PLDM 的 6 个损失超参锐减为 1 个）',
    metricsEn: '~15M params · Trains in hours on 1 GPU · Up to 48× faster planning than DINO-WM · Built on stable-worldmodel',
    metricsZh: '仅约 15M 参数 · 单张 GPU 数小时从像素端到端训练 · 规划速度最高比 DINO-WM 快 48 倍 · 4.7k+ GitHub Stars',
    insightEn: 'Solved DINO-WM\'s slow planning, PLDM\'s 6-hyperparameter fragility, and V-JEPA 2-AC\'s frozen encoder simultaneously — making world-model research accessible on a single GPU.',
    insightZh: '同时攻克 DINO-WM 规划慢、PLDM 调参难、V-JEPA 2-AC 非端到端三大痛点，让世界模型研究回归单卡极简优雅。',
    paperUrl: 'https://arxiv.org/abs/2603.19312',
    codeUrl: 'https://github.com/lucas-maes/le-wm'
  },
  {
    id: 'hjepa',
    name: 'H-JEPA (Hierarchical)',
    year: '2026',
    badgeEn: 'AMI Labs Multi-Timescale WM',
    badgeZh: 'AMI Labs 分层长程世界模型',
    color: '#e11d48',
    xInputEn: 'Level 1: Raw Pixels (64×64) · Level 2/3: Lower-Level Latent State Windows',
    xInputZh: '第 1 层：原始像素 · 第 2/3 层：下层潜状态时间窗口',
    yInputEn: 'Multi-Horizon Future Latent States at Each Level\'s Own Timescale',
    yInputZh: '各层在自身时间尺度与潜空间中的远期未来状态',
    zCondEn: 'Level 1: Primitive Actions · Level 2/3: Compressed Macro-Actions + Top-Down Subgoals',
    zCondZh: '底层：原始动作 · 高层：压缩宏动作 + 自顶向下子目标',
    ctxEnc: 'ViT-Tiny (L1) + 2-Layer Latent MLPs (L2, L3)',
    tgtEnc: 'Shared Level-Wise Encoders + SIGReg Regularization',
    predictor: 'Stacked Action-Conditioned Causal Transformers (Top-Down Subgoal Rollout)',
    lossFormula: 'L = Σ_ℓ [ L_pred^(ℓ)(s_t^(ℓ), a_t^(ℓ) → s_{t+Δ_ℓ}^(ℓ)) + λ · SIGReg(S^(ℓ)) ]',
    antiCollapseEn: 'Per-Level SIGReg (+ Inverse Dynamics Loss on DROID)',
    antiCollapseZh: '逐层 SIGReg 正则（DROID 真实数据辅以逆动力学损失防慢特征坍塌）',
    metricsEn: 'Visual AntMaze: 18.0% → 73.3% (3-level, lower planner FLOPs) · FourRoom Distractors: 40.7% → 96.0% · 93 MIT Checkpoints on HF',
    metricsZh: 'Visual AntMaze 成功率 18.0% → 73.3%（规划算力更低）· FourRoom 干扰项 40.7% → 96.0% · Hugging Face 开源 93 个 MIT 权重',
    insightEn: 'AMI Labs\' first public deliverable proves hierarchizing BOTH time and latent representation overcomes flat rollout error explosion — with WARP-JEPA accelerating its planning 9.6–18.8× further.',
    insightZh: 'AMI Labs 首个公开技术成果，验证“时间尺度 + 表示空间双分层”可破解长程规划误差爆炸；配合 WARP-JEPA 可进一步提速 9.6–18.8×。',
    paperUrl: 'https://arxiv.org/abs/2610.06805',
    codeUrl: 'https://github.com/kevinghst/H-JEPA'
  }
];

export const paradigmMatrix = [
  {
    dimEn: 'Prediction / Comparison Space',
    dimZh: '预测 / 比较空间',
    jepa: 'Latent representation space',
    jepaZh: '学到的表示空间（预测）',
    mae: 'Input space (pixels / patches)',
    maeZh: '输入空间（像素重建）',
    dino: 'Embedding / prototype space (invariance)',
    dinoZh: '嵌入 / 原型分布空间（对齐）',
    clip: 'Cross-modal global embedding',
    clipZh: '图文全局对齐嵌入',
    llm: 'Discrete token vocabulary',
    llmZh: '离散词表（逐 token）',
    genWm: 'Pixel / video latent frames',
    genWmZh: '视频像素 / VAE 潜帧',
    rlWm: 'Latent + reward / value / recon',
    rlWmZh: '潜状态 + 奖励/价值/重建'
  },
  {
    dimEn: 'Hand-Crafted Augmentations',
    dimZh: '是否需手工增广',
    jepa: 'No (masking / time / actions)',
    jepaZh: '否（掩码 / 时间 / 动作）',
    mae: 'No',
    maeZh: '否',
    dino: 'Yes (multi-crop, color jitter)',
    dinoZh: '是（多裁剪、颜色抖动等）',
    clip: 'Paired data + image augs',
    clipZh: '依赖图文对 + 图像增广',
    llm: 'No',
    llmZh: '否',
    genWm: 'No',
    genWmZh: '否',
    rlWm: 'Usually No',
    rlWmZh: '一般否'
  },
  {
    dimEn: 'Negative Samples Required',
    dimZh: '是否需负样本',
    jepa: 'No (except cross-modal VL-JEPA)',
    jepaZh: '否（跨模态 VL-JEPA 等例外）',
    mae: 'No',
    maeZh: '否',
    dino: 'No',
    dinoZh: '否',
    clip: 'Yes (large batch InfoNCE)',
    clipZh: '是（大批量对比）',
    llm: 'No',
    llmZh: '否',
    genWm: 'No',
    genWmZh: '否',
    rlWm: 'No',
    rlWmZh: '否'
  },
  {
    dimEn: 'Anti-Collapse Mechanism',
    dimZh: '防坍塌方式',
    jepa: 'EMA+SG / VICReg / SIGReg / Frozen',
    jepaZh: 'EMA+SG、VICReg、SIGReg、冻结教师',
    mae: 'Reconstruction naturally avoids it',
    maeZh: '像素重建天然防坍塌',
    dino: 'EMA + centering / sharpening',
    dinoZh: 'EMA 教师 + 中心化/锐化',
    clip: 'Contrastive repulsion',
    clipZh: '负样本排斥',
    llm: 'Cross-entropy next token',
    llmZh: '词表交叉熵天然防坍塌',
    genWm: 'Denoising / pixel loss',
    genWmZh: '重建 / 去噪天然防坍塌',
    rlWm: 'Reward / value / reconstruction',
    rlWmZh: '奖励 / 价值 / 重建信号'
  },
  {
    dimEn: 'Unpredictable Detail Overhead',
    dimZh: '无关细节建模代价',
    jepa: 'Low — target encoder discards noise',
    jepaZh: '极低 — 目标编码器可主动丢弃噪声',
    mae: 'High — reconstructs every texture',
    maeZh: '高 — 必须复原每个像素与纹理',
    dino: 'Discarded via augmentations',
    dinoZh: '由手工增广隐式抹除',
    clip: 'Captioned semantics only',
    clipZh: '仅保留文本描述到的语义',
    llm: 'Medium–High (surface phrasing)',
    llmZh: '中高（需建模同义表面措辞）',
    genWm: 'Very High (every pixel/frame)',
    genWmZh: '极高（生成每帧像素代价大）',
    rlWm: 'Task-reward dependent',
    rlWmZh: '取决于奖励或是否重建'
  },
  {
    dimEn: 'Zero-Shot Planning Readiness',
    dimZh: '零样本规划能力',
    jepa: 'High (Goal energy + MPC/CEM/H-JEPA)',
    jepaZh: '强（目标能量 + MPC/CEM/分层规划）',
    mae: 'Weak',
    maeZh: '弱',
    dino: 'Needs separate dynamics (DINO-WM)',
    dinoZh: '弱（需外挂动力学预测器）',
    clip: 'Weak',
    clipZh: '弱',
    llm: 'Indirect via text CoT',
    llmZh: '通过语言推理间接规划',
    genWm: 'Possible but very slow rollouts',
    genWmZh: '可规划但视频展开极慢',
    rlWm: 'Strong when task reward exists',
    rlWmZh: '强，但高度依赖任务奖励'
  }
];

export const recommendations = [
  {
    id: 'video-physics',
    label: { en: 'Video Understanding & Physics', zh: '视频理解与物理推理' },
    pick: { en: 'V-JEPA 2 / V-JEPA 2.1 (ViT-g / ViT-G)', zh: 'V-JEPA 2 / V-JEPA 2.1（ViT-g / ViT-G）' },
    why: {
      en: 'Frozen backbone simultaneously excels at motion (SSv2 77.3), action anticipation (EK100 40.8), dense depth (NYUv2 RMSE 0.307), and zero-shot intuitive physics (IntPhys 98%). One-line Hugging Face & PyTorch Hub loading.',
      zh: '冻结骨干同时擅长运动理解（SSv2 77.3）、动作预期（EK100 40.8）、稠密深度（NYUv2 0.307）与零样本直觉物理（IntPhys 98%），支持 Hugging Face 与 PyTorch Hub 一行加载。'
    },
    caution: {
      en: 'Always evaluate frozen features with an Attentive Probe (+16–17 pts over mean pooling). Use V-JEPA 2.1 when dense spatial grounding matters.',
      zh: '冻结评测务必使用 Attentive Probe（比平均池化高 16–17 分）；需要精细空间/稠密特征时优先选 V-JEPA 2.1。'
    },
    links: [
      { label: 'facebookresearch/vjepa2', url: 'https://github.com/facebookresearch/vjepa2' },
      { label: 'HF Docs', url: 'https://huggingface.co/docs/transformers/model_doc/vjepa2' }
    ]
  },
  {
    id: 'single-gpu-wm',
    label: { en: '1-GPU End-to-End World Model', zh: '单卡端到端世界模型' },
    pick: { en: 'LeWorldModel (LeWM) + stable-worldmodel + EB-JEPA', zh: 'LeWorldModel (LeWM) + stable-worldmodel + EB-JEPA' },
    why: {
      en: 'Trains from raw pixels in hours on a single GPU (~15M params) with only 2 loss terms (next-embedding prediction + SIGReg) and 1 hyperparameter, planning up to 48× faster than DINO-WM.',
      zh: '约 15M 参数，单张 GPU 数小时从像素端到端训练；仅“预测 + SIGReg”两项损失与 1 个超参，规划最高比 DINO-WM 快 48 倍。'
    },
    caution: {
      en: 'On low-intrinsic-dimension environments (e.g. Two-Room) or DROID real video, monitor encoder effective rank (not just projector output — see SADL) and consider adding an inverse-dynamics loss.',
      zh: '在低内在维度环境或 DROID 真实机器人视频上需监控编码器自身有效秩（警惕 SADL 指出的 BN 投影头掩盖效应），必要时加逆动力学项。'
    },
    links: [
      { label: 'lucas-maes/le-wm', url: 'https://github.com/lucas-maes/le-wm' },
      { label: 'stable-worldmodel', url: 'https://github.com/galilai-group/stable-worldmodel' },
      { label: 'facebookresearch/eb_jepa', url: 'https://github.com/facebookresearch/eb_jepa' }
    ]
  },
  {
    id: 'long-horizon-robot',
    label: { en: 'Long-Horizon Robot Planning', zh: '长程机器人与具身规划' },
    pick: { en: 'H-JEPA + WARP-JEPA / Drift-JEPA / V-JEPA 2-AC', zh: 'H-JEPA + WARP-JEPA / Drift-JEPA / V-JEPA 2-AC' },
    why: {
      en: 'Flat rollouts degrade sharply past ~25 steps. H-JEPA lifts Visual AntMaze from 18% to 73.3% via multi-timescale subgoals; WARP-JEPA speeds up H-JEPA planning 9.6–18.8×; Drift-JEPA adds +22.2pp via drift-recovery training.',
      zh: '扁平单层展开在 25 步后误差急剧累积。H-JEPA 用多层子目标把 Visual AntMaze 从 18% 提到 73.3%；WARP-JEPA 提速 9.6–18.8×；Drift-JEPA 通过漂移恢复训练再提 +22.2pp。'
    },
    caution: {
      en: 'Real-robot deployment still relies heavily on visual goals or VLM subgoal guidance (ThinkJEPA / VLA-JEPA). Beware simulation saturation (JEPA-WMs).',
      zh: '真机部署仍偏重视觉目标或需 VLM 语义引导（ThinkJEPA / VLA-JEPA），且仿真环境容易出现“大模型收益饱和”假象。'
    },
    links: [
      { label: 'kevinghst/H-JEPA', url: 'https://github.com/kevinghst/H-JEPA' },
      { label: 'hideinsewer/WARP-JEPA', url: 'https://github.com/hideinsewer/WARP-JEPA' },
      { label: 'Drift-JEPA Paper', url: 'https://arxiv.org/abs/2612.22331' }
    ]
  },
  {
    id: 'new-modality',
    label: { en: 'New / Noisy Domain (Medical, Audio, Science)', zh: '新模态 / 高噪领域（医疗·音频·科学）' },
    pick: { en: 'LeJEPA (SIGReg) + Domain Masking (Brain/Echo/Wav/AnySat)', zh: 'LeJEPA（SIGReg）+ 领域掩码（Brain/Echo/Wav/AnySat）' },
    why: {
      en: 'No hand-crafted augmentations needed; latent prediction discards speckle noise (ultrasound/SAR), measurement dropouts (single-cell), and phase artifacts (raw audio). SIGReg removes EMA tuning.',
      zh: '无需手工设计增广；表示空间预测天然忽略超声/SAR 散斑、单细胞缺失伪影与原始波形相位噪声，SIGReg 进一步消除了 EMA 调参负担。'
    },
    caution: {
      en: 'Mask geometry is decisive ("JEPA learns what the mask leaves unrecoverable"). Always verify non-collapse via per-dim std, effective rank, and LiDAR.',
      zh: '掩码几何决定学到的语义（块状/时空连续掩码远胜零散掩码）；务必同时监控逐维标准差、有效秩与 LiDAR 指标。'
    },
    links: [
      { label: 'galilai-group/lejepa', url: 'https://github.com/galilai-group/lejepa' },
      { label: 'EchoJEPA', url: 'https://github.com/bowang-lab/EchoJEPA' },
      { label: 'AnySat', url: 'https://github.com/gastruc/AnySat' }
    ]
  },
  {
    id: 'language-vlm',
    label: { en: 'Language, Latent Reasoning & VLM', zh: '语言模型、潜推理与多模态' },
    pick: { en: 'VL-JEPA · LLM-JEPA · StepJEPA', zh: 'VL-JEPA · LLM-JEPA · StepJEPA' },
    why: {
      en: 'VL-JEPA cuts trainable VLM params 50% & decodes 2.85× less on video streams; LLM-JEPA improves code/math fine-tuning resistance to overfitting; StepJEPA beats explicit CoT by +25pp at 1B on multi-hop graphs.',
      zh: 'VL-JEPA 节省 50% 可训练参数且视频流解码减少 2.85×；LLM-JEPA 增强微调抗过拟合；StepJEPA 在多步算术图上 1B 规模超显式 CoT +25.0pp。'
    },
    caution: {
      en: 'For open-ended creative generation, pair JEPA representations with a generative decoder rather than abandoning autoregressive decoding altogether.',
      zh: '开放式长文本生成仍需轻量或成熟生成解码器配合，推荐采用“JEPA 潜预测/潜推理 + 按需解码”混合路线。'
    },
    links: [
      { label: 'galilai-group/llm-jepa', url: 'https://github.com/galilai-group/llm-jepa' },
      { label: 'VL-JEPA Paper', url: 'https://arxiv.org/abs/2512.10942' },
      { label: 'StepJEPA Paper', url: 'https://arxiv.org/abs/2611.40377' }
    ]
  }
];

export const openProblems = [
  {
    id: 'theory',
    titleEn: '01 · From Non-Collapse to True Causal Worlds',
    titleZh: '01 · 从“为何不坍塌”走向“学到真实因果世界”',
    descEn: 'LeJEPA & Klindt et al. (NeurIPS 2026) proved linear identifiability under stationary additive-noise transitions, while Beyond Gaussian Worlds & SADL ask how latent geometry should adapt to non-Gaussian, interventional worlds.',
    descZh: 'NeurIPS 2026 已证明平稳加性噪声世界下 LeJEPA 的线性可辨识性，但非高斯几何（Beyond Gaussian Worlds）、初始化共享分量（SADL）与真实因果干预恢复仍是前沿难题。'
  },
  {
    id: 'long-horizon',
    titleEn: '02 · Long-Horizon Rollout Drift & Fast Planning',
    titleZh: '02 · 长程展开误差累积与实时规划',
    descEn: 'Flat rollouts collapse past ~25 steps (Short Hops, Long Plans). Late-2026 attacks from four angles: hierarchy (H-JEPA), amortized proposers (WARP-JEPA, 18.8× faster), drift recovery (Drift-JEPA, +22.2pp), and search-free inverse maps (INTACT, 300× lower latency).',
    descZh: '扁平展开超 25 步即严重退化。2026 下半年正从四路突围：分层子目标（H-JEPA）、摊销提议（WARP-JEPA）、漂移恢复（Drift-JEPA）与免搜索逆映射（INTACT）。'
  },
  {
    id: 'language-reasoning',
    titleEn: '03 · Scaling Latent Reasoning Beyond Narrow Views',
    titleZh: '03 · 超越双视图依赖的通用语言潜推理',
    descEn: 'LLM-JEPA, VL-JEPA, DLLM-JEPA, JEPA-Reasoner, and StepJEPA prove latent prediction works on text and reasoning graphs, but scaling to trillion-token pretraining and open-ended agentic workflows remains wide open.',
    descZh: 'LLM-JEPA、VL-JEPA 与 StepJEPA 已验证潜空间推理潜力，但如何在万亿 token 通用预训练与开放式多步工具调用中系统超越自回归范式仍待检验。'
  },
  {
    id: 'scaling-laws',
    titleEn: '04 · Universal JEPA Scaling Laws & Eval Standards',
    titleZh: '04 · 统一缩放律与防捷径评测体系',
    descEn: 'RoboJEPA (8B predictor power law) and LeVJEPA (C^-0.176, N^0.49 clips) delivered the first empirical scaling laws; meanwhile simulation saturation (JEPA-WMs) demands standardized real-world physical & planning benchmarks.',
    descZh: 'RoboJEPA 与 LeVJEPA 首次给出 JEPA 经验缩放律，但“仿真饱和、真实受益于规模”的现象要求社区建立统一的物理因果与长程规划基准。'
  },
  {
    id: 'generative-bridge',
    titleEn: '05 · Pragmatic Synergy with Generative Models',
    titleZh: '05 · 与生成式模型的务实融合',
    descEn: 'Var-JEPA bridges predictive & variational generative SSL; V-JEPA 2 surprise won PhysicsIQ as a video-generation reward; D-JEPA & LeWAM fuse latent prediction with diffusion/flow matching for pixels and continuous actions.',
    descZh: '从早期“非生成对立”走向务实协同：Var-JEPA 统一变分视角，V-JEPA 2 为视频生成提供物理奖励，LeWAM/D-JEPA 将潜预测与流匹配/扩散结合。'
  },
  {
    id: 'industry-ami',
    titleEn: '06 · Dual-Center Industry Ecosystem (Meta FAIR × AMI Labs)',
    titleZh: '06 · Meta FAIR 与 AMI Labs 双中心产业格局',
    descEn: 'Meta FAIR pushes billion-scale video & multi-embodiment robotics (V-JEPA 2.1, RoboJEPA, MJEPA), while Yann LeCun\'s AMI Labs ($1.03B seed) drives provable, hierarchical world models (H-JEPA) toward real-world deployment.',
    descZh: 'Meta FAIR 主攻十亿级视频与多本体机器人缩放（V-JEPA 2.1/RoboJEPA），LeCun 创立的 AMI Labs（10.3 亿美元种子轮）则沿可证明与分层世界模型路线加速产业落地。'
  }
];

export const paperDeepDives = [
  {
    id: 'lecun-2022',
    year: '2022-06',
    titleEn: 'Yann LeCun (2022): A Path Towards AMI & JEPA Manifesto',
    titleZh: 'LeCun 2022 立场论文精读：AMI 六模块架构与 JEPA 源头',
    venue: 'OpenReview v0.9.2 (62 pp.)',
    figureCount: 7,
    previewImg: 'docs/papers/figures/lecun2022/fig12_jepa_original.png',
    docPath: 'docs/papers/lecun-2022-ami-jepa.md',
    paperUrl: 'https://openreview.net/forum?id=BZ5a1r-kVsf',
    summaryEn: '7 original figures extracted from LeCun\'s PDF: 6-module AMI architecture (Fig. 2), Mode-2 MPC (Fig. 4), Collapse taxonomy (Fig. 10), JEPA & 4 non-contrastive criteria (Fig. 12–13), and H-JEPA planning (Fig. 15–16).',
    summaryZh: '从 62 页原始 PDF 精准截取 7 张经典原图：六模块 AMI 认知架构、Mode-2 规划、四类架构坍塌对比、JEPA 蓝图、非对比四准则与 H-JEPA 分层规划。'
  },
  {
    id: 'i-jepa-2023',
    year: '2023-01',
    titleEn: 'I-JEPA: First Image JEPA & Multi-Block Masking',
    titleZh: 'I-JEPA 精读：首个图像 JEPA 与 Multi-Block 掩码消融',
    venue: 'CVPR 2023 · Meta FAIR',
    figureCount: 3,
    previewImg: 'docs/papers/figures/ijepa/fig03_ijepa_arch.png',
    docPath: 'docs/papers/i-jepa-2023.md',
    paperUrl: 'https://arxiv.org/abs/2301.08243',
    summaryEn: '3 original arXiv figures: full architecture (Fig. 3), multi-block masking (Fig. 4), and RCDM predictor visualizations (Fig. 6), plus 66.9 vs 40.7 latent-vs-pixel ablations.',
    summaryZh: '收录 3 张原论文高清图：完整架构、Multi-Block 采样示例与 RCDM 语义预测可视化，深度剖析表示空间 vs 像素空间 26.2pp 差距来源。'
  },
  {
    id: 'v-jepa-2-2025',
    year: '2025-06',
    titleEn: 'V-JEPA 2 & 2-AC: 1M-Hour Video to Zero-Shot Robot MPC',
    titleZh: 'V-JEPA 2 & 2-AC 精读：百万小时视频到真机零样本规划',
    venue: 'arXiv:2506.09985 · Meta FAIR',
    figureCount: 4,
    previewImg: 'docs/papers/figures/vjepa2/fig01_overview.png',
    docPath: 'docs/papers/v-jepa-2-2025.md',
    paperUrl: 'https://arxiv.org/abs/2506.09985',
    summaryEn: '4 original figures: two-stage overview, 300M block-causal action predictor, CEM/MPC planning loop, and real Franka robot zero-shot pick-and-place rollouts.',
    summaryZh: '收录 4 张原论文图：两阶段预训练-后训练总览、300M 块因果动作预测器、MPC 规划闭环与双实验室 Franka 机械臂真机零样本抓取实拍。'
  },
  {
    id: 'lejepa-2025',
    year: '2025-11',
    titleEn: 'LeJEPA & SIGReg: Provable Heuristic-Free JEPA',
    titleZh: 'LeJEPA & SIGReg 精读：单超参可证明去启发式目标',
    venue: 'arXiv:2511.08544 · Balestriero & LeCun',
    figureCount: 4,
    previewImg: 'docs/papers/figures/lejepa/fig10_loss_selection_vit.png',
    docPath: 'docs/papers/lejepa-sigreg-2025.md',
    paperUrl: 'https://arxiv.org/abs/2511.08544',
    summaryEn: '4 original figures: isotropic Gaussian SIGReg sketching (Fig. 2), unsupervised loss-vs-probe model selection plane (Fig. 10), emergent object segmentation (Fig. 13), and NeurIPS 2026 identifiability.',
    summaryZh: '收录 4 张原论文图：各向同性高斯草图正则机理、训练损失与下游精度强相关热力图、末层涌现物体分割，串联 NeurIPS 2026 线性可辨识证明。'
  },
  {
    id: 'vl-jepa-2025',
    year: '2025-12',
    titleEn: 'VL-JEPA: Continuous Text-Embedding Prediction VLM',
    titleZh: 'VL-JEPA 精读：预测文本嵌入的非自回归视觉-语言模型',
    venue: 'arXiv:2512.10942 · Meta FAIR / HKUST',
    figureCount: 3,
    previewImg: 'docs/papers/figures/vljepa/fig02_vljepa_arch.png',
    docPath: 'docs/papers/vl-jepa-2025.md',
    paperUrl: 'https://arxiv.org/abs/2512.10942',
    summaryEn: 'All 3 core figures: VL-JEPA vs token-space VLM architecture (Fig. 2), strictly aligned fair comparison (-50% trainable params, Fig. 3), and 2.85× selective decoding curve (Fig. 4).',
    summaryZh: '收录全部 3 张核心原图：与传统 VLM 架构对照、严格受控少 50% 可训练参数对比、流式视频减少 2.85× 解码次数的选择性解码评估。'
  },
  {
    id: 'hjepa-lewm-2026',
    year: '2026-03 / 10',
    titleEn: '2026 Frontier Double-Feature: LeWorldModel & AMI Labs H-JEPA',
    titleZh: '2026 双雄精读：单卡像素 LeWM 与 AMI Labs 分层 H-JEPA',
    venue: 'arXiv:2603.19312 & 2610.06805',
    figureCount: 8,
    previewImg: 'docs/papers/figures/hjepa/fig01_hjepa_teaser.png',
    docPath: 'docs/papers/h-jepa-lewm-2026.md',
    paperUrl: 'https://arxiv.org/abs/2610.06805',
    summaryEn: '8 original figures across both papers: LeWM 2-loss pipeline, WM taxonomy, 48× faster CEM planning & Cube rollout; H-JEPA 3-level AntMaze (18%→73.3%), depth probes, cost heatmaps & DROID IDM.',
    summaryZh: '联读 8 张原论文高清图：LeWM 极简双损失管线与 Cube 想象展开；H-JEPA 三层自顶向下子目标规划（18%→73.3%）、跨层抽象探测、代价热力图与 DROID 逆动力学避坑。'
  }
];
