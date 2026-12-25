import Claim from "./Claim";

// Text from data/titles.js, where {495|backtest2022} is a number with its source
export default function Rich({ children }) {
  return children.split(/(\{[^{}|]+\|\w+\})/).map((t, i) => {
    const m = /^\{([^|]+)\|(\w+)\}$/.exec(t);
    return m ? <Claim key={i} source={m[2]}>{m[1]}</Claim> : t;
  });
}
