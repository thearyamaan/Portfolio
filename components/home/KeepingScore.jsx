import { score, steer } from "@/data/home";
import LiveFigure from "../figures/LiveFigure";
import Rich from "../Rich";
import Reel from "./Reel";

export default function KeepingScore({ children }) {
  return (
    <Reel id="forecasts" number="Reel two" title="Keeping Score" lead={score.lead}>
      {children}
      <dl className="results">{score.results.map(([value, label]) => <div key={label}><dt>{label}</dt><dd><Rich>{value}</Rich></dd></div>)}</dl>
      <p className="results-credit"><Rich>{score.scale}</Rich></p>
      <p className="results-credit">{score.credit} <a className="inline-link" href={score.backtest} target="_blank" rel="noreferrer">Read the backtest</a></p>

      <div className="steer-block figure">
        <h3>Steer the forecast</h3>
        <p>{steer.lead}</p>
        <div className="steer-space"><LiveFigure name="steer" heading="h4" describe="Swing sliders for five states, with seat ranges and chances of a majority." /></div>
        <p className="links">{steer.scenes.map(([name, address]) => <a className="cta" key={address} href={`#${address}`}>{name}</a>)}<a className="cta" href={steer.pdf[1]} target="_blank" rel="noreferrer">{steer.pdf[0]}</a></p>
        <p className="small correction"><Rich>{steer.correction}</Rich></p>
      </div>
    </Reel>
  );
}
