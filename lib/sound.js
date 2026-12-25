// Two quiet sounds, off until someone turns them on: a tick when a ball lands and a scratch
// when a red mark is drawn. Both are made in the browser, so there are no audio files.
let audio, noise, lastTick = 0;

function tick() {
  const t = audio.currentTime;
  if (t - lastTick < 0.028) return; // 4,000 balls would otherwise become one long buzz
  lastTick = t;
  const tone = audio.createOscillator(), level = audio.createGain();
  tone.type = "triangle";
  tone.frequency.setValueAtTime(1500 + Math.random() * 900, t);
  tone.frequency.exponentialRampToValueAtTime(500, t + 0.03);
  level.gain.setValueAtTime(0.035, t);
  level.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  tone.connect(level).connect(audio.destination);
  tone.start(t); tone.stop(t + 0.05);
}

function scratch() {
  const t = audio.currentTime, source = audio.createBufferSource(), band = audio.createBiquadFilter(), level = audio.createGain();
  source.buffer = noise;
  band.type = "bandpass"; band.Q.value = 1.4;
  level.gain.setValueAtTime(0, t);
  for (let i = 0; i < 6; i++) { // the pen goes back and forth
    band.frequency.linearRampToValueAtTime(2600 + (i % 2) * 1800, t + i * 0.11);
    level.gain.linearRampToValueAtTime(i % 2 ? 0.02 : 0.06, t + i * 0.11 + 0.03);
  }
  level.gain.linearRampToValueAtTime(0, t + 0.72);
  source.connect(band).connect(level).connect(audio.destination);
  source.start(t); source.stop(t + 0.75);
}

export function soundOn() {
  audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
  audio.resume();
  if (!noise) {
    noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  addEventListener("ballland", tick);
  addEventListener("penmark", scratch);
  scratch(); // so you hear that it is on
}

export function soundOff() {
  removeEventListener("ballland", tick);
  removeEventListener("penmark", scratch);
  audio?.suspend();
}
