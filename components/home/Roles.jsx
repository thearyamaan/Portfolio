import { cast, roles } from "@/data/home";
import Rich from "../Rich";
import Progress from "./Progress";
import Reel from "./Reel";

export default function Roles() {
  return (
    <Reel id="roles" also={["continue", "previously"]}>
      <div className="two-sided">
        <div className="roles">
          <header className="reel-head"><p className="kicker">Reel four</p><h2 id="roles-title">The Roles</h2></header>
          <ol>
            {roles.map((r) => (
              <li key={r.org}>
                <p className="label">{r.when}</p>
                <h3><a href={`#${r.to}`}>{r.org}</a></h3>
                <p><Rich>{r.role}</Rich></p>
                {r.progress && <Progress id={r.to} />}
              </li>
            ))}
          </ol>
        </div>
        <div className="supporting" id="leading">
          <header className="reel-head"><p className="kicker">Supporting cast</p><h2>Leadership</h2></header>
          <ul>{cast.map((c) => <li key={c.role}><a href={`#${c.to}`}>{c.role}</a><p><Rich>{c.where}</Rich></p></li>)}</ul>
        </div>
      </div>
    </Reel>
  );
}
