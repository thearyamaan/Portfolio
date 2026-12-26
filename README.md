# Aryamaan Upadhyay

My portfolio. The home page is one long scroll, told like a film: an opening shot, six reels (the
research, the forecasts, the builds, the roles, the words, off duty) and the end credits. Each piece of
work has a detail page, and the interactive figures also open full screen. Every number has a source you
can open.

Built with Next.js 14, React and Tailwind. The charts are plain canvas and SVG, and the election
simulation runs in the browser.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

The build downloads Cormorant Garamond and Inter from Google Fonts. The page also asks GitHub for my
latest public commit and Substack for my newest posts, at most once an hour. If GitHub does not answer,
the credits leave the commit out. If Substack does not answer, the page shows the posts saved in
`data/home.js`.

## Where things are

| To change | Edit |
| --- | --- |
| The words on the home page, in page order | `data/home.js` |
| The detail pages | `data/titles.js` |
| Links, résumés, skills, expert votes, the poem, the text of paper mode | `data/profile.js` |
| Where a number comes from | `data/sources.js` |
| Which series a blog post belongs to | `series` in `data/home.js` |
| What I am studying | `public/data/status.json` |
| Résumé files | `public/resumes/`, listed in `data/profile.js` |
| What each player scene shows | `components/player/scenes.jsx` |
| Colours and type | `app/globals.css` |
| The home page layout | `app/cinema.css`, `components/home/` |
| Detail pages, player and menus | `app/panels.css` |

In `data/home.js` and `data/titles.js`, write a sourced number as `{495|backtest2022}`. In a component,
write `<Claim source="backtest2022">495</Claim>`. The key must exist in `data/sources.js`, or the build fails.

### Photos

An entry in `data/titles.js` can name a photo it would like, for example `photo: "aley-win.jpg"`. Put a
file with that name in `public/photos/`, describe it with `alt`, and build again: the detail page shows
it. Until then the page simply has no photo.

### Links worth sharing

| Link | Opens |
| --- | --- |
| `/?for=research`, `ai`, `quant` or `consulting` | the home page, with the matching résumé marked "For you" |
| `/#research`, `/#forecasts`, `/#builds`, `/#roles`, `/#words`, `/#offduty` | one reel |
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

The home page, the player and paper mode use the same components. In the player, a figure's main control moves into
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
- Cormorant Garamond and Inter: SIL Open Font License.
- Paper mode: Latin Modern, under the GUST Font License (`public/fonts/`).
