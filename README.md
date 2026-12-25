# Aryamaan Upadhyay

My portfolio, laid out like a streaming service. Each project is a title with a poster, a detail page
with episodes, and a full-screen player for the interactive figures. Every number has a source you can
open.

Built with Next.js 14, React and Tailwind. The charts are plain canvas and SVG, and the election
simulation runs in the browser.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

The build downloads JetBrains Mono from Google Fonts and asks GitHub for my latest public commit. If
GitHub does not answer, the credits leave the commit out.

## Where things are

| To change | Edit |
| --- | --- |
| Titles, their text, the rows and the five profiles | `data/titles.js` |
| Links, skills, expert votes, the poem, the text of paper mode | `data/profile.js` |
| Where a number comes from | `data/sources.js` |
| What I am studying | `public/data/status.json` |
| CV files | `public/resumes/`, listed in `data/profile.js` |
| Poster drawings | `scripts/make_posters.mjs`, then run it |
| What each player scene shows | `components/player/scenes.jsx` |
| Colours and type | `app/globals.css` |

In `data/titles.js`, write a sourced number as `{495|backtest2022}`. Everywhere else, write
`<Claim source="backtest2022">495</Claim>`. The key must exist in `data/sources.js`, or the build fails.

### Photos

A title can name a photo it would like, for example `photo: "aley-win.jpg"`. Put a file with that name
in `public/photos/` and build again: the poster, the hover card and the detail page all use it. Until
then the title keeps its drawing. `second` adds another photo, shown whole beside the text on the
detail page.

### Links worth sharing

| Link | Opens |
| --- | --- |
| `/?for=research`, `ai`, `quant`, `consulting` or `curious` | the home screen arranged for that reader |
| `/#690-seats` | a detail page |
| `/#690-seats/miss` | one scene in the player |

## The figures

| Figure | File | Reads |
| --- | --- | --- |
| Galton board | `components/figures/Galton.jsx`, `lib/board.js` | `forecast.json` |
| Steer the forecast | `components/figures/Steer.jsx` | `forecast.json` |
| The 2017 miss | `components/figures/Miss2017.jsx` | `forecast.json` |
| Model comparison | `components/figures/BrierPlot.jsx` | `data/profile.js` |
| Spot the mistake | `components/figures/Quiz.jsx` | `steps.json` |
| Map of 600 steps | `components/figures/Explorer.jsx` | `clusters.json` |
| Consensus slider | `components/figures/Consensus.jsx`, `lib/ism.js` | `data/profile.js` |

The player and paper mode use the same components. In the player, a figure's main control moves into
the scrubber (`components/player/Scrub.jsx`).

The JSON files are in `public/data/`. They are exported from the research code by
`scripts/export_forecast.py` and `scripts/export_clusters.py`. With no swing, the page shows the
exported Python run. Move a slider and `lib/simulate.js` runs the same model again in the browser.
This compares the two:

```bash
node scripts/check_simulation.mjs
```

## Credits

- Maths steps: [ProcessBench](https://huggingface.co/datasets/Qwen/ProcessBench) by the Qwen team, Apache 2.0.
- Archivo, Fraunces and JetBrains Mono: SIL Open Font License.
- Paper mode: Latin Modern, under the GUST Font License (`public/fonts/`).
