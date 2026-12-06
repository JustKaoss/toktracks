/* Turns decoded audio into an MP3 off the main thread so the app stays smooth. */
importScripts("lame.min.js");

self.onmessage = (e) => {
  try {
    const { channels, sampleRate, kbps } = e.data;
    const stereo = channels.length > 1;
    const enc = new lamejs.Mp3Encoder(stereo ? 2 : 1, sampleRate, kbps);
    const toI16 = (f) => {
      const out = new Int16Array(f.length);
      for (let i = 0; i < f.length; i++) {
        const s = f[i] < -1 ? -1 : f[i] > 1 ? 1 : f[i];
        out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
      }
      return out;
    };
    const L = toI16(channels[0]);
    const R = stereo ? toI16(channels[1]) : null;
    const BLOCK = 1152;
    const parts = [];
    for (let i = 0; i < L.length; i += BLOCK) {
      const buf = stereo
        ? enc.encodeBuffer(L.subarray(i, i + BLOCK), R.subarray(i, i + BLOCK))
        : enc.encodeBuffer(L.subarray(i, i + BLOCK));
      if (buf.length) parts.push(new Uint8Array(buf));
      if (i % (BLOCK * 300) === 0) self.postMessage({ progress: i / L.length });
    }
    const end = enc.flush();
    if (end.length) parts.push(new Uint8Array(end));
    self.postMessage({ blob: new Blob(parts, { type: "audio/mpeg" }) });
  } catch (err) {
    self.postMessage({ error: String(err && err.message || err) });
  }
};
