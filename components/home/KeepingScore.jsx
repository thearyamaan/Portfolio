import { score, steer } from "@/data/home";
import LiveFigure from "../figures/LiveFigure";
import Rich from "../Rich";
import Reel from "./Reel";

export default function KeepingScore({ children }) {
  return (
    <Reel id="forecasts" number="Reel two" title="Keeping Score" lead={score.lead}>
      {children}
      <dl className="results">{score.results.map(([value, label]) => <div key={label}><dt>{label}</dt><dd><Rich>{value}</Rich></dd></div>)}</dl>
      <p className="results-credit">{score.credit} <a className="inline-link" href={score.backtest} target="_blank" rel="noreferrer">Read the backtest</a></p>

      <div className="steer-block figure">
        <h3>Steer the forecast</h3>
        <p>{steer.lead}</p>
        <LiveFigure name="steer" describe="Swing sliders for five states, with seat ranges and chances of a majority." />
        <p className="links">{steer.scenes.map(([name, address]) => <a className="cta" key={address} href={`#${address}`}>{name}</a>)}</p>
      </div>
    </Reel>
  );
}
