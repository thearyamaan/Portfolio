// A slider whose filled part is drawn from `from` (its zero point) to the current value.
export default function Range({ from, ...props }) {
  const { min, max, value } = props, zero = from ?? min;
  const at = (v) => `${(100 * (v - min)) / (max - min)}%`;
  return <input type="range" style={{ "--a": at(Math.min(zero, value)), "--b": at(Math.max(zero, value)) }} {...props} />;
}
