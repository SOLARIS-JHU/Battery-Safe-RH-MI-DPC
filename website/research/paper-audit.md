# Paper audit and website source map

Audited 2026-12-01. Primary scientific source: arXiv **2609.28698v1**, submitted 23 September 2026. Full six-page PDF and TeX source were read, including all theorems, remarks, algorithms, results, acknowledgements, and references. There are no appendices in this version.

## Identity and publication

- Exact title: **Safe Receding Horizon Mixed-Integer Differentiable Predictive Control for Degradation-Aware Battery Dispatch**.
- Author order: **Eshagh Safarzadeh Ravajiri¹; Ján Drgoňa²; Benjamin F. Hobbs¹**.
- ¹ Department of Environmental Health and Engineering, Johns Hopkins University.
- ² Department of Civil and Systems Engineering, Johns Hopkins University.
- These affiliations and spelling come from the PDF first-page footnote and `source/CDC.tex`, lines 60–70. The arXiv metadata renders the second author without diacritics; use the paper's accented name on the website.
- Status: **Accepted to the 65th IEEE Conference on Decision and Control (CDC 2026)**. Verified both in the arXiv comment and the official conference program. On the audit date, the conference is still upcoming; do not imply the paper has already been presented.
- Official program: https://css.paperplaza.net/conferences/conferences/CDC26/program/CDC26_ContentListWeb_4.html#that5_07 . Paper ThAT5.7, scheduled Thursday 17 December, 10:48–10:51. Program title and all three authors match. Hobbs's program affiliation has a singular `John Hopkins` typo; use the paper's correct `Johns Hopkins`.
- No official IEEE proceedings DOI or page range was verified. Cite the arXiv version rather than inventing an `@inproceedings` record.
- Paper: https://arxiv.org/abs/2609.28698 ; version PDF: https://arxiv.org/pdf/2609.28698v1 ; source: https://arxiv.org/src/2609.28698v1 . arXiv DOI: https://doi.org/10.48550/arXiv.2609.28698 . This is an arXiv DOI, not a proceedings DOI.
- License recorded by arXiv: non-exclusive distribution license, https://arxiv.org/licenses/nonexclusive-distrib/1.0/ . Do not label the manuscript or figure CC-BY. User/author requested reuse for the paper's project page; retain attribution and do not apply the website code license to third-party research figures.

## Claim-to-source map

| Website content | Primary source | Required qualification |
|---|---|---|
| Residential battery dispatch balances electricity purchase/export revenue and cycle aging | §I; §II-A, Eqs. (1)–(3) | Grid-connected battery with rooftop PV under net metering; not a fleet result |
| Closed-loop extension of earlier open-loop MI-DPC | §I, paragraphs 3–4 | Earlier paper is arXiv 2609.12968, with different authors and experiments |
| 24-hour prediction horizon, hourly control | §II-A | T=24, Δt=1 hour; a separate seven-day evaluation has 168 applied steps |
| Neural policy gets forecasts, measured current SOC and time of day | §III-A, Eq. (6) | Four T-step channels (PV, demand, purchase price, buy-sell price spread in Eq. (6)), one normalized SOC scalar, sine/cosine time features; input dimension 4T+3 |
| Three-layer MLP, LayerNorm and dropout 0.1, width 1024, two heads | §III-A | Architecture detail, not an experiment result |
| Charge/discharge/idle mode selection and bounded power | §III-B, Eq. (7) | Hard straight-through Gumbel-Softmax during training; deterministic argmax online; temperature 5.0→0.1; mode gates ensure exclusivity; tanh maps magnitudes to [0,Pmax] |
| Offline self-supervised training | Algorithm 1; §III-C–D, Eqs. (8)–(11) | No expert optimal-action labels; exact rainflow counting in forward pass, **hybrid surrogate gradient** in backward pass, not globally exact differentiation |
| Training loss = energy cost + weighted cycle aging + SOC penalty | Eq. (11) | SOC penalty is soft; deployment safety comes from separate projection |
| Online measured SOC → forecast → policy → one-step projection → first action → feedback | Algorithm 2; §III-E; §IV-A, Eqs. (12)–(21) | Network predicts horizon outputs; only first action is applied, then re-plan |
| Projection preserves selected mode and minimally changes its magnitude | §III-E, Eqs. (13)–(16) | ONE-STEP QP, solved via OSQP; identity for already feasible candidate; no terminal equality or terminal set in this filter |
| Unique projection solution | Assumption 1, Remark 1, Theorem 1 | Feasible initial state and nonempty closed convex mode-conditioned set; zero action allowed in every mode because there is no positive minimum power |
| Recursive SOC feasibility / positive invariance | Theorem 2 and Remark 2 | Exact nominal SOC dynamics and feasible initial SOC. Independent of weights and selected mode. Additive process disturbances require robust tightening or a robust invariant set |
| Forecast sensitivity does not grow under projection | Theorem 3 and Remark 3, Eq. (23) | Fixed state and fixed mode, assuming neural continuous policy is Lipschitz. Not a global continuity guarantee across mode switches |
| Conditional regret separates approximation, mode mismatch and forecast error | Assumptions 2–4; Theorems 4–5; Remarks 4–8, Eqs. (24)–(30) | Relative to MPC-PWL comparator, not global MINLP optimum. Forecast regularity is local where integer sequence stays unchanged. LJ can depend on horizon; no unconditional 1/sqrt(T) improvement |
| Reported 25× speedup, 6.9% cost gap, 100% evaluated feasibility | Table I and §V-A | One 10kWh battery, seven-day simulation, hourly control, 168 steps, against closed-loop MPC with PWL degradation. Hardware, timing distribution and inference batch size are not reported |
| Filter activated on 39.3% of steps; mode agreement 100% | §V-A | Empirical observations in this evaluation, not universal activation/agreement rates |
| Regret falls with training | Table II; §V-B; Figure 1(a) | Six checkpoints; empirical mean action deviation is not a certified uniform approximation-error bound |
| Regret changes from $0.0160 to $0.0166 per step under 0–30% noise | Table III; §V-C; Figure 1(b) | Multiplicative Gaussian noise in solar and demand forecasts; five random seeds; not process noise or adversarial perturbations |

## Suggested public-facing summary

**Learning fast battery dispatch with state feedback and a safety filter.**

S-RH-MI-DPC combines a self-supervised neural controller with a mode-preserving safety filter. Each hour, the policy uses the measured battery state, a rolling forecast and time-of-day features to choose charging, discharging or idling. A small quadratic program corrects the first action when needed before it is applied. Offline training balances energy trading with rainflow-based cycle aging; online feedback updates the decision as conditions change.

Suggested result punchline: **25× faster battery control, with 100% feasibility in the reported seven-day evaluation and a 6.9% cost gap to mixed-integer MPC.** Immediately supply the one-battery setting and manuscript-reported timings.

Do not reuse the older Battery-MI-DPC website's 3,650 daily schedules, 62 seconds, 3.33% gap, thousands-of-batteries framing, or four-author list. None belongs to this paper. Fleet coordination is explicitly future work in §VI.

## Equations suited to the website

Keep the essential algorithm compact:

\[
\sigma_k=\mu_\theta(x_k,\bar\xi_k),\qquad
\hat u_k=\pi_\theta(x_k,\bar\xi_k),\qquad
u_k=\Pi_{\mathcal U_{\sigma_k}(x_k)}(\hat u_k),\qquad
x_{k+1}=f_{\sigma_k}(x_k,u_k).
\]

The input shorthand follows §IV-A; explain time-of-day encoding in prose. Define \(\Sigma=\{\mathrm{charge},\mathrm{discharge},\mathrm{idle}\}\), \(\mathcal X=[x_{\min},x_{\max}]\), and \(u_k=[u_{c,k},u_{d,k}]^\top\).

Offline objective, Eq. (11):

\[
\mathcal L=\mathcal L_{\mathrm{econ}}+w_e\mathcal L_{\mathrm{cyc}}+
\lambda_{\mathrm{soc}}\mathcal L_{\mathrm{soc}}.
\]

One-step filter, Eqs. (13)–(16):

\[
\min_{u_{c,k},u_{d,k}}(u_{c,k}-\hat u_{c,k})^2+(u_{d,k}-\hat u_{d,k})^2
\]
subject to next-state bounds \(x_{\min}\le f_{\sigma_k}(x_k,u_k)\le x_{\max}\), power bounds \(0\le u_{c,k},u_{d,k}\le P_{\max}\), and mode locks setting each unselected channel to zero. Projection corrects magnitude, not the selected mode. Its use does not mean the underlying mixed-integer optimization is solved exactly.

Optional compact theory equation, Eq. (28):

\[
|R_T|\le L_J\left(\sqrt T\,\epsilon+\|\boldsymbol\delta^{\mathrm{mode}}\|_2\right)
+b\sum_{k=0}^{T-1}e_k.
\]

Explain it as a **conditional decomposition**. \(\epsilon\) bounds continuous approximation error, mode mismatch is distance from the comparator action to the learned mode's feasible set, and \(e_k\) is forecast error. State assumptions next to the equation or omit the equation if prose is clearer.

## Exact results and settings

Table I, seven-day costs/timing:

| Method | Energy cost | Degradation cost | Total | Cost gap | Time/step |
|---|---:|---:|---:|---:|---:|
| MPC-PWL | $32.10 | $6.55 | $38.65 | 0.0% | 2.70 s |
| S-RH-MI-DPC | $35.24 | $6.10 | $41.33 | +6.9% | 0.11 s |

§V-A also reports total runtimes 451s and 18.1s, giving the rounded 25× headline; 2.70/0.11 is approximately 24.5× because per-step values are rounded. Keep the paper's reported figures rather than recomputing a more precise ratio from rounded entries. The displayed NN components sum to $41.34 while the reported total is $41.33 (one-cent discrepancy, plausibly separate rounding); retain the total and don't imply derived reconciliation.

Battery: 10kWh capacity; 4.8kW maximum charge/discharge power; efficiencies 0.92/0.92; SOC bounds 10–90% of capacity (=1–9kWh). Net metering; grid import/export computed from net demand plus battery action. Paper does not identify a specific utility tariff, physical hardware test, processor/GPU model, OSQP settings, timing statistics, inference batch size, or solver tolerances. Do not borrow those from the older paper or infer them from current code.

Training: 10,000 synthetic examples; random 24-hour windows from synthetic two-day profiles; random feasible initial SOC and time-of-day start; 5% Gaussian noise on input channels. 1,500 epochs; batch size 48; AdamW + OneCycleLR, maximum lr 5e-4; gradient norm clipped at1.0; degradation weight0.1→1.0; SOC penalty5. Training gradients through rainflow clipped componentwise[-1,1]. These are training settings, not online batch/latency settings.

Table II:

| Epochs | Weekly regret ($) | Average regret ($/step) | Mean action deviation |
|---:|---:|---:|---:|
|100|4.186|0.0249|0.816|
|300|3.936|0.0234|0.791|
|500|3.703|0.0220|0.775|
|750|3.040|0.0181|0.718|
|1000|2.874|0.0171|0.710|
|1500|2.682|0.0160|0.693|

The paper describes a36% reduction in average regret from first to last checkpoint. No independent-training-seed confidence statement accompanies this table.

Table III (five forecast-noise seeds):

| Multiplicative noise sigma | Reported normalized forecast error | Average regret ($/step), as printed |
|---:|---:|---:|
|0.00|0.000|0.0160 ±0.0000|
|0.05|0.030|0.0160 ±0.0001|
|0.10|0.059|0.0161 ±0.0002|
|0.15|0.089|0.0162 ±0.0002|
|0.20|0.119|0.0163 ±0.0003|
|0.25|0.148|0.0164 ±0.0003|
|0.30|0.178|0.0166 ±0.0004|

The paper does not explicitly define whether ± is standard deviation, standard error or another statistic. Preserve it as reported; do not label it a confidence interval or SD without further author verification. The3.75% change describes **average regret**, not total cost. Sigma30% is multiplicative noise level, not a guarantee of30% realized forecast error on every sample.

## Figure provenance and reuse

- Source archive has **one** scientific figure: `source/figures/fig_combined.pdf` (vector PDF). This is original Figure1, showing (a) training epochs vs average regret and empirical action deviation (two y axes), and (b) forecast error/noise vs average regret with error bars.
- Exact caption: “Empirical validation of (30): (a) regret vs. training epochs; (b) regret vs. forecast noise.”
- Recommended website use: large full-width results figure retaining both panels, all axes, units, legend, secondary axes and error bars. Convert to SVG or high-resolution PNG without plotting new curves. Link original vector PDF if helpful.
- Caption should specify manuscript Figure1 and five noise seeds for panel(b). Do not label the error bars with an unverified statistic.
- No graphical abstract exists in the manuscript source; the requested animated graphical abstract must come from the SOLARIS papers page and receive separate provenance.
- Paper PDF SHA256: `35df93f7e6c0e8b218817c41a6c83527c64b97cbb5b6b887d46df0afcadce755`.
- Figure PDF SHA256: `3c1deba7185c3b45f757e34a028c9788ba0db1a263cfe98b4a516d9e6a9ea5e6`.

## Source discrepancies / qualifications to retain internally

1. Manuscript §II-B defines half/full-cycle multiplicities and a cost scaled by R/eta_d. Its §III-C sparse-gradient and proxy equations use different displayed capacity scalings, and Eq9 omits explicit multiplicity/efficiency factors. Avoid reproducing a detailed gradient formula as a globally exact derivative; describe exact cycle extraction in the forward pass and the explicit hybrid surrogate backward pass. Current notebook additionally differs; see independent code audit.
2. §III-A forecast definition lists purchase/export prices, while Eq6 inputs purchase price and buy-sell spread. It also uses k:k+T forecast slice notation while Algorithm2 uses k:k+T−1 and explicitly specifies 4T+3 inputs. Public prose should say T-step window rather than reproducing the indexing ambiguity.
3. The phrase “fixed per-step latency” in §V-A is not supported by a worst-case timing analysis or reported runtime distribution. Website should say “reported0.11s per step,” not a certified fixed latency guarantee.
4. TableIII ± statistic is undefined; preserve uncertainty information without inventing its interpretation.
5. Empirical mean action deviation epsilon_emp is not the uniform epsilon in Assumption3. Empirical trend supports the qualitative interpretation, not verification of the full worst-case bound.
6. Results are simulations. Fleet coordination and ancillary-service markets are future work, not demonstrated applications.
7. Publication status is acceptance/program listing; no proceedings DOI/pages verified.
8. The user-supplied code is an associated implementation resource, with materially different saved outputs and evaluation protocol. Public results should be explicitly attributed to the manuscript, and repository research notes should record differences rather than blend them.

## Citation

```bibtex
@misc{ravajiri2026safereceding,
  title = {Safe Receding Horizon Mixed-Integer Differentiable Predictive Control for Degradation-Aware Battery Dispatch},
  author = {Eshagh Safarzadeh Ravajiri and J{\'a}n Drgo{\v{n}}a and Benjamin F. Hobbs},
  year = {2026},
  eprint = {2609.28698},
  archivePrefix = {arXiv},
  primaryClass = {eess.SY},
  doi = {10.48550/arXiv.2609.28698},
  url = {https://arxiv.org/abs/2609.28698},
  note = {Accepted to the 65th IEEE Conference on Decision and Control (CDC 2026)}
}
```

Verified supplementary author resource: https://ai2ai.engineering.jhu.edu/2026-2027-amazon-doctoral-fellows/ contains Ravajiri's official PhD profile with EHE affiliation. Do not use unrelated current research news as evidence for this paper's experiment results.
