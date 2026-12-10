// Lossless extraction of the original v0.52 PCM samples into WAV files.
const TTT_AUDIO_FILES = {
  "celebration": {
    "path": "./assets/audio/celebration.wav",
    "rate": 44100,
    "samples": 23373
  },
  "effort_a": {
    "path": "./assets/audio/effort_a.wav",
    "rate": 44100,
    "samples": 14112
  },
  "effort_b": {
    "path": "./assets/audio/effort_b.wav",
    "rate": 44100,
    "samples": 10584
  },
  "frustration": {
    "path": "./assets/audio/frustration.wav",
    "rate": 44100,
    "samples": 15876
  },
  "net_touch": {
    "path": "./assets/audio/net_touch.wav",
    "rate": 44100,
    "samples": 5733
  },
  "paddle_hit": {
    "path": "./assets/audio/paddle_hit.wav",
    "rate": 44100,
    "samples": 3748
  },
  "smash_shout": {
    "path": "./assets/audio/smash_shout.wav",
    "rate": 44100,
    "samples": 21168
  },
  "table_bounce": {
    "path": "./assets/audio/table_bounce.wav",
    "rate": 44100,
    "samples": 4851
  }
};
window.TTT_AUDIO_BANK = {};
window.TTT_AUDIO_READY = Promise.allSettled(Object.entries(TTT_AUDIO_FILES).map(async ([name, meta]) => {
  const response = await fetch(meta.path);
  if (!response.ok) throw Error(`${name}: HTTP ${response.status}`);
  const buffer = await response.arrayBuffer();
  const view = new DataView(buffer);
  if (buffer.byteLength !== 44 + meta.samples * 2 || view.getUint32(0) !== 0x52494646 || view.getUint32(36) !== 0x64617461 || view.getUint32(24,true) !== meta.rate) throw Error(`${name}: invalid PCM WAV`);
  window.TTT_AUDIO_BANK[name] = {rate: meta.rate, pcm: new Uint8Array(buffer,44)};
})).then(results => {
  const failed = results.filter(r => r.status === 'rejected');
  if (failed.length) console.warn('TTT audio: unavailable samples',failed);
  return results;
});
