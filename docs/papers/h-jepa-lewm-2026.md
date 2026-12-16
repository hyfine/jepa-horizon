# 论文精读 #6 · 2026 前沿双雄：LeWorldModel (LeWM) 与 AMI Labs 分层 H-JEPA

> **论文信息（双篇联读）**
> 1. **LeWorldModel (LeWM)**：Lucas Maes, Quentin Le Lidec, Damien Scieur, Yann LeCun, Randall Balestriero（Mila / NYU / Brown）· 2026-03-13 · [arXiv:2603.19312](https://arxiv.org/abs/2603.19312) · 代码 [lucas-maes/le-wm](https://github.com/lucas-maes/le-wm)（4,712★, MIT）
> 2. **H-JEPA（AMI Labs 首个公开技术成果）**：Wancong Zhang, Basile Terver, Michael Rabbat, Yann LeCun, Randall Balestriero 等（AMI Labs / NYU / INRIA Paris / Brown）· 2026-10-05 · [arXiv:2610.06805](https://arxiv.org/abs/2610.06805) · 代码 [kevinghst/H-JEPA](https://github.com/kevinghst/H-JEPA)（264★, MIT）· [HF 93 组权重 (`jepa-world-models/h-jepa`)](https://huggingface.co/jepa-world-models/h-jepa)

---

## 1. 因果脉络：2025 年世界模型留下的“三座大山”

2024–2025 年的三篇代表作分别留下一个硬痛点：
- **DINO-WM / V-JEPA 2-AC**：依赖庞大的**冻结基础模型编码器**，每帧上百个 patch token 导致规划缓慢且表示未针对控制任务端到端优化；
- **PLDM**：虽然能端到端从像素训练，但需要同时调优 **6 个损失超参数**（VICReg 各项 + 逆动力学等），极难复现；
- **所有扁平单层世界模型**：一进入 50+ 步长程导航/操作，误差累积与搜索空间爆炸便使成功率骤降。

**2026 年的 LeWM 与 H-JEPA 构成完美接力棒**：前者用 **SIGReg** 彻底解决“单卡端到端像素世界模型”与规划速度问题，后者在 LeWM 底座上首次端到端兑现 LeCun 2022 立场论文中的 **H-JEPA 分层规划**！

---

## 2. 上篇 · LeWorldModel (LeWM)：仅两项损失、单 GPU、规划快至 48 倍

### 2.1 世界模型范式定位与极简训练管线（原论文 Figure 1 & Figure 2）

![潜世界模型范式分类对比](./figures/lewm/fig02_wm_taxonomy.png)

> **图 1（LeWM 原论文 Figure 2）**：潜世界模型四大范式对比——冻结特征（DINO-WM）非端到端且规划慢；早期端到端（PLDM）需 6 个复杂正则超参；**LeWM 仅凭“下一嵌入预测 + SIGReg”两项损失实现稳定端到端像素训练（唯一权衡超参 $\lambda$）**。
> **出处**：Lucas Maes et al., *LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels*, March 2026 (`arXiv:2603.19312v3`), Figure 2 ([arxiv.org/abs/2603.19312](https://arxiv.org/abs/2603.19312)).

![LeWorldModel 端到端像素训练管线](./figures/lewm/fig01_lewm_pipeline.png)

> **图 2（LeWM 原论文 Figure 1）**：LeWM 训练流程——原始像素帧 $o_{1:T}$ 经共享紧凑 ViT 编码为低维潜状态 $z_{1:T}$，动作 $a_{1:T}$ 经零初始化 AdaLN 注入因果预测器预测下一潜状态 $\hat z_{t+1}$，总损失仅由 L2 预测项 + $\lambda\cdot\mathrm{SIGReg}(Z)$ 组成（无 EMA、无 Stop-Gradient）。
> **出处**：Lucas Maes et al., *LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels*, March 2026 (`arXiv:2603.19312v3`), Figure 1 ([arxiv.org/abs/2603.19312](https://arxiv.org/abs/2603.19312)).

### 2.2 潜空间 CEM 规划与 OGBench-Cube 想象展开（原论文 Figure 4 & Figure 7）

![LeWM 潜空间规划流程](./figures/lewm/fig04_lewm_planning.png)

> **图 3（LeWM 原论文 Figure 4）**：给定初始观测 $o_1$ 与目标图像 $o_g$，LeWM 仅用紧凑单向量潜表示进行 CEM 规划——模型仅 **~15M 参数**、单张 GPU 数小时即可从头训练，规划速度最高比基于基础模型的 DINO-WM 快 **48 倍**。
> **出处**：Lucas Maes et al., *LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels*, March 2026 (`arXiv:2603.19312v3`), Figure 4 ([arxiv.org/abs/2603.19312](https://arxiv.org/abs/2603.19312)).

![LeWM 在 OGBench-Cube 上的解码潜规划展开](./figures/lewm/fig07_cube_rollout.png)

> **图 4（LeWM 原论文 Figure 7）**：OGBench-Cube 上的潜展开解码可视化（解码器仅用于事后可视化）——紧凑的 15M 端到端世界模型准确想象出机械臂推动方块后的物理状态演变。
> **出处**：Lucas Maes et al., *LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels*, March 2026 (`arXiv:2603.19312v3`), Figure 7 ([arxiv.org/abs/2603.19312](https://arxiv.org/abs/2603.19312)).

---

## 3. 下篇 · H-JEPA（AMI Labs 首个开源交付）：时间与表示双分层破解长程规划

### 3.1 核心设计：每一层在自己的时间尺度与潜空间里预测（原论文 Figure 1）

与仅在单一潜空间做跳步预测的 HWM 不同，**H-JEPA** 端到端堆叠 2–3 层动作条件 JEPA（直接构建在 LeWM 与 `stable-worldmodel` 之上）：
- **Level 1**：ViT-Tiny 编码 `64×64` 像素，预测单步原始动作后果；
- **Level 2 / Level 3**：2 层 Latent MLP 聚合下层状态时间窗口，序列编码器把下层动作块压缩为“宏动作”，在各自更抽象、步幅更长的潜空间中做远期预测；
- **自顶向下规划**：顶层朝最终目标 $s_{\text{goal}}^{(3)}$ 优化，将其第一步预测状态作为中层子目标，逐层下传直至底层输出原始控制动作！

![H-JEPA 三层分层抽象与 Visual AntMaze 规划效果](./figures/hjepa/fig01_hjepa_teaser.png)

> **图 5（H-JEPA 原论文 Figure 1）**：多时间尺度分层抽象支持长程视觉规划——在 Visual AntMaze 上，三层 H-JEPA 自顶向下逐层生成子目标，以更低的规划算力将成功率从扁平 LeWM 的 **18.0%** 跃升至 **73.3%**（在 FourRoom 干扰环境中从 **40.7%** 提升至 **96.0%**）。
> **出处**：Wancong Zhang et al. (AMI Labs, NYU, INRIA Paris, Brown), *H-JEPA: End-to-End Learning of Hierarchical World Models for Visual Planning*, Oct 2026 (`arXiv:2610.06805v2`), Figure 1 ([arxiv.org/abs/2610.06805](https://arxiv.org/abs/2610.06805)).

### 3.2 为什么分层有效？选择性抽象与规划能量面拉直（原论文 Figure 4 & Figure 7）

H-JEPA 最有洞察力的发现来自两项诊断实验：
1. **选择性抽象（Figure 4）**：随着层级升高，探针发现高频局部关节细节被主动过滤，而全局空间位置与房间拓扑被高保真保留；
2. **规划代价几何显著变平滑（Figure 7）**：底层潜距离在穿墙迷宫中存在大量局部极小值（规划器易撞墙卡死），而高层潜空间的距离热力图沿着真实可达走廊单调递增（子目标代价单调性达 **0.89–1.00**，远高于扁平全视界代价的 0.48–0.75）！

| 原论文 Figure 4：跨层选择性抽象探测 | 原论文 Figure 7：三层潜空间规划代价几何热力图 |
|---|---|
| ![H-JEPA 跨层级选择性抽象探测](./figures/hjepa/fig04_depth_probes.png) | ![H-JEPA 三层潜空间代价距离热力图](./figures/hjepa/fig07_cost_heatmaps.png) |

> **图 6 & 图 7（H-JEPA 原论文 Figure 4 & Figure 7）**：左：四层 H-JEPA 各层对细粒度 vs 全局变量的 MLP 探针误差，证实高层自然丢弃高频控制细节；右：AntMaze 中各层潜空间到目标锚点 $\star$ 的距离热力图（蓝近红远），高层能量面沿迷宫走廊高度平滑，彻底消除局部陷阱。
> **出处**：Wancong Zhang et al., *H-JEPA: End-to-End Learning of Hierarchical World Models for Visual Planning*, Oct 2026 (`arXiv:2610.06805v2`), Figure 4 & Figure 7 ([arxiv.org/abs/2610.06805](https://arxiv.org/abs/2610.06805)).

### 3.3 诚实的工程边界：场景多样性与逆动力学损失（原论文 Figure 9）

作者非常坦诚地披露了两个关键局限（极为宝贵的工程避坑指南）：
1. **短回合任务反而不适合过深层级**：在 Push-T 上，三层 H-JEPA 因回合过短导致可用训练切片仅剩 LeWM 的 58%，表现不如单层；
2. **真实多样背景（DROID）必须加逆动力学损失（IDM）**：在视觉高度多样的真实机器人视频中，若只用纯预测 + SIGReg，编码器会掉入**慢特征坍塌**（只编码静态背景而忽略机械臂运动，得分为 0）；加入逆动力学损失后立即恢复有效控制，且两层 H-JEPA 以更低规划预算超越单层 LeWM+IDM 与 HWM！

![DROID 场景多样性下逆动力学损失的必要性与两层 H-JEPA 增益](./figures/hjepa/fig09_droid_idm.png)

> **图 8（H-JEPA 原论文 Figure 9）**：在视觉背景高度多样的 DROID 真实机器人数据上，无逆动力学损失的 LeWM 发生慢特征坍塌（得分归零）；加入 IDM 后两层 H-JEPA 在更低规划预算下取得最佳离线规划保真度。
> **出处**：Wancong Zhang et al., *H-JEPA: End-to-End Learning of Hierarchical World Models for Visual Planning*, Oct 2026 (`arXiv:2610.06805v2`), Figure 9 ([arxiv.org/abs/2610.06805](https://arxiv.org/abs/2610.06805)).

---

## 4. 2026 年 11–12 月最新接力：把 H-JEPA 推向实时与抗漂移

H-JEPA 发布仅两个月，社区立刻沿着它的两大剩余痛点交出了三份亮眼答卷：
- **痛点 A：测试时迭代梯度规划占总耗时 97.7%** → **[WARP-JEPA](https://arxiv.org/abs/2611.10806)**（2026-11-07，MIT 代码 `hideinsewer/WARP-JEPA`）在冻结的 H-JEPA 上训练“世界模型在环”多候选摊销轨迹提议器，将长程推理提速 **9.6–18.8×** 且任务成功率最高再提 **+33.3pp**！
- **痛点 B：自回归展开的特征漂移失配** → **[Drift-JEPA](https://arxiv.org/abs/2612.22331)**（2026-12-14，AAAI 2027）构建漂移经验池 + 条件风险估计器开展恢复训练，零额外推理开销下六项任务平均规划成功率达 **69.9%**（超 JEPA-WM +22.2pp）。
- **痛点 C：纯展开超远距离退化** → **[Short Hops, Long Plans](https://arxiv.org/abs/2612.11606)**（2026-12-07）提出在离线状态图上做全局搜索、让 JEPA 世界模型只负责可靠短跳的免训练方案。

> **返回索引**：[精读库总目录](./README.md) · [LeCun 2022 立场论文精读](./lecun-2022-ami-jepa.md) · [在线交互式观测台](https://hyfine.github.io/jepa-horizon/#arch-lab)
