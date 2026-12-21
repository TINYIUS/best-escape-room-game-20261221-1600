// audio.js — tiny WebAudio foley: clicks, rattles, unlocks, a dawn chord.
// Everything is synthesized; the game ships no sound files.
let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ac.currentTime + start;
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst(start, dur, gain = 0.08, freq = 1800) {
  const ac = ensureContext();
  if (!ac) return;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const amp = ac.createGain();
  amp.gain.value = gain;
  src.connect(filter).connect(amp).connect(ac.destination);
  src.start(ac.currentTime + start);
}

export function playSound(name) {
  try {
    switch (name) {
      case 'tap':
        noiseBurst(0, 0.06, 0.05, 900);
        break;
      case 'pickup':
        tone(880, 0, 0.14, 'triangle', 0.1);
        tone(1318, 0.07, 0.18, 'triangle', 0.09);
        break;
      case 'rattle':
        noiseBurst(0, 0.09, 0.1, 2600);
        noiseBurst(0.09, 0.09, 0.08, 2100);
        tone(140, 0, 0.12, 'square', 0.04);
        break;
      case 'unlock':
        noiseBurst(0, 0.05, 0.09, 3200);
        tone(523, 0.05, 0.16, 'triangle', 0.1);
        tone(784, 0.13, 0.22, 'triangle', 0.1);
        break;
      case 'creak':
        tone(196, 0, 0.4, 'sawtooth', 0.03);
        tone(147, 0.12, 0.42, 'sawtooth', 0.025);
        break;
      case 'key':
        tone(1175, 0, 0.09, 'square', 0.045);
        break;
      case 'buzz':
        tone(185, 0, 0.28, 'square', 0.07);
        tone(175, 0, 0.28, 'square', 0.07);
        break;
      case 'dial':
        noiseBurst(0, 0.045, 0.07, 2400);
        tone(660, 0.02, 0.08, 'triangle', 0.06);
        break;
      case 'win':
        [392, 494, 587, 784].forEach((f, i) => tone(f, i * 0.14, 0.7, 'triangle', 0.1));
        tone(1175, 0.6, 1.1, 'sine', 0.07);
        break;
      default:
        break;
    }
  } catch {
    // Sound is garnish; never let it break the room.
  }
}
