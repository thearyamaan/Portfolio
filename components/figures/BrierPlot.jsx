import Claim from "../Claim";

// Four Brier scores on one axis. Position is the message; every value is also printed.
const LOW = 0.35, HIGH = 0.55;

export default function BrierPlot({ rows }) {
  return (
    <ul className="brier">
      {rows.map((r) => (
        <li key={r.name}>
          <span className="brier-name">{r.name}</span>
          <Claim source={r.name === "Repeat the last election" || r.mine ? "backtest2022" : "models"}>{r.brier.toFixed(3)}</Claim>
          <span className="brier-line" aria-hidden="true">
            <span className={r.mine ? "brier-dot mine" : "brier-dot"} style={{ left: `${(100 * (r.brier - LOW)) / (HIGH - LOW)}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}
