import { exported, simulate, summarise } from "./simulate";

// Runs elections off the main thread. While one is running, only the newest request for the
// same figure waits, so dragging a slider never builds a queue.
let worker;
const known = new Set(), waiting = {}, channels = {};
let nextId = 1;

function getWorker() {
  if (worker !== undefined) return worker;
  try {
    worker = new Worker(new URL("./sim.worker.js", import.meta.url));
    worker.onmessage = ({ data }) => { waiting[data.id]?.(data.counts); delete waiting[data.id]; };
    worker.onerror = () => { worker = null; };
  } catch { worker = null; }
  return worker;
}

function start(state, swing) {
  const w = getWorker();
  if (!w) return Promise.resolve(simulate(state, swing));
  if (!known.has(state.code)) { known.add(state.code); w.postMessage({ state: { code: state.code, parties: state.parties, government: state.government, opposition: state.opposition, live: state.live } }); }
  return new Promise((resolve) => { const id = nextId++; waiting[id] = resolve; w.postMessage({ id, code: state.code, swing }); });
}

/**
 * Calls done(result) for the newest request on a channel. No swing = the model's own exported run.
 * Every copy of a figure needs its own channel (its useId): the print version holds a second copy,
 * and on a shared channel its request would replace the visitor's.
 */
export function runElection(channel, state, swing, done) {
  const c = (channels[channel] ??= { busy: false, next: null });
  c.next = { state, swing, done };
  if (c.busy) return;
  const step = async () => {
    const job = c.next;
    if (!job) { c.busy = false; return; }
    c.next = null; c.busy = true;
    const result = job.swing === 0 ? exported(job.state) : summarise(await start(job.state, job.swing), job.state);
    if (!c.next) job.done(result);
    step();
  };
  step();
}
