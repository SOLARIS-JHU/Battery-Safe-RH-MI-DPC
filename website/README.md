# Safe Receding Horizon MI-DPC for Battery Dispatch

A dedicated SOLARIS project page for **Safe Receding Horizon Mixed-Integer Differentiable Predictive Control for Degradation-Aware Battery Dispatch**, by Eshagh Safarzadeh Ravajiri, Ján Drgoňa, and Benjamin F. Hobbs.

- Primary scientific source: [arXiv:2609.28698v1](https://arxiv.org/abs/2609.28698v1), 23 September 2026.
- Publication status: accepted to CDC 2026, verified in the [official program](https://css.paperplaza.net/conferences/conferences/CDC26/program/CDC26_ContentListWeb_4.html#that5_07).
- Research code and website repository: [SOLARIS-JHU/Battery-Safe-RH-MI-DPC](https://github.com/SOLARIS-JHU/Battery-Safe-RH-MI-DPC).
- Website source: [website/](https://github.com/SOLARIS-JHU/Battery-Safe-RH-MI-DPC/tree/main/website).
- Public website: https://solaris-jhu.github.io/Battery-Safe-RH-MI-DPC/

## Design and organization

The website lives in `website/` alongside the original research notebook at the repository root. The static page follows the existing [Battery-MI-DPC website](https://solaris-jhu.github.io/Battery-MI-DPC/), which descends from TQPNet. It preserves the Inter/Fraunces typography, navy accent, pill links, 1100 px content width, card radii, and mobile breakpoints.

The animated graphical abstract reuses the current SOLARIS v13 artwork and its exact scene updater. The result plot is the original figure from the arXiv source. No experimental results were regenerated.

Within this directory:

- `index.html`, `style.css`, `main.js`: public page and interactions.
- `static/`: local fonts, logos, KaTeX, abstract, original result figure, and social preview.
- `citation.bib`: downloadable citation matching the page.
- `research/`: scientific source map, paper/code audits, provenance, and verification limits.
- `scripts/`: validation, clean packaging, and reproducible abstract/social generation.

The repository-root `.github/workflows/pages.yml` controls validation and GitHub Pages deployment.

## Local preview

Ask your coding agent or editor to serve the `website/` directory with a local static HTTP server. Open the page through HTTP rather than directly as a file so the embedded SVG and its playback controls share the same origin. Verify both a desktop viewport and a narrow mobile viewport. Relative asset paths also support serving under the repository subpath.

Node.js 22 or later is sufficient for validation and packaging; routine publishing needs no dependency installation. The validator compiles all mathematics using the bundled KaTeX and checks local references, animation playback, reduced motion, and citation copying. It does not replace real-browser layout/accessibility inspection.

The animation is an SVG document with embedded JavaScript, so it must remain an `object` element rather than an `img`. The static fallback and full-size link must be retained. Reduced motion pauses the animation; the visible controls allow pause and restart.

## Publishing

The existing public repository is `SOLARIS-JHU/Battery-Safe-RH-MI-DPC`. The research notebook remains at the repository root; website source is maintained under `website/`. GitHub Pages uses the generated `gh-pages` branch with `/ (root)` as its publishing source. The root Actions workflow validates the page, builds a clean static artifact from this directory, updates `gh-pages`, requests a Pages build, and checks the served assets. Internal research notes remain in the source repository and are excluded from the generated branch.

The build script removes only the website's generated `_site/` directory after verifying its resolved location, then recreates it. Never publish a stale generated directory or edit the generated `gh-pages` branch manually. A successful source commit alone does not establish deployment; check the Actions run, Pages build, and actual live URL.

Published on 1 December 2026 at https://solaris-jhu.github.io/Battery-Safe-RH-MI-DPC/. The validation and publication workflow succeeded, and all 46 public files matched the generated artifact over HTTPS. See [validation notes](research/validation.md) for completed checks and the remaining browser-inspection limitation.

## Scientific maintenance

Before changing claims or numbers, update [the source map](research/source-map.md). The paper and later notebook have different experimental protocols and outputs. Public numerical results are from the manuscript; do not substitute notebook timings or the earlier battery paper's fleet results.

Keep nominal recursive feasibility assumptions next to the guarantee. Preserve the distinction between exact rainflow forward evaluation and hybrid surrogate training gradients, and between conditional regret relative to MPC-PWL and global optimality.

Keep the visible BibTeX, downloadable file, author order, and scholarly metadata synchronized. Update publication metadata only when a publisher/proceedings record is verified.

The abstract-generation script uses the pinned original SVG and renderer under `research/abstract-source/`. The social-generation script uses Sharp 0.35.5 as an optional development dependency. The original vector result figure is unchanged; its PNG is a raster export at 240 dpi.

## Attribution

Website code is Apache-2.0; see LICENSE and NOTICE. Research figures, SOLARIS artwork, institutional marks, and bundled third-party assets retain their original rights. [Asset provenance](research/ASSETS.md) records their origins.
