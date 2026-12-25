# JEPA Horizon — Master Catalog (As of 2026-12-25)

> Auto-generated from single-source-of-truth datasets in `data/`. Browse interactively at [JEPA Horizon Observatory](https://hyfine.github.io/jepa-horizon/).

- **Verified Papers:** 178 (1993–2026)
- **Open-Source Repositories:** 78 (live GitHub star snapshot as of 2026-12-25)
- **Public Checkpoint Suites:** 19
- **Methodology Families:** 15 (`F0`–`F14`)
- **Benchmarks & Datasets:** 25

---

## 1. Methodology Families (F0–F14)

| Code | Family (EN) | 家族 (ZH) | Papers | Representative Methods | Anti-Collapse |
|---|---|---|---:|---|---|
| **F0** | Foundations & Precursors | 先驱与基础 | **18** | Siamese、CPC、BYOL、SimSiam、VICReg、DINO、MAE、data2vec、MSN | 对比、EMA+SG、方差-协方差、冗余消减 |
| **F1** | Theory, Analysis & Objectives | 理论与目标函数 | **26** | LeJEPA/SIGReg、KerJEPA、Var-JEPA、Rectified LpJEPA、隐式偏置分析、可辨识性与泛化理论、SADL、EB-JEPA | EMA+SG → VICReg → SIGReg/核差异/变分/稀疏分布匹配 |
| **F2** | Image JEPA | 图像 JEPA | **10** | I-JEPA、IWM、StoP、C-JEPA、DMT-JEPA、DSeq-JEPA、TC-JEPA、seq-JEPA | EMA+SG（为主）、VICReg（C-JEPA） |
| **F3** | Video JEPA | 视频 JEPA | **12** | MC-JEPA、V-JEPA、VJ-VCR、V-JEPA 2、SALT、V-JEPA 2.1、MotionJEPA、LeVJEPA | EMA+SG、VCR、冻结教师（SALT）、SIGReg（LeVJEPA） |
| **F4** | World Models, Planning & Embodied | 世界模型/规划/具身 | **46** | V-JEPA 2-AC、DINO-WM、PLDM、JEPA-WMs、LeWM、HWM、H-JEPA、RoboJEPA、Causal-JEPA、VLA-JEPA、TD-JEPA | 冻结编码器、VICReg+逆动力学、SIGReg、EMA |
| **F5** | Language & Multimodal | 语言与多模态 | **10** | LLM-JEPA、VL-JEPA、M3-JEPA、TI-JEPA、JEPA-Reasoner、BERT-JEPA、DLLM-JEPA、StepJEPA | 嵌入距离 + LLM 损失、InfoNCE |
| **F6** | Audio & Speech | 音频与语音 | **8** | A-JEPA、Audio-JEPA、WavJEPA、Stem-JEPA、JEP-KD、MJEPA | EMA+SG |
| **F7** | 3D & Point Clouds | 3D 与点云 | **4** | Point-JEPA、3D-JEPA、CrossJEPA、AD-L-JEPA | EMA+SG、冻结 2D 教师 |
| **F8** | Graphs & Molecules | 图与分子 | **3** | Graph-JEPA、Polymer-JEPA、PCR | EMA+SG |
| **F9** | Time Series, Tabular & Trajectories | 时序/表格/轨迹 | **8** | LaT-PFN、T-JEPA（轨迹/表格）、TS-JEPA、MTS-JEPA、Koopman 解释 | EMA+SG |
| **F10** | Medical & Life Sciences | 医疗与生命科学 | **13** | Brain-JEPA、S-JEPA（EEG）、ECG-JEPA、EchoJEPA、RadJEPA、US-JEPA、JEPA-DNA、Cell-JEPA、ProteinJEPA | EMA+SG 为主 |
| **F11** | Remote Sensing & EO | 遥感与地球观测 | **4** | SAR-JEPA、AnySat、REJEPA、X-JEPA | EMA+SG |
| **F12** | JEPA × Generative | 生成式融合 | **5** | D-JEPA、N-JEPA、JEPA-T、V-JEPA 2 物理奖励 | — |
| **F13** | Cross-industry & Science | 跨行业与科学计算 | **7** | WirelessJEPA、JEPA for 6G、JetParticle-JEPA、PI-JEPA | EMA+SG |
| **F14** | Surveys & Tutorials | 综述与教程 | **4** | SSRN 综述、ACM CSUR 教程、From JEPA to World Models、Neurocomputing 批判性综述 | — |

---

## 2. Key Design-Space Matrix (16 Canonical Methods)

| Method | Year | Context Encoder | Target Encoder | Predictor | Condition z | Loss | Anti-Collapse | Representative Result |
|---|---:|---|---|---|---|---|---|---|
| **I-JEPA** | 2023 | ViT（仅处理上下文 patch） | EMA 编码器（处理全图） | 窄 ViT + mask token | 目标块位置 | L2 | EMA+SG | ViT-H/14 线性 79.3%，16×A100 <72h |
| **MC-JEPA** | 2023 | 共享编码器（卷积网络） | 同一编码器（VICReg 分支） | 金字塔光流预测器 | — | 光流重建 + 一致性 + VICReg | 方差-协方差 | 单一编码器兼顾光流与语义分割 |
| **V-JEPA** | 2024 | ViT（tubelet 2×16×16） | EMA y-encoder | 12 层 384 维 Transformer | 时空位置 | L1 | EMA+SG | ViT-H/16@384：K400 81.9 / SSv2 72.2 / IN1K 77.9 |
| **IWM** | 2024 | ViT | EMA 编码器 | 以变换参数为条件的预测器 | 光度/几何变换参数 | L2 | EMA+SG | 可控地学到不变或等变表示 |
| **V-JEPA 2** | 2025 | ViT-g（~1B） | EMA | Transformer 预测器 | 时空位置 | L1 | EMA+SG | SSv2 77.3、EK100 R@5 39.7、PerceptionTest 84.0 |
| **V-JEPA 2-AC** | 2025 | 冻结 V-JEPA 2 编码器 | 同一冻结编码器 | 动作条件预测器 | 动作 + 末端执行器状态 | L1 潜预测 | 冻结编码器 | 两实验室 Franka 零样本抓取放置 |
| **V-JEPA 2.1** | 2026 | ViT-G（2B）/ 蒸馏 B、L | EMA | 预测器 + 多层监督 | 时空位置 | 稠密预测损失 + 深层自监督 | EMA+SG | NYUv2 RMSE 0.307、Ego4D STA 7.71 mAP |
| **LeJEPA** | 2025 | 任意骨干（ViT/ResNet/ConvNet） | 同一编码器（无教师） | 轻量预测器/多视图 | — | 预测损失 + λ·SIGReg | SIGReg（各向同性高斯） | ViT-H/14 IN-1K 线性 79%，约 50 行代码 |
| **LLM-JEPA** | 2025 | LLM 本身 | LLM 本身（编码另一视图） | LLM + [PRED] token（权重共享） | — | L_LLM + λ·嵌入距离 | 生成损失 + 视图对齐 | 多模型多数据集优于标准微调、抗过拟合 |
| **VL-JEPA** | 2025 | 冻结 V-JEPA 2 ViT-L | EmbeddingGemma-300M（Y-Encoder） | Llama-3.2-1B 后 8 层 | 文本查询 | InfoNCE | 对比（InfoNCE） | 可训练参数少 50%，选择性解码 ~2.85× 更少解码 |
| **DINO-WM** | 2024 | 冻结 DINOv2 | 冻结 DINOv2 | ViT 动作条件预测器 | 动作 | L2 | 冻结编码器 | 确立冻结特征世界模型基线 |
| **PLDM** | 2025 | 编码器（端到端训练） | 同一编码器 | 动作条件预测器 | 动作 | 预测 + VICReg 式 + 逆动力学 | 方差-协方差 + IDM | 泛化/拼接/数据效率优于离线 RL |
| **LeWM** | 2026 | 编码器（端到端训练） | 同一编码器（无 EMA） | 动作条件预测器 | 动作 | 预测 + λ·SIGReg | SIGReg | 15M 参数、单 GPU、规划快至 48× |
| **H-JEPA（分层）** | 2026 | 各层编码器 | 各层潜空间 | 各层动作条件预测器 | 动作 / 上层子目标 | 逐层预测 + 正则 | 见论文 | Visual AntMaze 18%→73% |
| **RoboJEPA** | 2026 | 视频编码器 | — | 8B 动作条件预测器 | 动作 | 潜预测误差 | EMA/冻结（见论文） | 想象误差随算力呈二阶幂律 |
| **SALT** | 2025 | ViT 学生 | 冻结教师（像素重建预训练） | Transformer 预测器 | 时空位置 | L1/L2 潜预测 | 冻结教师 | 免 EMA，算力更省 |

---

## 3. Public Pretrained Model Weights (19 Suites)

| Series | Checkpoint | Scale | Pretraining Data | Publisher | Notes |
|---|---|---|---|---|---|
| **I-JEPA** | [facebook/ijepa_vith14_1k](https://huggingface.co/facebook/ijepa_vith14_1k) | ViT-H/14 | ImageNet-1K | Meta FAIR | transformers 可直接加载 |
| **I-JEPA** | [facebook/ijepa_vith14_22k](https://huggingface.co/facebook/ijepa_vith14_22k) | ViT-H/14 | ImageNet-22K | Meta FAIR |  |
| **I-JEPA** | [facebook/ijepa_vith16_1k](https://huggingface.co/facebook/ijepa_vith16_1k) | ViT-H/16（448） | ImageNet-1K | Meta FAIR |  |
| **I-JEPA** | [facebook/ijepa_vitg16_22k](https://huggingface.co/facebook/ijepa_vitg16_22k) | ViT-g/16 | ImageNet-22K | Meta FAIR |  |
| **V-JEPA** | [V-JEPA ViT-L/16、ViT-H/16、ViT-H/16@384](https://github.com/facebookresearch/jepa) | 0.3B / 0.6B 级 | VideoMix2M | Meta FAIR | 权重见官方仓库 |
| **V-JEPA 2** | [facebook/vjepa2-vitl-fpc64-256](https://huggingface.co/facebook/vjepa2-vitl-fpc64-256) | ViT-L（0.3B） | VideoMix22M | Meta FAIR | fpc=每片段帧数，256=分辨率 |
| **V-JEPA 2** | [facebook/vjepa2-vith-fpc64-256](https://huggingface.co/facebook/vjepa2-vith-fpc64-256) | ViT-H（0.7B） | VideoMix22M | Meta FAIR |  |
| **V-JEPA 2** | [facebook/vjepa2-vitg-fpc64-256](https://huggingface.co/facebook/vjepa2-vitg-fpc64-256) | ViT-g（1B） | VideoMix22M | Meta FAIR |  |
| **V-JEPA 2** | [facebook/vjepa2-vitg-fpc64-384](https://huggingface.co/facebook/vjepa2-vitg-fpc64-384) | ViT-g（1B），384 分辨率 | VideoMix22M | Meta FAIR |  |
| **V-JEPA 2（微调）** | [facebook/vjepa2-vitl-fpc16-256-ssv2 等](https://huggingface.co/collections/facebook/v-jepa-2) | ViT-L / ViT-g | SSv2、Diving48 微调 | Meta FAIR | 含 SSv2 与 Diving48 分类头 |
| **V-JEPA 2-AC** | [V-JEPA 2-AC 动作条件世界模型](https://github.com/facebookresearch/vjepa2) | 冻结 ViT-g + 动作条件预测器 | DROID（<62 小时） | Meta FAIR | 机器人规划 |
| **V-JEPA 2.1** | [ViT-B / ViT-L（蒸馏）、ViT-g、ViT-G](https://github.com/facebookresearch/vjepa2) | 80M / 300M / 1B / 2B | VisionMix-163M | Meta FAIR | PyTorch Hub 加载 |
| **LeWorldModel** | [LeWM checkpoints](https://le-wm.github.io/) | 约 15M | Push-T、OGBench 等环境数据 | LeWM 作者 | 项目页提供权重与数据 |
| **JEPA-WMs** | [JEPA-WM checkpoints](https://github.com/facebookresearch/jepa-wms) | ViT-L 级编码器 + 预测器 | DROID、Metaworld、Push-T 等 | Meta FAIR | 代码、数据与权重 |
| **RoboJEPA** | [RoboJEPA](https://github.com/facebookresearch/robo_jepa) | 预测器 8B | 12 种机器人本体数据 | Meta FAIR | 以官方发布为准 |
| **VL-JEPA** | [VL-JEPA](https://arxiv.org/abs/2512.10942) | 总计约 1.6B（可训练约 490M 预测器） | 视频/图像-文本 | Meta FAIR 等 | 权重发布情况以官方为准 |
| **EchoJEPA** | [EchoJEPA](https://github.com/bowang-lab/EchoJEPA) | — | 1800 万例超声心动图 | Bo Wang Lab 等 | 医学专用 |
| **H-JEPA** | [jepa-world-models/h-jepa (93 checkpoints)](https://huggingface.co/jepa-world-models/h-jepa) | ViT-Tiny + 2-3 Level Latent MLPs (~12.4 GB suite) | Visual AntMaze, FourRoom, Push-T, DROID | AMI Labs / NYU / Brown / Inria | AMI Labs 首个公开研究交付物，MIT 协议，支持多层级自顶向下视觉规划 |
| **360°-JEPA** | [Sofilyzia/360-JEPA](https://huggingface.co/Sofilyzia/360-JEPA) | DINOv3 21M – 6.7B adapted panoramic encoders | 85k unlabeled 360° panoramas (1.5 GPU-hrs) | DeepCybo / WHU / ZGC Academy | MIT 开源，射线对齐潜预测消除全景旋转方向鸿沟，配套 360RepBench |

---

## 4. Open-Source Repositories (78 Repos)

| Category | Repository | Maintainer | Method | Stars | License | Description |
|---|---|---|---|---:|---|---|
| Official · Meta FAIR | [**`facebookresearch/ijepa`**](https://github.com/facebookresearch/ijepa) | Meta FAIR | I-JEPA | 3,497 | `CC-BY-NC-4.0 / See repo` | I-JEPA 官方 PyTorch 代码与 ViT-H/ViT-g 预训练权重（仓库已归档只读） |
| Official · Meta FAIR | [**`facebookresearch/jepa`**](https://github.com/facebookresearch/jepa) | Meta FAIR | V-JEPA | 4,343 | `CC-BY-NC-4.0 / See repo` | V-JEPA 官方训练/评测代码与 ViT-L/H 模型 |
| Official · Meta FAIR | [**`facebookresearch/vjepa2`**](https://github.com/facebookresearch/vjepa2) | Meta FAIR | V-JEPA 2 / 2-AC / 2.1 | 5,071 | `MIT` | V-JEPA 2 编码器、动作条件世界模型 V-JEPA 2-AC 与 V-JEPA 2.1 权重，支持 PyTorch Hub |
| Official · Meta FAIR | [**`facebookresearch/jepa-intuitive-physics`**](https://github.com/facebookresearch/jepa-intuitive-physics) | Meta FAIR | 直觉物理（VoE） | 280 | `见仓库` | V-JEPA 直觉物理违背预期评测代码 |
| Official · Meta FAIR | [**`facebookresearch/MJEPA`**](https://github.com/facebookresearch/MJEPA) | Meta FAIR | MJEPA | 26 | `MIT` | 音视频联合 JEPA 的训练与评测代码 |
| Official · Meta FAIR | [**`facebookresearch/robo_jepa`**](https://github.com/facebookresearch/robo_jepa) | Meta FAIR | RoboJEPA | 117 | `见仓库` | RoboJEPA 开源实现（多本体机器人潜世界模型） |
| Official · Meta FAIR | [**`facebookresearch/td_jepa`**](https://github.com/facebookresearch/td_jepa) | Meta FAIR | TD-JEPA | 86 | `见仓库` | TD-JEPA 训练/评测框架（基于 Meta Motivo） |
| Official · Theory & Objectives | [**`galilai-group/lejepa`**](https://github.com/galilai-group/lejepa) | Balestriero 团队（galilai-group） | LeJEPA / SIGReg | 1,449 | `见仓库` | LeJEPA 与 SIGReg 官方实现，可 pip 安装 |
| Official · Theory & Objectives | [**`galilai-group/llm-jepa`**](https://github.com/galilai-group/llm-jepa) | Balestriero 团队（galilai-group） | LLM-JEPA | 379 | `Apache-2.0` | LLM-JEPA 官方代码（Llama/Gemma/OLMo 等微调与预训练） |
| Official · Theory & Objectives | [**`zju3dv/SADL`**](https://github.com/zju3dv/SADL) | 浙江大学 3DV | SADL | 473 | `MIT` | SADL 防坍塌方法官方代码 |
| Official · Theory & Objectives | [**`giakoumoglou/sjepa`**](https://github.com/giakoumoglou/sjepa) | Giakoumoglou 等 | S-JEPA（随机潜变量） | 3 | `MIT` | WACV 2027 S-JEPA PyTorch 实现 |
| World Models, Planning & Robotics | [**`facebookresearch/jepa-wms`**](https://github.com/facebookresearch/jepa-wms) | Meta FAIR | JEPA-WMs | 542 | `见仓库` | 物理规划 JEPA 世界模型的代码、数据与权重（DROID/Metaworld/Push-T 等） |
| World Models, Planning & Robotics | [**`galilai-group/stable-worldmodel`**](https://github.com/galilai-group/stable-worldmodel) | galilai-group | stable-worldmodel | 2,359 | `MIT` | 可复现世界模型研究平台：数据转换、基线、规划求解器、评测环境 |
| World Models, Planning & Robotics | [**`lucas-maes/le-wm`**](https://github.com/lucas-maes/le-wm) | Lucas Maes 等 | LeWorldModel | 4,738 | `MIT` | LeWM 官方代码：SIGReg 稳定的端到端 JEPA 世界模型 |
| World Models, Planning & Robotics | [**`kevinghst/H-JEPA`**](https://github.com/kevinghst/H-JEPA) | Wancong Zhang 等 | H-JEPA（分层） | 269 | `MIT` | 端到端分层动作条件 JEPA 的官方实现（Visual AntMaze 等） |
| World Models, Planning & Robotics | [**`kevinghst/HWM_PLDM`**](https://github.com/kevinghst/HWM_PLDM) | Wancong Zhang 等 | HWM | 200 | `见仓库` | 分层潜世界模型规划的最小实现（PLDM + Diverse Maze） |
| World Models, Planning & Robotics | [**`vladisai/PLDM`**](https://github.com/vladisai/PLDM) | Vlad Sobal 等 | PLDM | 84 | `MIT` | 无奖励离线数据下的潜动力学规划 |
| World Models, Planning & Robotics | [**`gaoyuezhou/dino_wm`**](https://github.com/gaoyuezhou/dino_wm) | Gaoyue Zhou 等 | DINO-WM | 644 | `MIT` | 冻结 DINOv2 特征的世界模型与零样本规划 |
| World Models, Planning & Robotics | [**`galilai-group/cjepa`**](https://github.com/galilai-group/cjepa) | galilai-group | Causal-JEPA | 274 | `见仓库` | 对象级潜掩码世界模型官方代码 |
| World Models, Planning & Robotics | [**`ginwind/VLA-JEPA`**](https://github.com/ginwind/VLA-JEPA) | Sun 等 | VLA-JEPA | 651 | `Apache-2.0` | ECCV 2026 VLA-JEPA 官方代码 |
| World Models, Planning & Robotics | [**`MinghaoFu/lewam`**](https://github.com/MinghaoFu/lewam) | Minghao Fu 等 | LeWAM | 410 | `MIT` | 端到端世界与动作建模（潜预测 + 动作流匹配） |
| World Models, Planning & Robotics | [**`zju3dv/INTACT-JEPA`**](https://github.com/zju3dv/INTACT-JEPA) | 浙江大学 3DV | INTACT | 1,602 | `MIT` | 免搜索的意图到动作世界模型 |
| World Models, Planning & Robotics | [**`Hai-chao-Zhang/ThinkJEPA`**](https://github.com/Hai-chao-Zhang/ThinkJEPA) | Haichao Zhang 等 | ThinkJEPA | 61 | `见仓库` | NeurIPS 2026 ThinkJEPA：VLM 推理引导潜世界模型 |
| World Models, Planning & Robotics | [**`agentic-learning-ai-lab/adajepa`**](https://github.com/agentic-learning-ai-lab/adajepa) | Ying Wang 等 | AdaJEPA | 215 | `MIT` | 测试时自适应潜世界模型 |
| World Models, Planning & Robotics | [**`Gen-Verse/JEPA-Anything`**](https://github.com/Gen-Verse/JEPA-Anything) | Gen-Verse | JEPA-Anything | 457 | `Apache-2.0` | 跨领域预测模型（含生物医学）的统一框架 |
| World Models, Planning & Robotics | [**`act-jepa/act-jepa`**](https://github.com/act-jepa/act-jepa) | ACT-JEPA 作者 | ACT-JEPA | 8 | `MIT` | 模仿学习中的 JEPA 策略表示 |
| World Models, Planning & Robotics | [**`ZhiChengAIR/Chengling-PWM`**](https://github.com/ZhiChengAIR/Chengling-PWM) | ZhiChengAIR | Chengling-PWM | 318 | `见仓库` | 自称首个“机器人原生”JEPA 物理世界模型 |
| World Models, Planning & Robotics | [**`DavidSunok/CLEAR-LeWM`**](https://github.com/DavidSunok/CLEAR-LeWM) | Junhan Sun | CLEAR-LeWM | 68 | `MIT` | LeWM 兼容世界模型的可审计、可复现评测套件 |
| World Models, Planning & Robotics | [**`AbdelStark/worldforge`**](https://github.com/AbdelStark/worldforge) | AbdelStark | worldforge | 111 | `MIT` | 面向物理 AI 的世界模型工作流框架 |
| World Models, Planning & Robotics | [**`AbdelStark/ProvableWorldModel`**](https://github.com/AbdelStark/ProvableWorldModel) | AbdelStark | LeWM 可验证推理 | 6 | `Apache-2.0` | 对 LeWM 确定性量化推理做承诺-审计零知识证明 |
| Frameworks & Toolkits | [**`facebookresearch/eb_jepa`**](https://github.com/facebookresearch/eb_jepa) | Meta FAIR | EB-JEPA | 840 | `Apache-2.0` | 轻量能量式 JEPA 库：图像、视频、动作条件规划三套单 GPU 示例 |
| Frameworks & Toolkits | [**`galilai-group/stable-pretraining`**](https://github.com/galilai-group/stable-pretraining) | galilai-group | 通用 SSL/世界模型预训练 | 415 | `MIT` | 可靠、极简、可扩展的基础模型与世界模型预训练库 |
| Frameworks & Toolkits | [**`lightly-ai/lightly`**](https://github.com/lightly-ai/lightly) | Lightly | 通用 SSL 库 | 3,849 | `MIT` | 图像自监督与潜世界模型 Python 库（含 LeJEPA 等示例） |
| Frameworks & Toolkits | [**`huggingface/transformers`**](https://huggingface.co/docs/transformers/model_doc/vjepa2) | Hugging Face | I-JEPA / V-JEPA 2 集成 | — | `Apache-2.0` | transformers 内置 I-JEPA 与 V-JEPA 2 模型（AutoModel 加载） |
| Community Reimplementations & Education | [**`keon/jepa`**](https://github.com/keon/jepa) | Keon Kim | 极简 JEPA | 347 | `见仓库` | 从零实现多种 JEPA 的极简版本 |
| Community Reimplementations & Education | [**`lucidrains/x-jepa`**](https://github.com/lucidrains/x-jepa) | lucidrains | LeCun 路线探索 | 151 | `MIT` | 探索 LeCun 倡导的 JEPA 及整体架构的实验实现 |
| Community Reimplementations & Education | [**`gaasher/I-JEPA`**](https://github.com/gaasher/I-JEPA) | gaasher | I-JEPA 复现 | 297 | `MIT` | I-JEPA 的社区复现 |
| Community Reimplementations & Education | [**`LumenPallidium/jepa`**](https://github.com/LumenPallidium/jepa) | LumenPallidium | JEPA 实验 | 70 | `MIT` | JEPA 系列实验代码 |
| Community Reimplementations & Education | [**`JosefAlbers/vl-jepa`**](https://github.com/JosefAlbers/vl-jepa) | Josef Albers | VL-JEPA（MLX） | 98 | `Apache-2.0` | 基于 MLX 的 VL-JEPA 复现 |
| Community Reimplementations & Education | [**`jonwiggins/H-JEPA`**](https://github.com/jonwiggins/H-JEPA) | Jon Wiggins | H-JEPA（多尺度视觉） | 76 | `MIT` | 多尺度视觉自监督的分层 JEPA 社区实现 |
| Community Reimplementations & Education | [**`NiluK/worldmodels101`**](https://github.com/NiluK/worldmodels101) | NiluK | 互动课程 | 196 | `CC-BY-SA-4.0` | 免费的世界模型互动课程（含 JEPA、潜动力学、规划等九章） |
| Domain Applications | [**`geriskenderi/graph-jepa`**](https://github.com/geriskenderi/graph-jepa) | Geri Skenderi | Graph-JEPA | 67 | `MIT` | TMLR 图级 JEPA 官方代码 |
| Domain Applications | [**`Ayumu-J-S/Point-JEPA`**](https://github.com/Ayumu-J-S/Point-JEPA) | Ayumu Saito | Point-JEPA | 60 | `MIT` | WACV 2025 点云 JEPA 官方代码 |
| Domain Applications | [**`LudovicTuncay/Audio-JEPA`**](https://github.com/LudovicTuncay/Audio-JEPA) | Ludovic Tuncay | Audio-JEPA | 75 | `MIT` | 音频 JEPA 官方实现 |
| Domain Applications | [**`labhamlet/wavjepa`**](https://github.com/labhamlet/wavjepa) | labhamlet | WavJEPA | 37 | `BSD-3-Clause` | 原始波形 JEPA 官方代码 |
| Domain Applications | [**`SonyCSLParis/Stem-JEPA`**](https://github.com/SonyCSLParis/Stem-JEPA) | Sony CSL Paris | Stem-JEPA | 56 | `LGPL-3.0` | 音乐分轨兼容性 JEPA |
| Domain Applications | [**`Eric-LRL/Brain-JEPA`**](https://github.com/Eric-LRL/Brain-JEPA) | Brain-JEPA 作者 | Brain-JEPA | 189 | `见仓库` | NeurIPS 2024 脑动力学基础模型官方代码 |
| Domain Applications | [**`bowang-lab/EchoJEPA`**](https://github.com/bowang-lab/EchoJEPA) | Bo Wang Lab | EchoJEPA | 364 | `Apache-2.0` | 超声心动潜预测基础模型 |
| Domain Applications | [**`NVIDIA-BioNeMo/JEPA-DNA`**](https://github.com/NVIDIA-BioNeMo/JEPA-DNA) | NVIDIA BioNeMo | JEPA-DNA | 39 | `Apache-2.0` | 基因组基础模型的 JEPA 训练代码 |
| Domain Applications | [**`sehunfromdaegu/ECG_JEPA`**](https://github.com/sehunfromdaegu/ECG_JEPA) | Sehun Kim | ECG-JEPA | 43 | `MIT` | 12 导联心电 JEPA |
| Domain Applications | [**`kweimann/ECG-JEPA`**](https://github.com/kweimann/ECG-JEPA) | Kuba Weimann | ECG JEPA | 21 | `MIT` | 心电 JEPA 预训练 |
| Domain Applications | [**`StijnVerdenius/Lat-PFN`**](https://github.com/StijnVerdenius/Lat-PFN) | Stijn Verdenius | LaT-PFN | 23 | `CC-BY-4.0` | JEPA + PFN 的上下文内时序预测 |
| Domain Applications | [**`Intelligent-molecular-systems/Polymer-JEPA`**](https://github.com/Intelligent-molecular-systems/Polymer-JEPA) | Polymer-JEPA 作者 | Polymer-JEPA | 9 | `MIT` | 高分子图 JEPA 预训练 |
| Domain Applications | [**`gastruc/AnySat`**](https://github.com/gastruc/AnySat) | Guillaume Astruc 等 | AnySat | 226 | `MIT` | 多分辨率多模态对地观测模型 |
| Domain Applications | [**`waterdisappear/SAR-JEPA`**](https://github.com/waterdisappear/SAR-JEPA) | Weijie Li 等 | SAR-JEPA | 111 | `见仓库` | SAR 目标识别自监督 |
| Domain Applications | [**`genbio-ai/genbio-pathfm`**](https://github.com/genbio-ai/genbio-pathfm) | GenBio AI | GenBio-PathFM | 45 | `见仓库` | 病理组织学基础模型（使用 JEPA 类目标） |
| Domain Applications | [**`hafezgh/seq-jepa`**](https://github.com/hafezgh/seq-jepa) | Hafez Ghaemi | seq-JEPA | 19 | `MIT` | 不变-等变世界模型的自回归预测学习 |
| Domain Applications | [**`justin-herry/JEPA-T`**](https://github.com/justin-herry/JEPA-T) | JEPA-T 作者 | JEPA-T | 26 | `MIT` | 文本融合的 JEPA 文生图 |
| Benchmarks & Evaluation | [**`facebookresearch/IntPhys2`**](https://github.com/facebookresearch/IntPhys2) | Meta FAIR | IntPhys 2 | 119 | `见仓库` | 直觉物理基准（随 V-JEPA 2 发布） |
| Benchmarks & Evaluation | [**`facebookresearch/minimal_video_pairs`**](https://github.com/facebookresearch/minimal_video_pairs) | Meta FAIR | MVPBench | 40 | `见仓库` | 抗捷径的最小视频对问答基准 |
| Benchmarks & Evaluation | [**`facebookresearch/CausalVQA`**](https://github.com/facebookresearch/CausalVQA) | Meta FAIR | CausalVQA | 64 | `见仓库` | 物理因果推理视频问答基准 |
| Awesome Lists & Surveys | [**`AbdelStark/awesome-jepa`**](https://github.com/AbdelStark/awesome-jepa) | AbdelStark | 资源列表 | 384 | `见仓库` | 人工核验的 JEPA 论文/模型/代码/课程清单（2026-06 核验） |
| Awesome Lists & Surveys | [**`AI-in-Transportation-Lab/awesome-jepa`**](https://github.com/AI-in-Transportation-Lab/awesome-jepa) | Texas State University 团队 | 资源列表 + 综述 | 218 | `CC-BY-4.0` | 每日自动更新的 JEPA 论文列表（440+ 篇），配套 SSRN 综述 |
| Awesome Lists & Surveys | [**`lockwo/awesome-jepa`**](https://github.com/lockwo/awesome-jepa) | lockwo | 资源列表 | 5 | `CC0-1.0` | 按理论/图像/视频/语言/音频/RL 分类的 JEPA 清单 |
| Awesome Lists & Surveys | [**`CatQing521/jepa-world-models-survey`**](https://github.com/CatQing521/jepa-world-models-survey) | Song、Wang 等 | 综述 | 4 | `见仓库` | 《From Joint-Embedding Prediction to World Models: A Survey》项目仓库 |
| World Models, Planning & Robotics | [**`hideinsewer/WARP-JEPA`**](https://github.com/hideinsewer/WARP-JEPA) | Junjie Li et al. | WARP-JEPA | 1 | `MIT` | 冻结 H-JEPA 上的世界模型在环摊销轨迹规划官方实现（推理提速 9.6–18.8×，成功率 +33.3pp） |
| Domain Applications | [**`DeepCybo-PhysAI/360-JEPA`**](https://github.com/DeepCybo-PhysAI/360-JEPA) | DeepCybo / WHU / ZGC Academy | 360°-JEPA | 1,289 | `MIT` | 1.5 GPU 小时适配任意视觉编码器至 360° 全景视觉的射线对齐潜预测，附 360RepBench 基准与 HF 权重 |
| Official · Theory & Objectives | [**`jsmy-CTH/why-jepa-can-fail`**](https://github.com/jsmy-CTH/why-jepa-can-fail) | Tianhao Chen | Why JEPA Can Fail | 31 | `See repo` | JEPA / LeJEPA+SIGReg 全局最优失败不可能定理的 Lean 4 形式化证明与可复现数值验证 |
| Domain Applications | [**`KlingAIResearch/WorldFlow`**](https://github.com/KlingAIResearch/WorldFlow) | KlingAI Research | WorldFlow (States Before Pixels) | 51 | `Apache-2.0` | ICLR 2027 WorldFlow：先在原生 V-JEPA 表示空间用黎曼流匹配生成世界状态，再渲染视频/深度/光流/姿态 |
| World Models, Planning & Robotics | [**`pjmalandrino/llvq-tetra`**](https://github.com/pjmalandrino/llvq-tetra) | Pier-Jean Malandrino | 2-Bit Leech Lattice JEPA WM | 7 | `Apache-2.0` | 2-bit Leech 格矢量量化引擎与 LeWM 世界模型 2-bit 规划对比实验及复现日志 |
| World Models, Planning & Robotics | [**`LounesMD/JEPath`**](https://github.com/LounesMD/JEPath) | Lounes Meddahi et al. | JEPath | 12 | `MIT` | 面向第一人称视觉导航的 JEPA 潜世界模型官方实现（arXiv:2612.29746） |
| World Models, Planning & Robotics | [**`teee000/Roll-JEPA`**](https://github.com/teee000/Roll-JEPA) | Fan Yang et al. | Roll-JEPA | 634 | `See repo` | 无 EMA/显式正则的端到端隐式压缩 JEPA 策略（20M 参数单卡 2h 训完，40 项 LIBERO 达 96.7%） |
| Official · Theory & Objectives | [**`jsmy-CTH/predictive-representations`**](https://github.com/jsmy-CTH/predictive-representations) | Tianhao Chen | Predictive Representations Theory | 64 | `See repo` | 预测目标到底选择了什么？JEPA 与世界模型的理论框架、Lean 4 形式化证明与开放问题集合 |
| Frameworks & Toolkits | [**`WayneJin0918/LatentLab`**](https://github.com/WayneJin0918/LatentLab) | WayneJin0918 | LatentLab | 49 | `Apache-2.0` | 开源可复现的 JEPA 统一评测基准与模块化实验工具箱（Why JEPA, What JEPA） |
| World Models, Planning & Robotics | [**`danmo497/LS-JEPA`**](https://github.com/danmo497/LS-JEPA) | Sihai Liu et al. | LS-JEPA | 5 | `See repo` | 长短时前向展开 + 多步逆动作解码的端到端高速潜规划世界模型官方仓库 |
| World Models, Planning & Robotics | [**`lijin686686/a2-jepa`**](https://github.com/lijin686686/a2-jepa) | Jin Li et al. | A²-JEPA | 3 | `MIT` | A²-JEPA 官方实现：以动作激励与动作推断让世界模型学到真正动作后果而非专家轨迹延续 |
| World Models, Planning & Robotics | [**`Celveen/ECP-JEPA`**](https://github.com/Celveen/ECP-JEPA) | Chen Lin et al. | ECP-JEPA | 1 | `MIT` | 执行条件规划（ECP）官方实现：基于回合历史潜位移检测并跳出世界模型闭环规划停滞 |
| World Models, Planning & Robotics | [**`Qingfeng-Liu/MV-JEPA`**](https://github.com/Qingfeng-Liu/MV-JEPA) | Kaibo Xiang et al. | MV-JEPA | 0 | `See repo` | 多视角跨条件潜世界模型 MV-JEPA 官方代码，支持不同相机位姿与背景下的目标条件规划 |

---

## 5. Complete Paper Index (178 Papers, Newest First)

| ID | Date | Short Name | Full Title | Family | Venue | Anti-Collapse | Rating | Links |
|---|---|---|---|---|---|---|---|---|
| P176 | 2026-12-24 | **LS-JEPA** | LS-JEPA: Learning Long Short-Term Dynamics for Fast Latent Planning | F4 | arXiv 2026 | 前向长短时展开 + 多步逆动力学 | ★★★★ | [Paper](https://arxiv.org/abs/2612.40732) · [Code](https://github.com/danmo497/LS-JEPA) |
| P175 | 2026-12-23 | **Beyond Collapse (LeWM)** | Beyond Representation Collapse: How Action Learning Reshapes JEPA Features for Robot Manipulation | F1 | arXiv 2026 | SIGReg（控制适配诊断） | ★★★★ | [Paper](https://arxiv.org/abs/2612.39328) |
| P174 | 2026-12-23 | **MV-JEPA** | MV-JEPA: A World Model for Planning across Observation Conditions | F4 | arXiv 2026 | 跨视角共识与对齐潜预测 | ★★★ | [Paper](https://arxiv.org/abs/2612.39254) · [Code](https://github.com/Qingfeng-Liu/MV-JEPA) |
| P173 | 2026-12-23 | **LatentBFM** | LatentBFM: A Latent-Predictive Behavioral Foundation Model for Zero-Shot Humanoid Whole-Body Control | F4 | arXiv 2026 | 在线 TD-JEPA 潜预测 | ★★★★ | [Paper](https://arxiv.org/abs/2612.39159) |
| P172 | 2026-12-23 | **ERP-JEPA** | ERP-JEPA: A Latent World Model for Planning in Enterprise Software | F13 | arXiv 2026 | 联合页面+数据库潜预测 | ★★★★ | [Paper](https://arxiv.org/abs/2612.38630) |
| P171 | 2026-12-22 | **DreamJEPA** | DreamJEPA: Scaling Observation Fidelity from Traffic Maps to Cameras | F4 | arXiv 2026 | 潜预测（地图→相机保真度分析） | ★★★ | [Paper](https://arxiv.org/abs/2612.37926) |
| P170 | 2026-12-22 | **Roll-JEPA** | Roll-JEPA: Compressing the World Without Losing Control | F4 | arXiv 2026 | 动作监督隐式防坍塌（无 EMA/正则） | ★★★★ | [Paper](https://arxiv.org/abs/2612.37438) · [Code](https://github.com/teee000/Roll-JEPA) |
| P169 | 2026-12-22 | **ECP-JEPA** | When World Models Stall: Execution-Conditioned Planning in Latent Space | F4 | arXiv 2026 | 执行历史纠偏（免重训规划层） | ★★★★ | [Paper](https://arxiv.org/abs/2612.37206) · [Code](https://github.com/Celveen/ECP-JEPA) |
| P168 | 2026-12-22 | **JEPA Dots 2** | JEPA Dots 2: Toward General Physical Intelligence | F4 | arXiv 2026 | 视觉子空间正则 | ★★★ | [Paper](https://arxiv.org/abs/2612.36972) |
| P167 | 2026-12-22 | **HA-WAM** | HA-WAM: Hierarchical and Asymmetric Representation Supervision for V-JEPA World-Action Models | F4 | arXiv 2026 | 冻结 V-JEPA + 分层 VAE/DINO 辅助监督 | ★★★★ | [Paper](https://arxiv.org/abs/2612.36753) |
| P178 | 2026-12-21 | **JEPA→ActionExpert (π0.5)** | Boosting Compositional Generalization in VLAs with World Understanding from JEPA | F4 | arXiv 2026 | 预训练 JEPA 表征直连 Action Expert | ★★★★ | [Paper](https://arxiv.org/abs/2612.33834) |
| P166 | 2026-12-21 | **PINT-JEPA** | PINT-JEPA: Spatiotemporal Physics-Informed Joint-Embedding Predictive Architectures for Scientific Forecasting | F13 | arXiv 2026 | 物理信息约束 + 潜预测 | ★★★ | [Paper](https://arxiv.org/abs/2612.37399) |
| P165 | 2026-12-21 | **GP-JEPA** | GP-JEPA: Learning Distributional World Models under Partial Observability with Gaussian Processes | F10 | arXiv 2026 | KL 分布匹配 + 观测似然锚定 | ★★★ | [Paper](https://arxiv.org/abs/2612.36031) |
| P164 | 2026-12-21 | **WorldFlow (States Before Pixels)** | States Before Pixels: Large-scale Text-to-Video Generation in Representation Space | F12 | ICLR 2027 | 冻结原生 V-JEPA 表示流形 | ★★★★ | [Paper](https://arxiv.org/abs/2612.35523) · [Code](https://github.com/KlingAIResearch/WorldFlow) |
| P163 | 2026-12-21 | **Language-Reasoning JEPA** | Language-Reasoning JEPA: A Latent World Model for Planning over Language | F5 | ICLR 2027 | 潜状态动作条件预测 | ★★★★ | [Paper](https://arxiv.org/abs/2612.35332) |
| P162 | 2026-12-21 | **DR-JEPA** | DR-JEPA: Dead Reckoning with JEPA World Models for Long-Horizon Manipulation under Unreliable Vision | F4 | arXiv 2026 | 前向+逆动力学联合 | ★★★★ | [Paper](https://arxiv.org/abs/2612.35193) |
| P161 | 2026-12-20 | **ChangeJEPA** | ChangeJEPA: Learning and Planning in the Space of Changes | F4 | arXiv 2026 | 变化空间潜预测 | ★★★ | [Paper](https://arxiv.org/abs/2612.32781) |
| P160 | 2026-12-20 | **LeWM Action Audit** | How World Models Misjudge Actions: A Case Study of LeWM | F4 | ICLR 2027 | SIGReg（诊断审计） | ★★★★ | [Paper](https://arxiv.org/abs/2612.32755) |
| P177 | 2026-12-18 | **DexPrism** | DexPrism: Decoupling Demonstration Futures into Latent Anticipation and Flow Correction for Dexterous VLAs | F4 | arXiv 2026 | 冻结/适配 V-JEPA 2 潜空间 | ★★★★ | [Paper](https://arxiv.org/abs/2612.29869) |
| P159 | 2026-12-18 | **Res-JEPA** | Res-JEPA: Residual Prediction for Latent World Modeling | F4 | arXiv 2026 | 冻结/残差动力学 | ★★★ | [Paper](https://arxiv.org/abs/2612.30832) |
| P158 | 2026-12-17 | **Hamiltonian-Native JEPA** | Hamiltonian-Native Joint-Embedding Predictive Architectures | F13 | arXiv 2026 | 能量模型 / 量子吉布斯采样 | ★★★ | [Paper](https://arxiv.org/abs/2612.27936) |
| P157 | 2026-12-17 | **2-Bit JEPA WM (Leech)** | A JEPA World Model at Two Bits per Weight: Leech Lattice Codes Compound Slower and Plan Better than Scalar GPTQ | F4 | arXiv 2026 | SIGReg（量化后训练） | ★★★ | [Paper](https://arxiv.org/abs/2612.29741) · [Code](https://github.com/pjmalandrino/llvq-tetra) |
| P156 | 2026-12-17 | **A²-JEPA** | A²-JEPA: From Continuation to Consequences, Learning Action Dynamics in JEPA World Models | F4 | arXiv 2026 | 动作激励 + 逆推断 | ★★★ | [Paper](https://arxiv.org/abs/2612.28528) · [Code](https://github.com/lijin686686/a2-jepa) |
| P155 | 2026-12-17 | **JEPA-SIM** | JEPA-SIM: Render-Free Closed-Loop Driving Simulation | F4 | arXiv 2026 | 冻结真实图像编码器 | ★★★ | [Paper](https://arxiv.org/abs/2612.27831) |
| P154 | 2026-12-17 | **S²-JEPA** | S²-JEPA: Self-Sparsifying Representations in Joint-Embedding Predictive Architectures | F1 | ICLR 2027 | 自适应稀疏分布正则 | ★★★★ | [Paper](https://arxiv.org/abs/2612.29447) |
| P153 | 2026-12-16 | **PhaseJEPA** | Time Is a Rotation: JEPA with Unitary Spectral Dynamics for Multivariate Time Series | F9 | AAAI 2027 | 酉谱动力学约束 | ★★★ | [Paper](https://arxiv.org/abs/2612.26644) |
| P152 | 2026-12-16 | **Why JEPA Can Fail** | Why JEPA and LeJEPA Can Fail at Every Global Optimum: A Mathematical Impossibility Result for Predictive Representation Learning | F1 | arXiv 2026 | 理论分析（SIGReg / 白化自预测） | ★★★★ | [Paper](https://arxiv.org/abs/2612.26987) · [Code](https://github.com/jsmy-CTH/why-jepa-can-fail) |
| P151 | 2026-12-14 | **360°-JEPA** | 360°-JEPA: Latent Prediction Is All You Need | F2 | arXiv 2026 | EMA+SG（连续嵌入或原型分布） | ★★★★ | [Paper](https://arxiv.org/abs/2612.22573) · [Code](https://github.com/DeepCybo-PhysAI/360-JEPA) |
| P150 | 2026-12-14 | **Drift-JEPA** | Drift-JEPA: Drift-Aware Joint-Embedding Predictive World Models for Long-Horizon Visual Planning | F4 | AAAI 2027 | 冻结编码器 + 漂移恢复训练 | ★★★★ | [Paper](https://arxiv.org/abs/2612.22331) |
| P147 | 2026-12-07 | **Short Hops, Long Plans** | Short Hops, Long Plans: Training-Free Long-Horizon Planning with JEPA World Models | F4 | arXiv 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2612.11606) |
| P149 | 2026-12-03 | **HieraJEPA** | HieraJEPA: Hierarchical Masked Latent Prediction for Domain-Adaptive Object Detection | F2 | arXiv 2026 | EMA+SG（四阶段多尺度） | ★★★ | [Paper](https://arxiv.org/abs/2612.05262) |
| P146 | 2026-12-03 | **LeVJEPA 缩放定律** | Scaling Laws for End-to-End LeVJEPA Pretraining: Compute- and Data-Efficient Representation Learning | F3 | arXiv 2026 | SIGReg | ★★★★ | [Paper](https://arxiv.org/abs/2612.06223) |
| P145 | 2026-11-30 | **StepJEPA** | StepJEPA: Step-Level Joint-Embedding Prediction as a Paradigm for Latent Reasoning in Language Models | F5 | arXiv 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2611.40377) |
| P144 | 2026-11-20 | **Fork Futures** | Two Actions from One State: Fork Futures Teach JEPA World Models to Compare | F4 | arXiv 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2611.28350) |
| P143 | 2026-11-16 | **SADL** | SADL: On the Demand-Supply Geometry of Representation Collapse | F1 | arXiv 2026 | 需求-供给几何 | ★★★ | [Paper](https://arxiv.org/abs/2611.21596) · [Code](https://github.com/zju3dv/SADL) |
| P148 | 2026-11-07 | **WARP-JEPA** | WARP-JEPA: World-Model-in-the-Loop Amortized Rollout Planning for Frozen Hierarchical Joint-Embedding Predictive Architectures | F4 | arXiv 2026 | 冻结 H-JEPA 世界模型 | ★★★★ | [Paper](https://arxiv.org/abs/2611.10806) · [Code](https://github.com/hideinsewer/WARP-JEPA) |
| P142 | 2026-11-06 | **S-JEPA（随机潜变量）** | A Stochastic Latent Variable Generalization of Joint-Embedding Predictive Architectures | F1 | WACV 2027 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2611.09302) · [Code](https://github.com/giakoumoglou/sjepa) |
| P141 | 2026-10-29 | **柏拉图表示定理** | Proving and Improving the Platonic Representation Hypothesis with JEPAs | F1 | arXiv 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2610.39302) |
| P140 | 2026-10-08 | **LeWAM** | LeWAM: End-to-End World and Action Modeling with JEPAs | F4 | arXiv 2026 | SIGReg | ★★★ | [Paper](https://arxiv.org/abs/2610.12818) · [Code](https://github.com/MinghaoFu/lewam) |
| P139 | 2026-10-07 | **Juno** | Juno: Taming Predictive Latents for Vision-Language-Action Models | F4 | arXiv 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2610.09940) |
| P138 | 2026-10-07 | **RoboJEPA** | RoboJEPA: Scaling Robotic Latent World Models | F4 | arXiv 2026 | EMA+SG | ★★★★ | [Paper](https://arxiv.org/abs/2610.10515) · [Code](https://github.com/facebookresearch/robo_jepa) |
| P137 | 2026-10-05 | **H-JEPA（分层世界模型）** | H-JEPA: End-to-End Learning of Hierarchical World Models for Visual Planning | F4 | arXiv 2026 | SIGReg 类 | ★★★★★ | [Paper](https://arxiv.org/abs/2610.06805) · [Code](https://github.com/kevinghst/H-JEPA) |
| P136 | 2026-10-01 | **Drive vs. Decay** | Drive vs. Decay: On the Training Dynamics of Joint-Embedding Predictive Architectures | F1 | NeurIPS 2026 | 统一启发式分析 | ★★★ | [Paper](https://arxiv.org/abs/2610.02344) |
| P135 | 2026-09-27 | **Hamiltonian JEPA（HamJEPA）** | Hamiltonian JEPA: Action-Conditioned World Models with an Inherited Control State | F4 | arXiv 2026 | 各向同性几何正则 | ★★★ | [Paper](https://arxiv.org/abs/2609.33497) |
| P134 | 2026-09-26 | **掩码不可恢复性** | JEPA Learns What the Mask Leaves Unrecoverable | F1 | arXiv 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2609.32481) |
| P133 | 2026-09-22 | **表格基础模型 JEPA 配方** | A JEPA Recipe for Tabular Foundation Models | F9 | arXiv 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2609.25541) |
| P132 | 2026-09-20 | **MotionJEPA** | MotionJEPA: Preventing Temporal Feature Collapse by Capturing Visual Changes in Latent Space | F3 | arXiv 2026 | EMA/正则 | ★★★ | [Paper](https://arxiv.org/abs/2609.23881) |
| P131 | 2026-09-18 | **超越高斯世界** | Beyond Gaussian Worlds: Latent Geometry Matters for JEPAs | F1 | arXiv 2026 | 先验分布匹配 | ★★ | [Paper](https://arxiv.org/abs/2609.21656) |
| P130 | 2026-09-17 | **JEPA-Anything** | JEPA-Anything: Learning Predictive Models across Different Worlds | F4 | arXiv 2026 | 正交预测分解 | ★★★ | [Paper](https://arxiv.org/abs/2609.20800) · [Code](https://github.com/Gen-Verse/JEPA-Anything) |
| P129 | 2026-08-21 | **Human-JEPA** | Human-JEPA: A Human-Centric Vision Model that Perceives and Anticipates | F3 | arXiv 2026 | 锚定冻结目标 | ★★ | [Paper](https://arxiv.org/abs/2608.21160) |
| P128 | 2026-08-07 | **UniJEPA** | UniJEPA: A Unified Joint-Embedding Predictive Architecture for Task-Agnostic Visual World Modeling | F4 | ICML 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2608.07409) |
| P127 | 2026-07-28 | **INTACT** | INTACT: Isomorphic Intent-to-Action Learning for Search-Free World Models | F4 | arXiv 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2607.26056) · [Code](https://github.com/zju3dv/INTACT-JEPA) |
| P126 | 2026-07-09 | **JEPA for AI-Native 6G** | JEPA for AI-Native 6G: Predictive Representations and Open Challenges | F13 | arXiv 2026 | 综述/教程 | ★★ | [Paper](https://arxiv.org/abs/2607.09798) |
| P125 | 2026-07-04 | **SiamJEPA** | SiamJEPA: On the Role of Siamese Student Encoders in JEPA | F2 | arXiv 2026 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2607.04044) |
| P124 | 2026-06-30 | **AdaJEPA** | AdaJEPA: An Adaptive Latent World Model | F4 | arXiv 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2606.32026) · [Code](https://github.com/agentic-learning-ai-lab/adajepa) |
| P123 | 2026-06-25 | **JEPA 世界模型泛化理论** | A Generalization Theory for JEPA-Based World Models | F1 | arXiv 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2606.27014) |
| P122 | 2026-06-23 | **MJEPA（音视频）** | MJEPA: A Simple and Scalable Joint-Embedding Predictive Architecture for Audio-Visual Learning | F6 | arXiv 2026 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2606.25225) · [Code](https://github.com/facebookresearch/MJEPA) |
| P121 | 2026-06-22 | **P-JEPA** | P-JEPA: Procedural Video Representation Learning via Joint Embedding Predictive Architecture | F3 | arXiv 2026 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2606.23256) |
| P120 | 2026-06-12 | **JetParticle-JEPA** | JetParticle-JEPA: An Efficient Self-Supervised Representation Learning method for Jet Tagging in High-Energy Physics | F13 | arXiv 2026 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2606.14813) |
| P119 | 2026-05-25 | **When Does LeJEPA Learn a WM?** | When Does LeJEPA Learn a World Model? | F1 | NeurIPS 2026 | SIGReg | ★★★★ | [Paper](https://arxiv.org/abs/2605.26379) |
| P118 | 2026-05-24 | **DLLM-JEPA** | DLLM-JEPA: Joint Embedding Predictive Architectures for Masked Diffusion Language Models | F5 | ICML 2026 SPIGM Workshop | — | ★★ | [Paper](https://arxiv.org/abs/2606.00091) |
| P117 | 2026-05-20 | **stable-worldmodel** | stable-worldmodel: A Platform for Reproducible World Modeling Research and Evaluation | F4 | arXiv 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2605.21800) · [Code](https://github.com/galilai-group/stable-worldmodel) |
| P116 | 2026-05-08 | **ProteinJEPA** | ProteinJEPA: Latent prediction complements protein language models | F10 | arXiv 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2605.07554) |
| P115 | 2026-05-05 | **TC-JEPA（文本条件）** | Text-Conditional JEPA for Learning Semantically Rich Visual Representations | F2 | ICML 2026 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2605.03245) |
| P114 | 2026-04-03 | **HWM（分层规划）** | Hierarchical Planning with Latent World Models | F4 | CoRL 2026 | VICReg 类 | ★★★ | [Paper](https://arxiv.org/abs/2604.03208) · [Code](https://github.com/kevinghst/HWM_PLDM) |
| P113 | 2026-04-01 | **PI-JEPA** | PI-JEPA: Label-Free Surrogate Pretraining for Coupled Multiphysics Simulation via Operator-Split Latent Prediction | F13 | arXiv 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2604.01349) |
| P112 | 2026-03-26 | **高斯联合嵌入 GJE** | Gaussian Joint Embeddings For Self-Supervised Representation Learning | F1 | arXiv 2026 | 概率（高斯）预测 | ★★ | [Paper](https://arxiv.org/abs/2603.26799) |
| P111 | 2026-03-23 | **ThinkJEPA** | ThinkJEPA: Empowering Latent World Models with Large Vision-Language Reasoning Model | F4 | NeurIPS 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2603.22281) · [Code](https://github.com/Hai-chao-Zhang/ThinkJEPA) |
| P110 | 2026-03-20 | **Var-JEPA** | Var-JEPA: A Variational Formulation of the Joint-Embedding Predictive Architecture - Bridging Predictive and Generative Self-Supervised Learning | F1 | ICML 2026 | 变分（ELBO） | ★★★ | [Paper](https://arxiv.org/abs/2603.20111) |
| P109 | 2026-03-15 | **V-JEPA 2.1** | V-JEPA 2.1: Unlocking Dense Features in Video Self-Supervised Learning | F3 | arXiv 2026 | EMA+SG + 稠密损失 | ★★★★★ | [Paper](https://arxiv.org/abs/2603.14482) · [Code](https://github.com/facebookresearch/vjepa2) |
| P108 | 2026-03-13 | **LeWorldModel（LeWM）** | LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels | F4 | arXiv 2026 | SIGReg | ★★★★★ | [Paper](https://arxiv.org/abs/2603.19312) · [Code](https://github.com/lucas-maes/le-wm) |
| P107 | 2026-03-12 | **时间拉直（Temporal Straightening）** | Temporal Straightening for Latent Planning | F4 | ICML 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2603.12231) |
| P106 | 2026-03 | **X-JEPA** | X-JEPA: A Novel Joint Learning Cross-Modal Predictive Alignment Framework for Remote Sensing Image Retrieval | F11 | WACV 2026 | — | ★★ | [Paper](https://openaccess.thecvf.com/content/WACV2026/html/Choudhury_X-JEPA_A_Novel_Joint_Learning_Cross-Modal_Predictive_Alignment_Framework_for_WACV_2026_paper.html) |
| P105 | 2026-02-22 | **US-JEPA** | US-JEPA: A Joint Embedding Predictive Architecture for Ultrasound | F10 | arXiv 2026 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2602.19322) |
| P104 | 2026-02-20 | **JEPA-Bisim（不变表示规划）** | Learning Invariant Visual Representations for Planning with Joint-Embedding Predictive World Models (v2: JEPA-Bisim) | F4 | arXiv 2026 | 互模拟正则 | ★★ | [Paper](https://arxiv.org/abs/2602.18639) |
| P103 | 2026-02-19 | **JEPA-DNA** | JEPA-DNA: Grounding Genomic Foundation Models through Joint-Embedding Predictive Architectures | F10 | arXiv 2026 | — | ★★★ | [Paper](https://arxiv.org/abs/2602.17162) · [Code](https://github.com/NVIDIA-BioNeMo/JEPA-DNA) |
| P102 | 2026-02-11 | **Causal-JEPA** | Causal-JEPA: Learning World Models through Object-Level Latent Masking | F4 | ICML 2026 | VICReg 类 | ★★★ | [Paper](https://arxiv.org/abs/2602.11389) · [Code](https://github.com/galilai-group/cjepa) |
| P101 | 2026-02-10 | **VLA-JEPA** | VLA-JEPA: Enhancing Vision-Language-Action Model with Latent World Model | F4 | ECCV 2026 | EMA/冻结目标 | ★★★ | [Paper](https://arxiv.org/abs/2602.10098) · [Code](https://github.com/ginwind/VLA-JEPA) |
| P100 | 2026-02-04 | **MTS-JEPA** | MTS-JEPA: Multi-Resolution Joint-Embedding Predictive Architecture for Time-Series Anomaly Prediction | F9 | SDM 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2602.04643) |
| P099 | 2026-02-03 | **EB-JEPA 库** | A Lightweight Library for Energy-Based Joint-Embedding Predictive Architectures | F1 | ICLR 2026 世界模型 Workshop | VICReg 类 + SIGReg（可选） | ★★★★ | [Paper](https://arxiv.org/abs/2602.03604) · [Code](https://github.com/facebookresearch/eb_jepa) |
| P098 | 2026-02-02 | **Cell-JEPA** | Cell-JEPA: Latent Representation Learning for Single-Cell Transcriptomics | F10 | arXiv 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2602.02093) |
| P097 | 2026-02-02 | **EchoJEPA** | EchoJEPA: A Latent Predictive Foundation Model for Echocardiography | F10 | arXiv 2026 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2602.02603) · [Code](https://github.com/bowang-lab/EchoJEPA) |
| P096 | 2026-02-01 | **Rectified LpJEPA** | Rectified LpJEPA: Joint-Embedding Predictive Architectures with Sparse and Maximum-Entropy Representations | F1 | ICML 2026 | 整流广义高斯（稀疏） | ★★★ | [Paper](https://arxiv.org/abs/2602.01456) |
| P095 | 2026-01-29 | **Drive-JEPA** | Drive-JEPA: Video JEPA Meets Multimodal Trajectory Distillation for End-to-End Driving | F4 | arXiv 2026 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2601.22032) |
| P094 | 2026-01-28 | **WirelessJEPA** | WirelessJEPA: A Multi-Antenna Foundation Model using Spatio-temporal Wireless Latent Predictions | F13 | arXiv 2026 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2601.20190) |
| P093 | 2026-01-22 | **RadJEPA** | RadJEPA: Radiology Encoder for Chest X-Rays via Joint Embedding Predictive Architecture | F10 | arXiv 2026 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2601.15891) |
| P092 | 2026-01-20 | **VJEPA（变分）** | VJEPA: Variational Joint Embedding Predictive Architectures as Probabilistic World Models | F1 | arXiv 2026 | 变分概率预测 | ★★ | [Paper](https://arxiv.org/abs/2601.14354) |
| P091 | 2026-01-01 | **BERT-JEPA（BEPA）** | BERT-JEPA: Reorganizing CLS Embeddings for Language-Invariant Semantics | F5 | arXiv 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2601.00366) |
| P090 | 2026 | **JEPA/世界模型/因果表示批判性综述** | Predicting representations, modeling worlds, recovering causes: A critical review of JEPA, world models, and causal representation learning | F14 | Neurocomputing 2026/2027 | — | ★★ | [Paper](https://www.sciencedirect.com/science/article/pii/S0925231226026779) |
| P089 | 2026 | **从 JEPA 到世界模型综述** | From Joint-Embedding Prediction to World Models: A Survey | F14 | 预印本 2026 | — | ★★★ | [Paper](https://catqing521.github.io/jepa-world-models-survey/dist/) · [Code](https://github.com/CatQing521/jepa-world-models-survey) |
| P088 | 2025-12-30 | **JEPA-WMs** | What Drives Success in Physical Planning with Joint-Embedding Predictive World Models? | F4 | arXiv 2025 | 冻结预训练编码器 | ★★★★ | [Paper](https://arxiv.org/abs/2512.24497) · [Code](https://github.com/facebookresearch/jepa-wms) |
| P087 | 2025-12-28 | **价值引导规划** | Value-guided action planning with JEPA world models | F4 | World Modeling Workshop 2026 | — | ★★ | [Paper](https://arxiv.org/abs/2601.00844) |
| P086 | 2025-12-22 | **JEPA-Reasoner** | JEPA-Reasoner: Decoupling Latent Reasoning from Token Generation | F5 | arXiv 2025 | — | ★★★ | [Paper](https://arxiv.org/abs/2512.19171) |
| P085 | 2025-12-22 | **KerJEPA** | KerJEPA: Kernel Discrepancies for Euclidean Self-Supervised Learning | F1 | arXiv 2025 | 核差异正则（MMD 等） | ★★★ | [Paper](https://arxiv.org/abs/2512.19605) |
| P084 | 2025-12-11 | **VL-JEPA** | VL-JEPA: Joint Embedding Predictive Architecture for Vision-language | F5 | arXiv 2025 | InfoNCE | ★★★★★ | [Paper](https://arxiv.org/abs/2512.10942) |
| P083 | 2025-12-08 | **JEPA 语音分词器** | JEPA as a Neural Tokenizer: Learning Robust Speech Representations with Density Adaptive Attention | F6 | NeurIPS 2025 UniReps Workshop | — | ★★ | [Paper](https://arxiv.org/abs/2512.07168) |
| P082 | 2025-12 | **JEPA 教程（ACM CSUR）** | Tutorial on Joint Embedding Predictive Architectures (JEPA): Foundations, Applications, and Future Directions | F14 | ACM Computing Surveys 2026 | — | ★★★ | [Paper](https://dl.acm.org/doi/10.1145/3872435) |
| P081 | 2025-11-23 | **CrossJEPA** | CrossJEPA: Cross-Modal Joint-Embedding Predictive Architecture for Efficient 3D Representation Learning from 2D Images | F7 | arXiv 2025 | 冻结 2D 教师 | ★★ | [Paper](https://arxiv.org/abs/2511.18424) |
| P080 | 2025-11-21 | **DSeq-JEPA** | DSeq-JEPA: Discriminative Sequential Joint-Embedding Predictive Architecture | F2 | ECCV 2026 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2511.17354) |
| P079 | 2025-11-12 | **Koopman 不变量解释** | Koopman Invariants as Drivers of Emergent Time-Series Clustering in Joint-Embedding Predictive Architectures | F9 | arXiv 2025 | — | ★★ | [Paper](https://arxiv.org/abs/2511.09783) |
| P078 | 2025-11-11 | **LeJEPA** | LeJEPA: Provable and Scalable Self-Supervised Learning Without the Heuristics | F1 | arXiv 2025 | SIGReg（各向同性高斯） | ★★★★★ | [Paper](https://arxiv.org/abs/2511.08544) · [Code](https://github.com/galilai-group/lejepa) |
| P077 | 2025-10-22 | **V-JEPA 2 物理奖励** | Improving the Physics of Video Generation with VJEPA-2 Reward Signal | F12 | ICCV 2025 Workshop | — | ★★ | [Paper](https://arxiv.org/abs/2510.21840) |
| P076 | 2025-10-07 | **JEPA 学到数据密度** | Gaussian Embeddings: How JEPAs Secretly Learn Your Data Density | F1 | arXiv 2025 | — | ★★★ | [Paper](https://arxiv.org/abs/2510.05949) |
| P075 | 2025-10-01 | **JEPA-T** | JEPA-T: Joint-Embedding Predictive Architecture with Text Fusion for Image Generation | F12 | arXiv 2025 | — | ★★ | [Paper](https://arxiv.org/abs/2510.00974) · [Code](https://github.com/justin-herry/JEPA-T) |
| P074 | 2025-10-01 | **TD-JEPA** | TD-JEPA: Latent-predictive Representations for Zero-Shot Reinforcement Learning | F4 | arXiv 2025 | TD 式潜预测 | ★★★ | [Paper](https://arxiv.org/abs/2510.00739) · [Code](https://github.com/facebookresearch/td_jepa) |
| P073 | 2025-09-29 | **TS-JEPA** | Joint Embeddings Go Temporal | F9 | NeurIPS 2024 Workshop | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2509.25449) |
| P072 | 2025-09-29 | **SALT** | Rethinking JEPA: Compute-Efficient Video SSL with Frozen Teachers | F3 | arXiv 2025 | 冻结教师（无 EMA） | ★★★ | [Paper](https://arxiv.org/abs/2509.24317) |
| P071 | 2025-09-27 | **WavJEPA** | WavJEPA: Semantic learning unlocks robust audio foundation models for raw waveforms | F6 | arXiv 2025 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2509.23238) · [Code](https://github.com/labhamlet/wavjepa) |
| P070 | 2025-09-18 | **多模态临床 JEPA** | Self-supervised learning of imaging and clinical signatures using a multimodal joint-embedding predictive architecture | F10 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2509.15470) |
| P069 | 2025-09-12 | **辅助任务理论** | Why and How Auxiliary Tasks Improve JEPA Representations | F1 | arXiv 2025 | 辅助回归头 | ★★★ | [Paper](https://arxiv.org/abs/2509.12249) |
| P068 | 2025-09-11 | **LLM-JEPA** | LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures | F5 | arXiv 2025 | 嵌入距离（余弦）+ LLM 损失 | ★★★★★ | [Paper](https://arxiv.org/abs/2509.14252) · [Code](https://github.com/galilai-group/llm-jepa) |
| P067 | 2025-08-04 | **I-JEPA 特征归一化** | Elucidating the Role of Feature Normalization in IJEPA | F1 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2508.02829) |
| P066 | 2025-07-21 | **N-JEPA** | Improving Joint Embedding Predictive Architecture with Diffusion Noise | F12 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2507.15216) |
| P065 | 2025-07-04 | **EEG-VJEPA** | From Video to EEG: Adapting Joint Embedding Predictive Architecture to Uncover Saptiotemporal Dynamics in Brain Signal Analysis | F10 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2507.03633) |
| P064 | 2025-06-25 | **Audio-JEPA** | Audio-JEPA: Joint-Embedding Predictive Architecture for Audio Representation Learning | F6 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2507.02915) · [Code](https://github.com/LudovicTuncay/Audio-JEPA) |
| P063 | 2025-06-22 | **Polymer-JEPA** | Joint Embedding Predictive Architecture for self-supervised pretraining on polymer molecular graphs | F8 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2506.18194) · [Code](https://github.com/Intelligent-molecular-systems/Polymer-JEPA) |
| P062 | 2025-06-11 | **V-JEPA 2 / V-JEPA 2-AC** | V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning | F3 | arXiv 2025 | EMA+SG | ★★★★★ | [Paper](https://arxiv.org/abs/2506.09985) · [Code](https://github.com/facebookresearch/vjepa2) |
| P061 | 2025-05-06 | **seq-JEPA** | seq-JEPA: Autoregressive Predictive Learning of Invariant-Equivariant World Models | F2 | arXiv 2025 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2505.03176) · [Code](https://github.com/hafezgh/seq-jepa) |
| P060 | 2025-04-10 | **JEPA4Rec** | JEPA4Rec: Learning Effective Language Representations for Sequential Recommendation via Joint Embedding Predictive Architecture | F5 | arXiv 2025 | — | ★★ | [Paper](https://arxiv.org/abs/2504.10512) |
| P059 | 2025-04-04 | **REJEPA** | REJEPA: A Novel Joint-Embedding Predictive Architecture for Efficient Remote Sensing Image Retrieval | F11 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2504.03169) |
| P058 | 2025-03-09 | **TI-JEPA** | TI-JEPA: An Innovative Energy-based Joint Embedding Strategy for Text-Image Multimodal Systems | F5 | arXiv 2025 | 能量式 | ★★ | [Paper](https://arxiv.org/abs/2503.06380) |
| P057 | 2025-02-25 | **SCOTT + MIM-JEPA** | Escaping The Big Data Paradigm in Self-Supervised Representation Learning | F2 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2502.18056) |
| P056 | 2025-02-20 | **PLDM** | Learning from Reward-Free Offline Data: A Case for Planning with Latent Dynamics Models | F4 | arXiv 2025 | VICReg 类 + 逆动力学 | ★★★★ | [Paper](https://arxiv.org/abs/2502.14819) · [Code](https://github.com/vladisai/PLDM) |
| P055 | 2025-02-17 | **直觉物理涌现** | Intuitive physics understanding emerges from self-supervised pretraining on natural videos | F3 | arXiv 2025 | EMA+SG | ★★★★ | [Paper](https://arxiv.org/abs/2502.11831) · [Code](https://github.com/facebookresearch/jepa-intuitive-physics) |
| P054 | 2025-02-09 | **EgoAgent** | EgoAgent: A Joint Predictive Agent Model in Egocentric Worlds | F4 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2502.05857) |
| P053 | 2025-02-02 | **PCR（Predict-Cluster-Refine）** | Predict, Cluster, Refine: A Joint Embedding Predictive Self-Supervised Framework for Graph Representation Learning | F8 | arXiv 2025 | — | ★★ | [Paper](https://arxiv.org/abs/2502.01684) |
| P052 | 2025-01-24 | **ACT-JEPA** | ACT-JEPA: Novel Joint-Embedding Predictive Architecture for Efficient Policy Representation Learning | F4 | arXiv 2025 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2501.14622) · [Code](https://github.com/act-jepa/act-jepa) |
| P051 | 2025-01-09 | **AD-L-JEPA** | Self-Supervised Representation Learning with Joint Embedding Predictive Architecture for Automotive LiDAR Object Detection | F7 | arXiv 2025 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2501.04969) |
| P050 | 2025 | **JEPA 与世界模型综述** | A Survey on Joint Embedding Predictive Architectures and World Models | F14 | SSRN 2025 | — | ★★★ | [Paper](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5772122) · [Code](https://github.com/AI-in-Transportation-Lab/awesome-jepa) |
| P049 | 2024-12-18 | **AnySat** | AnySat: One Earth Observation Model for Many Resolutions, Scales, and Modalities | F11 | arXiv 2024 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2412.14123) · [Code](https://github.com/gastruc/AnySat) |
| P048 | 2024-12-14 | **VJ-VCR** | Video Representation Learning with Joint-Embedding Predictive Architectures | F3 | arXiv 2024 | 方差-协方差正则 | ★★★ | [Paper](https://arxiv.org/abs/2412.10925) |
| P047 | 2024-11-07 | **DINO-WM** | DINO-WM: World Models on Pre-trained Visual Features enable Zero-shot Planning | F4 | ICML 2025 | 冻结 DINOv2 编码器 | ★★★★ | [Paper](https://arxiv.org/abs/2411.04983) · [Code](https://github.com/gaoyuezhou/dino_wm) |
| P046 | 2024-10-25 | **C-JEPA（对比 JEPA）** | Connecting Joint-Embedding Predictive Architecture with Contrastive Self-supervised Learning | F1 | NeurIPS 2024 | EMA + VICReg | ★★★ | [Paper](https://arxiv.org/abs/2410.19560) |
| P045 | 2024-10-11 | **ECG-JEPA（12 导联）** | Learning General Representation of 12-Lead Electrocardiogram with a Joint-Embedding Predictive Architecture | F10 | arXiv 2024 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2410.08559) · [Code](https://github.com/sehunfromdaegu/ECG_JEPA) |
| P044 | 2024-10-07 | **T-JEPA（表格）** | T-JEPA: Augmentation-Free Self-Supervised Learning for Tabular Data | F9 | ICLR 2025 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2410.05016) |
| P043 | 2024-10-02 | **D-JEPA** | Denoising with a Joint-Embedding Predictive Architecture | F12 | arXiv 2024 | — | ★★★ | [Paper](https://arxiv.org/abs/2410.03755) |
| P042 | 2024-10-02 | **ECG JEPA（Weimann）** | Self-Supervised Pre-Training with Joint-Embedding Predictive Architecture Boosts ECG Classification Performance | F10 | arXiv 2024 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2410.13867) · [Code](https://github.com/kweimann/ECG-JEPA) |
| P041 | 2024-09-28 | **Brain-JEPA** | Brain-JEPA: Brain Dynamics Foundation Model with Gradient Positioning and Spatiotemporal Masking | F10 | NeurIPS 2024 Spotlight | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2409.19407) · [Code](https://github.com/Eric-LRL/Brain-JEPA) |
| P040 | 2024-09-24 | **3D-JEPA** | 3D-JEPA: A Joint Embedding Predictive Architecture for 3D Self-Supervised Representation Learning | F7 | arXiv 2024 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2409.15803) |
| P039 | 2024-09-09 | **M3-JEPA** | M3-JEPA: Multimodal Alignment via Multi-gate MoE based on the Joint-Embedding Predictive Architecture | F5 | ICML 2025 | InfoNCE + JEPA | ★★★ | [Paper](https://arxiv.org/abs/2409.05929) |
| P038 | 2024-09 | **S-JEPA（骨架）** | S-JEPA: A Joint Embedding Predictive Architecture for Skeletal Action Recognition | F3 | ECCV 2024 | EMA+SG | ★★ | [Paper](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/4755_ECCV_2024_paper.php) |
| P037 | 2024-08-05 | **Stem-JEPA** | Stem-JEPA: A Joint-Embedding Predictive Architecture for Musical Stem Compatibility Estimation | F6 | ISMIR 2024 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2408.02514) · [Code](https://github.com/SonyCSLParis/Stem-JEPA) |
| P036 | 2024-07-03 | **JEPA 规避噪声特征** | How JEPA Avoids Noisy Features: The Implicit Bias of Deep Linear Self Distillation Networks | F1 | arXiv 2024（技术报告） | EMA+SG（线性分析） | ★★★★ | [Paper](https://arxiv.org/abs/2407.03475) |
| P035 | 2024-06-13 | **T-JEPA（轨迹）** | T-JEPA: A Joint-Embedding Predictive Architecture for Trajectory Similarity Computation | F9 | arXiv 2024 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2406.12913) |
| P034 | 2024-05-28 | **DMT-JEPA** | DMT-JEPA: Discriminative Masked Targets for Joint-Embedding Predictive Architecture | F2 | arXiv 2024 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2405.17995) |
| P033 | 2024-05-16 | **LaT-PFN** | LaT-PFN: A Joint Embedding Predictive Architecture for In-context Time-series Forecasting | F9 | arXiv 2024 | — | ★★★ | [Paper](https://arxiv.org/abs/2405.10093) · [Code](https://github.com/StijnVerdenius/Lat-PFN) |
| P032 | 2024-05-14 | **通用音频 JEPA 设计选择** | Investigating Design Choices in Joint-Embedding Predictive Architectures for General Audio Representation Learning | F6 | ICASSP 2024 SASB Workshop | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2405.08679) |
| P031 | 2024-04-25 | **Point-JEPA** | Point-JEPA: A Joint Embedding Predictive Architecture for Self-Supervised Learning on Point Cloud | F7 | WACV 2025 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2404.16432) · [Code](https://github.com/Ayumu-J-S/Point-JEPA) |
| P030 | 2024-03-18 | **S-JEPA（EEG 信号）** | S-JEPA: towards seamless cross-dataset transfer through dynamic spatial attention | F10 | Graz BCI Conference 2024 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2403.11772) |
| P029 | 2024-03-04 | **JEP-KD** | JEP-KD: Joint-Embedding Predictive Architecture Based Knowledge Distillation for Visual Speech Recognition | F6 | arXiv 2024 | — | ★★ | [Paper](https://arxiv.org/abs/2403.18843) |
| P028 | 2024-03-01 | **IWM（图像世界模型）** | Learning and Leveraging World Models in Visual Representation Learning | F2 | arXiv 2024 | EMA+SG | ★★★★ | [Paper](https://arxiv.org/abs/2403.00504) |
| P027 | 2024-02-15 | **V-JEPA** | Revisiting Feature Prediction for Learning Visual Representations from Video | F3 | TMLR 2024 | EMA+SG（L1） | ★★★★★ | [Paper](https://arxiv.org/abs/2404.08471) · [Code](https://github.com/facebookresearch/jepa) |
| P026 | 2023-12-07 | **LiDAR 指标** | LiDAR: Sensing Linear Probing Performance in Joint Embedding SSL Architectures | F1 | ICLR 2024 | — | ★★★ | [Paper](https://arxiv.org/abs/2312.04000) |
| P025 | 2023-11-27 | **A-JEPA** | A-JEPA: Joint-Embedding Predictive Architecture Can Listen | F6 | arXiv 2023 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2311.15830) |
| P024 | 2023-11-26 | **SAR-JEPA** | Predicting Gradient is Better: Exploring Self-Supervised Learning for SAR ATR with a Joint-Embedding Predictive Architecture | F11 | arXiv 2023 | EMA+SG | ★★ | [Paper](https://arxiv.org/abs/2311.15153) · [Code](https://github.com/waterdisappear/SAR-JEPA) |
| P023 | 2023-09-27 | **Graph-JEPA** | Graph-level Representation Learning with Joint-Embedding Predictive Architectures | F8 | TMLR | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2309.16014) · [Code](https://github.com/geriskenderi/graph-jepa) |
| P022 | 2023-07-31 | **StoP** | Stochastic positional embeddings improve masked image modeling | F1 | ICML 2024 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2308.00566) |
| P021 | 2023-07-24 | **MC-JEPA** | MC-JEPA: A Joint-Embedding Predictive Architecture for Self-Supervised Learning of Motion and Content Features | F3 | arXiv 2023 | VICReg | ★★★★ | [Paper](https://arxiv.org/abs/2307.12698) |
| P020 | 2023-06-05 | **潜变量 EBM 教程** | Introduction to Latent Variable Energy-Based Models: A Path Towards Autonomous Machine Intelligence | F0 | arXiv 2023（讲义） | — | ★★★★ | [Paper](https://arxiv.org/abs/2306.02572) |
| P019 | 2023-04-24 | **SSL Cookbook** | A Cookbook of Self-Supervised Learning | F0 | arXiv 2023 | 综述 | ★★★ | [Paper](https://arxiv.org/abs/2304.12210) |
| P018 | 2023-04-14 | **DINOv2** | DINOv2: Learning Robust Visual Features without Supervision | F0 | TMLR 2024 | EMA 自蒸馏 | ★★★ | [Paper](https://arxiv.org/abs/2304.07193) · [Code](https://github.com/facebookresearch/dinov2) |
| P017 | 2023-01-19 | **I-JEPA** | Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture | F2 | CVPR 2023 | EMA+SG | ★★★★★ | [Paper](https://arxiv.org/abs/2301.08243) · [Code](https://github.com/facebookresearch/ijepa) |
| P016 | 2022-12-14 | **data2vec 2.0** | Efficient Self-supervised Learning with Contextualized Target Representations for Vision, Speech and Language | F0 | ICML 2023 | EMA+SG | ★★★ | [Paper](https://arxiv.org/abs/2212.07525) |
| P015 | 2022-11-20 | **JEPA 偏好慢特征** | Joint Embedding Predictive Architectures Focus on Slow Features | F1 | NeurIPS 2022 SSL Workshop | VICReg | ★★★ | [Paper](https://arxiv.org/abs/2211.10831) |
| P014 | 2022-06-27 | **JEPA 立场论文（A Path Towards AMI）** | A Path Towards Autonomous Machine Intelligence (Version 0.9.2) | F0 | OpenReview 2022（v0.9.2） | 正则化 EBM（推荐 VICReg） | ★★★★★ | [Paper](https://openreview.net/forum?id=BZ5a1r-kVsf) |
| P013 | 2022-04-14 | **MSN** | Masked Siamese Networks for Label-Efficient Learning | F0 | ECCV 2022 | 原型匹配 + EMA | ★★★ | [Paper](https://arxiv.org/abs/2204.07141) |
| P012 | 2022-02-07 | **data2vec** | data2vec: A General Framework for Self-supervised Learning in Speech, Vision and Language | F0 | ICML 2022 | EMA+SG | ★★★★ | [Paper](https://arxiv.org/abs/2202.03555) |
| P011 | 2021-11-15 | **iBOT** | iBOT: Image BERT Pre-Training with Online Tokenizer | F0 | ICLR 2022 | EMA 在线分词器 | ★★★ | [Paper](https://arxiv.org/abs/2111.07832) |
| P010 | 2021-11-11 | **MAE** | Masked Autoencoders Are Scalable Vision Learners | F0 | CVPR 2022 | 像素重建（生成式） | ★★★★ | [Paper](https://arxiv.org/abs/2111.06377) · [Code](https://github.com/facebookresearch/mae) |
| P009 | 2021-05-11 | **VICReg** | VICReg: Variance-Invariance-Covariance Regularization for Self-Supervised Learning | F0 | ICLR 2022 | 方差-不变性-协方差正则 | ★★★★ | [Paper](https://arxiv.org/abs/2105.04906) · [Code](https://github.com/facebookresearch/vicreg) |
| P008 | 2021-04-29 | **DINO** | Emerging Properties in Self-Supervised Vision Transformers | F0 | ICCV 2021 | EMA 教师 + centering/sharpening | ★★★ | [Paper](https://arxiv.org/abs/2104.14294) · [Code](https://github.com/facebookresearch/dino) |
| P007 | 2021-03-04 | **Barlow Twins** | Barlow Twins: Self-Supervised Learning via Redundancy Reduction | F0 | ICML 2021 | 冗余消减（互相关→单位阵） | ★★★ | [Paper](https://arxiv.org/abs/2103.03230) |
| P006 | 2021-02-12 | **DirectPred** | Understanding self-supervised Learning Dynamics without Contrastive Pairs | F0 | ICML 2021 | 理论分析（无负样本） | ★★★ | [Paper](https://arxiv.org/abs/2102.06810) |
| P005 | 2020-11-20 | **SimSiam** | Exploring Simple Siamese Representation Learning | F0 | CVPR 2021 | SG（stop-gradient） | ★★★ | [Paper](https://arxiv.org/abs/2011.10566) |
| P004 | 2020-06-13 | **BYOL** | Bootstrap your own latent: A new approach to self-supervised Learning | F0 | NeurIPS 2020 | EMA+SG | ★★★★ | [Paper](https://arxiv.org/abs/2006.07733) |
| P003 | 2020-02-13 | **SimCLR** | A Simple Framework for Contrastive Learning of Visual Representations | F0 | ICML 2020 | InfoNCE 对比 | ★★★ | [Paper](https://arxiv.org/abs/2002.05709) |
| P002 | 2018-07-10 | **CPC** | Representation Learning with Contrastive Predictive Coding | F0 | arXiv 2018 | InfoNCE 对比 | ★★★ | [Paper](https://arxiv.org/abs/1807.03748) |
| P001 | 1993 | **Siamese 网络** | Signature Verification using a "Siamese" Time Delay Neural Network | F0 | NeurIPS 1993 | — | ★★★ | [Paper](https://papers.nips.cc/paper_files/paper/1993/file/288cc0ff022877bd3df94bc9360b9c5d-Paper.pdf) |
