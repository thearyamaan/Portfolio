import { research } from "@/data/home";
import Rich from "../Rich";
import Reel from "./Reel";

export default function Research({ children }) {
  return (
    <Reel id="research" number="Reel one" title="The Research" also={["originals"]}>
      {research.map((r) => (
        <article className="study" key={r.to}>
          <div className="study-side"><p className="label">{r.kind}</p><p className="study-stat"><Rich>{r.stat}</Rich></p></div>
          <div className="study-main">
            <h3><a href={`#${r.to}`}>{r.name}</a></h3>
            <p><Rich>{r.text}</Rich></p>
            <p className="label">{r.tag}</p>
            <p className="links">
              {r.play && <a className="link" href={`#${r.play[1]}`}>{r.play[0]}</a>}
              <a className="link link-quiet" href={`#${r.to}`}>Full details<span className="sr-only">: {r.name}</span></a>
            </p>
          </div>
        </article>
      ))}
      {children}
    </Reel>
  );
}
