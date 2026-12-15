let ctx = null;
let muted = false;

function audio() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function noise(length, filterType, from, to, volume) {
  const c = audio();
  const buffer = c.createBuffer(1, c.sampleRate * length, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = c.createBufferSource();
  source.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(from, c.currentTime);
  filter.frequency.exponentialRampToValueAtTime(to, c.currentTime + length);
  const gain = c.createGain();
  gain.gain.setValueAtTime(volume, c.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + length);
  source.connect(filter).connect(gain).connect(c.destination);
  source.start();
}

function tone(freq, delay, length, type, volume) {
  const c = audio();
  const osc = c.createOscillator();
  const gain = c.createGain();
  const start = c.currentTime + delay;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);
  osc.connect(gain).connect(c.destination);
  osc.start(start);
  osc.stop(start + length);
}

const sounds = {
  hit: () => {
    noise(0.6, "lowpass", 1800, 80, 0.9);
    tone(90, 0, 0.4, "sine", 0.8);
  },
  miss: () => noise(0.35, "bandpass", 1200, 300, 0.5),
  sunk: () => {
    noise(1, "lowpass", 1200, 60, 1);
    tone(60, 0, 0.9, "sine", 1);
  },
  win: () =>
    [523, 659, 784, 1047].forEach((f, i) =>
      tone(f, i * 0.15, 0.4, "triangle", 0.4),
    ),
  lose: () =>
    [392, 330, 262, 196].forEach((f, i) =>
      tone(f, i * 0.25, 0.5, "sawtooth", 0.25),
    ),
};

export function playSound(name) {
  if (muted || !sounds[name]) return;
  sounds[name]();
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
