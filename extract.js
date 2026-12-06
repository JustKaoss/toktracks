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

  // ---- decode any audio/video file and re-encode the sound as MP3 ----
  async function toMp3(arrayBuffer, onStatus) {
    onStatus("Extracting the sound…");
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const ctx = new Ctx(2, 44100, 44100); // decodes + resamples to 44.1 kHz
    let audio;
    try {
      audio = await ctx.decodeAudioData(arrayBuffer);
    } catch {
      throw new Error("Couldn't find any sound in that video.");
    }
    const n = Math.min(audio.numberOfChannels, 2);
    const channels = [];
    for (let i = 0; i < n; i++) channels.push(new Float32Array(audio.getChannelData(i)));
    const blob = await new Promise((resolve, reject) => {
      const w = new Worker("encoder-worker.js");
      w.onmessage = (e) => {
        if (e.data.progress !== undefined) onStatus(`Extracting the sound… ${Math.round(e.data.progress * 100)}%`);
        else if (e.data.blob) { w.terminate(); resolve(e.data.blob); }
        else { w.terminate(); reject(new Error("Couldn't convert that sound.")); }
      };
      w.onerror = () => { w.terminate(); reject(new Error("Couldn't convert that sound.")); };
      w.postMessage({ channels, sampleRate: audio.sampleRate, kbps: 192 }, channels.map((c) => c.buffer));
    });
    return { blob, duration: audio.duration };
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
    const { blob, duration } = await bestAudio(buf, onStatus);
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
      title, artist, duration, audio: blob, cover,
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
    const cover = await frameFromVideo(file);
    const base = file.name.replace(/\.[^.]+$/, "").replace(/[_]+/g, " ").trim();
    const generic = !base || /^(img|rpreplay|trim|video|v\d|\d)|^[0-9a-f-]{12,}$/i.test(base);
    return {
      title: generic ? "" : cleanTitle(base), artist: "Saved video", duration, audio: blob, cover,
      source: null, source_id: "", description: "", sound: "",
    };
  }

  return { fromLink, fromFile, findUrl, lookup };
})();
