# JEPA 分层阅读路线图（入门 → 进阶 → 2026 前沿）

> 可前往 [交互式论文全景检索](https://hyfine.github.io/jepa-horizon/#papers) 或 [`CATALOG.md`](../CATALOG.md) 检索全部 150 篇核验文献。

## 第一档 · 入门（理解“为什么”与“是什么” · 1–2 天）

1. **Yann LeCun (2022)** — [*A Path Towards Autonomous Machine Intelligence*](https://openreview.net/forum?id=BZ5a1r-kVsf)（`P014`）：AMI 六模块认知架构、Mode-1/Mode-2 规划、JEPA/H-JEPA 蓝图与“四个放弃”。
2. **Assran et al. (CVPR 2023)** — [*I-JEPA*](https://arxiv.org/abs/2301.08243)（`P017`）：首个图像 JEPA，重点精读 multi-block 掩码与表示空间 vs 像素空间消融实验。
3. **Bardes et al. (TMLR 2024)** — [*V-JEPA*](https://arxiv.org/abs/2404.08471)（`P027`）：视频纯特征预测标准配方（~90% 时空掩码 + L1 + attentive probe）。
4. **动手实践**：在单张 GPU 上跑通 Meta FAIR 轻量教学库 [`facebookresearch/eb_jepa`](https://github.com/facebookresearch/eb_jepa) 或极简实现 [`keon/jepa`](https://github.com/keon/jepa)。

## 第二档 · 进阶（世界模型配方与可证明理论 · 1 周）

5. **Garrido et al. (2024)** — [*IWM 图像世界模型*](https://arxiv.org/abs/2403.00504)（`P028`）：理解条件化、任务难度与预测器容量如何调控不变性与等变性。
6. **Garrido et al. (2025)** — [*直觉物理在 V-JEPA 中涌现*](https://arxiv.org/abs/2502.11831)（`P055`）：违背预期（VoE）评测零样本 IntPhys 98%。
7. **Assran et al. (2025)** — [*V-JEPA 2 与 V-JEPA 2-AC*](https://arxiv.org/abs/2506.09985)（`P062`）：100 万小时视频 + <62 小时无标注机器人数据实现真机零样本抓取规划。
8. **规划配方三部曲**：[*DINO-WM*](https://arxiv.org/abs/2411.04983)（`P047`）、[*PLDM*](https://arxiv.org/abs/2502.14819)（`P056`）、[*JEPA-WMs*](https://arxiv.org/abs/2512.24497)（`P088`）。
9. **Balestriero & LeCun (2025)** — [*LeJEPA 与 SIGReg*](https://arxiv.org/abs/2511.08544)（`P078`）：去启发式、单超参、线性复杂度的可证明训练目标。

## 第三档 · 2025–2026 研究前沿（端到端 · 分层 · 缩放律 · 语言潜推理）

10. **语言与多模态**：[*LLM-JEPA*](https://arxiv.org/abs/2509.14252)（`P068`）、[*VL-JEPA*](https://arxiv.org/abs/2512.10942)（`P084`）、[*StepJEPA*](https://arxiv.org/abs/2611.40377)（`P145`，1B 超 CoT +25pp）。
11. **端到端与稠密特征**：[*LeWorldModel (LeWM)*](https://arxiv.org/abs/2603.19312)（`P108`）与 [*V-JEPA 2.1*](https://arxiv.org/abs/2603.14482)（`P109`）。
12. **长程规划与高速推理**：[*H-JEPA*](https://arxiv.org/abs/2610.06805)（`P137`）、[*WARP-JEPA*](https://arxiv.org/abs/2611.10806)（`P148`）、[*Short Hops, Long Plans*](https://arxiv.org/abs/2612.11606)（`P147`）、[*Drift-JEPA*](https://arxiv.org/abs/2612.22331)（`P150`）。
13. **可辨识性与缩放律**：[*When Does LeJEPA Learn a World Model?*](https://arxiv.org/abs/2605.26379)（`P119`）、[*RoboJEPA*](https://arxiv.org/abs/2610.10515)（`P138`）、[*SADL*](https://arxiv.org/abs/2611.21596)（`P143`）、[*LeVJEPA 缩放律*](https://arxiv.org/abs/2612.06223)（`P146`）。

> **提示**：阅读文献前建议先看 [`docs/glossary.zh-CN.md`](./glossary.zh-CN.md) 末尾的高频命名冲突表（`C-JEPA`、`S-JEPA`、`T-JEPA`、`H-JEPA`、`MJEPA`、`VJEPA`）。
