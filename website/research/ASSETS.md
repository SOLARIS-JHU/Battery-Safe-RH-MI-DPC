# Assets and design provenance

## Visual foundation

The explicit user-selected foundation is [Battery-MI-DPC](https://solaris-jhu.github.io/Battery-MI-DPC/), a TQPNet-derived static page. The reference commit is `7043170a5465336fe5d69a6f07852fe46e93d76d`, and its `style.css` blob is `f149ae7a729dd6efd909ca5be85f14f09370b024`.

Reused elements include:

- Inter and Fraunces font files and their OFL licenses.
- Navy `#002d72`, background `#fbfbfd`, white cards, 14 px corner radii, pill buttons, an 1100 px container, and responsive behavior.
- JHU Whiting and SOLARIS logos.
- Locally bundled KaTeX 0.16.22 and its MIT license.

The NOTICE and Apache 2.0 website-code attribution are preserved. No Nevada affiliation or logo is used by this page.

## Graphical abstract

The exact current SOLARIS v13 asset and original updater are reused. See the [complete provenance](abstract-source/README.md). The source SVG is `static/figures/graphical-abstract.svg`; the animated document wraps unchanged geometry and the exact updater with playback controls and reduced-motion handling.

- Original repository: `SOLARIS-JHU/solaris-website`.
- Source commit: `fd6a6c1d61a512082d33bcb97019f8f8a0b433fb`.
- SVG blob: `83eebc5342a1b0ee509585ded3be08316c6bd7e4`.
- Renderer blob: `ad22efa8b90b6bd40580744a7e9c1626ce8f447a`.
- Scene: `v10-safe-battery`.
- Source URL: https://solaris-jhu.github.io/solaris-website/images/papers/v13/arxiv-2609.28698.svg

The illustrative SOC levels, cycle pairing, and power markers are explanatory animation, not measured experiments. Scientific assumptions are explained in the surrounding page.

To reproduce the animation, `scripts/build-animated-abstract.mjs` consumes the pinned sources under `research/abstract-source` and writes the animated SVG. The static original is unchanged. No new scientific figures were generated.

## Original experimental figure

- Source: arXiv:2609.28698v1 source archive, `figures/fig_combined.pdf`.
- Public original: `static/figures/regret-validation.pdf`.
- Public raster: `static/figures/regret-validation.png`, exported at 240 dpi with Poppler `pdftoppm`.
- Caption: Figure 1, empirical validation of Equation (30): training epochs and forecast noise.
- Both panels, axes, units, legends, and error bars are preserved.
- No notebook figure or reconstructed benchmark curve was substituted.
- The original authors retain rights.

To reproduce the PNG, render the single-page original PDF at 240 dpi without cropping. Figure 1 is portrait; its width is limited for a readable desktop layout, and a full-resolution link is available on mobile.

## Social preview

`scripts/generate-social.mjs` creates `static/og.svg` and a 1200 × 630 PNG using Sharp 0.35.5. It combines the original static abstract with result text supported by the paper. This is page metadata artwork, not an extra experimental figure.

## Logos and libraries

Institutional marks and research figures retain their original rights. Reuse does not imply institutional endorsement. Font provenance is recorded in `static/fonts/sources.json` and the bundled OFL files; the KaTeX license is `static/vendor/katex/LICENSE`.
