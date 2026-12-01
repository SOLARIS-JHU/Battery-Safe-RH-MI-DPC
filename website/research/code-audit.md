# Research code audit: Safe Receding-Horizon MI-DPC for battery dispatch

Audited 1 December 2026. Read-only inspection; notebook training and optimization were not rerun.

## Version and released material

- Repository: https://github.com/SOLARIS-JHU/Battery-Safe-RH-MI-DPC
- Default branch: `main`.
- Inspected commit: `012248c3c374f18a31438dad4e2c4543f86dfd4d`, committed 28 November 2026, message “Add files via upload”.
- Pinned notebook: https://github.com/SOLARIS-JHU/Battery-Safe-RH-MI-DPC/blob/012248c3c374f18a31438dad4e2c4543f86dfd4d/S-RH-MI-DPC.ipynb
- The complete repository tree contains **one file**, `S-RH-MI-DPC.ipynb`. There is no README, license file, package lock/requirements file, data directory, or trained checkpoint in this revision.
- Notebook has 22 cells, including saved training logs, saved numerical evaluation outputs, and one embedded PNG containing training/noise comparisons for trained and pretrained policies.
- It references `pretrained/rh_simple_v2.pt` and epoch checkpoints `rh_simple_v2_ep{100,300,500,750,1000,1500}.pt`; none are released in the inspected tree. Section 7 can train a new policy and write corresponding files to `trained/`.
- Dependencies named by the notebook: Python 3.10+, NumPy, PyTorch, CVXPY, OSQP, rainflow, matplotlib, and gurobipy with an appropriate Gurobi license. Versions are not pinned.
- Synthetic data are generated inside the notebook; there is no measured customer dataset in this repository. Saved outputs are author-provided execution records, not a fresh reproduction by this audit.

Local evidence copies: `S-RH-MI-DPC.ipynb`, `notebook-code.py` (code cells extracted with cell markers), and `notebook-saved-outputs.json`. Line numbers below refer to the extracted code, not GitHub's notebook renderer.

## Algorithm preserved by the implementation

1. **Inputs and model.** `RHL2O` (line 376; notebook cell 13, 1-based) receives a 24-hour forecast of PV, demand, buy price, and buy-minus-sell spread; current normalized battery energy/SOC; and sine/cosine time-of-day. Three 1,024-wide Linear–LayerNorm–ReLU–Dropout blocks feed separate mode and power heads. Mode output has charge/discharge/idle categories; tanh-bounded powers are multiplied by the corresponding modes, ensuring nonnegative bounded power and mutual exclusion by construction.
2. **Offline training.** Hard straight-through Gumbel-softmax modes allow backpropagation. The model predicts the full 24-step horizon; explicit battery dynamics unroll energy. Loss is net import/export cost plus curriculum-weighted rainflow degradation and a mean ReLU SOC-bound penalty. The QP safety filter is not part of this training loss or unroll.
3. **Training settings.** Lines 482 and 541: 10,000 generated samples, 1,500 epochs, batch size 48, seed 10, AdamW (initial lr 1e-4, weight decay 1e-4), OneCycleLR max lr 5e-4, gradient norm cap 1.0, degradation weight 0.1 to 1.0, and temperature linearly 5.0 to approximately 0.1. Inputs receive 5% augmentation noise. Initial SOC and time-start index are randomized.
4. **Online deployment.** `run_rh_week` (line 630) uses deterministic argmax modes, performs a fresh forward pass using current SOC and a shifted 24-hour window, keeps only the first action, applies the safety filter, advances the state, and repeats hourly. Evaluation uses one instance per forward pass (batch size 1); no fleet experiment appears in this notebook.
5. **Safety filter.** `SafetyFilter` (line 332; cell 11) checks the next energy against its interval. If already feasible it passes the action through; otherwise it minimizes squared distance to the candidate charge/discharge pair subject to one-step linear energy dynamics, energy bounds, power limits and fixed selected mode. OSQP uses 1e-10 absolute/relative tolerances, polishing and 20,000 maximum iterations. Solver exceptions trigger a closed-form mode-preserving clipping solution. The zero action is feasible **when current state is already inside bounds**, with no nonzero minimum power requirement. Do not repeat the notebook's broad “regardless of output” language without these assumptions and the network's built-in power/mode restrictions. The fast path checks only next SOC and relies on those built-in restrictions.
6. **Benchmark.** `xu_battery_optimization` and `run_mpc_pwl` (lines 135 and 203; cell 7) re-solve a 24-step mixed-integer program with 16 piecewise-linear degradation segments hourly. Gurobi is configured with relative MIP gap 0.01 and 30-second solve time limit. First actions are clipped to one-step SOC headroom; solver failure produces idle action. There is no terminal SOC equality. An outdated docstring says “initial = final = current SOC”, but executed constraints contain no terminal constraint.
7. **Physical setup.** 10 kWh energy capacity, 4.8 kW charge/discharge limits, 0.92 efficiency each way, SOC 0.1–0.9, initial SOC 0.5, hourly sample time, 24-hour forecast. Degradation stress constants a=5.24e-4 and b=2.03; replacement cost 300 dollars/kWh.
8. **Evaluation.** Seven synthetic days, seed 46, 168 control steps, with an eighth generated day for complete final prediction windows. Test feasibility in `eval_day` (line 573) is checked with tolerance 0.01 times capacity (0.1 kWh, or one SOC percentage point); this numerical check is distinct from the mathematical invariance theorem.

## Paper and current notebook must not be merged

Primary manuscript: arXiv:2609.28698v1, especially Section V and Tables I–III. Current notebook is later than this paper version.

| Quantity | Paper v1 | Saved notebook, pretrained policy |
|---|---:|---:|
| MPC weekly economic / degradation / total cost (dollars) | 32.10 / 6.55 / 38.65 | 32.213 / 6.431 / 38.644 |
| S-RH-MI-DPC weekly economic / degradation / total cost (dollars) | 35.24 / 6.10 / 41.33 | 35.699 / 5.961 / 41.660 |
| Cost excess against MPC-PWL | 2.68 dollars; 6.9% | 3.016 dollars; 7.8% |
| MPC time per control step | 2.70 seconds | 1.476 seconds |
| S-RH-MI-DPC time per control step | 0.11 seconds | 0.002 seconds (rounded output) |
| Speedup | 25 times | 936 times (computed before display rounding) |
| Filter activation | 39.3% | 13.1% |
| Forecast-noise averaging | 5 seeds | 40 seeds |
| Feasibility reported | 100% of 168 steps | All seven evaluated daily trajectories pass the notebook tolerance check |

The newly trained policy's saved output is yet another result: total 41.886 dollars (+8.4%), 845 times speedup and 15.5% filter activation. These records do not support replacing the manuscript numbers with faster notebook timings. Neither notebook metadata nor saved outputs specify the relevant processor/GPU model. Timing uses elapsed wall-clock time and includes per-step setup; the benchmark rebuilds its MILP each step.

**Website rule:** report the paper's results and experimental figures, with paper context. Link the code as the released implementation. Keep the discrepancies here. The notebook's embedded PNG represents a different evaluation and should not be labeled as a paper figure.

## Implementation details requiring care

- **Rainflow convention differs.** Paper Section II-B defines cycle multiplicities 0.5/1 and a 1/eta_d prefactor. `RainflowFunction.forward` (line 258; cell 9) instead includes all full cycles and only discharge-oriented half-cycles; every included cycle contributes a full `R*a*depth**b`, without multiplying by `cycle_count` and without the extra 1/eta_d. Do not assert equality of this implementation with the paper's printed functional.
- **Custom backward is a surrogate.** Code blends sparse peak/valley derivatives with a dense adjacent-step proxy at weights 0.5/0.5 and clips to [-1,1]. It is not an everywhere exact derivative of rainflow counting. Moreover, `grad_proxy` is computed from a proxy already multiplied by `grad_output`, then the blended gradient is multiplied by `grad_output` again. Thus the proxy branch effectively receives the upstream weight twice. This differs from the single weighted blend in the paper's Equation (8).
- **Forecast-noise metric is not a matched realized-input record.** `run_rh_week` perturbs current-day solar/demand once per day and appends a clean next day. `forecast_error` draws new noise for each control step, concatenates current-day slices, then truncates/pads to T. Consequently its reported e-bar is not calculated directly from the same full forecast windows passed to the policy. Treat noise tables as released code evidence, not a verified numerical evaluation of theorem constants.
- **Empirical deviation is not the theorem's epsilon certificate.** `regret_terms` averages deviations of executed NN actions from the separately rolled-out MPC trajectory. The theorem's training-quality epsilon is a uniform bound on the unprojected policy versus its designated comparator at the NN state. The notebook computes mode mismatch against MPC at the NN state, but neither L_J nor b is measured. Do not present observed mean deviations as proof that all assumptions of the regret theorem hold.
- **Time labels in training.** Generated profiles start at random hours, but the generator does not return those start indices. The training routine separately draws `t_start`. Thus training time encodings are not explicitly tied to generated profile start times in this release.
- The notebook claims it accompanies a CDC 2026 accepted paper. Publication status must still be verified against the official conference record; the notebook is not independent evidence of publication.

## Appropriate public descriptions

Supported: “A neural policy selects charge, discharge or idle and a bounded power; a mode-preserving one-step filter enforces battery state bounds before each action, under the model assumptions.”

Supported: “Offline self-supervised training includes energy cost, cycle aging and SOC penalties; online operation repeatedly measures SOC, updates the forecast window, predicts a horizon, and executes its filtered first action.”

Avoid: claiming a new reproduction, released pretrained weights, fleet-scale experiments, universal robustness to battery-model errors, exact global optimality of the mixed-integer benchmark, or manuscript-level timing from the current notebook.

