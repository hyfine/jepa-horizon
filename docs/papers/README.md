# JEPA Landmark Paper Deep Dives · 经典与前沿高价值论文精读库

> **原图版权与出处声明 / Figure Attribution Notice**
> 本目录中所有嵌入的原论文插图均直接提取自公开的 OpenReview / arXiv 原论文（`docs/papers/figures/<paper>/`），仅用于学术研究、技术教学与开源社区导读。**每一张插图下方均明确标注原作者、论文标题、年份/会议、原图编号及原始链接**，版权归原论文作者及出版机构所有。

本精读库精选贯穿 **JEPA（Joint Embedding Predictive Architecture）** 从思想奠基到 2026 年分层端到端世界模型的 **6 篇高价值里程碑精读**（收录 **29 张一手原论文高清插图**）：

| # | 精读文档 | 核心论文 | 时间 / 机构 | 关键突破 | 原论文图数 |
|---:|---|---|---|---|---:|
| 1 | [**LeCun 2022 立场论文精读**](./lecun-2022-ami-jepa.md) | *A Path Towards Autonomous Machine Intelligence (v0.9.2)* | 2022-06 · Yann LeCun (Meta AI / NYU) | AMI 六模块认知架构、Mode-1/Mode-2 规划、EBM、JEPA 与 H-JEPA 蓝图、非对比四准则 | 7 |
| 2 | [**I-JEPA 精读**](./i-jepa-2023.md) | *Self-Supervised Learning from Images with a JEPA* (`arXiv:2301.08243`) | 2023-01 · Meta FAIR (CVPR 2023) | 首个图像 JEPA：Multi-Block 掩码 + 表示空间预测，无需手工增广且效率超 MAE 10×+ | 3 |
| 3 | [**V-JEPA 2 & 2-AC 精读**](./v-jepa-2-2025.md) | *V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning* (`arXiv:2506.09985`) | 2025-06 · Meta FAIR | 100 万小时视频缩放至 1B ViT-g + <62h DROID 后训练，真机 Franka 零样本 MPC 规划 | 4 |
| 4 | [**LeJEPA & SIGReg 精读**](./lejepa-sigreg-2025.md) | *LeJEPA: Provable and Scalable SSL Without the Heuristics* (`arXiv:2511.08544`) | 2025-11 · Balestriero & LeCun (NYU / Brown) | 证明各向同性高斯最优性，提出单超参线性复杂度 SIGReg，终结 EMA/SG 启发式调参 | 4 |
| 5 | [**VL-JEPA 精读**](./vl-jepa-2025.md) | *VL-JEPA: Joint Embedding Predictive Architecture for Vision-language* (`arXiv:2512.10942`) | 2025-12 · Meta FAIR / HKUST / NYU | 预测连续文本嵌入替代逐 token 生成：可训练参数少 50%，选择性解码减少 2.85× 解码 | 3 |
| 6 | [**LeWM & H-JEPA 2026 前沿精读**](./h-jepa-lewm-2026.md) | *LeWorldModel* (`arXiv:2603.19312`) & *H-JEPA* (`arXiv:2610.06805`) | 2026-03 / 2026-10 · Mila / NYU / AMI Labs | 单 GPU 15M 端到端像素世界模型（48× 规划加速）+ AMI Labs 首个开源三层分层规划（18%→73.3%） | 8 |

> 配合使用：[交互式动态架构实验室](https://hyfine.github.io/jepa-horizon/#arch-lab) · [150 篇全量论文检索](https://hyfine.github.io/jepa-horizon/#papers) · [万字中文全景综述](../deep-dive-survey.zh-CN.md)
