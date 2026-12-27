import { also, built, tools } from "@/data/home";
import Rich from "../Rich";
import Reel from "./Reel";

export default function Builds() {
  return (
    <Reel id="builds" number="Reel three" title="The Builds" lead={tools} also={["built"]}>
      <ul className="built">
        {built.map((b) => (
          <li key={b.name}>
            <h3><a href={`#${b.to}`}>{b.name}</a></h3>
            <p>{b.text}</p>
            <p className="label">{b.made}</p>
            <a className="built-link" href={b.link[1]} target="_blank" rel="noreferrer">{b.link[0]} <span aria-hidden="true">{"\u2197\uFE0E"}</span><span className="sr-only">: {b.name}</span></a>
          </li>
        ))}
      </ul>
      <h3 className="kicker also-head">Also in production</h3>
      <ul className="also">
        {also.map((a) => (
          <li key={a.name}>
            <h4><a href={`#${a.to}`}>{a.name}</a></h4>
            <p><Rich>{a.text}</Rich></p>
            <p className="label">{a.made}</p>
          </li>
        ))}
      </ul>
    </Reel>
  );
}
