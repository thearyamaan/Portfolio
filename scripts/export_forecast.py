"""Writes public/data/forecast.json from the election model (a separate, private project).

Usage: <model folder>/.venv/bin/python scripts/export_forecast.py <model folder> <output file>

It only reads from the model folder. Every number comes from the model's own functions with
its default settings (4,000 simulations, seed 0). `live` holds what the browser needs to run
the same simulation again when someone moves a swing slider.
"""

import json
import sys
from pathlib import Path

import numpy as np

root, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
sys.path.insert(0, str(root))

import run_backtest as rb  # noqa: E402
from run_forecast_2027 import OPTION_KIND, past_lessons  # noqa: E402
from run_scenarios_2027 import GOVERNMENT, OPPOSITION  # noqa: E402
from src import probability  # noqa: E402
from src.config import STATES  # noqa: E402
from src.scenarios import HEADLINE_MAP, SEAT_MAPS, build_base, poll_options  # noqa: E402

DRAWS = 4000
POLLS, BLEND = "Opinion polls, weighted", "History blend (50/50)"


def hist(draws):
    values, counts = np.unique(np.asarray(draws).astype(int), return_counts=True)
    return {str(v): int(c) for v, c in zip(values, counts)}


# 2022 and 2017 backtests: each year's error sizes are measured on the other year.
loaded = {y: {c: rb.load_state(c, s, y) for c, s in STATES.items()} for y in rb.YEARS}
scores22, _, ranges22 = rb.score_probabilities(2022, loaded[2022], loaded[2017], DRAWS)
scores17, _, ranges17 = rb.score_probabilities(2017, loaded[2017], loaded[2022], DRAWS)
polls22 = scores22[scores22.option == POLLS].set_index("state")
base22 = scores22[scores22.option == "Repeat last assembly"].set_index("state")
ranges22 = ranges22[ranges22.option == POLLS]

local, statewide, _ = past_lessons()
states = []
for code, state in STATES.items():
    base = build_base(code, state, 2027)
    options = {BLEND: 0.5 * base.assembly_state + 0.5 * base.lok_sabha_state,
               **poll_options(base, 2027, state, state["blocs"]["2027"])}
    basis = POLLS if POLLS in options else BLEND
    noise = {"state": statewide[OPTION_KIND[basis]], **local[code]}
    prediction = base.predict(options[basis], SEAT_MAPS[HEADLINE_MAP])
    _, sims = probability.simulate(prediction, base.seat_region, noise, DRAWS)
    ranges = probability.summarise(sims)
    seats, majority = len(prediction), len(prediction) // 2 + 1
    largest = sims.to_numpy().argmax(axis=1)
    regions = list(dict.fromkeys(base.seat_region.reindex(prediction.index)))
    states.append({
        "code": code, "name": state["name"], "seats": seats, "majority": majority,
        "parties": list(sims.columns), "government": GOVERNMENT[code], "opposition": OPPOSITION[code],
        "basis": "opinion polls" if basis == POLLS else "past results",
        "histogram": {p: hist(sims[p]) for p in sims},
        "forecast_2027": {p: {
            "median": int(np.median(sims[p])), "expected": int(ranges.loc[p, "expected"]),
            "low80": int(ranges.loc[p, "low"]), "high80": int(ranges.loc[p, "high"]),
            "p_win": round(float((sims[p] >= majority).mean()), 5),  # exact, so the site rounds it once, like the PDF
            "p_largest": round(float((largest == i).mean()), 3),
        } for i, p in enumerate(sims.columns)},
        "backtest_2022": {r.bloc: {"forecast": int(r.expected), "low80": int(r.low), "high80": int(r.high), "actual": int(r.actual)}
                          for r in ranges22[ranges22.state == state["name"]].itertuples()},
        "score_2022": {"seats_right": int(polls22.loc[state["name"], "right"]), "brier": round(float(polls22.loc[state["name"], "brier"]), 3),
                       "baseline_seats_right": int(base22.loc[state["name"], "right"]), "baseline_brier": round(float(base22.loc[state["name"], "brier"]), 3)},
        "live": {
            "vote_share": {p: round(float(options[basis][p]), 1) for p in sims},
            "noise": {k: round(float(v), 3) for k, v in noise.items()},
            "region": [regions.index(r) for r in base.seat_region.reindex(prediction.index)],
            "shares": [[round(float(v), 2) for v in row] for row in prediction.to_numpy()],
        },
    })


def brier(scores):
    """Average over all seats (not over states)."""
    return round(float((scores.brier * scores.seats).sum() / scores.seats.sum()), 3)


inside = sum(b["low80"] <= b["actual"] <= b["high80"] for s in states for b in s["backtest_2022"].values())
total = sum(len(s["backtest_2022"]) for s in states)
up17 = ranges17[(ranges17.option == POLLS) & (ranges17.state == "Uttar Pradesh")].set_index("bloc")
up17_score = scores17[(scores17.option == POLLS) & (scores17.state == "Uttar Pradesh")].iloc[0]
b = up17.loc["BJP+"]
forecast = {
    "simulations": DRAWS,
    "states": states,
    "summary_2022": {"brier": brier(polls22), "baseline_brier": brier(base22), "seats": int(polls22.seats.sum()),
                     "seats_right": int(polls22.right.sum()), "baseline_seats_right": int(base22.right.sum()),
                     "party_totals_in_80": f"{inside} of {total}"},
    "miss_2017": (f"Using the state's two January 2017 polls, the model expected the BJP alliance to win {b.expected} of "
                  f"{int(up17_score.seats)} seats, with an 80% range of {b.low} to {b.high}; it won {b.actual}."),
    "backtest_2017_up": {
        "seats": int(up17_score.seats), "seats_right": int(up17_score.right), "brier": round(float(up17_score.brier), 3),
        "parties": {p: {"forecast": int(r.expected), "low80": int(r.low), "high80": int(r.high), "actual": int(r.actual)}
                    for p, r in up17.iterrows()}},
}
out.write_text(json.dumps(forecast, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("summary", forecast["summary_2022"]); print(forecast["miss_2017"])
for s in states:
    print(s["name"], s["seats"], s["majority"], s["basis"], {p: (f["expected"], f["low80"], f["high80"], f["p_win"]) for p, f in s["forecast_2027"].items()})
