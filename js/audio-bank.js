
// TTT 0.64 — audio registry; paddle/table assignment corrected by user.

export const TTT_AUDIO_FILES = {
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
  "net_touch_01": {
    "path": "./assets/audio/net_touch_01.wav",
    "rate": 44100,
    "samples": 7938
  },
  "net_touch_02": {
    "path": "./assets/audio/net_touch_02.wav",
    "rate": 44100,
    "samples": 7938
  },
  "net_touch_03": {
    "path": "./assets/audio/net_touch_03.wav",
    "rate": 44100,
    "samples": 7938
  },
  "paddle_hit_01": {
    "path": "./assets/audio/paddle_hit_01.wav",
    "rate": 44100,
    "samples": 6394
  },
  "paddle_hit_02": {
    "path": "./assets/audio/paddle_hit_02.wav",
    "rate": 44100,
    "samples": 6394
  },
  "paddle_hit_03": {
    "path": "./assets/audio/paddle_hit_03.wav",
    "rate": 44100,
    "samples": 6394
  },
  "paddle_hit_04": {
    "path": "./assets/audio/paddle_hit_04.wav",
    "rate": 44100,
    "samples": 6394
  },
  "paddle_hit_05": {
    "path": "./assets/audio/paddle_hit_05.wav",
    "rate": 44100,
    "samples": 6394
  },
  "paddle_hit_06": {
    "path": "./assets/audio/paddle_hit_06.wav",
    "rate": 44100,
    "samples": 6394
  },
  "smash_contact_01": {
    "path": "./assets/audio/smash_contact_01.wav",
    "rate": 44100,
    "samples": 6394
  },
  "smash_contact_02": {
    "path": "./assets/audio/smash_contact_02.wav",
    "rate": 44100,
    "samples": 6394
  },
  "smash_contact_03": {
    "path": "./assets/audio/smash_contact_03.wav",
    "rate": 44100,
    "samples": 6394
  },
  "smash_contact_04": {
    "path": "./assets/audio/smash_contact_04.wav",
    "rate": 44100,
    "samples": 6394
  },
  "smash_shout": {
    "path": "./assets/audio/smash_shout.wav",
    "rate": 44100,
    "samples": 21168
  },
  "soft_contact_01": {
    "path": "./assets/audio/soft_contact_01.wav",
    "rate": 44100,
    "samples": 6394
  },
  "soft_contact_02": {
    "path": "./assets/audio/soft_contact_02.wav",
    "rate": 44100,
    "samples": 6394
  },
  "soft_contact_03": {
    "path": "./assets/audio/soft_contact_03.wav",
    "rate": 44100,
    "samples": 6394
  },
  "soft_contact_04": {
    "path": "./assets/audio/soft_contact_04.wav",
    "rate": 44100,
    "samples": 6394
  },
  "table_bounce_01": {
    "path": "./assets/audio/table_bounce_01.wav",
    "rate": 44100,
    "samples": 6394
  },
  "table_bounce_02": {
    "path": "./assets/audio/table_bounce_02.wav",
    "rate": 44100,
    "samples": 6394
  },
  "table_bounce_03": {
    "path": "./assets/audio/table_bounce_03.wav",
    "rate": 44100,
    "samples": 6394
  },
  "table_bounce_04": {
    "path": "./assets/audio/table_bounce_04.wav",
    "rate": 44100,
    "samples": 6394
  },
  "table_bounce_05": {
    "path": "./assets/audio/table_bounce_05.wav",
    "rate": 44100,
    "samples": 6394
  },
  "table_bounce_06": {
    "path": "./assets/audio/table_bounce_06.wav",
    "rate": 44100,
    "samples": 6394
  }
};
export const BGM_FILES = {"normal": "./assets/audio/normal_battle.m4a", "boss": "./assets/audio/boss_battle.m4a"};
export const IMPACT_POOLS = {"hit": ["paddle_hit_01", "paddle_hit_02", "paddle_hit_03", "paddle_hit_04", "paddle_hit_05", "paddle_hit_06"], "table": ["table_bounce_01", "table_bounce_02", "table_bounce_03", "table_bounce_04", "table_bounce_05", "table_bounce_06"], "net": ["net_touch_01", "net_touch_02", "net_touch_03"], "soft": ["soft_contact_01", "soft_contact_02", "soft_contact_03", "soft_contact_04"], "smash": ["smash_contact_01", "smash_contact_02", "smash_contact_03", "smash_contact_04"]};
export const audioBank = {};
export const audioReady = Promise.allSettled(Object.entries(TTT_AUDIO_FILES).map(async ([name, meta]) => {
  const response = await fetch(meta.path);
  if (!response.ok) throw Error(`${name}: HTTP ${response.status}`);
  const buffer = await response.arrayBuffer();
  const view = new DataView(buffer);
  if (buffer.byteLength !== 44 + meta.samples * 2 || view.getUint32(0) !== 0x52494646 || view.getUint32(36) !== 0x64617461 || view.getUint32(24,true) !== meta.rate) throw Error(`${name}: invalid PCM WAV`);
  audioBank[name] = {rate: meta.rate, pcm: new Uint8Array(buffer,44)};
})).then(results => {
  const failed = results.filter(r => r.status === 'rejected');
  if (failed.length) console.warn('TTT audio: unavailable samples',failed);
  return results;
});
