"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { steer } from "@/data/home";
import { clusterAgreement, governance, modelComparison } from "@/data/profile";
import { cite } from "@/data/sources";
import { solve } from "@/lib/ism";
import Claim from "../Claim";
import { useSite } from "../Site";

// What each scene shows. The big interactive figures are the same ones paper mode uses.
const loading = () => <div className="holder" style={{ minHeight: 420 }}><p>Loading</p></div>;
const Galton = dynamic(() => import("../figures/Galton"), { ssr: false, loading });
const Steer = dynamic(() => import("../figures/Steer"), { ssr: false, loading });
const Quiz = dynamic(() => import("../figures/Quiz"), { ssr: false, loading });
const Explorer = dynamic(() => import("../figures/Explorer"), { ssr: false, loading });
const Consensus = dynamic(() => import("../figures/Consensus"), { ssr: false, loading });
const Puzzle = dynamic(() => import("../Puzzle"), { ssr: false, loading });
const PoemReader = dynamic(() => import("./PoemReader"), { ssr: false, loading });
const Miss2017 = dynamic(() => import("../figures/Miss2017"), { ssr: false, loading });
const BrierPlot = dynamic(() => import("../figures/BrierPlot"), { ssr: false, loading });

const withMix = (Figure) => function WithMix() { return <Figure mix={useSite().paperData.mix} />; };

function Miss() {
  const { seats, party } = useSite().paperData.miss;
  return (
    <>
      <div className="versus">
        <p><b><Claim source="backtest2017">{party.forecast}</Claim></b> seats expected for the BJP alliance</p>
        <p className="redpen"><b><Claim source="backtest2017">{party.actual}</Claim></b> seats won, out of {seats}</p>
      </div>
      <Miss2017 seats={seats} party={party} />
    </>
  );
}

const MATCHES = [
  ["Clusters and the dataset", clusterAgreement.dataset, "main"],
  ["Clusters and my labels", clusterAgreement.label, "main"],
  ["The same test on the plain text, without the model", 0.2, "rest"],
  ["Shuffled labels stay under this in 95% of tries", clusterAgreement.chance, "rest"],
];
function Scores() {
  return (
    <ul className="scores">
      {MATCHES.map(([name, v, kind]) => (
        <li key={name} data-kind={kind}><span>{name}</span><i style={{ width: `${(100 * v) / 0.5}%` }} aria-hidden="true" /><b><Claim source="clusters">{v.toFixed(2)}</Claim></b></li>
      ))}
    </ul>
  );
}

function Agree() {
  return (
    <div className="agree">
      <div className="agree-dots" role="img" title={cite("labels")} aria-label="50 dots, one for each step. 44 are filled: I gave them the same label on the first and third pass.">
        {Array.from({ length: 50 }, (_, i) => <i key={i} data-same={i < 44 || undefined} />)}
      </div>
      <div>
        <p className="big-stat"><Claim source="labels">44 of 50</Claim></p>
        <p>Filled dots kept their label from my first pass to my third. Empty ones changed.</p>
        <p className="quiet">After my second pass an LLM labelled the same steps separately. My first answers matched it on <Claim source="reviewed">46</Claim>. I looked at the other four again and changed my label each time.</p>
      </div>
    </div>
  );
}

function Votes() {
  const { factors, votes, experts, primary } = governance;
  const count = {};
  votes.forEach((v) => { count[`${v.from}>${v.to}`] = v.forward; count[`${v.to}>${v.from}`] = v.reverse; });
  return (
    <div className="scroll-x">
      <table className="votes" title={cite("votes")}>
        <caption>Experts, out of {experts}, who said the row drives the column. An outline marks {primary} or more, enough to count.</caption>
        <thead><tr><th scope="col"><span className="sr-only">Factor</span></th>{factors.map((f) => <th key={f.code} scope="col"><abbr title={f.name}>{f.code}</abbr></th>)}</tr></thead>
        <tbody>
          {factors.map((a) => (
            <tr key={a.code}>
              <th scope="row"><b>{a.code}</b> <span>{a.name}</span></th>
              {factors.map((b) => { const n = count[`${a.code}>${b.code}`]; return n === undefined ? <td key={b.code} className="same" /> : <td key={b.code} data-counts={n >= primary || undefined} style={{ "--n": `${Math.round(10 + 90 * (n / experts) ** 1.5)}%` }}>{n}</td>; })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Stretch() {
  const { factors, experts, primary } = governance;
  const rules = useMemo(() => [6, 7, 8, 9, 10, 11].map((need) => ({ need, model: solve(governance, need) })), []);
  const paper = rules.find((r) => r.need === primary).model.signature;
  return (
    <ol className="stretch" title={cite("votes")}>
      {rules.map(({ need, model }) => {
        const same = model.signature === paper;
        return (
          <li key={need} data-same={same || undefined}>
            <h3>{need} of {experts}</h3>
            <div>{model.levels.map((l, i) => <p key={i}>{l.map((f) => <span key={f}>{factors[f].code}</span>)}</p>)}</div>
            <p className="stretch-say">{need === primary ? "The rule I use" : same ? "Same levels" : model.levels.length === 1 ? "No levels at all" : "Different levels"}. {model.directLinks} direct {model.directLinks === 1 ? "link" : "links"}</p>
          </li>
        );
      })}
    </ol>
  );
}

export const scenes = {
  steer: {
    lead: "Each slider takes points from one main side and gives them to the other, and your browser runs the elections again.",
    View: Steer,
    note: "Each line is the range a party\u2019s seats should fall in 80% of the time, and the dot is the expected total. Every state is drawn to the same width.",
  },
  model: {
    lead: "The model takes a vote share for each alliance, shifts every seat by the same swing, and simulates the election {4,000|sims} times with the sizes of error it made in the past. Each ball is one election.",
    View: Galton,
    note: steer.issued,
  },
  backtest: {
    lead: "Here is the same model on the 2022 elections. It called {495|backtest2022} of {690|backtest2022} seats right. Repeating the last result gets {431|backtest2022}.",
    View: () => <Steer start="2022" />,
    note: "{22 of 24|backtest2022} party seat totals landed inside the 80% range. Both misses were in Manipur.",
  },
  miss: {
    lead: "For Uttar Pradesh in 2017 the model had two polls to go on, both from that January. Its 80% range ran from {32 to 300|backtest2017} seats, and the result was outside it.",
    View: Miss,
  },
  models: {
    lead: "I gave {38|models} seat-level features to ridge regression and gradient boosting too. Both did worse than the simpler model, so I kept the simpler one.",
    View: () => <BrierPlot rows={modelComparison} />,
    note: "Brier score on the 2022 seats: the squared gap between the chances I gave and what happened. Zero is perfect, so further left is better.",
  },
  quiz: {
    lead: "ProcessBench marks the first step where a model\u2019s maths solution goes wrong. This one is real, and it is wrong. Which kind of wrong?",
    View: withMix(Quiz),
    source: ["ProcessBench, by the Qwen team (Apache 2.0)", "https://huggingface.co/datasets/Qwen/ProcessBench"],
  },
  map: {
    lead: "All {600|processbench} steps, placed so that similar ones sit together. Change the colours and see which grouping fits the shapes best.",
    View: withMix(Explorer),
    note: "This is layer 7 of Qwen2.5-1.5B-Instruct, flattened to two dimensions with UMAP for viewing. The clustering itself happened in 50 dimensions.",
  },
  scores: {
    lead: "I scored how well the clusters match two other ways of sorting the same steps. They fit the dataset each step came from better than they fit the type of mistake.",
    View: Scores,
    note: "Adjusted Rand index: 1 is a perfect match and about 0 is chance. Clustering the plain text does almost as well, so this pilot does not show that hidden states group mistakes by type.",
  },
  agree: {
    lead: "I labelled the same {50|labels} steps three times. On the third pass I gave {88%|labels} of them the same label (kappa {0.84|labels}). For some mistakes the line between types is blurry.",
    View: Agree,
  },
  votes: {
    lead: "For each pair of factors, every expert could say the first drives the second, the reverse, both, or neither. A vote for both counts in each direction.",
    View: Votes,
  },
  consensus: {
    lead: "Everything rests on one choice: how many experts must agree before a link counts. Drag that number and the hierarchy rebuilds itself from the votes.",
    View: Consensus,
    note: "Left: the hierarchy, with drivers at the bottom. Right: the MICMAC plot. Both are worked out in your browser each time the rule changes.",
  },
  stretch: {
    lead: "The three levels are the same at {7|votes} and {8|votes} of 11 experts. At 11 they come back, but only {2|votes} direct links are left by then, so that match says little.",
    View: Stretch,
  },
  poem: { View: PoemReader, plain: true },
  doors: { View: Puzzle },
};
