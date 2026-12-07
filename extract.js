/* Getting the sound out of a TikTok link or a saved video, all on the phone. */
"use strict";
const Extract = (() => {
  const API = "https://www.tikwm.com/api/";
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function findUrl(text) {
    const m = String(text || "").match(/https?:\/\/[^\s"'<>]+/);
    return m ? m[0].replace(/[.,)]+$/, "") : null;
  }

  function cleanTitle(text, limit = 70) {
    let t = String(text || "").replace(/#\S+/g, "").replace(/@\S+/g, "").replace(/\s+/g, " ").trim();
    t = t.replace(/^[-|·\s]+|[-|·\s]+$/g, "");
    if (t.length > limit) t = t.slice(0, limit).replace(/\s+\S*$/, "") + "…";
    return t;
  }

  const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;

  async function decode(arrayBuffer) {
    try {
      return await new OfflineCtx(2, 44100, 44100).decodeAudioData(arrayBuffer); // resampled to 44.1 kHz
    } catch {
      throw new Error("Couldn't find any sound in that video.");
    }
  }

  // MP3 encoding runs in a worker so the app stays smooth
  function encodeMp3(channels, sampleRate, kbps, onStatus, label) {
    return new Promise((resolve, reject) => {
      const w = new Worker("encoder-worker.js");
      w.onmessage = (e) => {
        if (e.data.progress !== undefined) onStatus(`${label} ${Math.round(e.data.progress * 100)}%`);
        else if (e.data.blob) { w.terminate(); resolve(e.data.blob); }
        else { w.terminate(); reject(new Error("Couldn't convert that sound.")); }
      };
      w.onerror = () => { w.terminate(); reject(new Error("Couldn't convert that sound.")); };
      w.postMessage({ channels, sampleRate, kbps }, channels.map((c) => c.buffer));
    });
  }

  const channelsOf = (audio, gain = 1) => {
    const out = [];
    for (let i = 0; i < Math.min(audio.numberOfChannels, 2); i++) {
      const c = new Float32Array(audio.getChannelData(i));
      if (gain !== 1) for (let k = 0; k < c.length; k++) c[k] *= gain;
      out.push(c);
    }
    return out;
  };

  // ---- decode any audio/video file and re-encode the sound as MP3 (fallback only) ----
  async function toMp3(arrayBuffer, onStatus) {
    onStatus("Extracting the sound…");
    const audio = await decode(arrayBuffer);
    const blob = await encodeMp3(channelsOf(audio), audio.sampleRate, 192, onStatus, "Extracting the sound…");
    return { blob, duration: audio.duration };
  }

  // ---- volume leveling ----
  // Loudness in LUFS, the way Spotify/YouTube measure it (ITU-R BS.1770: K-weighting,
  // 400 ms blocks, absolute -70 gate and relative -10 gate).
  const TARGET_LUFS = -14; // Spotify's normal level: anything louder gets turned down to this
  // exact BS.1770 K-weighting (same coefficients as libebur128), at any sample rate
  function kWeight(x, fs) {
    const biquad = (inp, b, a) => {
      const out = new Float32Array(inp.length);
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let i = 0; i < inp.length; i++) {
        const x0 = inp[i];
        const y0 = b[0] * x0 + b[1] * x1 + b[2] * x2 - a[1] * y1 - a[2] * y2;
        x2 = x1; x1 = x0; y2 = y1; y1 = y0;
        out[i] = y0;
      }
      return out;
    };
    let f0 = 1681.974450955533, G = 3.999843853973347, Q = 0.7071752369554196;
    let K = Math.tan(Math.PI * f0 / fs);
    const Vh = Math.pow(10, G / 20), Vb = Math.pow(Vh, 0.4996667741545416);
    let a0 = 1 + K / Q + K * K;
    const shelf = biquad(x,
      [(Vh + Vb * K / Q + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q + K * K) / a0],
      [1, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0]);
    f0 = 38.13547087602444; Q = 0.5003270373238773;
    K = Math.tan(Math.PI * f0 / fs);
    a0 = 1 + K / Q + K * K;
    return biquad(shelf, [1, -2, 1], [1, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0]);
  }

  async function loudness(audio) {
    const sr = audio.sampleRate, n = audio.length, chs = Math.min(audio.numberOfChannels, 2);
    if (n < sr * 0.4) return -Infinity;
    const data = [];
    for (let c = 0; c < chs; c++) data.push(kWeight(audio.getChannelData(c), sr));
    const block = Math.round(0.4 * sr), hop = Math.round(0.1 * sr);
    // running sums of squares make each 400 ms block cheap
    const sq = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      let v = 0;
      for (const d of data) v += d[i] * d[i];
      sq[i + 1] = sq[i] + v;
    }
    const blocks = [];
    for (let s = 0; s + block <= n; s += hop) blocks.push((sq[s + block] - sq[s]) / block);
    const L = (x) => -0.691 + 10 * Math.log10(x);
    const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
    let gated = blocks.filter((x) => x > 0 && L(x) > -70);
    if (!gated.length) return -Infinity;
    const rel = L(mean(gated)) - 10;
    gated = gated.filter((x) => L(x) > rel);
    return L(mean(gated));
  }

  // measure a song; if it's louder than the target, bake the turn-down into the file
  async function level(blob, onStatus) {
    const audio = await decode(await blob.arrayBuffer());
    const lufs = await loudness(audio);
    const gainDb = isFinite(lufs) ? Math.min(0, TARGET_LUFS - lufs) : 0;
    if (gainDb > -1) return { blob, lufs, gainDb: 0 }; // close enough: keep the exact copy
    onStatus("Evening out the volume…");
    const gain = Math.pow(10, gainDb / 20);
    const out = await encodeMp3(channelsOf(audio, gain), audio.sampleRate, 256, onStatus, "Evening out the volume…");
    return { blob: out, lufs, gainDb };
  }

  // best quality: copy TikTok's AAC sound exactly (no re-encoding); MP3 only as a fallback
  async function bestAudio(arrayBuffer, onStatus) {
    const copy = typeof Remux !== "undefined" && Remux.toM4a(arrayBuffer);
    if (copy && copy.duration > 0) {
      return { blob: new Blob([copy.bytes], { type: "audio/mp4" }), duration: copy.duration };
    }
    return toMp3(arrayBuffer, onStatus);
  }

  // grab a sharp, square still frame from the video to use as cover art
  function frameFromVideo(file) {
    return new Promise((resolve) => {
      if (!/^video\//.test(file.type)) return resolve(null);
      const v = document.createElement("video");
      const url = URL.createObjectURL(file);
      let finished = false;
      const finish = (b) => { if (finished) return; finished = true; URL.revokeObjectURL(url); resolve(b); };
      const timer = setTimeout(() => finish(null), 6000);
      v.muted = true;
      v.playsInline = true;
      v.preload = "auto";
      v.onloadeddata = () => { v.currentTime = Math.min(1, (v.duration || 1) * 0.25); };
      v.onseeked = () => {
        try {
          const w = v.videoWidth, h = v.videoHeight;
          if (!w || !h) return finish(null);
          const side = Math.min(w, h);
          const c = document.createElement("canvas");
          c.width = c.height = Math.min(720, side);
          // centre square crop (TikToks are tall)
          c.getContext("2d").drawImage(v, (w - side) / 2, (h - side) / 2, side, side, 0, 0, c.width, c.height);
          c.toBlob((b) => { clearTimeout(timer); finish(b); }, "image/jpeg", 0.82);
        } catch { finish(null); }
      };
      v.onerror = () => { clearTimeout(timer); finish(null); };
      v.src = url;
      v.load();
    });
  }

  async function lookup(url) {
    for (let attempt = 0; attempt < 3; attempt++) {
      let j;
      try {
        const r = await fetch(`${API}?url=${encodeURIComponent(url)}&hd=1`);
        j = await r.json();
      } catch {
        throw new Error("Couldn't reach the TikTok service. Check your internet, or use Save video instead.");
      }
      if (j && j.code === 0 && j.data) return j.data;
      const msg = (j && j.msg) || "";
      if (/limit|second/i.test(msg)) { await sleep(1300); continue; } // free plan: 1 request/second
      if (/parsing|url/i.test(msg)) throw new Error("Couldn't find that TikTok. Check the link.");
      throw new Error(msg ? `TikTok service: ${msg}` : "Couldn't get that TikTok.");
    }
    throw new Error("The TikTok service is busy. Try again in a moment.");
  }

  const abs = (u) => (u ? new URL(u, "https://www.tikwm.com").href : null);

  async function fromLink(text, onStatus) {
    const url = findUrl(text);
    if (!url) throw new Error("Paste a TikTok link (https://…)");
    onStatus("Finding the video…");
    const d = await lookup(url);
    const isPhotoPost = Array.isArray(d.images) && d.images.length > 0;
    // video: take the sound from the video itself (what you actually hear);
    // photo slideshows have no video, so use their sound
    // HD video first (TikTok gives it better sound on many videos), then the normal one
    const sources = (isPhotoPost ? [d.music] : [d.hdplay, d.play, d.wmplay]).map(abs).filter(Boolean);
    if (!sources.length) throw new Error("That TikTok has no sound to grab.");
    onStatus("Downloading…");
    let buf = null;
    for (const src of [...new Set(sources)]) {
      try {
        const r = await fetch(src);
        if (r.ok) { buf = await r.arrayBuffer(); break; }
      } catch {}
    }
    if (!buf) throw new Error("Couldn't download that video. Try again, or use Save video instead.");
    const video = new Blob([buf], { type: "video/mp4" }); // keep a copy: MP3 fallback consumes buf
    const best = await bestAudio(buf, onStatus);
    const duration = best.duration;
    const { blob, lufs, gainDb } = await level(best.blob, onStatus);
    onStatus("Making the cover…");
    let cover = isPhotoPost ? null : await frameFromVideo(video);
    if (!cover) {
      const art = isPhotoPost && d.images[0] ? d.images[0] : d.origin_cover || d.cover;
      cover = await fetch(abs(art)).then((r) => (r.ok ? r.blob() : null)).catch(() => null);
    }
    const mi = d.music_info || {};
    const sound = (mi.title || "").trim();
    const uploader = (d.author && (d.author.unique_id || d.author.nickname)) || "TikTok";
    let title, artist;
    if (sound && !/^original sound/i.test(sound)) {
      title = sound;
      artist = mi.author || "@" + uploader;
    } else {
      title = cleanTitle(d.title) || `Sound by @${uploader}`;
      artist = "@" + uploader;
    }
    return {
      title, artist, duration, audio: blob, cover, lufs, gainDb,
      source: url, source_id: String(d.id || ""), description: d.title || "", sound,
    };
  }

  async function toMp3Duration(buf) {
    try {
      const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      return (await new Ctx(1, 44100, 44100).decodeAudioData(buf.slice(0))).duration;
    } catch { return 0; }
  }

  async function fromFile(file, onStatus) {
    onStatus("Reading the video…");
    const buf = await file.arrayBuffer();
    const result = typeof Remux !== "undefined" && Remux.toM4a(buf);
    let blob, duration;
    if (result && result.duration > 0) {
      blob = new Blob([result.bytes], { type: "audio/mp4" });
      duration = result.duration;
    } else if (/^audio\/(mpeg|mp3|aac|wav|x-wav|x-m4a|mp4)$/.test(file.type) && document.createElement("audio").canPlayType(file.type)) {
      blob = file.slice(0, file.size, file.type); // already a playable audio file: keep it as is
      duration = (await toMp3Duration(buf)) || 0;
    } else {
      ({ blob, duration } = await toMp3(buf, onStatus));
    }
    const leveled = await level(blob, onStatus);
    const cover = await frameFromVideo(file);
    const base = file.name.replace(/\.[^.]+$/, "").replace(/[_]+/g, " ").trim();
    const generic = !base || /^(img|rpreplay|trim|video|v\d|\d)|^[0-9a-f-]{12,}$/i.test(base);
    return {
      title: generic ? "" : cleanTitle(base), artist: "Saved video", duration, audio: leveled.blob, cover,
      lufs: leveled.lufs, gainDb: leveled.gainDb,
      source: null, source_id: "", description: "", sound: "",
    };
  }

  return { fromLink, fromFile, findUrl, lookup, level, loudness, decode, TARGET_LUFS };
})();
