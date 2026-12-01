# Safe battery dispatch: existing SOLARIS abstract and template assets

Retrieved 1 December 2026. Source-only asset preparation; no research values were regenerated and no website/repository was modified.

## Exact current graphical abstract

The current SOLARIS papers page uses revision 13, keyed by `v10-safe-battery`. The older `image_animated: images/papers/v6/arxiv-2609.28698.svg` field in `data/research.yml` is overridden by `data/abstracts_v13.json` and is **not the current displayed scene**.

- Page: https://solaris-jhu.github.io/solaris-website/papers.html
- Repository commit: `fd6a6c1d61a512082d33bcb97019f8f8a0b433fb`
- Static complete SVG: `static/images/papers/v13/arxiv-2609.28698.svg`
- Static asset URL: https://solaris-jhu.github.io/solaris-website/images/papers/v13/arxiv-2609.28698.svg
- Static SVG Git blob: `83eebc5342a1b0ee509585ded3be08316c6bd7e4`
- Static SVG SHA-256: `50347fe7555b1c64f866c67188aa15f9d7c06a01899b16d9aedca8ac873d425d`
- Original renderer: `static/js/paper-abstracts-v13.js`, Git blob `ad22efa8b90b6bd40580744a7e9c1626ce8f447a`.
- Scene mapping blob: `3f05b59642605283bd99dcd902cfd646f3131b08`.
- Figure viewport: `0 0 760 392`.
- All 82 internal glyph references resolve. All visible labels are vector paths; no external font requests are needed for this SVG.
- No science/data claims should rely on the old main-page one-line summary alone: it uses abbreviated guarantee wording. Use the paper audit for qualifications.

Files:
- `graphical-abstract-static.svg`: exact original static SVG (166,567 bytes).
- `paper-abstracts-v13.js`: exact full source renderer retained for provenance/reproduction (851,707 bytes); do not ship this whole library unless needed.
- `safe-battery-updater.js`: exact 5,974-character updater function exposed as `window.renderSafeBatteryAbstract`.
- `graphical-abstract-animated.svg`: complete standalone SVG with original geometry/glyphs and exact original updater; only playback/control wrapper added.
- `build-animated-abstract.mjs`: reproducible wrapper-generation script; consumes the two original files saved beside it.
- `graphical-abstract-preview-sharp.png`: faithful static raster inspection produced by Sharp/libRSVG.
- `preview-compat.svg` and `graphical-abstract-preview.png`: diagnostic ImageMagick outputs only; **do not publish**. ImageMagick incorrectly renders the nested glyph uses and makes labels look incomplete. Sharp correctly renders the untouched source: the full rainflow labels, QP, and x_min/x_max are present with no overlap or clipping. No viewBox change is needed.

## How the original animation works

The papers page inserts SVG geometry into the DOM and calls the scene updater with elapsed seconds. The static SVG alone does not animate. The updater:
- shifts a forecast window and nominal state-of-charge trajectory through four illustrative charge/discharge steps;
- changes a mode-conditioned feasible interval on the QP objective surface and the proposed/projected power markers;
- animates battery charge and directional power flow;
- reveals turning points, full/half rainflow cycles, and cycle depths in the explicitly offline training panel.

The particular trajectories and cycle sequences are explanatory artwork, not measured experimental results. Static mathematical mappings remain static. Do not describe the objective-surface motion as optimizer descent from an infeasible unconstrained minimizer.

## Standalone SVG integration

Use an `object type="image/svg+xml"` pointing at the local animated SVG, with an `img` fallback pointing at the static SVG. An `img` element alone will not run its embedded JavaScript. Provide a caption explaining the diagram and an accessible object label.

Once the object load event fires, its same-origin `contentWindow.SolarisBatteryAbstract` exposes:
- `play()`
- `pause()`
- `restart()`
- `isPlaying()`
- `reducedMotion()`
- `currentTime()`

Listen on the object's `contentWindow` for `solaris-animation-state` to synchronize parent buttons; detail contains `playing`, `reducedMotion`, and `seconds`. Disable play/restart while reduced motion is requested. The wrapper starts at the gallery's `initialTime: 2`, pauses for reduced motion, avoids jumping after a hidden document, and supports user pause/restart. It does not use SMIL, so existing Battery-MI-DPC `pauseAnimations()` calls must be replaced with this API.

Keep a static full-size SVG link. Do not duplicate the same SVG inline in one document without prefixing IDs; an SVG object has its own document and avoids that collision.

## Validation completed

- Exact source SVG downloaded and hashed; full glyph-reference check passed.
- JavaScript syntax compiled successfully.
- All updater DOM IDs exist in the source.
- Mock-DOM playback checks passed: initial autoplay, pause cancels frame, restart resets time, reduced-motion pauses, reduced-motion prevents playback.
- Static artwork inspected with Sharp/libRSVG at 1520 px width: labels legible, no clipping.
- These checks do not replace real-browser animation/keyboard inspection.

## Battery-MI-DPC visual foundation

Repository commit: `7043170a5465336fe5d69a6f07852fe46e93d76d`.

- `website/style.css`: blob `f149ae7a729dd6efd909ca5be85f14f09370b024`; saved as `battery-style.css`.
- `website/LICENSE`: Apache-2.0; blob `5e19e402f31ae5e76cce82dc74690294c2f047fd`; saved as `battery-LICENSE`.
- `website/NOTICE`: blob `55cb11fe7616bb4db8e6c6c7297a79ca020e693f`; saved as `battery-NOTICE`. Adapt the new project name and local paths while retaining attribution.
- Foundation descends from SOLARIS-JHU/TQPNet: Inter body, Fraunces headings; #002d72 accent; #fbfbfd background; #1a1f2b text; white cards; #dfe3ea borders; 14px radii; pill resource buttons; 1100px container; body 1.125rem/1.65; mobile body 1rem.
- Fonts, KaTeX, and JHU/SOLARIS logos already live in the Battery website static directory. Preserve OFL, KaTeX MIT, and mark provenance. Do not reuse Nevada affiliation/logo unless this paper verifies it.
- Template code license does not relicense paper figures, SOLARIS artwork, or institutional marks. Their original rights remain; user explicitly requested this SOLARIS artwork reuse.

Suggested concise diagram description: “Offline training uses rainflow cycle depths to account for battery wear. During operation, current state of charge and forecasts enter the learned policy; a mode-conditioned QP filters its proposed power, the battery applies the action, and the measured state closes the feedback loop.” Qualify feasibility according to the paper's actual assumptions.

