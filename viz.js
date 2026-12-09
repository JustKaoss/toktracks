/* TokTracks motion data.
   Each song is read once, here on the phone, for its beat, a 24-band spectrum (30 times a second) and its waveform.
   The results live in their own small database ("toktracks-viz"), so the music library itself is never touched,
   and the <audio> element is never routed through Web Audio (that would risk lock-screen playback on iPhone). */
"use strict";
const Viz = (() => {
  const VERSION = 1, FPS = 30, BANDS = 24, WAVE = 200, SR = 22050, N = 1024;
  const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const breathe = () => new Promise((r) => setTimeout(r, 0));

  // ---------------------------------------------------------------- cache --
  let dbp = null;
  function db() {
    if (!dbp) {
      dbp = new Promise((res, rej) => {
        const r = indexedDB.open("toktracks-viz", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("a");
        r.onsuccess = () => { const d = r.result; d.onversionchange = () => d.close(); res(d); };
        r.onerror = () => rej(r.error);
      });
      dbp.catch(() => { dbp = null; });
    }
    return dbp;
  }
  const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  async function cacheGet(id) {
    try { return (await req((await db()).transaction("a").objectStore("a").get(id))) || null; } catch { return null; }
  }
  async function cachePut(id, v) {
    try { (await db()).transaction("a", "readwrite").objectStore("a").put(v, id); } catch {}
  }

  // ------------------------------------------------------------------ FFT --
  const rev = new Uint16Array(N), cs = new Float32Array(N / 2), sn = new Float32Array(N / 2), win = new Float32Array(N);
  {
    const bits = Math.log2(N);
    for (let i = 0; i < N; i++) {
      let r = 0;
      for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b);
      rev[i] = r;
    }
    for (let i = 0; i < N / 2; i++) { cs[i] = Math.cos((2 * Math.PI * i) / N); sn[i] = -Math.sin((2 * Math.PI * i) / N); }
    for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (N - 1));
  }
  function fft(re, im) {
    for (let i = 0; i < N; i++) {
      const j = rev[i];
      if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (let size = 2; size <= N; size <<= 1) {
      const half = size >> 1, step = N / size;
      for (let i = 0; i < N; i += size) {
        for (let j = 0, k = 0; j < half; j++, k += step) {
          const a = i + j, b = a + half;
          const tr = re[b] * cs[k] - im[b] * sn[k], ti = re[b] * sn[k] + im[b] * cs[k];
          re[b] = re[a] - tr; im[b] = im[a] - ti;
          re[a] += tr; im[a] += ti;
        }
      }
    }
  }

  // log-spaced bands, 35 Hz → 10 kHz, at least one FFT bin each
  const binHz = SR / N;
  const edges = [];
  {
    const lo = 35, hi = 10000;
    let prev = Math.max(1, Math.round(lo / binHz));
    for (let b = 0; b < BANDS; b++) {
      const top = Math.max(prev + 1, Math.round((lo * Math.pow(hi / lo, (b + 1) / BANDS)) / binHz));
      edges.push([prev, top]);
      prev = top;
    }
  }
  // music gets quieter as the pitch rises: lift the highs so every bar stays lively
  const tilt = edges.map(([a, b]) => 3.5 * Math.log2(Math.max(1, (((a + b) / 2) * binHz) / 100)));

  async function decode(blob) {
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const ab = await blob.arrayBuffer();
    // older Safari only takes callbacks, newer browsers return a promise: handle both
    const dec = (rate, data) => new Promise((res, rej) => {
      const p = new Ctx(1, 1, rate).decodeAudioData(data, res, rej);
      if (p && p.then) p.then(res, rej);
    });
    try { return await dec(SR, ab.slice(0)); } catch {}
    return dec(44100, ab); // some browsers only like the usual rate
  }

  async function analyze(blob) {
    const buf = await decode(blob);
    // mono, at about 22 kHz
    const step = Math.max(1, Math.round(buf.sampleRate / SR));
    const L = buf.getChannelData(0), R = buf.numberOfChannels > 1 ? buf.getChannelData(1) : null;
    const n = Math.floor(buf.length / step);
    const x = new Float32Array(n);
    for (let i = 0, k = 0; i < n; i++) {
      let s = 0;
      for (let j = 0; j < step; j++, k++) s += R ? (L[k] + R[k]) * 0.5 : L[k];
      x[i] = s / step;
    }
    const sr = buf.sampleRate / step, hop = sr / FPS;
    const frames = Math.max(2, Math.floor(n / hop));

    // spectrum, in dB, one window centred on each frame's moment
    const dbs = new Float32Array(frames * BANDS);
    const re = new Float32Array(N), im = new Float32Array(N);
    for (let f = 0; f < frames; f++) {
      const c = Math.round(f * hop) - N / 2;
      for (let i = 0; i < N; i++) {
        const k = c + i;
        re[i] = k >= 0 && k < n ? x[k] * win[i] : 0;
        im[i] = 0;
      }
      fft(re, im);
      for (let b = 0; b < BANDS; b++) {
        const [a, z] = edges[b];
        let p = 0;
        for (let k = a; k < z; k++) p += re[k] * re[k] + im[k] * im[k];
        dbs[f * BANDS + b] = 10 * Math.log10(p / (z - a) + 1e-12) + tilt[b];
      }
      if (f % 160 === 159) await breathe(); // keep the app smooth while this runs
    }

    // 0..255 per band: half against the whole song, half against that band's own range
    const sorted = dbs.slice().sort();
    const top = sorted[Math.floor(sorted.length * 0.995)], RANGE = 45;
    const spec = new Uint8Array(frames * BANDS);
    const col = new Float32Array(frames);
    for (let b = 0; b < BANDS; b++) {
      for (let f = 0; f < frames; f++) col[f] = dbs[f * BANDS + b];
      const s = col.slice().sort();
      const bTop = s[Math.floor(frames * 0.98)], bLow = s[Math.floor(frames * 0.15)];
      for (let f = 0; f < frames; f++) {
        const v = col[f];
        const y = 0.5 * clamp((v - (top - RANGE)) / RANGE) + 0.5 * clamp((v - bLow) / Math.max(6, bTop - bLow));
        spec[f * BANDS + b] = Math.round(Math.pow(clamp(y), 1.15) * 255);
      }
    }

    // kicks and bass hits: how sharply the low end jumps from one frame to the next
    const LOWN = 6;
    const low = new Float32Array(frames);
    for (let f = 0; f < frames; f++) {
      let p = 0;
      for (let b = 0; b < LOWN; b++) p += Math.pow(10, (dbs[f * BANDS + b] - tilt[b]) / 10);
      low[f] = 10 * Math.log10(p / LOWN + 1e-12);
    }
    const lowTop = low.slice().sort()[Math.floor(frames * 0.98)];
    const on = new Float32Array(frames);
    for (let f = 2; f < frames; f++) {
      const rise = Math.max(0, low[f] - low[f - 1], (low[f] - low[f - 2]) * 0.8);
      on[f] = rise * clamp((low[f] - (lowTop - 30)) / 30); // ignore jumps in quiet bits
    }
    const ons = Array.from(on).filter((v) => v > 0).sort((a, b) => a - b);
    const ref = ons.length ? ons[Math.floor(ons.length * 0.96)] || ons[ons.length - 1] : 1;
    const beat = new Uint8Array(frames);
    for (let f = 0; f < frames; f++) beat[f] = Math.round(clamp((on[f] / ref - 0.22) / 0.78) * 255);

    // waveform: loudness across the whole song
    const rms = new Float32Array(WAVE), seg = n / WAVE;
    for (let w = 0; w < WAVE; w++) {
      const a = Math.floor(w * seg), z = Math.max(a + 1, Math.floor((w + 1) * seg));
      let s = 0;
      for (let i = a; i < z && i < n; i++) s += x[i] * x[i];
      rms[w] = Math.sqrt(s / (z - a));
    }
    const wref = rms.slice().sort()[Math.floor(WAVE * 0.97)] || 1;
    const wave = new Uint8Array(WAVE);
    for (let w = 0; w < WAVE; w++) wave[w] = Math.round(Math.pow(clamp(rms[w] / wref), 0.8) * 255);

    return { v: VERSION, fps: FPS, bands: BANDS, n: frames, spec, beat, wave, dur: n / sr };
  }

  // one song at a time, newest request first in line
  const mem = new Map(), jobs = new Map();
  let line = Promise.resolve();
  function get(id, loadBlob) {
    if (mem.has(id)) return Promise.resolve(mem.get(id));
    if (jobs.has(id)) return jobs.get(id);
    const job = (async () => {
      let d = await cacheGet(id);
      if (!d || d.v !== VERSION) {
        const blob = await loadBlob();
        if (!blob) return null;
        const run = line.then(() => analyze(blob));
        line = run.catch(() => {});
        d = await run;
        cachePut(id, d);
      }
      mem.set(id, d);
      if (mem.size > 12) mem.delete(mem.keys().next().value);
      return d;
    })().catch(() => null).finally(() => jobs.delete(id));
    jobs.set(id, job);
    return job;
  }
  async function forget(id) {
    mem.delete(id);
    try { (await db()).transaction("a", "readwrite").objectStore("a").delete(id); } catch {}
  }

  // ------------------------------------------------- blurred cover art --
  // A soft, colour-rich copy of a cover for the glow and the moving background.
  // Made once with a few canvas passes, so nothing needs a live CSS blur while it animates.
  const canvas = (s) => { const c = document.createElement("canvas"); c.width = c.height = s; return c; };
  function boxBlur(d, S, r) {
    const tmp = new Float32Array(S * S * 3), n = 2 * r + 1;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      let R = 0, G = 0, B = 0;
      for (let k = -r; k <= r; k++) {
        const i = (y * S + Math.min(S - 1, Math.max(0, x + k))) * 4;
        R += d[i]; G += d[i + 1]; B += d[i + 2];
      }
      const o = (y * S + x) * 3;
      tmp[o] = R / n; tmp[o + 1] = G / n; tmp[o + 2] = B / n;
    }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      let R = 0, G = 0, B = 0;
      for (let k = -r; k <= r; k++) {
        const o = (Math.min(S - 1, Math.max(0, y + k)) * S + x) * 3;
        R += tmp[o]; G += tmp[o + 1]; B += tmp[o + 2];
      }
      const i = (y * S + x) * 4;
      d[i] = R / n; d[i + 1] = G / n; d[i + 2] = B / n;
    }
  }
  const arts = new Map();
  function art(url) {
    if (!url) return Promise.resolve(null);
    if (arts.has(url)) return arts.get(url);
    const job = new Promise((res) => {
      const img = new Image();
      img.onload = () => {
        try {
          const S = 64, w = img.naturalWidth, h = img.naturalHeight, s = Math.min(w, h);
          let cv = canvas(256);
          cv.getContext("2d").drawImage(img, (w - s) / 2, (h - s) / 2, s, s, 0, 0, 256, 256);
          for (let size = 128; size >= 16; size /= 2) { const c2 = canvas(size); c2.getContext("2d").drawImage(cv, 0, 0, size, size); cv = c2; }
          const big = canvas(S), g = big.getContext("2d");
          g.imageSmoothingQuality = "high";
          g.drawImage(cv, 0, 0, S, S);
          const im = g.getImageData(0, 0, S, S), d = im.data;
          boxBlur(d, S, 3);
          boxBlur(d, S, 3);
          for (let i = 0; i < d.length; i += 4) { // richer colour
            const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            d[i] = l + (d[i] - l) * 1.5; d[i + 1] = l + (d[i + 1] - l) * 1.5; d[i + 2] = l + (d[i + 2] - l) * 1.5;
          }
          g.putImageData(im, 0, 0);
          const bg = big.toDataURL();
          for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { // the glow fades out towards its edges
            const dx = (x + 0.5) / S - 0.5, dy = (y + 0.5) / S - 0.5;
            const t = clamp((1 - Math.sqrt(dx * dx + dy * dy) * 2) / 0.55);
            d[(y * S + x) * 4 + 3] = Math.round(255 * t * t * (3 - 2 * t));
          }
          g.putImageData(im, 0, 0);
          res({ bg, glow: big.toDataURL() });
        } catch { res(null); }
      };
      img.onerror = () => res(null);
      img.src = url;
    });
    arts.set(url, job);
    return job;
  }

  return { get, forget, art, BANDS };
})();
