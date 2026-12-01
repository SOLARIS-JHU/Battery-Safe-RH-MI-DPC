# Scientific source map

Primary paper: https://arxiv.org/abs/2609.28698v1 (six pages; no appendix).

Full bibliographic and mathematical audit: [paper-audit.md](paper-audit.md).

Code inspected: `SOLARIS-JHU/Battery-Safe-RH-MI-DPC`, main commit `012248c3c374f18a31438dad4e2c4543f86dfd4d`; see [code-audit.md](code-audit.md).

Audit date: 1 December 2026.

| Public element | Evidence | Qualification retained |
| --- | --- | --- |
| Exact title, three authors, and two JHU departments | Paper p. 1, title and author block, and affiliation footnotes | Ravajiri and Hobbs: Environmental Health and Engineering; Drgoňa: Civil and Systems Engineering |
| Accepted to CDC 2026 | arXiv comments and the official PaperPlaza Thursday program, ThAT5.7 | No unverified proceedings DOI, page numbers, or published status |
| Hero and method summary | Introduction; Section III; Algorithms 1–2 | Offline training and online one-step control are separated |
| Hero punchline: "Learning fast battery dispatch with safety guarantees." | Section IV-B, Assumption 1, Theorems 1-2; empirical speed comparison in Table I | Safety means nominal recursive SOC feasibility under the assumptions retained in the Safety section; no disturbance-robust or universal guarantee is asserted |
| Net-metered residential battery; 24-hour horizon; hourly steps | Section II-A; Equations (1)–(3); Algorithm 2 | One battery in simulation, not a fleet or physical deployment |
| Electricity and rainflow cost objective | Equation (1); Section II-B, Equations (4)–(5) | Nonlinear, path-dependent cycle degradation; the comparator uses a PWL approximation |
| Inputs: forecast channels, SOC, and sine/cosine time features | Section III-A, Equation (6) | Buy-sell price spread is used in the policy input; normalized stored energy |
| Shared network with mode and power heads | Sections III-A–B, Equation (7) | Hard Gumbel-Softmax during training; argmax at inference; tanh-scaled, mode-gated power |
| Training loss | Sections III-C–D, Equations (8)–(11), Algorithm 1 | Exact rainflow forward evaluation with a hybrid surrogate backward signal; the SOC penalty is soft |
| One-step QP | Section III-E, Equations (12)–(16), Algorithm 2 | Mode locks, power limits, and next-SOC bounds; no terminal equality; applied only if the next-SOC test fails |
| Recursive SOC feasibility | Section IV-B, Assumption 1, Theorems 1–2, Remarks 1–2 | Initially feasible SOC, exact nominal dynamics, and zero action in every mode; disturbances require robust tightening or invariance |
| Fixed-mode forecast continuity | Theorem 3, Remark 3 | Fixed state and fixed mode; switching may be discontinuous |
| Conditional regret equation | Equation (28), Assumptions 2–4, Theorems 4–5, Remarks 4–8 | Cost regularity, continuous-action approximation, and local forecast regularity; comparator evaluated at the neural state; horizon-dependent constant; not global MINLP regret |
| 25× speedup; 0.11 versus 2.70 s per step; 18.1 versus 451 s total | Table I and Section V-A | Rounded reported values; timing hardware, inference batch size, and timing distribution are not specified |
| $41.33 versus $38.65; +6.9% | Table I and Section V-A | Weekly total cost relative to MPC-PWL, not the global optimum |
| 100% feasibility across 168 steps; 39.3% filter activation; 100% mode agreement | Section V-A | One seven-day evaluation; empirical mode agreement is not universal |
| 10 kWh capacity; 4.8 kW power limit; 0.92 efficiencies; SOC bounds of 10–90% | Opening of Section V | Single residential battery model |
| 10,000 samples; 1,500 epochs; batch size 48; AdamW | Opening of Section V and Section III-D | Offline training parameters, not inference batch size or hardware |
| $0.0249 to $0.0160 per step; 36% reduction | Table II and Section V-B | Training-checkpoint evaluation of regret relative to MPC-PWL |
| Noise level of 0–30%; $0.0160 to $0.0166 per step; 3.75% increase | Table III and Section V-C | Multiplicative Gaussian noise parameter; five seeds; the ± statistic is undefined; no process-noise guarantee |
| Original two-panel figure | Figure 1; source `figures/fig_combined.pdf` | Axes, legends, and error bars are preserved; not reconstructed from the notebook |
| Related previous paper | Introduction and Reference 11 | Separate, older open-loop study; no 3,650-day, 62 s, or 3.33% results are imported |
| Funding | Acknowledgements | DOE ASCR SciDAC LEADS and JHU ROSEI |

## Source differences and omissions

The later notebook has different training and evaluation settings and saved results, including a 936× speedup, a +7.8% cost gap, 13.1% filter activation, and 40 noise seeds. Those results are excluded from the public paper-result panels. Exact implementation differences, missing checkpoints, and reproducibility limits are retained in [code-audit.md](code-audit.md).

The paper's displayed cost components, 35.24 + 6.10, sum to 41.34, while its reported total is 41.33. The public table uses the manuscript's total and omits component summation; it does not silently revise a paper number.

The paper does not report hardware, inference batch size, timing distributions, or the precise interpretation of the forecast experiment's error bars. These gaps are stated rather than filled from the notebook. No new benchmark was run.

## Bibliographic verification

Official program:
https://css.paperplaza.net/conferences/conferences/CDC26/program/CDC26_ContentListWeb_4.html#that5_07

Institutional author resources:

- https://ai2ai.engineering.jhu.edu/2026-2027-amazon-doctoral-fellows/
- https://engineering.jhu.edu/faculty/jan-drgona/
- https://engineering.jhu.edu/faculty/benjamin-hobbs/

These author pages were found in official-domain search results. Direct automated fetches encountered Cloudflare 403 responses; no claim about their content beyond identity is used. The official program was retrieved directly and successfully during the paper audit.
