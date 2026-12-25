# JEPA Glossary & Naming Conflicts

> Auto-generated from `data/resources.json` (Snapshot: 2026-12-25 · 67 terms & 6 acronym disambiguations).

## 1. Acronyms & Technical Terms

| Term | Full Name (EN) | Explanation (ZH / Context) |
|---|---|---|
| **JEPA** | Joint Embedding Predictive Architecture | 联合嵌入预测架构：在表示空间中由上下文表示预测目标表示 |
| **H-JEPA** | Hierarchical JEPA | 分层 JEPA：多层、多时间尺度的预测与规划（LeCun 2022 提出） |
| **I-JEPA** | Image-based JEPA | 图像 JEPA（Assran et al., CVPR 2023） |
| **V-JEPA** | Video JEPA | 视频 JEPA（Bardes et al., TMLR 2024） |
| **V-JEPA 2-AC** | V-JEPA 2 Action-Conditioned | V-JEPA 2 的动作条件世界模型版本 |
| **MC-JEPA** | Motion-Content JEPA | 运动与内容联合学习的 JEPA |
| **A-JEPA** | Audio JEPA | 音频 JEPA |
| **VL-JEPA** | Vision-Language JEPA | 视觉-语言 JEPA |
| **LLM-JEPA** | Large Language Model JEPA | 把 JEPA 目标引入大语言模型训练 |
| **LeJEPA** | Latent-Euclidean JEPA | 以 SIGReg 约束潜嵌入为各向同性高斯的 JEPA |
| **LeWM** | LeWorldModel | 端到端从像素训练的 JEPA 世界模型 |
| **IWM** | Image World Model | 图像世界模型：以变换为条件的 JEPA |
| **EB-JEPA** | Energy-Based JEPA (library) | Meta FAIR 的轻量能量式 JEPA 开源库 |
| **PLDM** | Planning with Latent Dynamics Models | 基于潜动力学模型的规划 |
| **DINO-WM** | DINO World Model | 基于冻结 DINOv2 特征的世界模型 |
| **AMI** | Advanced Machine Intelligence | 高级机器智能（LeCun 的目标，亦为 AMI Labs 名称来源） |
| **EBM** | Energy-Based Model | 能量模型：用标量能量刻画输入兼容性 |
| **SSL** | Self-Supervised Learning | 自监督学习 |
| **EMA** | Exponential Moving Average | 指数滑动平均（目标编码器更新方式） |
| **SG** | Stop-Gradient | 停止梯度：目标分支不回传梯度 |
| **VICReg** | Variance-Invariance-Covariance Regularization | 方差-不变性-协方差正则 |
| **VCR** | Variance-Covariance Regularization | 方差-协方差正则（VJ-VCR 等使用） |
| **SIGReg** | Sketched Isotropic Gaussian Regularization | 草图化各向同性高斯正则：随机一维投影 + 正态性检验 |
| **InfoNCE** | Info Noise-Contrastive Estimation | 基于噪声对比估计的对比损失 |
| **CPC** | Contrastive Predictive Coding | 对比预测编码 |
| **BYOL** | Bootstrap Your Own Latent | 无负样本的自举潜表示学习 |
| **MAE** | Masked Autoencoder | 掩码自编码器（像素重建） |
| **MIM** | Masked Image Modeling | 掩码图像建模 |
| **DINO** | self-DIstillation with NO labels | 无标签自蒸馏 |
| **iBOT** | image BERT pre-training with Online Tokenizer | 带在线分词器的图像 BERT 预训练 |
| **MSN** | Masked Siamese Networks | 掩码孪生网络 |
| **JEA** | Joint-Embedding Architecture | 联合嵌入架构（孪生/不变性方法） |
| **ViT** | Vision Transformer | 视觉 Transformer |
| **MPC** | Model Predictive Control | 模型预测控制（滚动时域规划） |
| **CEM** | Cross-Entropy Method | 交叉熵法（基于采样的优化/规划） |
| **MPPI** | Model Predictive Path Integral | 模型预测路径积分控制 |
| **IDM** | Inverse Dynamics Model | 逆动力学模型：由前后状态推断动作 |
| **VoE** | Violation of Expectation | 违背预期范式（发展心理学评测方法） |
| **VLM** | Vision-Language Model | 视觉-语言模型 |
| **VLA** | Vision-Language-Action model | 视觉-语言-动作模型 |
| **LLM** | Large Language Model | 大语言模型 |
| **MLLM** | Multimodal Large Language Model | 多模态大语言模型 |
| **RL** | Reinforcement Learning | 强化学习 |
| **TD** | Temporal Difference | 时序差分学习 |
| **MLM** | Masked Language Modeling | 掩码语言建模 |
| **NTP** | Next-Token Prediction | 下一 token 预测 |
| **MoE** | Mixture of Experts | 混合专家 |
| **AdaLN** | Adaptive Layer Normalization | 自适应层归一化（条件注入方式） |
| **RoPE** | Rotary Position Embedding | 旋转位置编码 |
| **LoRA** | Low-Rank Adaptation | 低秩适配微调 |
| **PFN** | Prior-data Fitted Network | 先验数据拟合网络 |
| **BEV** | Bird's-Eye View | 鸟瞰视角表示 |
| **SAR** | Synthetic Aperture Radar | 合成孔径雷达 |
| **ATR** | Automatic Target Recognition | 自动目标识别 |
| **EO** | Earth Observation | 对地观测 |
| **CBIR** | Content-Based Image Retrieval | 基于内容的图像检索 |
| **EEG / ECG / fMRI** | Electroencephalography / Electrocardiography / functional MRI | 脑电 / 心电 / 功能磁共振 |
| **FAIR** | Fundamental AI Research (Meta) | Meta 基础人工智能研究院 |
| **SSv2 / K400 / EK100 / IN-1K** | Something-Something v2 / Kinetics-400 / EPIC-KITCHENS-100 / ImageNet-1K | 常用视频/图像基准缩写 |
| **STA** | Short-Term object interaction Anticipation | 短期物体交互预期（Ego4D 任务） |
| **ATE** | Absolute Trajectory Error | 绝对轨迹误差 |
| **RMSE** | Root Mean Square Error | 均方根误差 |
| **R@5** | Recall at 5 | 前 5 召回率 |
| **mAP** | mean Average Precision | 平均精度均值 |
| **LiDAR（指标）** | Linear Discriminant Analysis Rank | Apple 提出的无标签表示质量指标（非激光雷达） |
| **TMLR** | Transactions on Machine Learning Research | 机器学习研究汇刊 |
| **CoRL** | Conference on Robot Learning | 机器人学习会议 |

## 2. Acronym Collision Disambiguator (Always Verify arXiv ID)

| Acronym | Distinct Papers / Meanings |
|---|---|
| **C-JEPA** | Contrastive-JEPA: adds VICReg regularization to I-JEPA (Mo & Tong, NeurIPS 2024, arXiv:2410.19560) ; Causal-JEPA: object-level latent masking world model (Nam et al., ICML 2026, arXiv:2602.11389, galilai-group/cjepa) |
| **S-JEPA** | Signal-JEPA: dynamic spatial attention for cross-dataset EEG transfer (Guetschel et al., 2024, arXiv:2403.11772) ; Skeletal S-JEPA: 2D->3D skeletal action recognition (Abdelfattah et al., ECCV 2024) ; Stochastic-Latent S-JEPA: probabilistic latent variable z generalization (Giakoumoglou et al., WACV 2027, arXiv:2611.09302) |
| **T-JEPA** | Trajectory T-JEPA: trajectory similarity computation (Li et al., 2024, arXiv:2406.12913) ; Tabular T-JEPA: augmentation-free SSL for tabular data (Thimonier et al., ICLR 2025, arXiv:2410.05016) |
| **H-JEPA** | Hierarchical JEPA blueprint proposed by Yann LeCun (OpenReview 2022) ; End-to-End Hierarchical World Models for Visual Planning (Zhang et al., AMI Labs/NYU, Oct 2026, arXiv:2610.06805) ; Hamiltonian JEPA (HamJEPA): action-conditioned world models with inherited control state (Zoabi et al., Sep 2026, arXiv:2609.33497) — also distinct from quantum Hamiltonian-Native JEPA (Guo et al., Dec 2026, arXiv:2612.27936) |
| **MJEPA / M-JEPA** | MJEPA: Meta FAIR scalable audio-visual JEPA with shared encoder (Teotia et al., Jun 2026, arXiv:2606.25225) ; M-JEPA: motion (optical flow) branch inside MC-JEPA (Bardes et al., 2023, arXiv:2307.12698) |
| **VJEPA / V-JEPA** | V-JEPA: Meta FAIR video feature prediction family (V-JEPA / 2 / 2.1, 2024–2026) ; VJEPA: Variational JEPA probabilistic world model (Huang et al., Jan 2026, arXiv:2601.14354) |
