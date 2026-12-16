# JEPA 架构与工程实践速查指南（中文）

> 配套 [交互式动态架构实验室](https://hyfine.github.io/jepa-horizon/#arch-lab) 与 [万字技术深度综述全文](./deep-dive-survey.zh-CN.md)。

## 1. 统一能量模型形式化

从 `I-JEPA`、`V-JEPA 2/2.1` 到 `LeJEPA`、`VL-JEPA`、`LeWorldModel` 与 `H-JEPA`，所有 JEPA 变体均可写为同一套“预测能量项 + 防坍塌正则项”目标：

```text
L(θ, φ) = E_(x,y,z) [ D( g_φ( f_θ(x), z ),  sg( f̄_θ̄(y) ) ) ]  +  λ · R_anti-collapse( S_x, S_y )
```

| 关键旋钮 | 常见设计选项 | 代表方法 |
|---|---|---|
| **视图构造 `(x, y)`** | 空间 multi-block 掩码、~90% 时空块、历史→未来帧、Text↔Code 双视图、视觉→目标文本 | I-JEPA、V-JEPA 2、V-JEPA 2-AC、LLM-JEPA、VL-JEPA |
| **条件变量 `z`** | 目标块位置编码、光度变换参数、7-DoF 机械臂动作（AdaLN）、文本查询、随机潜变量 `z ~ p(z)` | I-JEPA、IWM、V-JEPA 2-AC、VL-JEPA、随机潜变量 S-JEPA |
| **目标编码器 `f̄_θ̄`** | EMA 滑动平均 + 停止梯度、完全共享权重（无 SG）、冻结预训练编码器 | I-JEPA/V-JEPA、LeJEPA/LeWM、DINO-WM/SALT |
| **距离度量 `D`** | L2、L1（视频/规划主流）、余弦距离（LLM）、InfoNCE（跨模态） | I-JEPA、V-JEPA、LLM-JEPA、VL-JEPA |
| **防坍塌项 `R`** | EMA+SG+非对称、VICReg/VCR、InfoNCE、单超参可证明 `SIGReg` / 核差异 | I-JEPA、PLDM、VL-JEPA、LeJEPA/LeWM/KerJEPA |

---

## 2. 防坍塌诊断与工程落地清单

JEPA 没有像素重建兜底，也没有负样本排斥，极易出现**完全坍塌**、**维度坍塌**或**时间特征坍塌**（视频偏重静态外观）。工程训练时请务必直接监控**编码器输出端**（切勿只看 BatchNorm 投影头之后——`SADL` 证明 BN 会掩盖内部坍塌）：

1. **逐维标准差 `σ_k = std(Z[:, k])`**：趋近于 0 即完全坍塌。
2. **有效秩 `exp( -Σ p_i log p_i )`**：远低于嵌入维度 `D` 时提示维度坍塌。
3. **无标签 `LiDAR` 指标与 `SIGReg` 训练损失**：可在无人工标签条件下评估线性探测潜力与执行模型选择。
4. **视频冻结评测务必使用 Attentive Probe**：相比平均池化在 K400 / SSv2 上可高出 **16–17 个百分点**。
5. **警惕仿真基准饱和**：`JEPA-WMs` 发现仿真环境在预测器深度 ~6 层即饱和，而 DROID 真实机器人数据与模型规模显著正相关。

---

## 3. 长程世界模型规划四路突围（2026 下半年）

- **扁平短程 MPC（`V-JEPA 2-AC`、`LeWM`）**：`LeWM` 以 15M 参数单 GPU 从像素端到端训练，规划最高比 DINO-WM 快 48 倍；但 `Short Hops, Long Plans` 证实扁平展开超过 25 步后成功率会急剧跌落。
- **分层子目标（`H-JEPA`，AMI Labs）**：多时间尺度 + 多层潜空间自顶向下规划，`Visual AntMaze` 成功率 **18.0% → 73.3%**。
- **摊销高速提议（`WARP-JEPA`）**：在冻结 H-JEPA 上训练世界模型在环提议器，推理提速 **9.6–18.8×** 且成功率最高 **+33.3pp**。
- **漂移恢复训练（`Drift-JEPA`，AAAI 2027）**：通过漂移经验池与上下文/动作条件风险估计器开展恢复训练，零额外推理开销下六项任务平均规划成功率达 **69.9%**（超 JEPA-WM +22.2pp）。
- **免搜索逆映射（`INTACT`）**：同步学习意图→动作同构逆映射，部署延迟较 CEM 降低约 **300×**。

> 完整 14 篇经典论文精讲、公式推导与 13 张原理图请查阅 [`docs/deep-dive-survey.zh-CN.md`](./deep-dive-survey.zh-CN.md)。
