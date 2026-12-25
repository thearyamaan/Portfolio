import { simulate } from "./simulate";

const states = {};
onmessage = ({ data }) => {
  if (data.state) { states[data.state.code] = data.state; return; }
  const counts = simulate(states[data.code], data.swing);
  postMessage({ id: data.id, counts }, [counts.buffer]);
};
