"use client";

import { useEffect, useId, useRef, useState } from "react";
import { errorTypes } from "@/data/profile";
import { load } from "@/lib/data";
import Claim from "../Claim";
import MathText from "../MathText";
import Scrub, { useInPlayer } from "../player/Scrub";
import Range from "../Range";

const FIRST = "gsm8k-55-step0"; // a short word problem, so the first round needs no algebra
const nameOf = (id) => errorTypes.find((t) => t.id === id)?.name ?? id;

function shuffled(steps) {
  const rest = steps.filter((s) => s.id !== FIRST);
  for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
  return [steps.find((s) => s.id === FIRST), ...rest];
}

export default function Quiz({ mix }) {
  const [steps, setSteps] = useState(null);
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState({ same: 0, tried: 0 });
  const top = useRef(null), result = useRef(null), id = useId(), Head = useInPlayer() ? "h3" : "h4";

  useEffect(() => { load("steps").then((s) => setSteps(shuffled(s))); }, []);
  useEffect(() => { if (answer) result.current?.focus({ preventScroll: true }); }, [answer]);

  const next = () => { setAnswer(null); setAt((a) => (a + 1) % steps.length); top.current?.scrollIntoView({ block: "nearest" }); top.current?.focus({ preventScroll: true }); };
  useEffect(() => {
    const show = () => { if (answer) next(); };
    addEventListener("showfailure", show);
    return () => removeEventListener("showfailure", show);
  });

  if (!steps) return <div className="holder" style={{ minHeight: 620 }}><p>Loading a wrong step</p></div>;
  const s = steps[at], dollars = s.id.startsWith("math");
  const cluster = mix[s.cluster - 1];
  const mostly = cluster.gsm8k > cluster.steps / 2 ? ["GSM8K word problems", cluster.gsm8k] : ["MATH competition problems", cluster.steps - cluster.gsm8k];

  const choose = (id) => {
    if (answer) return;
    setAnswer(id);
    setScore((p) => ({ same: p.same + (id === s.my_label), tried: p.tried + 1 }));
  };

  return (
    <div className="quiz" ref={top} tabIndex={-1}>
      <Scrub htmlFor={id} left={<>Step <b>{at + 1} of {steps.length}</b></>} right={score.tried ? `${score.same} of ${score.tried} like me` : "of the 50 I labelled"}>
        <Range id={id} min={1} max={steps.length} step={1} value={at + 1} onChange={(e) => { setAnswer(null); setAt(+e.target.value - 1); }} aria-valuetext={`Step ${at + 1} of ${steps.length}`} />
      </Scrub>
      <Head>The problem</Head>
      <p className="quiz-text"><MathText dollars={dollars}>{s.problem}</MathText></p>
      {s.previous_steps && (
        <details className="quiz-before" open={s.previous_steps.length < 420} key={s.id}>
          <summary>The steps before it</summary>
          <p className="quiz-text"><MathText dollars={dollars}>{s.previous_steps}</MathText></p>
        </details>
      )}
      <Head className="redpen">The first wrong step</Head>
      <p className="quiz-text quiz-wrong"><MathText dollars={dollars}>{s.step}</MathText></p>

      <div className="quiz-choices" role="group" aria-label="What kind of mistake is it?">
        {errorTypes.map((t) => (
          <button key={t.id} type="button" disabled={!!answer} className={answer === t.id ? "yours" : undefined} data-mine={(answer && t.id === s.my_label) || undefined} onClick={() => choose(t.id)}>
            <b>{t.name}</b><span>{t.short}</span>
          </button>
        ))}
      </div>

      <div className="quiz-result" ref={result} tabIndex={-1} aria-live="polite">
        {answer ? (
          <>
            <p className="quiz-verdict">{answer === s.my_label ? "We agree." : "We disagree."}</p>
            <dl>
              <div><dt>You</dt><dd>{nameOf(answer)}</dd></div>
              <div><dt>Me</dt><dd>{nameOf(s.my_label)}{s.my_first_label !== s.my_label && <span className="quiet"> (my first answer was {nameOf(s.my_first_label).toLowerCase()})</span>}</dd></div>
              <div><dt>An LLM</dt><dd>{nameOf(s.llm_label)}</dd></div>
              <div><dt>Hidden states</dt><dd>Cluster {s.cluster}, where <Claim source="points">{mostly[1]} of {cluster.steps}</Claim> steps are {mostly[0]}</dd></div>
            </dl>
            <div className="quiz-foot">
              <button type="button" className="btn" onClick={next}>Show me another</button>
              <p>You agree with me on <span className="mono">{score.same} of {score.tried}</span>. On my third pass I agreed with my first on <Claim source="labels">44 of 50</Claim>.</p>
            </div>
          </>
        ) : (
          <p className="quiet no-print">Pick one to see my label, an LLM&rsquo;s label and the cluster it fell in.</p>
        )}
      </div>
    </div>
  );
}
