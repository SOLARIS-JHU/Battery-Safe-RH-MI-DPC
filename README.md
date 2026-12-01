# Safe Receding Horizon Mixed-Integer Differentiable Predictive Control for Degradation-Aware Battery Dispatch

**Eshagh Safarzadeh Ravajiri · Ján Drgoňa · Benjamin F. Hobbs**  
Johns Hopkins University · Accepted to IEEE CDC 2026

[arXiv paper](https://arxiv.org/abs/2609.28698) | [CDC program](https://css.paperplaza.net/conferences/conferences/CDC26/program/CDC26_ContentListWeb_4.html#that5_07) | [Jupyter notebook](S-RH-MI-DPC.ipynb) | [Project website](https://solaris-jhu.github.io/Battery-Safe-RH-MI-DPC/)

S-RH-MI-DPC learns battery dispatch with state-of-charge feedback, mode selection, and rainflow-based degradation cost. At each control step, a mode-preserving safety filter adjusts the proposed power when needed before the first action is applied.

## Repository contents

- [S-RH-MI-DPC.ipynb](S-RH-MI-DPC.ipynb): research implementation, synthetic data generation, training, and benchmark evaluation. See the notebook for dependencies and experiment setup.
- [website/](website/): dedicated project website, local assets, citation, and scientific provenance. See the [website README](website/README.md) for preview and maintenance.

The website reports the manuscript's results. The later notebook uses a different experimental protocol; the [source map](website/research/source-map.md) documents the distinction.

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

The website was published and its served assets verified on 1 December 2026. Future website changes are validated and published by the repository's [deployment workflow](.github/workflows/pages.yml).
