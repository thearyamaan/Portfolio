import Claim from "./Claim";

// Text from data/titles.js, where {495|backtest2022} is a number with its source. Punctuation
// right after a number stays on its line.
export default function Rich({ children }) {
  return children.split(/(\{[^{}|]+\|\w+\}[.,;:)]*)/).map((t, i) => {
    const m = /^\{([^|]+)\|(\w+)\}(.*)$/.exec(t);
    if (!m) return t;
    const claim = <Claim key={i} source={m[2]}>{m[1]}</Claim>;
    return m[3] ? <span key={i} className="stay">{claim}{m[3]}</span> : claim;
  });
}
