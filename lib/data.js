// Fetches a file from public/data once and shares the result between figures.
const cache = {};
export function load(name) {
  return (cache[name] ??= fetch(`/data/${name}.json`).then((r) => {
    if (!r.ok) throw new Error(`${name}.json: ${r.status}`);
    return r.json();
  }));
}
