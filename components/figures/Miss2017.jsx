import { cite } from "@/data/sources";
import RedPen from "../RedPen";

// 2017 Uttar Pradesh: the 80% range against the real result, drawn to scale.
export default function Miss2017({ seats, party }) {
  const at = (v) => `${(100 * v) / seats}%`;
  return (
    <div className="miss" role="img" title={cite("backtest2017")} aria-label={`Number line from 0 to ${seats} seats. The model expected ${party.forecast}, with an 80% range of ${party.low80} to ${party.high80}. The real result, ${party.actual}, is outside the range.`}>
      <div className="miss-track" aria-hidden="true">
        <span className="miss-band" style={{ left: at(party.low80), width: at(party.high80 - party.low80) }} />
        <span className="miss-dot" style={{ left: at(party.forecast) }} />
        <span className="miss-label" style={{ left: at(party.forecast) }}>expected {party.forecast}</span>
        <span className="miss-end" style={{ left: at(party.low80) }}>{party.low80}</span>
        <span className="miss-end" style={{ left: at(party.high80) }}>{party.high80}</span>
        <span className="miss-actual redpen" style={{ left: at(party.actual) }}><RedPen padding={7}>won {party.actual}</RedPen></span>
        <span className="miss-tick redpen" style={{ left: at(party.actual) }} />
      </div>
      <div className="miss-axis" aria-hidden="true"><span>0 seats</span><span>{seats}</span></div>
    </div>
  );
}
