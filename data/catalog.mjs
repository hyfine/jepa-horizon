import { readFileSync } from 'node:fs';

function loadJson(rel) {
  return JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8'));
}

export const asOf = '2026-12-22';
export const repoUrl = 'https://github.com/hyfine/jepa-horizon';
export const pagesUrl = 'https://hyfine.github.io/jepa-horizon/';

export const papers = loadJson('./papers.json');
export const repos = loadJson('./repos.json');
export const timeline = loadJson('./timeline.json');
const resources = loadJson('./resources.json');

export const families = resources.families;
export const designSpace = resources.designSpace;
export const models = resources.models;
export const benchmarks = resources.benchmarks;
export const learning = resources.learning;
export const glossary = resources.glossary;

export const lineages = [
  {
    id: 'meta-fair',
    nameEn: 'Meta FAIR Mainline',
    nameZh: 'Meta FAIR 主线',
    color: '#0891b2',
    focusEn: 'Large-scale visual & video pretraining, real-robot world models, and open-weight releases (I-JEPA, V-JEPA 1/2/2.1, VL-JEPA, EB-JEPA, RoboJEPA, MJEPA).',
    focusZh: '大规模视觉/视频预训练、真实机器人世界模型与开源权重（I-JEPA、V-JEPA 1/2/2.1、VL-JEPA、EB-JEPA、RoboJEPA、MJEPA）。'
  },
  {
    id: 'lecun-school',
    nameEn: 'LeCun / Balestriero School (NYU · Brown · AMI Labs)',
    nameZh: 'LeCun/Balestriero 学派（NYU·Brown·AMI Labs）',
    color: '#7c3aed',
    focusEn: 'Theory-driven, heuristic-free objectives and lightweight end-to-end world models (LeJEPA/SIGReg, LLM-JEPA, PLDM, LeWM, Causal-JEPA, H-JEPA, Identifiability theory).',
    focusZh: '理论驱动、去启发式目标函数与轻量端到端世界模型（LeJEPA/SIGReg、LLM-JEPA、PLDM、LeWM、Causal-JEPA、H-JEPA、可辨识性理论）。'
  },
  {
    id: 'apple-mlr',
    nameEn: 'Apple MLR',
    nameZh: 'Apple MLR',
    color: '#059669',
    focusEn: 'Implicit bias theory, label-free probing metrics (LiDAR), frozen-teacher video SSL (SALT), and text-conditioned JEPA (TC-JEPA).',
    focusZh: '隐式偏置理论、无标签探测指标（LiDAR）、冻结教师视频自监督（SALT）与文本条件 JEPA（TC-JEPA）。'
  },
  {
    id: 'community',
    nameEn: 'Global Academic & Industry Community',
    nameZh: '学术/产业社区',
    color: '#d97706',
    focusEn: 'Rapid cross-domain expansion across robotics, language reasoning, medical imaging, genomics, Earth observation, 3D/LiDAR, graphs, audio, wireless 6G, and physics.',
    focusZh: '向机器人、语言推理、医学影像、基因组学、遥感、3D/激光雷达、图分子、音频、6G 无线与科学计算的全面扩散。'
  }
];

export const stages = [
  { id: 'prehistory', labelEn: 'Stage 0 · Precursors (1993–2021)', labelZh: '前史（1993–2021）', color: '#64748b' },
  { id: 'vision-2022', labelEn: 'Stage 1 · Vision (2022)', labelZh: '理念提出（2022）', color: '#7c3aed' },
  { id: 'vision-2023', labelEn: 'Stage 2 · Image Foundations (2023)', labelZh: '视觉奠基（2023）', color: '#0284c7' },
  { id: 'video-2024', labelEn: 'Stage 3 · Video & Generalization (2024)', labelZh: '视频化与泛化（2024）', color: '#0891b2' },
  { id: 'scale-wm-2025', labelEn: 'Stage 4 · Scaling & World Models (2025)', labelZh: '规模化与世界模型（2025）', color: '#059669' },
  { id: 'end2end-2026', labelEn: 'Stage 5 · Heuristic-Free, End-to-End & Industry (2026)', labelZh: '去启发式·端到端·产业化（2026）', color: '#d97706' }
];

export const mustReadTop10 = [
  {
    rank: 1,
    paperId: 'P014',
    whyEn: 'The genesis of JEPA: 6-module AMI cognitive architecture, H-JEPA vision, and the four "abandon" theses.',
    whyZh: 'JEPA 的源头：AMI 六模块认知架构、JEPA/H-JEPA 与“四个放弃”主张。'
  },
  {
    rank: 2,
    paperId: 'P017',
    whyEn: 'First working image JEPA: multi-block masking proves latent prediction replaces hand-crafted augmentations at >10× MAE efficiency.',
    whyZh: '首个可用的图像 JEPA：multi-block 掩码，证明表示空间预测可替代手工增广且算力效率超 MAE 十倍以上。'
  },
  {
    rank: 3,
    paperId: 'P027',
    whyEn: 'Pure feature prediction on video (90% spatiotemporal masking + L1): lays down the V-JEPA recipe and attentive probe standard.',
    whyZh: '纯特征预测的视频自监督（~90% 时空掩码 + L1），奠定 V-JEPA 系列配方与 attentive probe 评测协议。'
  },
  {
    rank: 4,
    paperId: 'P028',
    whyEn: 'Reframes JEPA as an Image World Model: conditioning, task difficulty, and predictor capacity smoothly dial invariance vs equivariance.',
    whyZh: '把 JEPA 解释为“世界模型”：揭示条件化、预测难度、预测器容量三要素如何控制表示的不变性与等变性。'
  },
  {
    rank: 5,
    paperId: 'P062',
    whyEn: '1M+ hours of video (ViT-g 1B) + <62h unlabeled DROID robot video -> zero-shot real-robot pick-and-place via latent MPC/CEM.',
    whyZh: '超 100 万小时视频 + 不足 62 小时无标注机器人数据，在两实验室真实机械臂上实现零样本 MPC 规划。'
  },
  {
    rank: 6,
    paperId: 'P078',
    whyEn: 'SIGReg (Sketched Isotropic Gaussian Regularization): provable, 1-hyperparameter, linear-time, heuristic-free JEPA in ~50 lines.',
    whyZh: 'SIGReg：去掉 EMA/stop-gradient 等启发式，以单超参线性复杂度实现可证明的 JEPA 训练目标。'
  },
  {
    rank: 7,
    paperId: 'P068',
    whyEn: 'First step bringing JEPA into LLM training via dual views (Text <-> Code) and tied-weight [PRED] tokens.',
    whyZh: 'JEPA 进入大语言模型训练的第一步：通过 Text/Code 双视图与权重共享的 [PRED] token 提升泛化并抗过拟合。'
  },
  {
    rank: 8,
    paperId: 'P084',
    whyEn: 'Vision-language model predicting continuous text embeddings instead of autoregressive tokens: 50% fewer trainable params & 2.85× fewer decodes.',
    whyZh: '预测文本嵌入而非逐 token 生成的视觉-语言模型，可训练参数少 50% 且支持约 2.85× 更少解码次数的选择性解码。'
  },
  {
    rank: 9,
    paperId: 'P108',
    whyEn: 'First stable end-to-end JEPA world model from raw pixels (15M params, 1 GPU, 2 losses: prediction + SIGReg), up to 48× faster planning.',
    whyZh: '首个从原始像素端到端稳定训练的 JEPA 世界模型（15M 参数、单 GPU、仅两项损失），规划最高提速 48 倍。'
  },
  {
    rank: 10,
    paperId: 'P137',
    whyEn: 'AMI Labs\' first open release realizing LeCun\'s H-JEPA: multi-timescale top-down subgoal planning lifts Visual AntMaze from 18% to 73.3%.',
    whyZh: 'AMI Labs 首个公开成果：端到端分层世界模型与自顶向下子目标规划，Visual AntMaze 成功率从 18% 跃升至 73.3%。'
  }
];

export const namingConflicts = [
  {
    acronym: 'C-JEPA',
    meaningsEn: [
      'Contrastive-JEPA: adds VICReg regularization to I-JEPA (Mo & Tong, NeurIPS 2024, arXiv:2410.19560)',
      'Causal-JEPA: object-level latent masking world model (Nam et al., ICML 2026, arXiv:2602.11389, galilai-group/cjepa)'
    ],
    meaningsZh: [
      'Contrastive-JEPA：将 VICReg 正则引入 I-JEPA（Mo & Tong，NeurIPS 2024，arXiv:2410.19560）',
      'Causal-JEPA：对象级潜变量掩码关系世界模型（Nam et al.，ICML 2026，arXiv:2602.11389，galilai-group/cjepa）'
    ]
  },
  {
    acronym: 'S-JEPA',
    meaningsEn: [
      'Signal-JEPA: dynamic spatial attention for cross-dataset EEG transfer (Guetschel et al., 2024, arXiv:2403.11772)',
      'Skeletal S-JEPA: 2D->3D skeletal action recognition (Abdelfattah et al., ECCV 2024)',
      'Stochastic-Latent S-JEPA: probabilistic latent variable z generalization (Giakoumoglou et al., WACV 2027, arXiv:2611.09302)'
    ],
    meaningsZh: [
      'Signal-JEPA：面向脑电 EEG 的动态空间注意力跨数据集迁移（2024，arXiv:2403.11772）',
      '骨架 S-JEPA：3D 骨架动作识别（ECCV 2024）',
      '随机潜变量 S-JEPA：把条件变量 z 实现为概率潜变量（WACV 2027，arXiv:2611.09302）'
    ]
  },
  {
    acronym: 'T-JEPA',
    meaningsEn: [
      'Trajectory T-JEPA: trajectory similarity computation (Li et al., 2024, arXiv:2406.12913)',
      'Tabular T-JEPA: augmentation-free SSL for tabular data (Thimonier et al., ICLR 2025, arXiv:2410.05016)'
    ],
    meaningsZh: [
      '轨迹 T-JEPA：时空轨迹相似度计算（2024，arXiv:2406.12913）',
      '表格 T-JEPA：无增广表格数据自监督（ICLR 2025，arXiv:2410.05016）'
    ]
  },
  {
    acronym: 'H-JEPA',
    meaningsEn: [
      'Hierarchical JEPA blueprint proposed by Yann LeCun (OpenReview 2022)',
      'End-to-End Hierarchical World Models for Visual Planning (Zhang et al., AMI Labs/NYU, Oct 2026, arXiv:2610.06805)',
      'Hamiltonian JEPA (HamJEPA): action-conditioned world models with inherited control state (Zoabi et al., Sep 2026, arXiv:2609.33497) — also distinct from quantum Hamiltonian-Native JEPA (Guo et al., Dec 2026, arXiv:2612.27936)'
    ],
    meaningsZh: [
      'LeCun 2022 立场论文提出的分层 JEPA 概念蓝图',
      'Zhang et al. 2026（AMI Labs 等）端到端分层世界模型实现（arXiv:2610.06805）',
      'Hamiltonian JEPA（亦称 HamJEPA，arXiv:2609.33497，论文自称 H-JEPA；另注意区分量子采样论文 Hamiltonian-Native JEPA，arXiv:2612.27936）'
    ]
  },
  {
    acronym: 'MJEPA / M-JEPA',
    meaningsEn: [
      'MJEPA: Meta FAIR scalable audio-visual JEPA with shared encoder (Teotia et al., Jun 2026, arXiv:2606.25225)',
      'M-JEPA: motion (optical flow) branch inside MC-JEPA (Bardes et al., 2023, arXiv:2307.12698)'
    ],
    meaningsZh: [
      'MJEPA：Meta FAIR 共享编码器音视频 JEPA（2026，arXiv:2606.25225）',
      'M-JEPA：MC-JEPA 中的运动光流预测分支（2023，arXiv:2307.12698）'
    ]
  },
  {
    acronym: 'VJEPA / V-JEPA',
    meaningsEn: [
      'V-JEPA: Meta FAIR video feature prediction family (V-JEPA / 2 / 2.1, 2024–2026)',
      'VJEPA: Variational JEPA probabilistic world model (Huang et al., Jan 2026, arXiv:2601.14354)'
    ],
    meaningsZh: [
      'V-JEPA：Meta FAIR 视频自监督主线系列（V-JEPA / 2 / 2.1，2024–2026）',
      'VJEPA：变分概率世界模型 Variational JEPA（2026-01，arXiv:2601.14354）'
    ]
  }
];
