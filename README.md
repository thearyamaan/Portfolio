# Aryamaan Upadhyay

My portfolio. The first thing on the page is a forecast: each ball is one simulated election, and the
pile it lands in is the model's answer. Every number has a source you can open.

Built with Next.js 14, React and Tailwind. The charts are plain canvas and SVG, and the election
simulation runs in the browser.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

The build downloads three fonts from Google Fonts and asks GitHub for my latest public commit. If
GitHub does not answer, the strip at the top leaves the commit out.

## Where things are

| To change | Edit |
| --- | --- |
| Name, links, work, projects, skills, the full record, expert votes, the poem | `data/profile.js` |
| Where a number comes from | `data/sources.js` |
| What I am studying | `public/data/status.json` |
| The hidden puzzle (type its id anywhere on the page) | `data/puzzles.js` |
| CV files | `public/resumes/`, listed in `data/profile.js` |
| Colours, type, layout, paper mode, print | `app/globals.css` |
| The text of each section | `components/sections/` |

Write a sourced number as `<Claim source="backtest2022">495</Claim>`. The key must exist in
`data/sources.js`, or the build fails. In paper mode the same entries become the reference list.

## The figures

| Figure | File | Reads |
| --- | --- | --- |
| 1. Galton board | `components/figures/Galton.jsx`, `lib/board.js` | `forecast.json` |
| 2. Steer the forecast | `components/figures/Steer.jsx` | `forecast.json` |
| 3. The 2017 miss | `components/figures/Miss2017.jsx` | `forecast.json` |
| 4. Model comparison | `components/figures/BrierPlot.jsx` | `data/profile.js` |
| 5. Spot the mistake | `components/figures/Quiz.jsx` | `steps.json` |
| 6. 600 wrong steps | `components/figures/Explorer.jsx` | `clusters.json` |
| 7. Consensus slider | `components/figures/Consensus.jsx`, `lib/ism.js` | `data/profile.js` |

The JSON files are in `public/data/`. They are exported from the research code by
`scripts/export_forecast.py` and `scripts/export_clusters.py`. With no swing, the page shows the
exported Python run. Move a slider and `lib/simulate.js` runs the same model again in the browser.
This compares the two:

```bash
node scripts/check_simulation.mjs
```

## Credits

- Maths steps: [ProcessBench](https://huggingface.co/datasets/Qwen/ProcessBench) by the Qwen team, Apache 2.0.
- Paper mode: Latin Modern, under the GUST Font License (`public/fonts/`).
- Fraunces, Source Serif 4 and JetBrains Mono: SIL Open Font License.
