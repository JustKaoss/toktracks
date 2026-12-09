/* TokTracks (phone edition): TikTok sounds -> your own playlist, stored on this phone */
"use strict";

// ---------------------------------------------------------------- icons --
const ICONS = {
  play: ["f", '<path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"/>'],
  pause: ["f", '<rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/>'],
  next: ["f", '<path d="M5.5 5.6v12.8a.8.8 0 0 0 1.23.67L16 12.67a.8.8 0 0 0 0-1.34L6.73 4.93a.8.8 0 0 0-1.23.67z"/><rect x="17" y="5" width="2.4" height="14" rx="1.2"/>'],
  prev: ["f", '<path d="M18.5 5.6v12.8a.8.8 0 0 1-1.23.67L8 12.67a.8.8 0 0 1 0-1.34l9.27-6.4a.8.8 0 0 1 1.23.67z"/><rect x="4.6" y="5" width="2.4" height="14" rx="1.2"/>'],
  more: ["f", '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>'],
  shuffle: ["s", '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'],
  repeat: ["s", '<path d="m17 2 4 4-4 4"/><path d="M3 11V10a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>'],
  heart: ["s", '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'],
  heartf: ["f", '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'],
  plus: ["s", '<path d="M12 5v14M5 12h14"/>'],
  home: ["s", '<path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'],
  tracks: ["s", '<path d="M3 6h11M3 12h11M3 18h7"/><path d="M17.5 17.5V5l3.5-1"/><circle cx="15" cy="17.5" r="2.5"/>'],
  playlists: ["s", '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
  add: ["s", '<circle cx="12" cy="12" r="9.5"/><path d="M12 8v8M8 12h8"/>'],
  search: ["s", '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'],
  back: ["s", '<path d="m15 18-6-6 6-6"/>'],
  down: ["s", '<path d="m6 9 6 6 6-6"/>'],
  chev: ["s", '<path d="m9 18 6-6-6-6"/>'],
  trash: ["s", '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>'],
  link: ["s", '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'],
  chain: ["s", '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'],
  edit: ["s", '<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>'],
  queue: ["s", '<path d="M3 6h18M3 12h18M3 18h11"/>'],
  note: ["s", '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'],
  upload: ["s", '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>'],
  check: ["s", '<path d="M20 6 9 17l-5-5"/>'],
  x: ["s", '<path d="M18 6 6 18M6 6l12 12"/>'],
  playnext: ["s", '<path d="M3 6h12M3 12h12M3 18h7"/><path d="m16 15 5 3-5 3z"/>'],
  addto: ["s", '<path d="M3 6h12M3 12h12M3 18h8M18 14v8M14 18h8"/>'],
  minus: ["s", '<circle cx="12" cy="12" r="9.5"/><path d="M8 12h8"/>'],
  share: ["s", '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>'],
  moon: ["s", '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'],
  clock: ["s", '<circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3 2"/>'],
  disc: ["s", '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="2.4"/><path d="M12 5.6a6.4 6.4 0 0 1 6.4 6.4"/>'],
};
const ic = (n, extra = "") => {
  const [k, d] = ICONS[n];
  return `<svg class="ic ${k} ${extra}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
};
const LOGO = `<svg class="logo" viewBox="0 0 512 512" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3d6e"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient></defs><circle cx="256" cy="256" r="256" fill="url(#lg)"/><g fill="#0c0c10"><rect x="126" y="213" width="37" height="86" rx="18.5"/><rect x="190" y="141" width="37" height="230" rx="18.5"/><rect x="253" y="98" width="37" height="317" rx="18.5"/><rect x="317" y="170" width="37" height="173" rx="18.5"/><rect x="380" y="227" width="37" height="58" rx="18.5"/></g></svg>`;

// --------------------------------------------------------------- helpers --
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const totalTime = (sec) => (sec < 60 ? `${Math.round(sec)} sec` : sec < 5400 ? `${Math.round(sec / 60)} min` : `${(sec / 3600).toFixed(1)} hr`);
const hue = (id) => [...String(id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const isStandalone = () => window.navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const rmq = matchMedia("(prefers-reduced-motion: reduce)");
const RM = () => rmq.matches; // the phone asks for less motion
const EASE = "cubic-bezier(.22,1,.36,1)";
const SPRING = "cubic-bezier(.34,1.56,.64,1)";

// object URLs for the audio + covers stored in IndexedDB
const audioUrls = new Map();
const coverUrls = new Map();
const coverUrl = (t) => (t ? coverUrls.get(t.id) || null : null);

function coverHTML(t, size = "", inner = "", attrs = "") {
  const url = coverUrl(t);
  return `<div class="cover ${size}" ${attrs} style="--h:${hue(t ? t.id : "x")}">${url ? `<img src="${url}" alt="" loading="lazy" decoding="async">` : ic("note")}${inner}</div>`;
}

// the most colourful (or average) colour of a cover, darkened for backgrounds
const colors = new Map();
const colorJobs = new Map();
function dominantColor(url) {
  if (colors.has(url)) return Promise.resolve(colors.get(url));
  if (colorJobs.has(url)) return colorJobs.get(url);
  const job = new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      try {
        const cv = document.createElement("canvas");
        cv.width = cv.height = 24;
        const g = cv.getContext("2d");
        g.drawImage(img, 0, 0, 24, 24);
        const px = g.getImageData(0, 0, 24, 24).data;
        let best = null, bestScore = -1, r = 0, gg = 0, b = 0, n = 0;
        for (let i = 0; i < px.length; i += 4) {
          const R = px[i], G = px[i + 1], B = px[i + 2];
          const mx = Math.max(R, G, B), mn = Math.min(R, G, B);
          const sat = mx ? (mx - mn) / mx : 0, lum = (mx + mn) / 510;
          const score = sat * (1 - Math.abs(lum - 0.5));
          if (score > bestScore) { bestScore = score; best = [R, G, B]; }
          r += R; gg += G; b += B; n++;
        }
        const [R, G, B] = bestScore > 0.25 ? best : [r / n, gg / n, b / n];
        const c = `rgb(${Math.round(R * 0.6)}, ${Math.round(G * 0.6)}, ${Math.round(B * 0.6)})`;
        colors.set(url, c);
        res(c);
      } catch { res(null); }
    };
    img.onerror = () => res(null);
    img.src = url;
  });
  colorJobs.set(url, job);
  return job;
}

let toastTimer;
function toast(msg, icon = null) {
  const el = $("#toast");
  el.innerHTML = `${icon ? ic(icon) : ""}<span>${esc(msg)}</span>`;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

// ----------------------------------------------------------------- state --
let lib = { tracks: [], playlists: [] };
let route = { view: "home" };
let search = "";
let sortBy = localStorage.getItem("tt-sort") || "added";
let likedOnly = false;
let ctxs = {}; // the play queues the current screen offers, by key
let navAnim = false;
let jobs = [];

const byId = (id) => lib.tracks.find((t) => t.id === id);
const plById = (id) => lib.playlists.find((p) => p.id === id);

const SORTS = {
  added: ["Recent", (a, b) => b.added - a.added],
  played: ["Last played", (a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0) || b.added - a.added],
  plays: ["Most played", (a, b) => (b.plays || 0) - (a.plays || 0) || b.added - a.added],
  title: ["A–Z", (a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" })],
  artist: ["Artist", (a, b) => (a.artist || "").localeCompare(b.artist || "", undefined, { sensitivity: "base" }) || a.title.localeCompare(b.title)],
};

async function loadLibrary() {
  const [tracks, playlists, audios, covers] = await Promise.all([
    DB.all("tracks"), DB.all("playlists"), DB.allWithKeys("audio"), DB.allWithKeys("covers"),
  ]);
  tracks.sort((a, b) => b.added - a.added);
  playlists.sort((a, b) => a.created - b.created);
  lib = { tracks, playlists };
  for (const [id, blob] of audios) if (!audioUrls.has(id)) audioUrls.set(id, URL.createObjectURL(blob));
  for (const [id, blob] of covers) if (!coverUrls.has(id)) coverUrls.set(id, URL.createObjectURL(blob));
}

async function saveTrack(t, changes) {
  Object.assign(t, changes);
  await DB.put("tracks", t);
}
async function savePlaylist(pl, changes) {
  Object.assign(pl, changes);
  await DB.put("playlists", pl);
  render();
}
async function deleteTrack(id) {
  await DB.del("tracks", id);
  await DB.del("audio", id);
  await DB.del("covers", id);
  for (const pl of lib.playlists) {
    if (pl.track_ids.includes(id)) await savePlaylist(pl, { track_ids: pl.track_ids.filter((x) => x !== id) });
  }
  for (const m of [audioUrls, coverUrls]) {
    if (m.has(id)) { URL.revokeObjectURL(m.get(id)); m.delete(id); }
  }
  Viz.forget(id);
  lib.tracks = lib.tracks.filter((t) => t.id !== id);
}

// ---------------------------------------------------------------- player --
const audio = $("#audio");
const np = $("#np");
const P = { queue: [], base: [], idx: -1, shuffle: false, repeat: "off", ctx: "Your Tracks" };
const current = () => byId(P.queue[P.idx]);
let countedFor = null; // the track whose play has been counted this time round

function savePlayer() {
  localStorage.setItem("tt-player", JSON.stringify({ ...P, time: audio.currentTime || 0 }));
}
function restorePlayer() {
  try {
    const s = JSON.parse(localStorage.getItem("tt-player") || "null");
    if (!s) return;
    Object.assign(P, s);
    delete P.time;
    P.queue = P.queue.filter(byId);
    P.base = P.base.filter(byId);
    if (P.idx >= P.queue.length) P.idx = P.queue.length - 1;
    const t = current();
    if (t && audioUrls.has(t.id)) {
      audio.src = audioUrls.get(t.id);
      const time = s.time || 0;
      if (time > 10) countedFor = t.id;
      audio.addEventListener("loadedmetadata", () => { audio.currentTime = time; }, { once: true });
      updateMedia();
    }
  } catch {}
}

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function playList(ids, startId, ctxName, forceShuffle) {
  if (!ids.length) return;
  if (forceShuffle !== undefined) P.shuffle = forceShuffle;
  P.base = ids.slice();
  P.ctx = ctxName;
  if (P.shuffle) {
    const first = startId || ids[Math.floor(Math.random() * ids.length)];
    P.queue = [first, ...shuffled(ids.filter((i) => i !== first))];
    P.idx = 0;
  } else {
    P.queue = ids.slice();
    P.idx = Math.max(0, startId ? ids.indexOf(startId) : 0);
  }
  loadAndPlay();
}

function playCtx(c, startId, shuffle) {
  if (!c || !c.ids.length) return;
  playList(c.ids, startId, c.name, shuffle);
  const pl = c.plId && plById(c.plId);
  if (pl) { pl.lastPlayed = Date.now(); DB.put("playlists", pl); }
}

function loadAndPlay(autoplay = true) {
  const t = current();
  if (!t) return;
  countedFor = null;
  audio.src = audioUrls.get(t.id) || "";
  if (autoplay) audio.play().catch(() => {});
  updateMedia();
  renderPlayer();
  refreshRows();
  savePlayer();
}

function togglePlay() {
  if (!current()) return playCtx(ctxs.main || ctxs.all);
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
}

function next(auto = false) {
  if (!P.queue.length) return;
  if (auto && P.repeat === "one") {
    countedFor = null;
    audio.currentTime = 0;
    audio.play();
    return;
  }
  M.dir = 1;
  if (P.idx < P.queue.length - 1) {
    P.idx++;
    return loadAndPlay();
  }
  const wrap = P.repeat === "all" || !auto;
  if (wrap && P.shuffle) P.queue = shuffled(P.queue);
  P.idx = 0;
  loadAndPlay(wrap); // repeat off: stop, cued up at the first track
}

function prev() {
  if (!P.queue.length) return;
  if (audio.currentTime > 3 || P.idx === 0) {
    audio.currentTime = 0;
    return;
  }
  P.idx--;
  M.dir = -1;
  loadAndPlay();
}

function toggleShuffle() {
  P.shuffle = !P.shuffle;
  const cur = P.queue[P.idx];
  if (P.shuffle) {
    const rest = shuffled(P.base.filter((i) => i !== cur));
    P.queue = cur ? [cur, ...rest] : rest;
    P.idx = 0;
  } else {
    P.queue = P.base.slice();
    P.idx = Math.max(0, P.queue.indexOf(cur));
  }
  toast(P.shuffle ? "Shuffle on" : "Shuffle off", "shuffle");
  renderPlayer();
  savePlayer();
}

function cycleRepeat() {
  P.repeat = { off: "all", all: "one", one: "off" }[P.repeat];
  toast({ off: "Repeat off", all: "Repeat all", one: "Repeat this track" }[P.repeat], "repeat");
  renderPlayer();
  savePlayer();
}

function playNext(id) {
  if (!current()) return playList([id], id, "Your Tracks");
  P.queue.splice(P.idx + 1, 0, id);
  if (!P.base.includes(id)) P.base.push(id);
  savePlayer();
  renderPlayer();
  toast("Playing next", "playnext");
}

// ------------------------------------------------------------ sleep timer --
const sleep = { until: 0, eot: false, timer: null, min: 0 };
function setSleep(min) { // 0 = off, -1 = at the end of this track
  clearTimeout(sleep.timer);
  sleep.until = 0;
  sleep.eot = min === -1;
  sleep.min = min;
  if (min > 0) {
    sleep.until = Date.now() + min * 60000;
    sleep.timer = setTimeout(sleepNow, min * 60000);
  }
  renderSleep();
  toast(min === 0 ? "Sleep timer off" : min === -1 ? "Stopping after this track" : `Stopping in ${min === 60 ? "1 hour" : min + " minutes"}`, "moon");
}
function sleepNow() {
  clearTimeout(sleep.timer);
  sleep.until = 0;
  sleep.eot = false;
  audio.pause();
  renderSleep();
}
function renderSleep() {
  const b = $("#btnSleep");
  const on = sleep.eot || sleep.until > Date.now();
  b.classList.toggle("on", on);
  const label = sleep.eot ? "End of track" : on ? fmt((sleep.until - Date.now()) / 1000) : "Sleep";
  b.innerHTML = `${ic("moon")}<span>${label}</span>`;
  b.setAttribute("aria-label", on ? `Sleep timer: ${sleep.eot ? "end of track" : label + " left"}` : "Sleep timer");
}
setInterval(() => { if (sleep.until && np.classList.contains("open")) renderSleep(); }, 1000);
function sleepSheet() {
  const opts = [[0, "Off", "x"], [5, "5 minutes", "clock"], [15, "15 minutes", "clock"], [30, "30 minutes", "clock"],
    [45, "45 minutes", "clock"], [60, "1 hour", "clock"], [-1, "End of this track", "note"]];
  const active = sleep.eot ? -1 : sleep.until > Date.now() ? sleep.min : 0;
  const left = sleep.until > Date.now() ? `Stops in ${fmt((sleep.until - Date.now()) / 1000)}.` : sleep.eot ? "Stops when this track ends." : "Music stops by itself, so you can fall asleep to it.";
  openSheet(`<div class="sheet-title">Sleep timer</div><div class="sheet-sub">${left}</div>
    ${opts.map(([m, l, i]) => `<button class="opt ${active === m ? "sel" : ""}" data-action="sleep-set" data-min="${m}">${ic(i)} ${l}${active === m ? `<span class="end">${ic("check")}</span>` : ""}</button>`).join("")}`);
}

// ---------------------------------------------------------- audio events --
audio.addEventListener("ended", () => {
  if (sleep.eot) {
    sleep.eot = false;
    renderSleep();
    if (P.idx < P.queue.length - 1) P.idx++;
    return loadAndPlay(false);
  }
  next(true);
});
audio.addEventListener("play", () => { renderPlayer(); refreshRows(); });
audio.addEventListener("pause", () => { renderPlayer(); refreshRows(); savePlayer(); });
audio.addEventListener("timeupdate", () => {
  renderProgress();
  if (sleep.until && Date.now() >= sleep.until) sleepNow();
  const t = current();
  if (!t || countedFor === t.id) return;
  if (audio.currentTime >= Math.min(10, (audio.duration || t.duration || 20) * 0.5)) {
    countedFor = t.id;
    saveTrack(t, { plays: (t.plays || 0) + 1, lastPlayed: Date.now() });
  }
});
audio.addEventListener("loadedmetadata", renderProgress);
setInterval(() => { if (!audio.paused) savePlayer(); }, 5000);

// lock screen / Control Center
let artFor = null, artData = null;
async function updateMedia() {
  const t = current();
  if (!("mediaSession" in navigator) || !t) return;
  const set = () => {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: t.title, artist: t.artist, album: P.ctx,
      artwork: artData ? [{ src: artData, sizes: "400x400", type: "image/jpeg" }] : [],
    });
  };
  if (artFor !== t.id) {
    artFor = t.id;
    artData = null;
    set();
    const url = coverUrl(t);
    if (url) {
      const blob = await (await fetch(url)).blob();
      artData = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
      if (artFor === t.id) set();
    }
  } else set();
}
if ("mediaSession" in navigator) {
  const ms = navigator.mediaSession;
  ms.setActionHandler("play", () => audio.play());
  ms.setActionHandler("pause", () => audio.pause());
  ms.setActionHandler("previoustrack", prev);
  ms.setActionHandler("nexttrack", () => next(false));
  try { ms.setActionHandler("seekto", (e) => { audio.currentTime = e.seekTime; }); } catch {}
}

// -------------------------------------------------------- player render --
// play and pause live in the same button and morph into each other
function setPP(el, playing) {
  if (!el.dataset.pp) { el.innerHTML = `<span class="pp">${ic("play", "i-play")}${ic("pause", "i-pause")}</span>`; el.dataset.pp = "1"; }
  el.classList.toggle("is-playing", playing);
  el.setAttribute("aria-label", playing ? "Pause" : "Play");
}

let artShownFor = null;
function renderPlayer() {
  const t = current();
  $("#mini").classList.toggle("hidden", !t);
  const playing = !audio.paused;
  np.classList.toggle("paused", !playing);
  np.classList.toggle("is-vinyl", vinyl);
  setPP($("#miniPlay"), playing);
  setPP($("#btnPlay"), playing);
  const vb = $("#btnVinyl");
  vb.classList.toggle("on", vinyl);
  vb.setAttribute("aria-pressed", String(vinyl));
  const sh = $("#btnShuffle");
  sh.classList.toggle("on", P.shuffle);
  sh.setAttribute("aria-pressed", String(P.shuffle));
  const rp = $("#btnRepeat");
  rp.classList.toggle("on", P.repeat !== "off");
  rp.innerHTML = ic("repeat") + (P.repeat === "one" ? '<span class="badge">1</span>' : "");
  rp.setAttribute("aria-label", { off: "Repeat: off", all: "Repeat: all", one: "Repeat: this track" }[P.repeat]);
  $("#btnQueue").innerHTML = `${ic("queue")}<span>Up next · ${Math.max(0, P.queue.length - P.idx - 1)}</span>`;
  renderSleep();
  if (!t) return;
  const changed = artShownFor !== t.id;
  let swap = false;
  if (changed) {
    swap = artShownFor !== null; // not on the very first song after opening the app
    artShownFor = t.id;
    const url = coverUrl(t);
    $("#miniCover").outerHTML = coverHTML(t, "sm", "", 'id="miniCover"');
    $("#npCoverArt").outerHTML = coverHTML(t, "", "", 'id="npCoverArt"');
    $("#npLabel").innerHTML = url ? `<img src="${url}" alt="">` : "";
    $("#npLabel").style.setProperty("--h", hue(t.id));
    tintFromCover(t);
    Viz.art(url).then((a) => { if (artShownFor === t.id) setArt(a); });
    if (np.classList.contains("open")) loadViz(t);
  }
  $("#miniTitle").textContent = t.title;
  $("#miniArtist").textContent = t.artist;
  marquee($("#npTitle"), t.title);
  $("#npArtist").textContent = t.artist;
  $("#npCtx").textContent = P.ctx;
  for (const el of [$("#miniLike"), $("#npLike")]) {
    const k = t.liked ? "1" : "0";
    if (el.dataset.liked !== k) { el.dataset.liked = k; el.innerHTML = ic(t.liked ? "heartf" : "heart"); }
    el.classList.toggle("liked", !!t.liked);
    el.setAttribute("aria-pressed", String(!!t.liked));
  }
  document.title = playing ? `${t.title} · TokTracks` : "TokTracks";
  if (swap) trackSwap();
  paintArt();
  kick();
}

let seeking = false;
function renderProgress() {
  const d = audio.duration || current()?.duration || 0;
  const c = audio.currentTime || 0;
  const pct = d && isFinite(d) ? (c / d) * 100 : 0;
  $("#miniBar").style.width = pct + "%";
  if (!seeking) {
    $("#seek").value = Math.round(pct * 10);
    $("#tCur").textContent = fmt(c);
    $("#seek").setAttribute("aria-valuetext", `${fmt(c)} of ${fmt(d)}`);
  }
  $("#tDur").textContent = fmt(d);
  if (!M.raf) drawWave();
  if ("mediaSession" in navigator && d && isFinite(d)) {
    try { navigator.mediaSession.setPositionState({ duration: d, position: Math.min(c, d), playbackRate: 1 }); } catch {}
  }
}
// the slider is still there for VoiceOver and keyboards; fingers use the waveform (see motion)
const seek = $("#seek");
let scrubFrac = 0;
seek.addEventListener("input", () => {
  seeking = true;
  scrubFrac = seek.value / 1000;
  $("#tCur").textContent = fmt(scrubFrac * (audio.duration || 0));
  drawWave();
});
seek.addEventListener("change", () => {
  if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
  seeking = false;
  drawWave();
});

function tintFromCover(t) {
  const apply = (c) => {
    np.style.setProperty("--tint", c);
    $("#mini").style.setProperty("--tint", c);
    document.documentElement.style.setProperty("--now", c); // the aura behind every page
  };
  const url = coverUrl(t);
  apply((url && colors.get(url)) || `hsl(${hue(t.id)} 45% 28%)`);
  if (url && !colors.has(url)) dominantColor(url).then((c) => { if (c && current() === t) apply(c); });
}

function refreshRows() {
  const cur = P.queue[P.idx];
  document.querySelectorAll('[data-action="play-track"][data-id]').forEach((row) => {
    const on = row.dataset.id === cur;
    row.classList.toggle("playing", on);
    row.classList.toggle("playing-now", on && !audio.paused);
    const eq = row.querySelector(".eq");
    if (eq) eq.classList.toggle("hidden", !on);
  });
}

// ----------------------------------------------------------- now playing --
let lastFocus = null;
const artEl = () => (vinyl ? $("#npDisc") : $("#npCoverArt"));
const miniShown = () => !$("#mini").classList.contains("hidden");

function openNP() {
  if (np.classList.contains("open")) return;
  lastFocus = document.activeElement;
  const t = current();
  np.classList.add("open");
  np.setAttribute("aria-hidden", "false");
  document.body.classList.add("np-open"); // the page underneath can stop animating
  renderSleep();
  if (t) { loadViz(t); fitMarquee($("#npTitle")); }
  // the mini player's cover grows into the big one while the screen slides up
  const mini = $("#miniCover");
  if (t && !RM() && miniShown()) {
    const big = artEl();
    const off = np.getBoundingClientRect().top; // the screen is still at the bottom, about to slide up
    const r = big.getBoundingClientRect();
    fly(big, mini.getBoundingClientRect(), new DOMRect(r.left, r.top - off, r.width, r.height),
      { dur: 440, r0: 6, r1: radiusOf(big, r.width), hide: [mini, big] });
  }
  kick();
}
function closeNP() {
  if (np.classList.contains("open") && current() && !RM() && miniShown()) {
    const big = artEl(), mini = $("#miniCover");
    const r = big.getBoundingClientRect(); // wherever your finger left it
    if (r.width && r.top < innerHeight) fly(big, r, mini.getBoundingClientRect(), { dur: 400, r0: radiusOf(big, r.width), r1: 6, hide: [mini, big] });
  }
  np.classList.remove("open");
  np.setAttribute("aria-hidden", "true");
  document.body.classList.remove("np-open");
  np.style.transform = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

// swipe the cover left/right to skip; pull the screen down to close; double-tap the cover to like
(() => {
  const box = $("#npCover");
  let g = null, lastTap = null;
  np.addEventListener("touchstart", (e) => {
    if (e.touches.length > 1 || e.target.closest(".seek, button")) { g = null; return; }
    const t = e.touches[0];
    g = { x0: t.clientX, y0: t.clientY, dx: 0, dy: 0, axis: null, onCover: !!e.target.closest("#npArt") };
  }, { passive: true });
  np.addEventListener("touchmove", (e) => {
    if (!g) return;
    const t = e.touches[0];
    g.dx = t.clientX - g.x0;
    g.dy = t.clientY - g.y0;
    if (!g.axis) {
      if (Math.abs(g.dx) < 8 && Math.abs(g.dy) < 8) return;
      g.axis = g.onCover && Math.abs(g.dx) > Math.abs(g.dy) ? "x" : g.dy > 0 && Math.abs(g.dy) > Math.abs(g.dx) ? "y" : "none";
      if (g.axis === "y") np.style.transition = "none";
      if (g.axis === "x") box.style.transition = "none";
    }
    if (g.axis === "y") np.style.transform = `translateY(${Math.max(0, g.dy)}px)`;
    if (g.axis === "x") {
      box.style.transform = `translateX(${g.dx}px) rotate(${g.dx * 0.025}deg)`;
      box.style.opacity = String(1 - Math.min(0.5, Math.abs(g.dx) / 600));
    }
  }, { passive: true });
  const end = () => {
    if (!g) return;
    if (g.axis === "y") {
      np.style.transition = "";
      if (g.dy > 110) closeNP(); else np.style.transform = "";
    }
    if (g.axis === "x") {
      if (Math.abs(g.dx) > 70 && current()) swipeSkip(g.dx < 0 ? 1 : -1);
      else {
        box.style.transition = "transform 360ms var(--ease-spring), opacity 360ms";
        box.style.transform = "";
        box.style.opacity = "";
      }
    }
    if (!g.axis && g.onCover) {
      const now = Date.now();
      if (lastTap && now - lastTap.t < 330 && Math.hypot(g.x0 - lastTap.x, g.y0 - lastTap.y) < 40) {
        lastTap = null;
        doubleTapLike(g.x0, g.y0);
      } else lastTap = { t: now, x: g.x0, y: g.y0 };
    }
    g = null;
  };
  np.addEventListener("touchend", end);
  np.addEventListener("touchcancel", end);
  $("#npArt").addEventListener("dblclick", (e) => doubleTapLike(e.clientX, e.clientY));
})();

let lastDouble = 0;
function doubleTapLike(x, y) {
  const t = current();
  if (!t || Date.now() - lastDouble < 500) return;
  lastDouble = Date.now();
  heartPop(x, y);
  if (!t.liked) setLike(t.id, true);
}

function swipeSkip(dir) {
  const box = $("#npCover");
  const w = box.offsetWidth || 300;
  M.dir = dir;
  M.swiped = true;
  box.style.transition = "transform 170ms ease-in, opacity 170ms";
  box.style.transform = `translateX(${-dir * w}px) rotate(${-dir * 8}deg)`;
  box.style.opacity = "0";
  setTimeout(() => {
    if (dir > 0) next(false);
    else if (P.idx > 0) { P.idx--; M.dir = -1; loadAndPlay(); }
    else { audio.currentTime = 0; M.swiped = false; }
    box.style.transition = "none";
    box.style.transform = `translateX(${dir * w * 0.45}px)`;
    void box.offsetWidth;
    box.style.transition = "transform 420ms var(--ease-out), opacity 300ms";
    box.style.transform = "";
    box.style.opacity = "";
    setTimeout(() => { box.style.transition = ""; }, 450);
  }, 170);
}

// ---------------------------------------------------------------- motion --
// Each song is read once (viz.js) for its beat, spectrum and waveform. While Now Playing is open, one frame loop
// turns that into the cover's pulse and glow, the breathing background, the spinning record, the ring and the live
// waveform. It sleeps whenever Now Playing is closed or nothing is moving, so it costs nothing in the background.
let vinyl = localStorage.getItem("tt-vinyl") === "1";
const M = {
  data: null, forId: null, state: "idle", raf: 0, last: 0, lastF: -1,
  bands: new Float32Array(Viz.BANDS), beat: 0, energy: 0, bass: 0, glow: 0.2,
  angle: 0, spin: 0, grab: 0, reveal: 0, dir: 0, swiped: false,
};
const npArt = $("#npArt"), npGlow = $("#npGlow"), npBg = $("#npBg"), npDisc = $("#npDisc");
const waveCv = $("#wave"), ringCv = $("#npRing");
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const backOut = (p) => { const k = 1.70158; return 1 + (k + 1) * Math.pow(p - 1, 3) + k * Math.pow(p - 1, 2); };

function loadViz(t) {
  if (M.forId === t.id) return;
  M.forId = t.id;
  M.data = null;
  M.reveal = 0;
  M.lastF = -1;
  if ((t.duration || 0) > 600) { M.state = "none"; kick(); return; } // a very long upload: skip the analysis so the phone keeps its memory
  M.state = "loading";
  Viz.get(t.id, () => DB.get("audio", t.id)).then((d) => {
    if (M.forId !== t.id) return;
    M.data = d;
    M.state = d ? "ready" : "none";
    M.reveal = d ? performance.now() : 0;
    kick();
  });
  kick();
}

function kick() {
  if (!M.raf && np.classList.contains("open") && !document.hidden) { M.last = 0; M.raf = requestAnimationFrame(frame); }
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
window.addEventListener("resize", () => { if (np.classList.contains("open")) { drawWave(); if (vinyl) drawRing(); fitMarquee($("#npTitle")); } });

function frame(now) {
  M.raf = 0;
  if (!np.classList.contains("open")) return;
  const dt = M.last ? Math.min(0.05, (now - M.last) / 1000) : 1 / 60;
  M.last = now;
  const still = RM(), live = !audio.paused && !still;
  const d = M.data, B = M.bands.length;
  if (d && live) {
    const fp = (audio.currentTime || 0) * d.fps;
    const i = Math.min(d.n - 1, Math.max(0, Math.floor(fp))), j = Math.min(d.n - 1, i + 1), u = Math.min(1, fp - i);
    for (let b = 0; b < B; b++) {
      const v = (d.spec[i * B + b] * (1 - u) + d.spec[j * B + b] * u) / 255;
      const s0 = M.bands[b];
      M.bands[b] = s0 + (v - s0) * Math.min(1, dt * (v > s0 ? 30 : 9)); // quick to rise, slower to fall
    }
    let hit = 0; // a kick anywhere since the last frame counts, so none are missed
    const from = M.lastF >= 0 && i >= M.lastF && i - M.lastF <= 4 ? M.lastF + 1 : i;
    for (let k = from; k <= i; k++) hit = Math.max(hit, d.beat[k] / 255);
    M.lastF = i;
    M.beat = Math.max(M.beat - dt * 3.4, hit);
  } else {
    const fall = Math.max(0, 1 - dt * 5);
    for (let b = 0; b < B; b++) M.bands[b] *= fall;
    M.beat = Math.max(0, M.beat - dt * 3.4);
    M.lastF = -1;
  }
  let e = 0, bass = 0;
  for (let b = 0; b < B; b++) { e += M.bands[b]; if (b < 6) bass += M.bands[b]; }
  M.energy = e / B;
  M.bass = bass / 6;
  const glowTo = audio.paused ? 0.2 : 0.4;
  M.glow += (glowTo - M.glow) * Math.min(1, dt * 4);
  // the record speeds up and slows down like a real turntable (33⅓ rpm)
  const target = vinyl && live ? 200 : 0;
  M.spin += (target - M.spin) * Math.min(1, dt * (target ? 2.4 : 1.5));
  if (!target && M.spin < 0.4) M.spin = 0;
  M.angle = (M.angle + M.spin * dt) % 360;
  M.grab += ((seeking ? 1 : 0) - M.grab) * Math.min(1, dt * 14);

  drawWave(now); // canvas reads first, style writes after
  if (vinyl) drawRing();
  paintArt();

  const settling = M.beat > 0.003 || M.energy > 0.003 || M.spin > 0 || Math.abs(M.glow - glowTo) > 0.004 || Math.abs(M.grab - (seeking ? 1 : 0)) > 0.01;
  const revealing = M.reveal && now - M.reveal < 1500;
  const reading = M.state === "loading" && !still;
  if (live || settling || revealing || reading || seeking) M.raf = requestAnimationFrame(frame);
}

function paintArt() {
  const still = RM();
  const k = still ? 0 : M.beat * 0.03 + M.bass * 0.012;
  npArt.style.transform = k > 0.0005 ? `scale(${(1 + k).toFixed(4)})` : "";
  npGlow.style.opacity = (M.glow + (still ? 0 : M.energy * 0.35 + M.beat * 0.25)).toFixed(3);
  npGlow.style.transform = still ? "" : `scale(${(1 + M.beat * 0.07 + M.energy * 0.05).toFixed(4)})`;
  npBg.style.transform = still || M.energy < 0.002 ? "" : `scale(${(1 + M.energy * 0.035).toFixed(4)})`;
  npDisc.style.transform = `rotate(${M.angle.toFixed(2)}deg)`;
}

function fitCanvas(cv) {
  const w = cv.clientWidth, h = cv.clientHeight;
  if (!w || !h) return null;
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const W = Math.round(w * dpr), H = Math.round(h * dpr);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { g, w, h };
}

// the waveform scrubber: the song's own shape; the bars by the playhead dance; tap or drag anywhere to seek
let waveH = null;
function drawWave(now = performance.now()) {
  if (!np.classList.contains("open")) return;
  const c = fitCanvas(waveCv);
  if (!c) return;
  const { g, w, h } = c;
  g.clearRect(0, 0, w, h);
  const BW = 3, GAP = 2.2;
  const n = Math.max(12, Math.floor((w + GAP) / (BW + GAP)));
  const step = (w - BW) / (n - 1);
  const d = M.data, t = current();
  const dur = audio.duration && isFinite(audio.duration) ? audio.duration : (t && t.duration) || 0;
  const pos = seeking ? scrubFrac : dur ? clamp01((audio.currentTime || 0) / dur) : 0;
  const head = pos * w, mid = h / 2, maxH = h - 2;
  const dance = RM() || audio.paused ? 0 : M.beat * 0.5 + M.energy * 0.25;
  if (!waveH || waveH.length !== n) waveH = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let v = 0.16;
    if (d) {
      const a = Math.floor((i / n) * d.wave.length), z = Math.max(a + 1, Math.floor(((i + 1) / n) * d.wave.length));
      let m = 0;
      for (let k = a; k < z; k++) if (d.wave[k] > m) m = d.wave[k];
      const target = 0.14 + 0.86 * (m / 255);
      const p = M.reveal && !RM() ? clamp01((now - M.reveal - i * 8) / 560) : 1; // grows in, left to right
      v = 0.16 + (target - 0.16) * backOut(p);
    }
    const dist = Math.abs(i * step + BW / 2 - head) / (step * 4.5);
    if (dist < 1) v *= 1 + dance * (1 - dist) * (1 - dist);
    v *= 1 + M.grab * 0.16;
    waveH[i] = Math.max(BW, Math.min(maxH, v * maxH));
  }
  const bars = (upto) => {
    g.beginPath();
    for (let i = 0; i < n; i++) {
      const x = i * step + BW / 2;
      if (x - BW > upto) break;
      const hh = waveH[i] / 2 - BW / 2;
      g.moveTo(x, mid - hh);
      g.lineTo(x, mid + hh + 0.01);
    }
    g.stroke();
  };
  g.lineWidth = BW;
  g.lineCap = "round";
  g.strokeStyle = "rgba(255,255,255,.28)";
  bars(w + BW);
  g.save();
  g.beginPath();
  g.rect(0, 0, head, h);
  g.clip();
  g.strokeStyle = "#fff";
  bars(head);
  g.restore();
  if (!d && M.state === "loading" && !RM()) { // reading the song: a soft shimmer runs across
    const sx = ((now / 1100) % 1) * w * 1.6 - w * 0.3;
    const gr = g.createLinearGradient(sx - 70, 0, sx + 70, 0);
    gr.addColorStop(0, "rgba(255,255,255,0)");
    gr.addColorStop(0.5, "rgba(255,255,255,.5)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.save();
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.restore();
  }
  if (M.grab > 0.02) { // the thumb, while your finger is on it
    g.globalAlpha = M.grab;
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(Math.min(w - 6, Math.max(6, head)), mid, 5 + 2 * M.grab, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = 1;
  }
}
(() => {
  const box = $("#waveBox");
  const at = (e) => {
    const r = waveCv.getBoundingClientRect();
    scrubFrac = clamp01((e.clientX - r.left) / r.width);
    $("#tCur").textContent = fmt(scrubFrac * (audio.duration || 0));
    if (!M.raf) drawWave();
  };
  box.addEventListener("pointerdown", (e) => {
    if (!current()) return;
    seeking = true;
    try { box.setPointerCapture(e.pointerId); } catch {}
    at(e);
    kick();
  });
  box.addEventListener("pointermove", (e) => { if (seeking && box.hasPointerCapture && box.hasPointerCapture(e.pointerId)) at(e); });
  const up = (commit) => () => {
    if (!seeking) return;
    if (commit && audio.duration && isFinite(audio.duration)) audio.currentTime = scrubFrac * audio.duration;
    seeking = false;
    renderProgress();
    kick();
  };
  box.addEventListener("pointerup", up(true));
  box.addEventListener("pointercancel", up(false));
})();

// vinyl mode: a ring of light around the record, the song's spectrum mirrored (bass at the top)
const RING_COLS = Array.from({ length: 36 }, (_, i) => { const u = i / 35; return `rgb(255,${Math.round(61 + 93 * u)},${Math.round(110 - 49 * u)})`; });
function drawRing() {
  const c = fitCanvas(ringCv);
  if (!c) return;
  const { g, w, h } = c;
  g.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, half = Math.min(w, h) / 2;
  const R0 = half * (0.33 / 0.56) + 7; // the record is 66% of the art, this canvas 112%
  const room = half - R0 - 4;
  const N = 72, B = M.bands.length;
  g.lineCap = "round";
  g.lineWidth = Math.max(2, ((2 * Math.PI * R0) / N) * 0.44);
  for (let i = 0; i < N; i++) {
    const k = i < N / 2 ? i : N - 1 - i;
    const bp = (k / (N / 2 - 1)) * (B - 1), b0 = Math.floor(bp), b1 = Math.min(B - 1, b0 + 1), u = bp - b0;
    const v = M.bands[b0] * (1 - u) + M.bands[b1] * u;
    const len = 1 + Math.pow(v, 1.35) * room;
    const a = (i / N) * Math.PI * 2 - Math.PI / 2 + Math.PI / N;
    const ca = Math.cos(a), sa = Math.sin(a);
    g.globalAlpha = 0.45 + 0.55 * v;
    g.strokeStyle = RING_COLS[Math.round((k / (N / 2 - 1)) * 35)];
    g.beginPath();
    g.moveTo(cx + ca * R0, cy + sa * R0);
    g.lineTo(cx + ca * (R0 + len), cy + sa * (R0 + len));
    g.stroke();
  }
  g.globalAlpha = 1;
}

function toggleVinyl() {
  vinyl = !vinyl;
  localStorage.setItem("tt-vinyl", vinyl ? "1" : "0");
  renderPlayer();
  toast(vinyl ? "Vinyl mode" : "Cover art", "disc");
  if (vinyl) drawRing();
  kick();
}

// the soft copies of the cover: a glow behind it and a slowly turning background
function setArt(a) {
  if (a) { npGlow.src = a.glow; npGlow.hidden = false; } else npGlow.hidden = true;
  const old = [...npBg.querySelectorAll(".bgl")];
  if (a) {
    const l = document.createElement("div");
    l.className = "bgl";
    l.innerHTML = `<img class="a" src="${a.bg}" alt=""><img class="b" src="${a.glow}" alt="">`;
    npBg.appendChild(l);
    if (RM() || !old.length) l.classList.add("in");
    else requestAnimationFrame(() => requestAnimationFrame(() => l.classList.add("in")));
    old.forEach((o) => setTimeout(() => o.remove(), 950));
  } else old.forEach((o) => { o.classList.remove("in"); setTimeout(() => o.remove(), 950); });
}

// long titles glide sideways, then come round again
function marquee(el, text) {
  if (el.dataset.mq === text) return;
  el.dataset.mq = text;
  el.innerHTML = `<span class="mq"><span>${esc(text)}</span></span>`;
  el.classList.remove("scrolling");
  requestAnimationFrame(() => fitMarquee(el));
}
function fitMarquee(el) {
  const inner = el.querySelector(".mq");
  if (!inner) return;
  const first = inner.firstElementChild;
  const over = first.offsetWidth - (el.clientWidth - (el.classList.contains("scrolling") ? 10 : 0));
  if (over > 2 && !RM()) {
    if (inner.children.length < 2) inner.insertAdjacentHTML("beforeend", `<span aria-hidden="true">${esc(el.dataset.mq)}</span>`);
    const dist = first.offsetWidth + 44;
    inner.style.setProperty("--mq-d", `-${dist}px`);
    inner.style.setProperty("--mq-t", `${(dist / 34 / 0.82).toFixed(2)}s`);
    el.classList.remove("scrolling");
    void el.offsetWidth; // start again from the beginning
    el.classList.add("scrolling");
  } else {
    while (inner.children.length > 1) inner.lastElementChild.remove();
    el.classList.remove("scrolling");
  }
}

// a new song: titles slide in from the side you skipped towards, covers pop
function trackSwap() {
  const dir = M.dir || 1, swiped = M.swiped;
  M.dir = 0;
  M.swiped = false;
  if (RM()) return;
  const slide = (el, from, dur) => el && el.animate([{ transform: from, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: dur, easing: EASE });
  if (np.classList.contains("open")) {
    slide($("#npTitle"), `translateX(${dir * 26}px)`, 380);
    slide($("#npArtist"), `translateX(${dir * 26}px)`, 480);
    if (!swiped) {
      if (vinyl) slide($("#npLabel"), "scale(.5)", 480);
      else slide($("#npCoverArt"), `translateX(${dir * 40}px) scale(.94)`, 440);
    }
  }
  if (miniShown()) {
    slide($("#mini .meta"), `translateX(${dir * 18}px)`, 340);
    $("#miniCover").animate([{ transform: "scale(.55)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 460, easing: SPRING });
  }
}

// shared-element move: a copy of `src` travels from one box to another while the real ones hide
function radiusOf(el, w) {
  const r = getComputedStyle(el).borderTopLeftRadius || "0";
  return r.endsWith("%") ? (parseFloat(r) / 100) * w : parseFloat(r) || 0;
}
function fly(src, from, to, { dur = 420, easing = EASE, r0 = 8, r1 = 8, hide = [] } = {}) {
  if (RM() || !src || !from.width || !to.width) return Promise.resolve();
  const base = to.width >= from.width ? to : from; // the copy is drawn at the bigger size, so it stays sharp
  const c = src.cloneNode(true);
  c.removeAttribute("id");
  c.querySelectorAll("[id]").forEach((x) => x.removeAttribute("id"));
  c.querySelectorAll("img").forEach((x) => x.removeAttribute("loading"));
  c.classList.add("flying");
  c.setAttribute("aria-hidden", "true");
  Object.assign(c.style, {
    position: "fixed", left: base.left + "px", top: base.top + "px", width: base.width + "px", height: base.height + "px",
    margin: "0", zIndex: "45", transformOrigin: "0 0", pointerEvents: "none", transition: "none", opacity: "1", visibility: "visible",
  });
  document.body.appendChild(c);
  const map = (r) => `translate(${r.left - base.left}px, ${r.top - base.top}px) scale(${r.width / base.width})`;
  hide.forEach((el) => el && (el.style.visibility = "hidden"));
  const anim = c.animate([
    { transform: map(from), borderRadius: `${(r0 * base.width) / from.width}px` },
    { transform: map(to), borderRadius: `${(r1 * base.width) / to.width}px` },
  ], { duration: dur, easing, fill: "forwards" });
  return anim.finished.catch(() => {}).then(() => {
    hide.forEach((el) => el && (el.style.visibility = ""));
    c.remove();
  });
}

// liking: sparks fly off the heart
function burst(el) {
  if (RM() || !el) return;
  const b = document.createElement("span");
  b.className = "burst";
  b.innerHTML = "<b></b>" + Array.from({ length: 8 }, (_, i) => `<i style="--a:${i * 45 + 22}deg"></i>`).join("");
  el.appendChild(b);
  setTimeout(() => b.remove(), 760);
}
function heartPop(x, y) {
  if (RM()) return;
  const h = document.createElement("div");
  h.className = "bigheart";
  h.style.left = x + "px";
  h.style.top = y + "px";
  h.style.setProperty("--r", `${Math.round(Math.random() * 30 - 15)}deg`);
  const gid = "hg" + newId();
  h.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3d6e"/><stop offset="1" stop-color="#ff9a3d"/></linearGradient></defs><path fill="url(#${gid})" d="${ICONS.heartf[1].match(/d="([^"]+)"/)[1]}"/></svg>`;
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 1000);
}

// a new song landed: confetti
function confetti(x, y) {
  if (RM()) return;
  const cv = document.createElement("canvas");
  cv.className = "fx";
  document.body.appendChild(cv);
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr;
  cv.height = H * dpr;
  const g = cv.getContext("2d");
  g.scale(dpr, dpr);
  const cols = ["#ff3d6e", "#ff8a3d", "#ffd23d", "#3ddc97", "#5b8cff", "#c86bff", "#ffffff"];
  const parts = Array.from({ length: 70 }, () => {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.1, v = 360 + Math.random() * 560;
    return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 5 + Math.random() * 5, h: 8 + Math.random() * 8,
      r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 16, c: cols[(Math.random() * cols.length) | 0], dot: Math.random() < 0.28 };
  });
  const t0 = performance.now();
  let last = t0;
  const step = (now) => {
    const dt = Math.min(0.033, (now - last) / 1000), age = (now - t0) / 1000;
    last = now;
    g.clearRect(0, 0, W, H);
    g.globalAlpha = Math.max(0, 1 - Math.max(0, age - 1.1) / 0.6);
    for (const p of parts) {
      p.vy += 1500 * dt;
      p.vx *= 1 - 1.4 * dt;
      p.vy *= 1 - 0.7 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.r);
      g.fillStyle = p.c;
      if (p.dot) { g.beginPath(); g.arc(0, 0, p.w / 2, 0, Math.PI * 2); g.fill(); }
      else { const f = Math.abs(Math.cos(p.r * 1.7)); g.fillRect(-p.w / 2, (-p.h / 2) * f, p.w, p.h * f + 0.5); } // paper flutter
      g.restore();
    }
    if (age < 1.75) requestAnimationFrame(step); else cv.remove();
  };
  requestAnimationFrame(step);
}
let lastParty = 0;
function celebrate(id) {
  const now = performance.now();
  if (now - lastParty < 1600) return; // a batch of uploads gets one shower at a time, not a pile-up
  lastParty = now;
  const el = document.querySelector(`[data-action="play-job"][data-id="${id}"] > :first-child`);
  const r = el && el.getBoundingClientRect();
  if (r && r.width && r.top > 0 && r.top < innerHeight) confetti(r.left + r.width / 2, r.top + r.height / 2);
  else confetti(innerWidth / 2, 70);
}

// numbers count up when Home appears
function countUp(el, delay = 0) {
  const n = +el.dataset.n;
  if (!n || RM()) return;
  el.textContent = "0";
  const dur = 900 + Math.min(700, n * 3);
  setTimeout(() => {
    const t0 = performance.now();
    const step = (now) => {
      if (!el.isConnected) return;
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(n * (1 - Math.pow(1 - p, 4))).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, delay);
}

// the mini player follows your finger: swipe sideways to skip, up to open Now Playing
(() => {
  const mini = $("#mini");
  let g = null;
  const meta = () => mini.querySelector(".meta");
  mini.addEventListener("touchstart", (e) => {
    if (e.touches.length > 1 || e.target.closest("button")) { g = null; return; }
    const t = e.touches[0];
    g = { x0: t.clientX, y0: t.clientY, dx: 0, dy: 0, axis: null };
  }, { passive: true });
  mini.addEventListener("touchmove", (e) => {
    if (!g) return;
    const t = e.touches[0];
    g.dx = t.clientX - g.x0;
    g.dy = t.clientY - g.y0;
    if (!g.axis && Math.hypot(g.dx, g.dy) > 10) g.axis = Math.abs(g.dx) > Math.abs(g.dy) ? "x" : "y";
    if (g.axis === "x" && !RM()) {
      meta().style.transition = "none";
      meta().style.transform = `translateX(${g.dx * 0.55}px)`;
      meta().style.opacity = String(1 - Math.min(0.7, Math.abs(g.dx) / 180));
    }
  }, { passive: true });
  const end = () => {
    if (!g) return;
    const m = meta();
    if (g.axis === "x") {
      m.style.transition = "transform 320ms var(--ease-out), opacity 240ms";
      m.style.transform = "";
      m.style.opacity = "";
      setTimeout(() => { m.style.transition = ""; }, 340);
      if (Math.abs(g.dx) > 56 && current()) {
        if (g.dx < 0) next(false);
        else if (P.idx > 0) { P.idx--; M.dir = -1; loadAndPlay(); }
        else audio.currentTime = 0;
      }
    } else if (g.axis === "y" && g.dy < -28) openNP();
    g = null;
  };
  mini.addEventListener("touchend", end);
  mini.addEventListener("touchcancel", end);
})();

// ---------------------------------------------------------------- sheets --
const sheetWrap = $("#sheetWrap");
let sheetResolve = null;
let sheetFocus = null;
function openSheet(html) {
  if (!sheetWrap.classList.contains("open")) sheetFocus = document.activeElement;
  $("#sheet").innerHTML = html;
  $("#sheet").scrollTop = 0;
  sheetWrap.classList.add("open");
}
function closeSheet(value = null) {
  sheetWrap.classList.remove("open");
  if (sheetFocus && sheetFocus.focus && document.contains(sheetFocus)) sheetFocus.focus({ preventScroll: true });
  if (sheetResolve) { const r = sheetResolve; sheetResolve = null; r(value); }
}
const afterSheet = () => wait(320);
function askText(title, value = "", ok = "Save") {
  openSheet(`<div class="sheet-title" id="askT">${esc(title)}</div>
    <div class="pad"><input class="field" id="askInput" value="${esc(value)}" maxlength="80" enterkeyhint="done" aria-labelledby="askT">
    <div class="btnrow"><button class="btn grow" data-action="close-sheet">Cancel</button>
    <button class="btn primary grow" data-action="ask-ok">${esc(ok)}</button></div></div>`);
  const input = $("#askInput");
  setTimeout(() => { input.focus(); input.select(); }, 280);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") closeSheet(input.value.trim() || null); });
  return new Promise((res) => (sheetResolve = res));
}
function askDetails(heading, t) {
  openSheet(`<div class="sheet-title">${esc(heading)}</div>
    <div class="pad">
      <label class="lbl" for="dTitle">Song name</label>
      <input class="field" id="dTitle" value="${esc(t.title)}" maxlength="80" placeholder="Song name">
      <label class="lbl" for="dArtist">Artist</label>
      <input class="field" id="dArtist" value="${esc(t.artist)}" maxlength="80" placeholder="Artist" enterkeyhint="done">
      <div class="btnrow"><button class="btn grow" data-action="close-sheet">Skip</button>
      <button class="btn primary grow" data-action="details-ok">Save</button></div></div>`);
  setTimeout(() => { $("#dTitle").focus(); $("#dTitle").select(); }, 280);
  return new Promise((res) => (sheetResolve = res));
}
function askConfirm(title, msg, ok = "Delete") {
  openSheet(`<div class="sheet-title">${esc(title)}</div><p class="msg">${esc(msg)}</p>
    <div class="pad btnrow"><button class="btn grow" data-action="close-sheet">Cancel</button>
    <button class="btn primary grow" data-action="confirm-ok">${esc(ok)}</button></div>`);
  return new Promise((res) => (sheetResolve = res));
}

function trackMenu(id, plId) {
  const t = byId(id);
  if (!t) return;
  const stats = t.plays ? ` · ${plural(t.plays, "play")}` : "";
  openSheet(`<div class="sheet-head">${coverHTML(t, "sm")}<div class="meta"><div class="t"><span>${esc(t.title)}</span></div><div class="s"><span>${esc(t.artist)}${stats}</span></div></div></div>
    <button class="opt" data-action="m-like" data-id="${id}">${ic(t.liked ? "heartf" : "heart")} ${t.liked ? "Remove from Liked" : "Like"}</button>
    <button class="opt" data-action="m-addto" data-id="${id}">${ic("addto")} Add to playlist</button>
    <button class="opt" data-action="m-next" data-id="${id}">${ic("playnext")} Play next</button>
    <button class="opt" data-action="m-rename" data-id="${id}">${ic("edit")} Edit name &amp; artist</button>
    <button class="opt" data-action="m-share" data-id="${id}">${ic("share")} Save audio file</button>
    ${t.source ? `<button class="opt" data-action="m-open" data-id="${id}">${ic("link")} Open original TikTok</button>` : ""}
    ${plId ? `<button class="opt" data-action="m-unlist" data-id="${id}" data-pl="${plId}">${ic("minus")} Remove from this playlist</button>` : ""}
    <button class="opt danger" data-action="m-delete" data-id="${id}">${ic("trash")} Delete from library</button>`);
}

function addToMenu(id) {
  const rows = lib.playlists.map((p) => {
    const has = p.track_ids.includes(id);
    return `<button class="opt ${has ? "sel" : ""}" data-action="m-addto-pl" data-id="${id}" data-pl="${p.id}">${ic(has ? "check" : "playlists")} ${esc(p.name)}<span class="end">${p.track_ids.length}</span></button>`;
  }).join("");
  openSheet(`<div class="sheet-title">Add to playlist</div>
    <button class="opt" data-action="m-addto-new" data-id="${id}">${ic("plus")} New playlist</button>${rows}`);
}

function queueSheet() {
  const up = P.queue.slice(P.idx + 1).map(byId).filter(Boolean);
  const t = current();
  openSheet(`<div class="sheet-title">Now playing</div>
    ${t ? `<div class="pad"><div class="row playing">${coverHTML(t, "sm")}<div class="meta"><div class="t"><span>${esc(t.title)}</span></div><div class="s"><span>${esc(t.artist)}</span></div></div></div></div>` : ""}
    <div class="sheet-title" style="padding-top:16px">Up next${P.ctx ? ` <span style="color:var(--text-2);font-weight:600;font-size:14px">from ${esc(P.ctx)}</span>` : ""}</div>
    <div class="pad list">${up.length ? up.map((u, i) => `<div class="row" role="button" tabindex="0" data-action="q-jump" data-i="${P.idx + 1 + i}">${coverHTML(u, "sm")}<div class="meta"><div class="t"><span>${esc(u.title)}</span></div><div class="s"><span>${esc(u.artist)}</span></div></div></div>`).join("") : '<p class="msg" style="padding:0 4px 8px">Nothing after this one.</p>'}</div>`);
}

// ------------------------------------------------------------ rendering --
let animIndex = 0;
const A = () => `style="--i:${Math.min(animIndex++, 14)}"`; // stagger order for the enter animation

function trackRow(t, o = {}) {
  const playing = P.queue[P.idx] === t.id;
  const ctx = o.ctx || "main";
  const lead = o.rank ? `<span class="rank">${o.rank}</span>` : "";
  const detail = o.rank ? plural(t.plays || 0, "play") : fmt(t.duration);
  const anim = o.i !== undefined && o.i < 14;
  return `<div class="row ${anim ? "anim" : ""} ${playing ? "playing" : ""} ${playing && !audio.paused ? "playing-now" : ""}" ${anim ? A() : ""} role="button" tabindex="0" data-action="play-track" data-ctx="${ctx}" data-id="${t.id}">
    ${lead}${coverHTML(t)}
    <div class="meta">
      <div class="t"><span class="eq ${playing ? "" : "hidden"}" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(t.title)}</span></div>
      <div class="s">${t.liked ? ic("heartf", "like-dot") : ""}<span>${esc(t.artist)} · ${detail}</span></div>
    </div>
    <button class="icon" data-action="track-menu" data-id="${t.id}" ${o.plId ? `data-pl="${o.plId}"` : ""} aria-label="More options for ${esc(t.title)}">${ic("more")}</button>
  </div>`;
}

function tcard(t, ctx) {
  const on = P.queue[P.idx] === t.id;
  return `<button class="tcard ${on ? "playing" : ""} ${on && !audio.paused ? "playing-now" : ""}" data-action="play-track" data-ctx="${ctx}" data-id="${t.id}">
    ${coverHTML(t)}
    <div class="t"><span class="eq ${on ? "" : "hidden"}" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(t.title)}</span></div>
    <div class="s">${esc(t.artist)}</div>
  </button>`;
}

function homeTip() {
  if (!isIOS || isStandalone() || localStorage.getItem("tt-tip-hidden")) return "";
  return `<div class="tip">
    <div><b>Add TokTracks to your Home Screen first.</b> Tap <b>Share</b> ${ic("share", "inline")} then <b>Add to Home Screen</b>, and open it from there.
    Songs you add here in Safari stay in Safari and won't show up in the Home Screen app.</div>
    <button class="icon" data-action="hide-tip" aria-label="Dismiss tip">${ic("x")}</button></div>`;
}

function mosaic(ids, cls = "") {
  const covers = ids.map(byId).filter((t) => t && coverUrl(t)).slice(0, 4);
  if (covers.length >= 4) return `<div class="cover mosaic ${cls}">${covers.map((t) => `<img src="${coverUrl(t)}" alt="">`).join("")}</div>`;
  if (covers.length) return coverHTML(covers[0], cls);
  return `<div class="cover ${cls}" style="--h:${hue(ids.join() || "p")}">${ic("playlists")}</div>`;
}

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

function secHead(title, sort) {
  return `<div class="sec-head"><h2>${title}</h2>${sort ? `<button class="more" data-action="see-all" data-sort="${sort}">See all ${ic("chev")}</button>` : ""}</div>`;
}

function renderHome() {
  const T = lib.tracks;
  const head = `<div class="aura"></div>${homeTip()}
    <header class="home-head anim" ${A()}>
      <div><div class="brand">${LOGO}TokTracks</div><h1 class="greet">${greeting()}</h1></div>
      <button class="addbtn" data-action="go" data-view="add" aria-label="Add a TikTok">${ic("plus")}</button>
    </header>`;
  if (!T.length) {
    return `${head}<section class="hero anim" ${A()}>
      <div class="orb">${ic("note")}</div>
      <h3>Your sounds, your playlist</h3>
      <p>Turn any TikTok into a song you can play offline, on repeat, with the screen off.</p>
      <ol class="steps">
        <li><span class="num">1</span><span>In TikTok tap <b>Share → Copy link</b></span></li>
        <li><span class="num">2</span><span>Paste it in <b>Add</b></span></li>
        <li><span class="num">3</span><span>Play it anywhere, even offline</span></li>
      </ol>
      <button class="btn primary block" style="margin-top:24px" data-action="go" data-view="add">${ic("plus")} Add your first sound</button>
    </section>`;
  }
  const liked = T.filter((t) => t.liked);
  const recent = T.filter((t) => t.lastPlayed).sort(SORTS.played[1]).slice(0, 10);
  const added = T.slice().sort(SORTS.added[1]).slice(0, 10);
  const top = T.filter((t) => (t.plays || 0) >= 2).sort(SORTS.plays[1]).slice(0, 5);
  ctxs.recent = { ids: recent.map((t) => t.id), name: "Recently played" };
  ctxs.added = { ids: added.map((t) => t.id), name: "Recently added" };
  ctxs.top = { ids: top.map((t) => t.id), name: "On repeat" };
  ctxs.liked = { ids: liked.map((t) => t.id), name: "Liked tracks" };

  // quick picks: the places you go most
  const tiles = [`<button class="qtile" data-action="go" data-view="tracks"><div class="cover all-cover">${ic("note")}</div><span class="name">All tracks</span></button>`];
  if (liked.length) tiles.push(`<button class="qtile" data-action="open-liked"><div class="cover liked-cover">${ic("heartf")}</div><span class="name">Liked tracks</span></button>`);
  const pls = lib.playlists.slice().sort((a, b) => (b.lastPlayed || b.created) - (a.lastPlayed || a.created));
  for (const p of pls.slice(0, 6 - tiles.length)) {
    tiles.push(`<button class="qtile" data-action="open-pl" data-pl="${p.id}">${mosaic(p.track_ids)}<span class="name">${esc(p.name)}</span></button>`);
  }
  if (tiles.length % 2) tiles.push(`<button class="qtile" data-action="shuffle-all" data-ctx="all"><div class="cover" style="--h:${hue("shuffle")}">${ic("shuffle")}</div><span class="name">Shuffle everything</span></button>`);

  const listened = T.reduce((a, t) => a + (t.plays || 0) * (t.duration || 0), 0);
  const stat2 = listened >= 60 ? [Math.round(listened / 60), "minutes played"] : [Math.max(1, Math.round(T.reduce((a, t) => a + (t.duration || 0), 0) / 60)), "minutes of music"];

  return `${head}
    <div class="quick anim" ${A()}>${tiles.join("")}</div>
    ${recent.length ? `<section class="section anim" ${A()}>${secHead("Jump back in", "played")}<div class="shelf">${recent.map((t) => tcard(t, "recent")).join("")}</div></section>` : ""}
    <section class="section anim" ${A()}>${secHead("Recently added", "added")}<div class="shelf">${added.map((t) => tcard(t, "added")).join("")}</div></section>
    ${top.length ? `<section class="section anim" ${A()}>${secHead("On repeat", "plays")}<div class="list">${top.map((t, i) => trackRow(t, { ctx: "top", rank: i + 1 })).join("")}</div></section>` : ""}
    ${lib.playlists.length ? `<section class="section anim" ${A()}>${secHead("Your playlists")}<div class="shelf">
      ${pls.map((p) => `<button class="tcard" data-action="open-pl" data-pl="${p.id}">${mosaic(p.track_ids)}<div class="t"><span>${esc(p.name)}</span></div><div class="s">${plural(p.track_ids.length, "track")}</div></button>`).join("")}
      <button class="tcard" data-action="new-playlist"><div class="cover new-cover">${ic("plus")}</div><div class="t"><span>New playlist</span></div><div class="s">Make a mix</div></button>
    </div></section>` : ""}
    <section class="section anim" ${A()}>${secHead("Your stats")}
      <div class="stats">
        <div class="stat"><b data-n="${T.length}">${T.length}</b><span>${T.length === 1 ? "track" : "tracks"}</span></div>
        <div class="stat"><b data-n="${stat2[0]}">${stat2[0]}</b><span>${stat2[1]}</span></div>
        <div class="stat"><b data-n="${T.reduce((a, t) => a + (t.plays || 0), 0)}">${T.reduce((a, t) => a + (t.plays || 0), 0)}</b><span>plays</span></div>
      </div>
    </section>`;
}

function renderTracks() {
  const q = search.trim().toLowerCase();
  let tracks = lib.tracks.filter((t) => !q || `${t.title} ${t.artist} ${t.description || ""}`.toLowerCase().includes(q));
  if (likedOnly) tracks = tracks.filter((t) => t.liked);
  tracks = tracks.slice().sort(SORTS[sortBy][1]);
  ctxs.main = { ids: tracks.map((t) => t.id), name: likedOnly ? "Liked tracks" : "Your Tracks" };
  const total = lib.tracks.reduce((a, t) => a + (t.duration || 0), 0);
  const filtered = q || likedOnly;
  const info = filtered ? `${plural(tracks.length, "result")}` : `Sorted by ${SORTS[sortBy][0].toLowerCase()}`;
  return `<div class="aura"></div>
    <h1 class="h1 anim" ${A()}>Tracks</h1>
    <div class="sub anim" ${A()}>${plural(lib.tracks.length, "track")}${total ? ` · ${totalTime(total)}` : ""}</div>
    ${lib.tracks.length ? `
      <label class="search anim" ${A()}>${ic("search")}<span class="sr">Search your tracks</span><input id="searchInput" type="search" placeholder="Search songs or artists" value="${esc(search)}" autocomplete="off"></label>
      <div class="chips anim" ${A()} role="group" aria-label="Filter and sort">
        <button class="chipbtn" data-action="liked-only" aria-pressed="${likedOnly}">${ic(likedOnly ? "heartf" : "heart")}Liked</button>
        ${Object.entries(SORTS).map(([k, [label]]) => `<button class="chipbtn" data-action="sort" data-sort="${k}" aria-pressed="${sortBy === k}">${label}</button>`).join("")}
      </div>
      <div class="playrow anim" ${A()}>
        <div class="info">${info}</div>
        <button class="icon ${P.shuffle ? "on" : ""}" data-action="shuffle-all" aria-label="Shuffle play">${ic("shuffle")}</button>
        <button class="fab" data-action="play-all" aria-label="Play all">${ic("play")}</button>
      </div>
      <div class="list">${tracks.map((t, i) => trackRow(t, { i })).join("") ||
        `<div class="empty"><div class="big">${ic(likedOnly ? "heart" : "search")}</div><h3>${likedOnly && !q ? "No liked tracks yet" : "No matches"}</h3><p>${likedOnly && !q ? "Tap the heart on any track to save it here." : "Try a different word."}</p></div>`}</div>`
      : `<div class="empty anim" ${A()}><div class="big">${ic("note")}</div><h3>No tracks yet</h3>
         <p>Copy a TikTok link, paste it in Add, and the sound lands here.</p>
         <button class="btn primary" data-action="go" data-view="add">${ic("plus")} Add a TikTok</button></div>`}`;
}

function renderPlaylists() {
  const liked = lib.tracks.filter((t) => t.liked);
  return `<div class="aura"></div>
    <h1 class="h1 anim" ${A()}>Playlists</h1><div class="sub anim" ${A()}>${plural(lib.playlists.length, "playlist")}</div>
    <div class="grid2">
      <button class="pcard anim" ${A()} data-action="open-liked"><div class="cover liked-cover">${ic("heartf")}</div><div class="t">Liked tracks</div><div class="s">${plural(liked.length, "track")}</div></button>
      ${lib.playlists.map((p) => `<button class="pcard anim" ${A()} data-action="open-pl" data-pl="${p.id}">${mosaic(p.track_ids)}<div class="t">${esc(p.name)}</div><div class="s">${plural(p.track_ids.length, "track")}</div></button>`).join("")}
      <button class="pcard anim" ${A()} data-action="new-playlist"><div class="cover new-cover">${ic("plus")}</div><div class="t">New playlist</div><div class="s">Make a mix</div></button>
    </div>`;
}

function renderPlaylist() {
  const isLiked = route.view === "liked";
  const pl = isLiked ? null : plById(route.id);
  if (!isLiked && !pl) { route = { view: "playlists" }; return renderPlaylists(); }
  const tracks = isLiked ? lib.tracks.filter((t) => t.liked) : pl.track_ids.map(byId).filter(Boolean);
  const name = isLiked ? "Liked tracks" : pl.name;
  ctxs.main = { ids: tracks.map((t) => t.id), name, plId: pl && pl.id };
  const total = tracks.reduce((a, t) => a + (t.duration || 0), 0);
  const firstCover = tracks.map(coverUrl).find(Boolean);
  const tint = isLiked ? "#3b2a6e" : (firstCover && colors.get(firstCover)) || `hsl(${hue(pl.id)} 40% 26%)`;
  const cover = isLiked ? `<div class="cover xl liked-cover">${ic("heartf")}</div>` : mosaic(pl.track_ids, "xl");
  return `<div id="plPage" style="--tint:${tint}" data-cover="${isLiked ? "" : firstCover || ""}">
    <div class="stick" aria-hidden="true">
      <button class="icon" data-action="go" data-view="playlists" tabindex="-1" aria-label="Back">${ic("back")}</button><b>${esc(name)}</b>
    </div>
    <div class="pl-hero">
      <div class="topbar"><button class="icon" data-action="go" data-view="playlists" aria-label="Back to playlists">${ic("back")}</button>
        ${isLiked ? "" : `<button class="icon" data-action="pl-menu" data-pl="${pl.id}" aria-label="Playlist options">${ic("more")}</button>`}</div>
      <div class="anim" ${A()}>${cover}</div>
      <h1 class="anim" ${A()}>${esc(name)}</h1>
      <div class="sub anim" ${A()}>${isLiked ? "Your favourites" : "Playlist"} · ${plural(tracks.length, "track")}${total ? ` · ${totalTime(total)}` : ""}</div>
    </div>
    ${tracks.length ? `<div class="playrow anim" ${A()}>
        <div class="info"></div>
        <button class="icon ${P.shuffle ? "on" : ""}" data-action="shuffle-all" aria-label="Shuffle play">${ic("shuffle")}</button>
        <button class="fab" data-action="play-all" aria-label="Play ${esc(name)}">${ic("play")}</button></div>
      <div class="list">${tracks.map((t, i) => trackRow(t, { i, plId: isLiked ? null : pl.id })).join("")}</div>`
      : `<div class="empty anim" ${A()}><div class="big">${ic(isLiked ? "heart" : "addto")}</div><h3>${isLiked ? "Nothing liked yet" : "This playlist is empty"}</h3>
         <p>${isLiked ? "Tap the heart on any track to save it here." : "Open the ⋯ menu on any track and choose “Add to playlist”."}</p>
         <button class="btn" data-action="go" data-view="tracks">Browse your tracks</button></div>`}
  </div>`;
}

function jobRow(j) {
  const t = j.track_id && byId(j.track_id);
  let ico = '<div class="jobico"><div class="spin"></div></div>', status = `<span>${esc(j.text || "Waiting…")}</span>`;
  if (j.status === "done") { ico = t && coverUrl(t) ? coverHTML(t, "sm") : `<div class="jobico done">${ic("check")}</div>`; status = `<span class="ok">${esc(j.text || "Added to your tracks")}</span>`; }
  else if (j.status === "error") { ico = `<div class="jobico err">${ic("x")}</div>`; status = `<span class="err">${esc(j.error)}</span>`; }
  const tap = j.status === "done" && j.track_id ? `role="button" tabindex="0" data-action="play-job" data-id="${j.track_id}"` : "";
  const cls = `${j.fresh ? "fresh" : ""} ${j.pop ? "justdone" : ""}`;
  j.fresh = j.pop = false; // each plays once
  return `<div class="row ${cls}" ${tap}>${ico}
    <div class="meta"><div class="t"><span>${esc(j.title || j.label)}</span></div><div class="s status">${status}</div>${j.status === "working" ? '<div class="indet"></div>' : ""}</div></div>`;
}

function renderAdd() {
  return `<div class="aura"></div>${homeTip()}
    <h1 class="h1 anim" ${A()}>Add sounds</h1><div class="sub anim" ${A()}>Turn any TikTok into a track.</div>
    <section class="addhero anim" ${A()}>
      <div class="orb-sm">${ic("chain")}</div>
      <h3>Paste a TikTok link</h3>
      <p>In TikTok tap <b>Share → Copy link</b>, then paste it here.</p>
      <div class="linkbox">
        <label class="sr" for="linkInput">TikTok link</label>
        <input id="linkInput" type="url" inputmode="url" placeholder="https://www.tiktok.com/…" autocomplete="off" autocapitalize="off" enterkeyhint="go">
        <button class="btn" data-action="paste">Paste</button>
      </div>
      <button class="btn primary" data-action="submit-link">${ic("plus")} Get the audio</button>
    </section>
    ${jobs.length ? `<section class="card jobs anim" ${A()}><h3 style="margin-bottom:6px">Recent</h3><div class="list">${jobs.map(jobRow).join("")}</div></section>` : ""}
    <section class="card anim" ${A()}>
      <label class="upload" role="button" tabindex="0">
        <input id="fileInput" type="file" accept="video/*,audio/*" multiple hidden>
        <div class="cover sm">${ic("upload")}</div>
        <div class="meta"><div class="t">Use a saved video</div><div class="s">If a link doesn't work: in TikTok tap <b>Share → Save video</b>, then pick it here.</div></div>
        ${ic("chev")}
      </label>
    </section>
    <section class="card anim" ${A()} style="padding-top:0;padding-bottom:0">
      <details class="help">
        <summary>Where are my songs stored? ${ic("chev")}</summary>
        <p>Right here on this phone, so they play offline anywhere. Links are looked up with a free TikTok service (tikwm.com) and nothing else leaves your phone.
        Deleting the TokTracks icon from your Home Screen deletes its songs too.</p>
      </details>
      <details class="help">
        <summary>Put TokTracks on your home screen ${ic("chev")}</summary>
        <ol>
          <li><b>iPhone:</b> in Safari tap <b>Share → Add to Home Screen</b>. Add your songs from the Home Screen app.</li>
          <li><b>Android:</b> in Chrome tap <b>⋮ → Add to Home screen</b> (or Install app).</li>
        </ol>
      </details>
    </section>
    <p class="usage" id="usage"></p>`;
}

const TABS = ["home", "tracks", "playlists", "add"];
const ORDER = { home: 0, tracks: 1, playlists: 2, playlist: 2.5, liked: 2.5, add: 3 };
const TITLES = { tracks: "Tracks", playlists: "Playlists", add: "Add sounds" };
let pageDir = 0, pagePush = false, lastTab = -1;
function render() {
  const v = route.view;
  const anim = navAnim;
  ctxs = { all: { ids: lib.tracks.map((t) => t.id), name: "Your Tracks" } };
  animIndex = 0;
  const html = v === "home" ? renderHome()
    : v === "tracks" ? renderTracks()
    : v === "playlists" ? renderPlaylists()
    : v === "playlist" || v === "liked" ? renderPlaylist()
    : renderAdd();
  // keep what you're typing (and where the chips were scrolled) when the screen refreshes
  const focused = document.activeElement && document.activeElement.id;
  const keep = {};
  for (const id of ["searchInput", "linkInput"]) {
    const el = $("#" + id);
    if (el) keep[id] = [el.value, el.selectionStart, el.selectionEnd];
  }
  const chipsX = $(".chips") ? $(".chips").scrollLeft : 0;
  const view = $("#view");
  view.classList.toggle("enter", anim);
  navAnim = false;
  view.innerHTML = html;
  // the new page slides in from the side you're heading towards
  if (anim && pageDir && !RM()) {
    view.animate([{ transform: `translateX(${pageDir * (pagePush ? 44 : 22)}px)`, opacity: 0.3 }, { transform: "none", opacity: 1 }],
      { duration: pagePush ? 440 : 360, easing: EASE });
  }
  pageDir = 0;
  for (const [id, [val, a, b]] of Object.entries(keep)) {
    const el = $("#" + id);
    if (!el) continue;
    el.value = val;
    if (focused === id) { el.focus(); try { el.setSelectionRange(a, b); } catch {} }
  }
  if ($(".chips")) $(".chips").scrollLeft = chipsX;
  const tab = v === "playlist" || v === "liked" ? "playlists" : v;
  document.querySelectorAll(".tabs button").forEach((b) => {
    if (b.dataset.view === tab) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  const ti = Math.max(0, TABS.indexOf(tab));
  $("#tabInd").style.setProperty("--ti", ti);
  if (ti !== lastTab) {
    if (lastTab >= 0 && !RM()) { // the tab you picked bounces; the light under it stretches as it slides
      const icn = document.querySelector(`.tabs button[data-view="${tab}"] .ic`);
      if (icn) icn.animate([{ transform: "scale(1)" }, { transform: "scale(.8)", offset: 0.3 }, { transform: "scale(1.14)", offset: 0.65 }, { transform: "scale(1)" }], { duration: 480, easing: "ease-out" });
      $("#tabInd i").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(2.3)", offset: 0.45 }, { transform: "scaleX(1)" }], { duration: 420, easing: "ease-in-out" });
    }
    lastTab = ti;
  }
  $("#barTitle").textContent = v === "home" ? greeting() : TITLES[v] || "";
  if (anim && v === "home") document.querySelectorAll(".stat b[data-n]").forEach((el, i) => countUp(el, 280 + i * 90));
  const page = $("#plPage");
  if (page && page.dataset.cover && !colors.has(page.dataset.cover)) {
    dominantColor(page.dataset.cover).then((c) => { if (c && page.isConnected) page.style.setProperty("--tint", c); });
  }
  onScroll();
  if ($("#usage") && navigator.storage && navigator.storage.estimate) {
    navigator.storage.estimate().then((e) => {
      const el = $("#usage");
      if (el && e.usage) el.textContent = `${plural(lib.tracks.length, "song")} · ${(e.usage / 1048576).toFixed(1)} MB on this phone`;
    });
  }
  bindView();
}

let scrollRaf = 0;
function onScroll() { if (!scrollRaf) scrollRaf = requestAnimationFrame(applyScroll); }
function applyScroll() {
  scrollRaf = 0;
  const y = Math.max(0, window.scrollY), stick = !!$(".stick");
  document.body.classList.toggle("scrolled", stick && y > 260);
  document.body.classList.toggle("bar-on", !stick && y > 52);
  const hero = $(".pl-hero .cover.xl");
  if (hero && !RM()) {
    hero.style.transform = y ? `translateY(${(y * 0.38).toFixed(1)}px) scale(${Math.max(0.72, 1 - y / 900).toFixed(4)})` : "";
    hero.style.opacity = y ? Math.max(0, 1 - y / 340).toFixed(3) : "";
  }
}
window.addEventListener("scroll", onScroll, { passive: true });

function renderTabs() {
  const labels = { home: ["home", "Home"], tracks: ["tracks", "Tracks"], playlists: ["playlists", "Playlists"], add: ["add", "Add"] };
  document.querySelectorAll(".tabs button").forEach((b) => {
    const [icon, label] = labels[b.dataset.view];
    b.innerHTML = `${ic(icon)}<span>${label}</span>`;
  });
  $("#npDown").innerHTML = ic("down");
  $("#npMore").innerHTML = ic("more");
  $("#btnShuffle").innerHTML = ic("shuffle");
  $("#btnPrev").innerHTML = ic("prev");
  $("#btnNext").innerHTML = ic("next");
  $("#btnVinyl").innerHTML = ic("disc");
}

function bindView() {
  const s = $("#searchInput");
  if (s) s.addEventListener("input", () => { search = s.value; render(); });
  const link = $("#linkInput");
  if (link) link.addEventListener("keydown", (e) => { if (e.key === "Enter") submitLink(link.value); });
  const file = $("#fileInput");
  if (file) file.addEventListener("change", () => {
    const files = [...file.files];
    files.forEach((f) => addJob({ file: f, label: f.name, askName: files.length === 1 }));
    file.value = "";
  });
}

function go(view, extra = {}, fromCover = null) {
  if (view === route.view && !extra.id && window.scrollY > 0) {
    return window.scrollTo({ top: 0, behavior: RM() ? "auto" : "smooth" });
  }
  const from = route.view, isPl = (x) => x === "playlist" || x === "liked";
  pageDir = Math.sign((ORDER[view] ?? 0) - (ORDER[from] ?? 0));
  pagePush = isPl(view) || isPl(from);
  // opening a playlist: its cover flies from the card you tapped into the page
  let fwd = null;
  if (fromCover && !RM()) {
    const r = fromCover.getBoundingClientRect();
    if (r.width && r.bottom > 0 && r.top < innerHeight) fwd = { r, radius: radiusOf(fromCover, r.width) };
  }
  // going back: the cover flies home to its card
  let back = null;
  if (isPl(from) && view === "playlists" && !RM()) {
    const hero = $(".pl-hero .cover.xl");
    const r = hero && hero.getBoundingClientRect();
    if (r && r.bottom > 0) back = { src: hero.cloneNode(true), r, radius: radiusOf(hero, r.width), id: from === "liked" ? null : route.id };
  }
  if (fwd || back) pageDir = 0;
  route = { view, ...extra };
  navAnim = true;
  render();
  window.scrollTo(0, 0);
  onScroll();
  if (fwd) {
    const hero = $(".pl-hero .cover.xl");
    if (hero) {
      const wrap = hero.closest(".anim");
      if (wrap) wrap.classList.remove("anim");
      fly(hero, fwd.r, hero.getBoundingClientRect(), { dur: 480, r0: fwd.radius, r1: radiusOf(hero, hero.offsetWidth), hide: [hero] });
    }
  }
  if (back) {
    const card = back.id ? $(`.pcard[data-pl="${back.id}"] .cover`) : $('.pcard[data-action="open-liked"] .cover');
    if (card) {
      const wrap = card.closest(".anim");
      if (wrap) wrap.classList.remove("anim");
      const cr = card.getBoundingClientRect();
      if (cr.top < innerHeight && cr.bottom > 0) fly(back.src, back.r, cr, { dur: 440, r0: back.radius, r1: radiusOf(card, cr.width), hide: [card] });
    }
  }
}

// ------------------------------------------------------------------ add --
let working = false;

function submitLink(text) {
  text = (text || "").trim();
  const url = Extract.findUrl(text);
  if (!url) return toast("Paste a TikTok link first", "chain");
  const m = url.match(/\/video\/(\d+)/);
  if (m && lib.tracks.some((t) => t.source_id === m[1])) return toast("Already in your library", "check");
  addJob({ url, label: url });
  const input = $("#linkInput");
  if (input) input.value = "";
}

function addJob(job) {
  job.id = newId();
  job.fresh = true;
  job.status = "queued";
  job.text = "Waiting…";
  jobs.unshift(job);
  jobs = jobs.slice(0, 12);
  if (route.view !== "add") go("add"); else render();
  runJobs();
}

async function runJobs() {
  if (working) return;
  working = true;
  let job;
  while ((job = jobs.slice().reverse().find((j) => j.status === "queued"))) {
    job.status = "working";
    const status = (text) => { job.text = text; if (route.view === "add") render(); };
    try {
      const res = job.file ? await Extract.fromFile(job.file, status) : await Extract.fromLink(job.url, status);
      const dup = res.source_id && lib.tracks.find((t) => t.source_id === res.source_id);
      if (dup) {
        job.status = "done";
        job.title = dup.title;
        job.text = "Already in your library";
        job.track_id = dup.id;
        continue;
      }
      const t = {
        id: newId(), title: res.title || `TikTok sound ${lib.tracks.length + 1}`, artist: res.artist,
        duration: Math.round(res.duration * 10) / 10, source: res.source, source_id: res.source_id,
        description: res.description, sound: res.sound, liked: false, added: Date.now(), q: 2,
        lv: res.gainDb, lufs: res.lufs, plays: 0,
      };
      await DB.put("audio", res.audio, t.id);
      if (res.cover) await DB.put("covers", res.cover, t.id);
      await DB.put("tracks", t);
      audioUrls.set(t.id, URL.createObjectURL(res.audio));
      if (res.cover) coverUrls.set(t.id, URL.createObjectURL(res.cover));
      lib.tracks.unshift(t);
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      job.status = "done";
      job.title = t.title;
      job.text = "Added to your tracks · tap to play";
      job.track_id = t.id;
      job.file = null;
      job.pop = true;
      toast(`Added: ${t.title}`, "check");
      render();
      celebrate(t.id);
      if (job.askName) {
        const d = await askDetails("Name this track", t);
        if (d) { await saveTrack(t, d); job.title = t.title; }
      }
    } catch (e) {
      job.status = "error";
      job.error = e && e.name === "QuotaExceededError" ? "Your phone is out of space for TokTracks." : (e && e.message) || "Something went wrong";
    }
    render();
  }
  working = false;
}

async function replaceAudio(t, blob) {
  await DB.put("audio", blob, t.id);
  Viz.forget(t.id);
  const playingThis = P.queue[P.idx] === t.id && audio.src; // keep the current song's URL alive
  if (!playingThis && audioUrls.has(t.id)) URL.revokeObjectURL(audioUrls.get(t.id));
  audioUrls.set(t.id, URL.createObjectURL(blob));
}

// songs added before volume leveling: measure them and turn the loud ones down
async function levelOldTracks() {
  let turnedDown = 0;
  for (const t of lib.tracks.filter((x) => x.lv === undefined)) {
    if (working) await new Promise((r) => { const iv = setInterval(() => { if (!working) { clearInterval(iv); r(); } }, 1000); });
    try {
      const blob = await DB.get("audio", t.id);
      if (!blob) continue;
      const res = await Extract.level(blob, () => {});
      if (res.gainDb < 0) { await replaceAudio(t, res.blob); turnedDown++; }
      await saveTrack(t, { lv: res.gainDb, lufs: res.lufs });
    } catch {
      await saveTrack(t, { lv: 0 }); // couldn't measure: leave it alone
    }
  }
  if (turnedDown) toast(`Evened out the volume on ${plural(turnedDown, "song")}`);
}

async function maintainLibrary() {
  await upgradeOldTracks();
  await levelOldTracks();
}

// songs added before the quality update: quietly re-fetch them in HD with exact audio
async function upgradeOldTracks() {
  const old = lib.tracks.filter((t) => !t.q && t.source);
  for (const t of lib.tracks) if (!t.q && !t.source) await saveTrack(t, { q: 1 }); // uploads: nothing to re-fetch
  if (!old.length || !navigator.onLine) return;
  let upgraded = 0;
  for (const t of old) {
    if (working) await new Promise((r) => { const iv = setInterval(() => { if (!working) { clearInterval(iv); r(); } }, 1000); });
    try {
      const res = await Extract.fromLink(t.source, () => {});
      await replaceAudio(t, res.audio);
      if (res.cover) await DB.put("covers", res.cover, t.id);
      if (res.cover) {
        if (coverUrls.has(t.id)) URL.revokeObjectURL(coverUrls.get(t.id));
        coverUrls.set(t.id, URL.createObjectURL(res.cover));
      }
      await saveTrack(t, { q: 2, duration: Math.round(res.duration * 10) / 10, lv: res.gainDb, lufs: res.lufs });
      upgraded++;
    } catch {}
    await wait(1500); // the free TikTok service allows about 1 lookup per second
  }
  if (upgraded) {
    toast(`Upgraded ${plural(upgraded, "song")} to better quality`);
    artShownFor = null;
    render();
    renderPlayer();
  }
}

// ---------------------------------------------------------------- events --
document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const a = el.dataset.action;
  const id = el.dataset.id;
  const plId = el.dataset.pl;
  if (a !== "play-track" && a !== "open-np") e.stopPropagation();

  switch (a) {
    case "go": go(el.dataset.view); break;
    case "play-track": {
      if (e.target.closest('[data-action="track-menu"]')) return;
      if (P.queue[P.idx] === id) { togglePlay(); break; }
      playCtx(ctxs[el.dataset.ctx] || ctxs.main || ctxs.all, id);
      break;
    }
    case "play-all": playCtx(ctxs[el.dataset.ctx || "main"], null, false); break;
    case "shuffle-all": playCtx(ctxs[el.dataset.ctx || "main"], null, true); break;
    case "track-menu": trackMenu(id, plId); break;
    case "toggle-play": togglePlay(); break;
    case "next": next(false); break;
    case "prev": prev(); break;
    case "shuffle": toggleShuffle(); break;
    case "repeat": cycleRepeat(); break;
    case "open-np": if (!e.target.closest("button")) openNP(); break;
    case "close-np": closeNP(); break;
    case "show-queue": queueSheet(); break;
    case "sleep": sleepSheet(); break;
    case "sleep-set": closeSheet(); setSleep(+el.dataset.min); break;
    case "q-jump": P.idx = +el.dataset.i; M.dir = 1; closeSheet(); loadAndPlay(); break;
    case "vinyl": toggleVinyl(); break;
    case "np-menu": if (current()) trackMenu(current().id); break;
    case "like-current": if (current()) await setLike(current().id, !current().liked); break;
    case "close-sheet": closeSheet(null); break;
    case "ask-ok": closeSheet($("#askInput").value.trim() || null); break;
    case "details-ok": {
      const title = $("#dTitle").value.trim(), artist = $("#dArtist").value.trim();
      closeSheet(title ? { title, artist } : null);
      break;
    }
    case "confirm-ok": closeSheet(true); break;
    case "hide-tip": localStorage.setItem("tt-tip-hidden", "1"); render(); break;
    case "sort": sortBy = el.dataset.sort; localStorage.setItem("tt-sort", sortBy); render(); break;
    case "liked-only": likedOnly = !likedOnly; render(); break;
    case "see-all":
      sortBy = el.dataset.sort; localStorage.setItem("tt-sort", sortBy);
      likedOnly = false; search = "";
      go("tracks");
      break;

    case "m-like": closeSheet(); await setLike(id, !byId(id).liked); break;
    case "m-addto": addToMenu(id); break;
    case "m-addto-pl": {
      const pl = plById(plId);
      closeSheet();
      if (pl.track_ids.includes(id)) { toast(`Already in ${pl.name}`, "check"); break; }
      await savePlaylist(pl, { track_ids: [...pl.track_ids, id] });
      toast(`Added to ${pl.name}`, "check");
      break;
    }
    case "m-addto-new": {
      closeSheet();
      await afterSheet();
      const name = await askText("Name your playlist", "My playlist", "Create");
      if (!name) break;
      const pl = { id: newId(), name: name.slice(0, 60), track_ids: [id], created: Date.now() };
      await DB.put("playlists", pl);
      lib.playlists.push(pl);
      toast(`Added to ${pl.name}`, "check");
      render();
      break;
    }
    case "m-next": closeSheet(); playNext(id); break;
    case "m-rename": {
      const t = byId(id);
      closeSheet();
      await afterSheet();
      const d = await askDetails("Edit track", t);
      if (!d) break;
      await saveTrack(t, d);
      render(); renderPlayer(); artFor = null; updateMedia();
      break;
    }
    case "m-share": {
      const t = byId(id);
      closeSheet();
      const blob = await DB.get("audio", id);
      if (!blob) break;
      const ext = blob.type === "audio/mp4" ? "m4a" : blob.type === "audio/mpeg" ? "mp3" : (blob.type.split("/")[1] || "m4a");
      const name = `${t.title.replace(/[\\/:*?"<>|]+/g, "").slice(0, 60) || "TokTracks sound"}.${ext}`;
      const file = new File([blob], name, { type: blob.type || "audio/mp4" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file] }).catch(() => {});
      } else {
        const a2 = document.createElement("a");
        a2.href = audioUrls.get(id);
        a2.download = name;
        a2.click();
      }
      break;
    }
    case "m-open": closeSheet(); window.open(byId(id).source, "_blank"); break;
    case "m-unlist": {
      const pl = plById(plId);
      closeSheet();
      await savePlaylist(pl, { track_ids: pl.track_ids.filter((x) => x !== id) });
      toast("Removed from playlist", "minus");
      break;
    }
    case "m-delete": {
      const t = byId(id);
      closeSheet();
      await afterSheet();
      if (!(await askConfirm("Delete this track?", `“${t.title}” will be removed from this phone and all playlists.`))) break;
      const curId = P.queue[P.idx];
      if (curId === id) { audio.pause(); audio.removeAttribute("src"); }
      await deleteTrack(id);
      P.queue = P.queue.filter((x) => x !== id);
      P.base = P.base.filter((x) => x !== id);
      P.idx = curId === id ? -1 : P.queue.indexOf(curId);
      savePlayer();
      if (curId === id) closeNP();
      render(); renderPlayer();
      toast("Deleted", "trash");
      break;
    }

    case "new-playlist": {
      const name = await askText("Name your playlist", "My playlist", "Create");
      if (!name) break;
      const pl = { id: newId(), name: name.slice(0, 60), track_ids: [], created: Date.now() };
      await DB.put("playlists", pl);
      lib.playlists.push(pl);
      go("playlist", { id: pl.id });
      break;
    }
    case "open-pl": go("playlist", { id: plId }, el.querySelector(".cover")); break;
    case "open-liked": go("liked", {}, el.querySelector(".cover")); break;
    case "pl-menu":
      openSheet(`<div class="sheet-title">${esc(plById(plId).name)}</div>
        <button class="opt" data-action="pl-rename" data-pl="${plId}">${ic("edit")} Rename playlist</button>
        <button class="opt danger" data-action="pl-delete" data-pl="${plId}">${ic("trash")} Delete playlist</button>`);
      break;
    case "pl-rename": {
      const pl = plById(plId);
      closeSheet();
      await afterSheet();
      const name = await askText("Rename playlist", pl.name);
      if (name) await savePlaylist(pl, { name: name.slice(0, 60) });
      break;
    }
    case "pl-delete": {
      const pl = plById(plId);
      closeSheet();
      await afterSheet();
      if (!(await askConfirm("Delete playlist?", `“${pl.name}” will be deleted. Your tracks stay in your library.`))) break;
      await DB.del("playlists", plId);
      lib.playlists = lib.playlists.filter((p) => p.id !== plId);
      go("playlists");
      break;
    }

    case "paste": {
      try {
        const text = await navigator.clipboard.readText();
        $("#linkInput").value = text;
        if (Extract.findUrl(text)) submitLink(text);
        else toast("No link on your clipboard", "chain");
      } catch {
        $("#linkInput").focus();
        toast("Long-press the box and tap Paste");
      }
      break;
    }
    case "submit-link": submitLink($("#linkInput").value); break;
    case "play-job": playList([id, ...lib.tracks.map((t) => t.id).filter((x) => x !== id)], id, "Your Tracks"); break;
  }
});

// keyboard: Enter/Space on role=button elements, Esc closes sheets and Now Playing
document.addEventListener("keydown", (e) => {
  const t = e.target;
  if ((e.key === "Enter" || e.key === " ") && t.matches && t.matches('[role="button"]')) {
    e.preventDefault();
    t.click();
  } else if (e.key === "Escape") {
    if (sheetWrap.classList.contains("open")) closeSheet(null);
    else if (np.classList.contains("open")) closeNP();
  }
});

async function setLike(id, liked) {
  const t = byId(id);
  await saveTrack(t, { liked });
  renderPlayer();
  if (route.view !== "add") render();
  for (const el of [$("#miniLike"), $("#npLike")]) {
    el.classList.remove("pop");
    if (liked && current() && current().id === id) {
      void el.offsetWidth;
      el.classList.add("pop");
      setTimeout(() => el.classList.remove("pop"), 500);
    }
  }
  if (liked && current() && current().id === id) burst(np.classList.contains("open") ? $("#npLike") : miniShown() ? $("#miniLike") : null);
  toast(liked ? "Added to Liked tracks" : "Removed from Liked tracks", liked ? "heartf" : "heart");
}

// ------------------------------------------------------------------ boot --
(async function boot() {
  renderTabs();
  if ("serviceWorker" in navigator && window.isSecureContext) {
    // a new version was installed: switch to it, but never in the middle of a song
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController) return;
      if (audio.paused) location.reload();
      else audio.addEventListener("pause", () => location.reload(), { once: true });
    });
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  try {
    await loadLibrary();
  } catch (e) {
    toast("Couldn't open your library on this phone");
  }
  restorePlayer();
  // Android share sheet -> ?url=… / ?text=…
  const params = new URLSearchParams(location.search);
  const shared = [params.get("url"), params.get("text"), params.get("title")].filter(Boolean).join(" ");
  const intro = $("#intro");
  const introOn = !!intro && getComputedStyle(intro).display !== "none";
  navAnim = !introOn;
  if (shared) {
    history.replaceState({}, "", location.pathname);
    route = { view: "add" };
    render();
    submitLink(shared);
  } else {
    render();
  }
  renderPlayer();
  renderProgress();
  if (introOn) {
    const done = () => {
      if (intro.classList.contains("out")) return;
      intro.classList.add("out");
      setTimeout(() => intro.remove(), 460);
      const v = $("#view"); // now let the page rise in
      v.classList.remove("enter");
      void v.offsetWidth;
      v.classList.add("enter");
      if (route.view === "home") document.querySelectorAll(".stat b[data-n]").forEach((el, i) => countUp(el, 300 + i * 90));
    };
    intro.addEventListener("pointerdown", done);
    setTimeout(done, Math.max(0, 1150 - performance.now()));
  } else if (intro) intro.remove();
  setTimeout(maintainLibrary, 3000);
})();
