"""Writes public/data/clusters.json and steps.json from the failure-type-clusters repo.

Usage: <repo>/.venv/bin/python scripts/export_clusters.py <repo> public/data

Runs the cells of 02_cluster.ipynb that load the labels, cluster the vectors and draw the UMAP
map, then saves the results. The cell that rewrites that repo's README is never run.
"""
import json, os, sys
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
repo, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
os.chdir(repo)
cells = json.loads((repo / "02_cluster.ipynb").read_text())["cells"]
code = ["".join(c["source"]) for c in cells if c["cell_type"] == "code"]
env = {"display": lambda *a: None, "__name__": "nb"}
# Needed for the export: setup, labels, vectors, clustering, chosen layer, UMAP. The slow
# checks (stability, probes, bootstraps) don't change these values, so they are skipped.
def pick(marker):
    found = [c for c in code if marker in c]
    assert len(found) == 1, (marker, len(found))
    return found[0]
for marker in ["import matplotlib.pyplot", 'hand["label_pass1"].value_counts()', "review_text = None",
               "vectors = {layer", "def reduce_vectors", "shown = max(hidden"]:
    exec(pick(marker), env)
exec(pick("xy = umap.UMAP").split("colours = [")[0], env)
g = env
hand, errors, xy, assigned, labelled, pd = (g[k] for k in ["hand", "errors", "xy", "assigned", "labelled", "pd"])
from sklearn.metrics import adjusted_rand_score as ari
print("layer shown:", g["shown"], "k:", g["best_k"][g["shown"]])
print("ARI labels", round(ari(g["truth"], assigned[labelled]), 3), "dataset", round(ari(errors["split"], assigned), 3))
my_label = dict(zip(hand["step_id"], hand["label"]))
r = pd.read_csv("labels/reviewed_labels.csv")
llm_label = dict(zip(r["step_id"], r["llm_label"]))
points = [{"id": sid, "x": round(float(a), 3), "y": round(float(b), 3), "cluster": int(c) + 1, "dataset": d,
           "label": my_label.get(sid), "text": " ".join(t.split())[:220]}
          for sid, (a, b), c, d, t in zip(errors["step_id"], xy, assigned, errors["split"], errors["step_text"])]
(out / "clusters.json").write_text(json.dumps(points, ensure_ascii=False, separators=(",", ":")))
first, third = (dict(zip(hand["step_id"], hand[f"label_pass{n}"])) for n in (1, 3))
prev = errors["previous_steps"].fillna("")
quiz = [{"id": errors.loc[i, "step_id"], "problem": errors.loc[i, "problem"], "previous_steps": prev[i],
         "step": errors.loc[i, "step_text"], "my_label": my_label[errors.loc[i, "step_id"]],
         "llm_label": llm_label.get(errors.loc[i, "step_id"]), "cluster": int(assigned[i]) + 1,
         "my_first_label": first[errors.loc[i, "step_id"]], "my_third_label": third[errors.loc[i, "step_id"]]} for i in labelled]
(out / "steps.json").write_text(json.dumps(quiz, ensure_ascii=False, separators=(",", ":")))
print(len(points), "points,", len(quiz), "quiz steps")
