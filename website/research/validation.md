# Validation and publication status

Audit date: 1 December 2026. This record distinguishes completed checks from unavailable checks.

## Completed

- Read the full six-page arXiv v1 manuscript, including all theorem assumptions and tables; no appendix exists.
- Checked the official CDC 2026 acceptance and program, complete author order, and affiliations.
- Independent paper and code reviews found no mixing with the older Battery-MI-DPC study or the later notebook's different results.
- Saved the source map and asset provenance.
- Compiled all 13 mathematical expressions with KaTeX without errors.
- Checked local HTML references, CSS font URLs, anchors, unique IDs, SVG glyph references, image alternatives, and button types.
- Confirmed that visible and downloadable BibTeX match, and that the three citation authors and JSON-LD authors match the paper.
- Inspected the original manuscript figure after rasterization; axes, legends, error bars, and both panels are retained.
- Inspected the original abstract with Sharp/libRSVG; labels are complete.
- Executed the animation against a controlled DOM model: frames update, pause cancels playback, restart resets it, and reduced-motion handling prevents autoplay and pauses active playback.
- Tested parent controls and the clipboard in a DOM model; reduced-motion event recursion is prevented.
- Inspected the social preview at 1200 × 630.
- Checked responsive CSS breakpoints, keyboard-focus rules, overflow containers, and reduced-motion rules in the source.
- The clean artifact build verifies its output directory and excludes internal research notes.

## Remaining verification

No supported browser-control tool is exposed in the current session. Actual desktop and mobile rendering, browser-console output, keyboard interaction, and cross-browser animation remain unverified. Source-level and DOM-model checks are not described as real browser tests.

Local HTTP preview verification also could not be completed: loopback requests to the attempted preview server failed or timed out. Asset checks above establish filesystem references, not HTTP delivery.

## Publication status

As of 1 December 2026, the website is prepared for deployment from the existing public repository [SOLARIS-JHU/Battery-Safe-RH-MI-DPC](https://github.com/SOLARIS-JHU/Battery-Safe-RH-MI-DPC). The original research notebook remains at the repository root, and the dedicated website source is organized under `website/`.

Intended live URL: https://solaris-jhu.github.io/Battery-Safe-RH-MI-DPC/

Deployment is pending. No production deployment has been verified. GitHub Pages uses the generated `gh-pages` branch with `/ (root)` as its publishing source. The repository-root Actions workflow owns validation, clean artifact creation, updates to `gh-pages`, an explicit Pages build request, and checks of the served assets. Verify the workflow, Pages build, and actual published page and assets before changing this record to deployed.
