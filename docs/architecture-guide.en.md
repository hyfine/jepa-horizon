# JEPA Architecture & Engineering Guide (EN)

> Companion to the [Interactive Architecture Lab](https://hyfine.github.io/jepa-horizon/#arch-lab) and the [Full Chinese Deep-Dive Survey](./deep-dive-survey.zh-CN.md).

## 1. Unified Energy-Based Formulation

Every JEPA variant — from `I-JEPA` and `V-JEPA 2.1` to `LeJEPA`, `VL-JEPA`, `LeWorldModel`, and `H-JEPA` — instantiates the same two-term energy objective:

```text
L(θ, φ) = E_(x,y,z) [ D( g_φ( f_θ(x), z ),  sg( f̄_θ̄(y) ) ) ]  +  λ · R_anti-collapse( S_x, S_y )
```

| Knob | Options | Canonical Examples |
|---|---|---|
| **Context / Target `(x, y)`** | Multi-block spatial masks, ~90% spatiotemporal tubes, past→future frames, dual views (Text↔Code), vision→text answer | I-JEPA, V-JEPA 2, V-JEPA 2-AC, LLM-JEPA, VL-JEPA |
| **Condition Variable `z`** | Learnable mask positions, photometric transforms, 7-DoF robot actions (AdaLN), natural-language query, stochastic latent `z ~ p(z)` | I-JEPA, IWM, V-JEPA 2-AC, VL-JEPA, S-JEPA (2026) |
| **Target Encoder `f̄_θ̄`** | EMA copy (`θ̄ ← mθ̄ + (1-m)θ`) + stop-gradient, exact shared encoder (no SG), or frozen pretrained encoder | I-JEPA/V-JEPA, LeJEPA/LeWM, DINO-WM/SALT |
| **Distance `D`** | L2, L1 (conditional median / MAD robustness), cosine similarity, InfoNCE | I-JEPA (L2), V-JEPA (L1), LLM-JEPA (cos), VL-JEPA (InfoNCE) |
| **Anti-Collapse `R`** | Implicit via EMA+SG+asymmetry, VICReg/VCR, InfoNCE, or provable **SIGReg** / Kernel Discrepancy | I-JEPA, PLDM, VL-JEPA, LeJEPA/LeWM/KerJEPA |

---

## 2. Anti-Collapse Diagnostics & Engineering Checklist

Because JEPA predicts its own learned targets without pixel reconstruction or negative pairs, collapse can be **complete** (all embeddings identical), **dimensional** (low-rank subspace), or **temporal** (static appearance dominance in video). Always monitor **three metrics directly on the encoder output** (not only after a BatchNorm projector, which `SADL` showed can mask encoder collapse):

1. **Per-Dimension Standard Deviation:** `σ_k = std(Z[:, k])` — collapse if `σ_k → 0`.
2. **Effective Rank:** `exp( -Σ p_i log p_i )` where `p_i` are normalized singular values of `Cov(Z)` — dimensional collapse when far below embedding dim `D`.
3. **Label-Free LiDAR (`arXiv:2312.04000`) & SIGReg Loss:** LiDAR predicts linear-probing quality without labels; in `LeJEPA`, training loss itself correlates strongly with downstream probing.

---

## 3. Illustrative PyTorch Pseudocode

### A. I-JEPA Training Step (EMA + Multi-Block Masking)

```python
def ijepa_step(images, ctx_enc, tgt_enc, predictor, opt, sample_masks, m=0.996):
    ctx_idx, tgt_idx_list = sample_masks(images.shape[0])
    with torch.no_grad():
        h = F.layer_norm(tgt_enc(images), (tgt_enc.dim,))
        targets = [gather(h, idx) for idx in tgt_idx_list]

    s_x = ctx_enc(images, keep=ctx_idx)
    loss = sum(F.mse_loss(predictor(s_x, ctx_idx, pos=idx), tgt)
               for idx, tgt in zip(tgt_idx_list, targets)) / len(tgt_idx_list)

    opt.zero_grad(); loss.backward(); opt.step()
    with torch.no_grad():
        for pt, pc in zip(tgt_enc.parameters(), ctx_enc.parameters()):
            pt.mul_(m).add_(pc.detach(), alpha=1.0 - m)
    return loss.item()
```

### B. SIGReg Core Sketch (`LeJEPA` / `LeWorldModel`, Single Hyperparameter `λ`)

```python
def sigreg_sketch(z, num_dirs=256, t_max=5.0, num_t=17, seed=0):
    """z: [N, K] embeddings. Measures deviation from isotropic standard Gaussian."""
    N, K = z.shape
    g = torch.Generator(device=z.device).manual_seed(seed)
    A = torch.randn(K, num_dirs, generator=g, device=z.device)
    A = A / A.norm(dim=0, keepdim=True)
    h = z @ A                                          # [N, num_dirs] 1D projections
    t = torch.linspace(-t_max, t_max, num_t, device=z.device)
    phi = torch.exp(-0.5 * t ** 2)                     # N(0,1) characteristic fn
    th = h.unsqueeze(-1) * t
    ecf_re, ecf_im = th.cos().mean(0), th.sin().mean(0)
    err = ((ecf_re - phi) ** 2 + ecf_im ** 2) * phi
    return (torch.trapz(err, t, dim=-1) * N).mean()
```

---

## 4. World Model Planning: Flat MPC vs Hierarchical H-JEPA

- **Flat Latent MPC (`V-JEPA 2-AC`, `DINO-WM`, `LeWM`):** Roll out `g_φ(s_t, a_{1:H})` and optimize action sequence `a*_{1:H}` with CEM/MPPI to minimize `‖ŝ_{t+H} − s_goal‖`. Works strongly on short horizons (<25 steps); `LeWM` trains end-to-end on 1 GPU in ~15M params and plans up to **48× faster** than DINO-WM.
- **Overcoming Long-Horizon Collapse (Late-2026 Frontier):**
  - **`H-JEPA` (AMI Labs, Oct 2026):** Stacks 2–3 action-conditioned JEPAs at increasing timescales; top level plans macro-subgoals down to primitive controls (`Visual AntMaze 18.0% → 73.3%`).
  - **`WARP-JEPA` (Nov 2026):** Amortized multi-candidate trajectory proposers on frozen H-JEPA cut planning runtime **9.6–18.8×** while boosting success up to **+33.3pp**.
  - **`Drift-JEPA` (AAAI 2027, Dec 2026):** Drift experience pool + conditional risk estimator + recovery training lift average 6-task planning success to **69.9%** (+22.2pp over JEPA-WM) with zero inference overhead.
  - **`Short Hops, Long Plans` (Dec 2026):** Training-free offline state-graph planning keeping JEPA world models strictly on reliable short hops.
