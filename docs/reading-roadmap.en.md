# JEPA Reading Roadmap (Starter → Intermediate → 2026 Frontier)

> Browse all 150 verified papers interactively in the [Paper Explorer](https://hyfine.github.io/jepa-horizon/#papers) or [`CATALOG.md`](../CATALOG.md).

## Tier 1 · Starter (Understand *Why* & *What* — 1–2 Days)

1. **Yann LeCun (2022)** — [*A Path Towards Autonomous Machine Intelligence*](https://openreview.net/forum?id=BZ5a1r-kVsf) (`P014`): Six-module AMI architecture, Mode-1 vs Mode-2 planning, JEPA/H-JEPA blueprint, and why latent prediction beats pixel generation.
2. **Assran et al. (CVPR 2023)** — [*I-JEPA*](https://arxiv.org/abs/2301.08243) (`P017`): First working image JEPA; read Fig. 3–4 and the multi-block masking vs pixel prediction ablations.
3. **Bardes et al. (TMLR 2024)** — [*V-JEPA*](https://arxiv.org/abs/2404.08471) (`P027`): Pure feature prediction on video (~90% spatiotemporal masking + L1 + attentive probe).
4. **Hands-On Lab:** Run Meta FAIR's 1-GPU educational library [`facebookresearch/eb_jepa`](https://github.com/facebookresearch/eb_jepa) or [`keon/jepa`](https://github.com/keon/jepa).

## Tier 2 · Intermediate (World Models, Design Space & Provable Theory — 1 Week)

5. **Garrido et al. (2024)** — [*Image World Models (IWM)*](https://arxiv.org/abs/2403.00504) (`P028`): How conditioning, task difficulty, and predictor capacity control invariance vs equivariance.
6. **Garrido et al. (2025)** — [*Intuitive Physics Emerges in V-JEPA*](https://arxiv.org/abs/2502.11831) (`P055`): Violation-of-Expectation (`IntPhys 98%`) vs pixel models and MLLMs.
7. **Assran et al. (2025)** — [*V-JEPA 2 & V-JEPA 2-AC*](https://arxiv.org/abs/2506.09985) (`P062`): 1M+ hrs video pretraining + <62h DROID robot post-training for zero-shot real-robot MPC.
8. **Zhou et al. / Sobal et al. / Terver et al. (2024–2025)** — [*DINO-WM*](https://arxiv.org/abs/2411.04983) (`P047`), [*PLDM*](https://arxiv.org/abs/2502.14819) (`P056`), and [*JEPA-WMs*](https://arxiv.org/abs/2512.24497) (`P088`): Complete recipe ablations for latent world-model planning.
9. **Balestriero & LeCun (2025)** — [*LeJEPA & SIGReg*](https://arxiv.org/abs/2511.08544) (`P078`): Provable, single-hyperparameter, heuristic-free isotropic Gaussian regularization.

## Tier 3 · 2025–2026 Frontier (End-to-End, Hierarchy, Scaling & Language)

10. **Language & VLM:** [*LLM-JEPA*](https://arxiv.org/abs/2509.14252) (`P068`), [*VL-JEPA*](https://arxiv.org/abs/2512.10942) (`P084`), and [*StepJEPA*](https://arxiv.org/abs/2611.40377) (`P145`, +25pp over CoT).
11. **End-to-End & Dense Video:** [*LeWorldModel (LeWM)*](https://arxiv.org/abs/2603.19312) (`P108`) & [*V-JEPA 2.1*](https://arxiv.org/abs/2603.14482) (`P109`).
12. **Long-Horizon & Fast Planning:** [*H-JEPA*](https://arxiv.org/abs/2610.06805) (`P137`), [*WARP-JEPA*](https://arxiv.org/abs/2611.10806) (`P148`), [*Short Hops, Long Plans*](https://arxiv.org/abs/2612.11606) (`P147`), and [*Drift-JEPA*](https://arxiv.org/abs/2612.22331) (`P150`).
13. **Theory & Scaling Laws:** [*When Does LeJEPA Learn a World Model?*](https://arxiv.org/abs/2605.26379) (`P119`), [*RoboJEPA*](https://arxiv.org/abs/2610.10515) (`P138`), [*SADL*](https://arxiv.org/abs/2611.21596) (`P143`), and [*LeVJEPA Scaling Laws*](https://arxiv.org/abs/2612.06223) (`P146`).

> **Reminder:** Always check our [Acronym Collision Disambiguator](./glossary.en.md#2-acronym-collision-disambiguator-always-verify-arxiv-id) for `C-JEPA`, `S-JEPA`, `T-JEPA`, `H-JEPA`, `MJEPA`, and `VJEPA`.
