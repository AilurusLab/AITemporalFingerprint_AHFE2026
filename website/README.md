# Project website

The GitHub Pages site for the paper, built with React + Vite. It reuses the talk deck's style: ink on white and night, one red for "AI", Cambria headings, and the keystroke-barcode motif. Sections animate in as you scroll, like the slide builds.

```bash
cd website
npm install
npm run dev       # http://localhost:5173/AITemporalFingerprint_AHFE2026/
npm run build     # outputs dist/
```

Charts are drawn from the repository's data: `src/data/spectrum.json` comes from `results/writing_spectrum.csv`, and `src/data/timelines.json` comes from the talk. To refresh them and the images in `public/img/`, run from the repository root:

```bash
uv run python website/scripts/prepare_assets.py
```

Pushing changes under `website/` to `main` deploys the site via `.github/workflows/pages.yml`.
