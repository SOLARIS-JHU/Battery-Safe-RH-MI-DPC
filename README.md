<h1 align="center">S-RH-MI-DPC</h1>

<p align="center"><b>Learning fast battery dispatch with safety guarantees.</b></p>

<p align="center">
  <a href="https://solaris-jhu.github.io/Battery-Safe-RH-MI-DPC/"><img src="https://img.shields.io/badge/Project-Website-002D72.svg" alt="Project website"></a>
  <a href="https://arxiv.org/abs/2609.28698"><img src="https://img.shields.io/badge/arXiv-2609.28698-B31B1B.svg?logo=arxiv&logoColor=white" alt="arXiv paper"></a>
  <a href="https://css.paperplaza.net/conferences/conferences/CDC26/program/CDC26_ContentListWeb_4.html#that5_07"><img src="https://img.shields.io/badge/CDC_2026-Accepted-00629B.svg?logo=ieee&logoColor=white" alt="CDC 2026 program"></a>
  <a href="https://colab.research.google.com/github/SOLARIS-JHU/Battery-Safe-RH-MI-DPC/blob/main/S-RH-MI-DPC.ipynb"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open In Colab"></a>
  <a href="S-RH-MI-DPC.ipynb"><img src="https://img.shields.io/badge/Jupyter-Notebook-F37626.svg?logo=jupyter&logoColor=white" alt="Jupyter notebook"></a>
  <a href="https://www.python.org/"><img src="https://img.shields.io/badge/Python-3.10%2B-3776AB.svg?logo=python&logoColor=white" alt="Python 3.10 or later"></a>
  <a href="https://pytorch.org/"><img src="https://img.shields.io/badge/PyTorch-EE4C2C.svg?logo=pytorch&logoColor=white" alt="PyTorch"></a>
</p>

<p align="center"><b>Safe Receding Horizon Mixed-Integer Differentiable Predictive Control for Degradation-Aware Battery Dispatch</b></p>

<p align="center">Eshagh Safarzadeh Ravajiri, Ján Drgoňa, and Benjamin F. Hobbs<br>Johns Hopkins University</p>

Companion research notebook for the paper accepted to the **65th IEEE Conference on Decision and Control (CDC 2026)**.

---

## The battery dispatch problem

A residential battery must balance electricity costs and cycle degradation while choosing when to charge, discharge, or idle. S-RH-MI-DPC learns these mixed-integer decisions from solar-generation, demand, and price forecasts, then updates the dispatch using the measured state of charge (SOC) at each hour.

<p align="center">
  <a href="https://solaris-jhu.github.io/Battery-Safe-RH-MI-DPC/">
    <img src="website/static/figures/graphical-abstract-animated.svg" width="900" alt="Forecasts and current state of charge enter a neural battery policy. A mode-preserving safety filter adjusts the first action before execution and state feedback. Rainflow cycle cost informs offline policy training.">
  </a>
</p>

<p align="center"><a href="https://solaris-jhu.github.io/Battery-Safe-RH-MI-DPC/">Explore the animated overview and paper results</a></p>

## The S-RH-MI-DPC method

- **Learn offline.** A PyTorch policy predicts charge, discharge, or idle modes and bounded powers over a 24-hour horizon. Self-supervised training combines electricity cost, rainflow cycle degradation, and SOC penalties.
- **Train through discrete decisions.** Straight-through Gumbel–Softmax selects modes during training; inference uses argmax. Rainflow costs use a custom backward pass combining cycle-extrema and dense proxy gradients.
- **Filter the first action.** A one-step quadratic program preserves the selected mode and adjusts power when needed to satisfy the next SOC bounds. OSQP solves the filter, with a closed-form clipping fallback.
- **Measure and repeat.** Execute only the filtered first action, update the SOC and forecast window, and predict again. The comparison controller, MPC-PWL, instead solves a mixed-integer program with piecewise-linear degradation at each hour.

**The safety guarantee is nominal:** with an initially feasible SOC, the stated battery dynamics, and zero power allowed in each mode, the filter preserves SOC and power feasibility recursively. It does not establish safety under arbitrary battery-model error. Training penalties alone do not provide this guarantee.

## Open in Google Colab

1. Select **Open In Colab** above and save a copy if you want to retain edits. The link opens the notebook from this repository's `main` branch.
2. Add and run the dependency cell below **before Section 1**. The notebook currently begins with imports, not a package-installation cell.
3. Run Sections 1–6 to define the parameters, synthetic data generator, benchmark, rainflow layer, filter, and policy. A GPU runtime is optional; the code selects CUDA when available.
4. Train a policy in Section 7, or supply compatible checkpoints as described below. The default training run uses 10,000 samples, 1,500 epochs, hidden width 1,024, and batch size 48.
5. Configure Gurobi before running the Section 8 benchmark and Section 9 comparisons. Run Section 10 only after at least one policy has been evaluated. Download generated checkpoints or copy them to mounted Drive before the runtime ends.

```python
%pip install numpy torch cvxpy osqp rainflow matplotlib gurobipy
```

For local use, open `S-RH-MI-DPC.ipynb` in JupyterLab or another notebook editor with the same dependencies and execution order.

## Dependencies and solvers

| Component | Requirement |
| --- | --- |
| Python | 3.10 or later, as specified by the notebook |
| Policy and training | PyTorch, NumPy |
| Cycle degradation | `rainflow` |
| Safety filter | CVXPY and OSQP |
| MPC-PWL benchmark | `gurobipy` and a suitable Gurobi license |
| Figures | Matplotlib |

Dependencies are not version-locked. Installing `gurobipy` does not configure a license. The benchmark explicitly requests Gurobi; there is no alternative MILP solver fallback in this notebook. Inspect solver errors before interpreting comparison results.

## Training and checkpoints

**Pretrained weights are not included in this repository.** Section 7 can train a policy and save `trained/rh_simple_v2.pt` plus epoch checkpoints. Section 9 discovers and evaluates these automatically.

For a pretrained-only run, place compatible `rh_simple_v2.pt` weights in `pretrained/`. Add `rh_simple_v2_ep100.pt`, `rh_simple_v2_ep300.pt`, `rh_simple_v2_ep500.pt`, `rh_simple_v2_ep750.pt`, `rh_simple_v2_ep1000.pt`, and `rh_simple_v2_ep1500.pt` for the full checkpoint comparison. These are state dictionaries for the notebook's `RHL2O` architecture.

If you skip all of Section 7, define `TRAIN_DIR = 'trained'` before Section 9; that variable is normally initialized in the training cell. Section 9 skips a folder without its final `rh_simple_v2.pt`. If neither folder contains a policy, there are no policy results to plot in Section 10.

## Notebook guide

| Section | Contents |
| --- | --- |
| 1 | Imports and compute device |
| 2 | Battery parameters and synthetic profiles |
| 3 | Receding-horizon MPC-PWL benchmark |
| 4 | Rainflow cost and hybrid backward pass |
| 5 | Mode-preserving QP safety filter |
| 6 | Neural policy and training loop |
| 7 | Optional training and checkpoint generation |
| 8 | Seven-day synthetic test and MPC-PWL evaluation |
| 9 | Trained/pretrained comparisons, checkpoint study, and forecast-noise experiments |
| 10 | Training and forecast-noise figures |

The default system is a 10 kWh battery with 4.8 kW power limits, 0.92 charge/discharge efficiencies, and SOC bounds of 10–90%. The benchmark solves 168 hourly MILPs over a seven-day simulation; the comparisons require additional solves and policy evaluations. Training and full evaluation are substantial experiments, not instant demos.

The [project website](https://solaris-jhu.github.io/Battery-Safe-RH-MI-DPC/) reports the manuscript's results. The released notebook uses a later experimental protocol, including different saved timings and noise averaging; its outputs should not be substituted for the paper's tables. The [source map](website/research/source-map.md) records those differences.

## Citation

```bibtex
@misc{ravajiri2026safereceding,
  title = {Safe Receding Horizon Mixed-Integer Differentiable
           Predictive Control for Degradation-Aware Battery Dispatch},
  author = {Eshagh Safarzadeh Ravajiri and J{\'a}n Drgo{\v{n}}a
            and Benjamin F. Hobbs},
  year = {2026},
  eprint = {2609.28698},
  archivePrefix = {arXiv},
  primaryClass = {eess.SY},
  doi = {10.48550/arXiv.2609.28698},
  url = {https://arxiv.org/abs/2609.28698},
  note = {Accepted to the 65th IEEE Conference on Decision
          and Control (CDC 2026)}
}
```
