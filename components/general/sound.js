// Small synthesised sounds, so the page needs no audio files. Only started by a tap.
const SA = 220;
let context;

function audio() {
  context ??= new (window.AudioContext || window.webkitAudioContext)();
  if (context.state === "suspended") context.resume();
  return context;
}

function envelope(ctx, peak, attack, length) {
  const gain = ctx.createGain();
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
  gain.connect(ctx.destination);
  return gain;
}

// A reedy, harmonium-like note over a soft Sa.
export function playSwara(ratio, length = 0.9) {
  const ctx = audio();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1900;
  filter.connect(envelope(ctx, 0.16, 0.04, length));
  for (const [multiple, detune] of [[1, -4], [1, 4], [2, 0]]) {
    const reed = ctx.createOscillator();
    reed.type = "sawtooth";
    reed.frequency.value = SA * ratio * multiple;
    reed.detune.value = detune;
    reed.connect(filter);
    reed.start();
    reed.stop(ctx.currentTime + length);
  }
  const drone = ctx.createOscillator();
  drone.type = "triangle";
  drone.frequency.value = SA / 2;
  drone.connect(envelope(ctx, 0.12, 0.05, length * 1.5));
  drone.start();
  drone.stop(ctx.currentTime + length * 1.5);
}

// Dha and dhin use both hands; tin and ta leave out the bass drum.
export function playBol(bass) {
  const ctx = audio();
  const ring = ctx.createOscillator();
  ring.type = "triangle";
  ring.frequency.value = SA * 2;
  ring.connect(envelope(ctx, 0.2, 0.003, 0.2));
  ring.start();
  ring.stop(ctx.currentTime + 0.2);
  if (!bass) return;
  const low = ctx.createOscillator();
  low.frequency.setValueAtTime(130, ctx.currentTime);
  low.frequency.exponentialRampToValueAtTime(72, ctx.currentTime + 0.25);
  low.connect(envelope(ctx, 0.5, 0.005, 0.34));
  low.start();
  low.stop(ctx.currentTime + 0.34);
}
