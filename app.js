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
  library: ["s", '<path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'],
  playlists: ["s", '<path d="M21 15V6M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 12H3M16 6H3M12 18H3"/>'],
  add: ["s", '<circle cx="12" cy="12" r="9.5"/><path d="M12 8v8M8 12h8"/>'],
  search: ["s", '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'],
  back: ["s", '<path d="m15 18-6-6 6-6"/>'],
  down: ["s", '<path d="m6 9 6 6 6-6"/>'],
  trash: ["s", '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>'],
  link: ["s", '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'],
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
};
const ic = (n, extra = "") => {
  const [k, d] = ICONS[n];
  return `<svg class="ic ${k} ${extra}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
};

// --------------------------------------------------------------- helpers --
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const totalTime = (sec) => (sec < 60 ? `${Math.round(sec)} sec` : `${Math.round(sec / 60)} min`);
const hue = (id) => [...String(id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const isStandalone = () => window.navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

// object URLs for the audio + covers stored in IndexedDB
const audioUrls = new Map();
const coverUrls = new Map();
const coverUrl = (t) => (t ? coverUrls.get(t.id) || null : null);

function coverHTML(t, size = "") {
  const url = coverUrl(t);
  return `<div class="cover ${size}" style="--h:${hue(t ? t.id : "x")}">${url ? `<img src="${url}" alt="" loading="lazy">` : ic("note")}</div>`;
}

let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

// ----------------------------------------------------------------- state --
let lib = { tracks: [], playlists: [] };
let route = { view: "library" };
let search = "";
let listCtx = { ids: [], name: "Your Tracks" };
let jobs = [];

const byId = (id) => lib.tracks.find((t) => t.id === id);
const plById = (id) => lib.playlists.find((p) => p.id === id);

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
  lib.tracks = lib.tracks.filter((t) => t.id !== id);
}

// ---------------------------------------------------------------- player --
const audio = $("#audio");
const P = { queue: [], base: [], idx: -1, shuffle: false, repeat: "off", ctx: "Your Tracks" };
const current = () => byId(P.queue[P.idx]);

function savePlayer() {
  localStorage.setItem("tt-player", JSON.stringify({ ...P, time: audio.currentTime || 0 }));
}
function restorePlayer() {
  try {
    const s = JSON.parse(localStorage.getItem("tt-player") || "null");
    if (!s) return;
    Object.assign(P, s);
    P.queue = P.queue.filter(byId);
    P.base = P.base.filter(byId);
    if (P.idx >= P.queue.length) P.idx = P.queue.length - 1;
    const t = current();
    if (t && audioUrls.has(t.id)) {
      audio.src = audioUrls.get(t.id);
      const time = s.time || 0;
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

function loadAndPlay(autoplay = true) {
  const t = current();
  if (!t) return;
  audio.src = audioUrls.get(t.id) || "";
  if (autoplay) audio.play().catch(() => {});
  updateMedia();
  renderPlayer();
  refreshRows();
  savePlayer();
}

function togglePlay() {
  if (!current()) {
    const ids = listCtx.ids.length ? listCtx.ids : lib.tracks.map((t) => t.id);
    return playList(ids, null, listCtx.name);
  }
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
}

function next(auto = false) {
  if (!P.queue.length) return;
  if (auto && P.repeat === "one") {
    audio.currentTime = 0;
    audio.play();
    return;
  }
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
  toast(P.shuffle ? "Shuffle on" : "Shuffle off");
  renderPlayer();
  savePlayer();
}

function cycleRepeat() {
  P.repeat = { off: "all", all: "one", one: "off" }[P.repeat];
  toast({ off: "Repeat off", all: "Repeat all", one: "Repeat this track" }[P.repeat]);
  renderPlayer();
  savePlayer();
}

function playNext(id) {
  if (!current()) return playList([id], id, "Your Tracks");
  P.queue.splice(P.idx + 1, 0, id);
  if (!P.base.includes(id)) P.base.push(id);
  savePlayer();
  toast("Playing next");
}

audio.addEventListener("ended", () => next(true));
audio.addEventListener("play", () => { renderPlayer(); refreshRows(); });
audio.addEventListener("pause", () => { renderPlayer(); refreshRows(); savePlayer(); });
audio.addEventListener("timeupdate", renderProgress);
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
let lastColorFor = null;
function renderPlayer() {
  const t = current();
  $("#mini").classList.toggle("hidden", !t);
  const playing = !audio.paused;
  $("#miniPlay").innerHTML = ic(playing ? "pause" : "play");
  $("#btnPlay").innerHTML = ic(playing ? "pause" : "play");
  $("#btnShuffle").classList.toggle("on", P.shuffle);
  $("#btnRepeat").classList.toggle("on", P.repeat !== "off");
  $("#btnRepeat").innerHTML = ic("repeat") + (P.repeat === "one" ? '<span class="badge">1</span>' : "");
  $("#btnQueue").innerHTML = `${ic("queue")} Up next · ${Math.max(0, P.queue.length - P.idx - 1)}`;
  if (!t) return;
  $("#miniCover").outerHTML = coverHTML(t, "sm").replace('class="cover sm"', 'class="cover sm" id="miniCover"');
  $("#miniTitle").textContent = t.title;
  $("#miniArtist").textContent = t.artist;
  $("#npTitle").textContent = t.title;
  $("#npArtist").textContent = t.artist;
  $("#npCtx").textContent = P.ctx;
  $("#npCover").innerHTML = coverHTML(t);
  for (const el of [$("#miniLike"), $("#npLike")]) {
    el.innerHTML = ic(t.liked ? "heartf" : "heart");
    el.classList.toggle("liked", !!t.liked);
  }
  if (lastColorFor !== t.id) {
    lastColorFor = t.id;
    tintFromCover(t);
  }
  document.title = playing ? `${t.title} · TokTracks` : "TokTracks";
}

let seeking = false;
function renderProgress() {
  const d = audio.duration || current()?.duration || 0;
  const c = audio.currentTime || 0;
  const pct = d && isFinite(d) ? (c / d) * 100 : 0;
  $("#miniBar").style.width = pct + "%";
  if (!seeking) {
    $("#seek").value = Math.round(pct * 10);
    $("#seek").style.setProperty("--p", pct + "%");
    $("#tCur").textContent = fmt(c);
  }
  $("#tDur").textContent = fmt(d);
  if ("mediaSession" in navigator && d && isFinite(d)) {
    try { navigator.mediaSession.setPositionState({ duration: d, position: Math.min(c, d), playbackRate: 1 }); } catch {}
  }
}
const seek = $("#seek");
seek.addEventListener("input", () => {
  seeking = true;
  seek.style.setProperty("--p", seek.value / 10 + "%");
  $("#tCur").textContent = fmt((seek.value / 1000) * (audio.duration || 0));
});
seek.addEventListener("change", () => {
  if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
  seeking = false;
});

function tintFromCover(t) {
  const apply = (c) => {
    $("#npBg").style.background = `linear-gradient(180deg, ${c} 0%, #0c0c10 88%)`;
    $("#mini").style.background = `color-mix(in srgb, ${c} 70%, #1a1a20)`;
  };
  apply(`hsl(${hue(t.id)} 45% 30%)`);
  const url = coverUrl(t);
  if (!url) return;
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
      apply(`rgb(${Math.round(R * 0.62)}, ${Math.round(G * 0.62)}, ${Math.round(B * 0.62)})`);
    } catch {}
  };
  img.src = url;
}

function refreshRows() {
  const cur = P.queue[P.idx];
  document.querySelectorAll(".row[data-id]").forEach((row) => {
    const on = row.dataset.id === cur;
    row.classList.toggle("playing", on);
    row.classList.toggle("playing-now", on && !audio.paused);
    const eq = row.querySelector(".eq");
    if (eq) eq.classList.toggle("hidden", !on);
  });
}

// ----------------------------------------------------------- now playing --
const np = $("#np");
function openNP() { np.classList.add("open"); np.setAttribute("aria-hidden", "false"); }
function closeNP() { np.classList.remove("open"); np.setAttribute("aria-hidden", "true"); np.style.transform = ""; }
(() => {
  let y0 = null, dy = 0;
  np.addEventListener("touchstart", (e) => {
    if (e.target.closest("#seek")) return;
    y0 = e.touches[0].clientY; dy = 0;
    np.style.transition = "none";
  }, { passive: true });
  np.addEventListener("touchmove", (e) => {
    if (y0 === null) return;
    dy = Math.max(0, e.touches[0].clientY - y0);
    np.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  np.addEventListener("touchend", () => {
    if (y0 === null) return;
    np.style.transition = "";
    if (dy > 120) closeNP(); else np.style.transform = "";
    y0 = null;
  });
})();

// ---------------------------------------------------------------- sheets --
const sheetWrap = $("#sheetWrap");
let sheetResolve = null;
function openSheet(html) {
  $("#sheet").innerHTML = html;
  sheetWrap.classList.add("open");
}
function closeSheet(value = null) {
  sheetWrap.classList.remove("open");
  if (sheetResolve) { const r = sheetResolve; sheetResolve = null; r(value); }
}
const afterSheet = () => wait(320);
function askText(title, value = "", ok = "Save") {
  openSheet(`<div class="sheet-title">${esc(title)}</div>
    <div class="pad"><input class="field" id="askInput" value="${esc(value)}" maxlength="80" enterkeyhint="done">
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
      <label class="lbl">Song name</label>
      <input class="field" id="dTitle" value="${esc(t.title)}" maxlength="80" placeholder="Song name">
      <label class="lbl">Artist</label>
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
  openSheet(`<div class="sheet-head">${coverHTML(t, "sm")}<div class="meta"><div class="t"><span>${esc(t.title)}</span></div><div class="s">${esc(t.artist)}</div></div></div>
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
    return `<button class="opt" data-action="m-addto-pl" data-id="${id}" data-pl="${p.id}">${ic(has ? "check" : "playlists")} ${esc(p.name)}<span style="margin-left:auto;color:var(--muted);font-size:13px">${p.track_ids.length}</span></button>`;
  }).join("");
  openSheet(`<div class="sheet-title">Add to playlist</div>
    <button class="opt" data-action="m-addto-new" data-id="${id}">${ic("plus")} New playlist</button>${rows}`);
}

function queueSheet() {
  const up = P.queue.slice(P.idx + 1).map(byId).filter(Boolean);
  const t = current();
  openSheet(`<div class="sheet-title">Now playing</div>
    ${t ? `<div class="pad"><div class="row">${coverHTML(t, "sm")}<div class="meta"><div class="t" style="color:var(--accent)"><span>${esc(t.title)}</span></div><div class="s">${esc(t.artist)}</div></div></div></div>` : ""}
    <div class="sheet-title" style="padding-top:12px">Up next</div>
    <div class="pad list">${up.length ? up.map((u, i) => `<div class="row" data-action="q-jump" data-i="${P.idx + 1 + i}">${coverHTML(u, "sm")}<div class="meta"><div class="t"><span>${esc(u.title)}</span></div><div class="s">${esc(u.artist)}</div></div></div>`).join("") : '<p class="msg" style="padding:0 4px 8px">Nothing after this one.</p>'}</div>`);
}

// ------------------------------------------------------------ rendering --
function trackRow(t, plId) {
  const playing = P.queue[P.idx] === t.id;
  return `<div class="row ${playing ? "playing" : ""} ${playing && !audio.paused ? "playing-now" : ""}" data-action="play-track" data-id="${t.id}">
    ${coverHTML(t)}
    <div class="meta">
      <div class="t"><span class="eq ${playing ? "" : "hidden"}"><i></i><i></i><i></i></span><span>${esc(t.title)}</span></div>
      <div class="s">${t.liked ? ic("heartf", "like-dot") : ""}${esc(t.artist)} · ${fmt(t.duration)}</div>
    </div>
    <button class="icon" data-action="track-menu" data-id="${t.id}" ${plId ? `data-pl="${plId}"` : ""} aria-label="More">${ic("more")}</button>
  </div>`;
}

function homeTip() {
  if (!isIOS || isStandalone() || localStorage.getItem("tt-tip-hidden")) return "";
  return `<div class="tip">
    <div><b>Add TokTracks to your Home Screen first.</b> Tap <b>Share</b> ${ic("share", "inline")} then <b>Add to Home Screen</b>, and open it from there.
    Songs you add here in Safari stay in Safari and won't show up in the Home Screen app.</div>
    <button class="icon" data-action="hide-tip" aria-label="Dismiss">${ic("x")}</button></div>`;
}

function renderLibrary() {
  const q = search.trim().toLowerCase();
  const tracks = lib.tracks.filter((t) => !q || `${t.title} ${t.artist} ${t.description || ""}`.toLowerCase().includes(q));
  listCtx = { ids: tracks.map((t) => t.id), name: "Your Tracks" };
  const total = lib.tracks.reduce((a, t) => a + (t.duration || 0), 0);
  return `${homeTip()}<div class="h1">Your Tracks</div>
    <div class="sub">${plural(lib.tracks.length, "track")}${total ? ` · ${totalTime(total)}` : ""}</div>
    ${lib.tracks.length ? `
      <label class="search">${ic("search")}<input id="searchInput" type="search" placeholder="Search your tracks" value="${esc(search)}"></label>
      <div class="actions">
        <button class="btn primary grow" data-action="play-all">${ic("play")} Play</button>
        <button class="btn grow" data-action="shuffle-all">${ic("shuffle")} Shuffle</button>
      </div>
      <div class="list">${tracks.map((t) => trackRow(t)).join("") || '<p class="sub">No matches.</p>'}</div>`
      : `<div class="empty"><div class="big">${ic("note")}</div><h3>No tracks yet</h3>
         <p>Copy a TikTok link, paste it in Add, and the sound lands here.</p>
         <button class="btn primary" data-action="go" data-view="add">${ic("plus")} Add a TikTok</button></div>`}`;
}

function mosaic(ids) {
  const covers = ids.map(byId).filter((t) => t && coverUrl(t)).slice(0, 4);
  if (covers.length >= 4) return `<div class="cover mosaic">${covers.map((t) => `<img src="${coverUrl(t)}" alt="">`).join("")}</div>`;
  if (covers.length) return coverHTML(covers[0]);
  return `<div class="cover" style="--h:${hue(ids.join() || "p")}">${ic("playlists")}</div>`;
}

function renderPlaylists() {
  const liked = lib.tracks.filter((t) => t.liked);
  return `<div class="h1">Playlists</div><div class="sub">${plural(lib.playlists.length, "playlist")}</div>
    <div class="list">
      <div class="row newrow" data-action="new-playlist"><div class="cover">${ic("plus")}</div><div class="meta"><div class="t">New playlist</div></div></div>
      <div class="row" data-action="open-liked"><div class="cover liked-cover">${ic("heartf")}</div><div class="meta"><div class="t">Liked tracks</div><div class="s">${plural(liked.length, "track")}</div></div></div>
      ${lib.playlists.map((p) => `<div class="row" data-action="open-pl" data-pl="${p.id}">${mosaic(p.track_ids)}<div class="meta"><div class="t"><span>${esc(p.name)}</span></div><div class="s">Playlist · ${plural(p.track_ids.length, "track")}</div></div></div>`).join("")}
    </div>`;
}

function renderPlaylist() {
  const isLiked = route.view === "liked";
  const pl = isLiked ? null : plById(route.id);
  if (!isLiked && !pl) { route = { view: "playlists" }; return renderPlaylists(); }
  const tracks = isLiked ? lib.tracks.filter((t) => t.liked) : pl.track_ids.map(byId).filter(Boolean);
  const name = isLiked ? "Liked tracks" : pl.name;
  listCtx = { ids: tracks.map((t) => t.id), name };
  const total = tracks.reduce((a, t) => a + (t.duration || 0), 0);
  const cover = isLiked ? `<div class="cover xl liked-cover">${ic("heartf")}</div>` : mosaic(pl.track_ids).replace('class="cover', 'class="cover xl');
  return `<div class="topbar"><button class="icon" data-action="go" data-view="playlists" aria-label="Back">${ic("back")}</button>
      <span style="flex:1"></span>${isLiked ? "" : `<button class="icon" data-action="pl-menu" data-pl="${pl.id}" aria-label="Playlist options">${ic("more")}</button>`}</div>
    <div class="pl-head">${cover}<h2>${esc(name)}</h2><div class="sub">${plural(tracks.length, "track")}${total ? ` · ${totalTime(total)}` : ""}</div></div>
    ${tracks.length ? `<div class="actions">
        <button class="btn primary grow" data-action="play-all">${ic("play")} Play</button>
        <button class="btn grow" data-action="shuffle-all">${ic("shuffle")} Shuffle</button></div>
      <div class="list">${tracks.map((t) => trackRow(t, isLiked ? null : pl.id)).join("")}</div>`
      : `<div class="empty"><p>${isLiked ? "Tap the heart on any track to save it here." : "Open the ⋯ menu on any track and choose “Add to playlist”."}</p>
         <button class="btn" data-action="go" data-view="library">Go to Your Tracks</button></div>`}`;
}

function jobRow(j) {
  let icon = '<div class="spin"></div>', status = esc(j.text || "Waiting…");
  if (j.status === "done") { icon = `<span style="color:var(--ok)">${ic("check")}</span>`; status = `<span class="ok">${esc(j.text || "Added to Your Tracks")}</span>`; }
  else if (j.status === "error") { icon = `<span style="color:#ff6b6b">${ic("x")}</span>`; status = `<span class="err">${esc(j.error)}</span>`; }
  return `<div class="row" ${j.status === "done" && j.track_id ? `data-action="play-job" data-id="${j.track_id}"` : ""}>
    <div class="cover sm" style="background:var(--surface2)">${icon}</div>
    <div class="meta"><div class="t"><span>${esc(j.title || j.label)}</span></div><div class="s status">${status}</div></div></div>`;
}

function renderAdd() {
  return `${homeTip()}<div class="h1">Add sounds</div><div class="sub">Turn any TikTok into a track.</div>
    <div class="card">
      <h3>Paste a TikTok link</h3>
      <p>In TikTok tap <b>Share → Copy link</b>, then paste it here.</p>
      <div class="linkbox">
        <input id="linkInput" type="url" inputmode="url" placeholder="https://www.tiktok.com/…" autocomplete="off" autocapitalize="off" enterkeyhint="go">
        <button class="btn" data-action="paste">Paste</button>
      </div>
      <button class="btn primary" data-action="submit-link">${ic("plus")} Get the audio</button>
    </div>
    <div class="card">
      <label class="upload">
        <input id="fileInput" type="file" accept="video/*,audio/*" multiple hidden>
        <div class="cover sm">${ic("upload")}</div>
        <div class="meta"><div class="t">Use a saved video</div><div class="s">If a link doesn't work: in TikTok tap <b>Share → Save video</b>, then pick it here.</div></div>
      </label>
    </div>
    ${jobs.length ? `<div class="card jobs"><h3 style="margin-bottom:6px">Recent</h3><div class="list">${jobs.map(jobRow).join("")}</div></div>` : ""}
    <div class="card">
      <details class="help">
        <summary>Where are my songs stored?</summary>
        <p style="margin:8px 0 0">Right here on this phone, so they play offline anywhere. Links are looked up with a free TikTok service (tikwm.com) and nothing else leaves your phone.
        Deleting the TokTracks icon from your Home Screen deletes its songs too.</p>
      </details>
      <details class="help" style="margin-top:6px">
        <summary>Put TokTracks on your home screen</summary>
        <ol>
          <li><b>iPhone:</b> in Safari tap <b>Share → Add to Home Screen</b>. Add your songs from the Home Screen app.</li>
          <li><b>Android:</b> in Chrome tap <b>⋮ → Add to Home screen</b> (or Install app).</li>
        </ol>
      </details>
      <div class="s" style="color:var(--muted);font-size:12.5px;margin-top:10px"><span id="usage"></span></div>
    </div>`;
}

function render() {
  const v = route.view;
  const html = v === "library" ? renderLibrary()
    : v === "playlists" ? renderPlaylists()
    : v === "playlist" || v === "liked" ? renderPlaylist()
    : renderAdd();
  // keep what you're typing when the screen refreshes
  const focused = document.activeElement && document.activeElement.id;
  const keep = {};
  for (const id of ["searchInput", "linkInput"]) {
    const el = $("#" + id);
    if (el) keep[id] = [el.value, el.selectionStart, el.selectionEnd];
  }
  $("#view").innerHTML = html;
  for (const [id, [val, a, b]] of Object.entries(keep)) {
    const el = $("#" + id);
    if (!el) continue;
    el.value = val;
    if (focused === id) { el.focus(); try { el.setSelectionRange(a, b); } catch {} }
  }
  const tab = v === "playlist" || v === "liked" ? "playlists" : v;
  document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.view === tab));
  if ($("#usage") && navigator.storage && navigator.storage.estimate) {
    navigator.storage.estimate().then((e) => {
      const el = $("#usage");
      if (el && e.usage) el.textContent = `${plural(lib.tracks.length, "song")} · ${(e.usage / 1048576).toFixed(1)} MB on this phone`;
    });
  }
  bindView();
}

function renderTabs() {
  const labels = { library: ["library", "Home"], playlists: ["playlists", "Playlists"], add: ["add", "Add"] };
  document.querySelectorAll(".tabs button").forEach((b) => {
    const [icon, label] = labels[b.dataset.view];
    b.innerHTML = `${ic(icon)}<span>${label}</span>`;
  });
  $("#npDown").innerHTML = ic("down");
  $("#npMore").innerHTML = ic("more");
  $("#btnShuffle").innerHTML = ic("shuffle");
  $("#btnPrev").innerHTML = ic("prev");
  $("#btnNext").innerHTML = ic("next");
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

function go(view, extra = {}) {
  route = { view, ...extra };
  render();
  window.scrollTo(0, 0);
}

// ------------------------------------------------------------------ add --
let working = false;

function submitLink(text) {
  text = (text || "").trim();
  const url = Extract.findUrl(text);
  if (!url) return toast("Paste a TikTok link first");
  const m = url.match(/\/video\/(\d+)/);
  if (m && lib.tracks.some((t) => t.source_id === m[1])) return toast("Already in your library");
  addJob({ url, label: url });
  const input = $("#linkInput");
  if (input) input.value = "";
}

function addJob(job) {
  job.id = newId();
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
        lv: res.gainDb, lufs: res.lufs,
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
      job.text = "Added to Your Tracks";
      job.track_id = t.id;
      job.file = null;
      toast(`Added: ${t.title}`);
      if (job.askName) {
        render();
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
      playList(listCtx.ids, id, listCtx.name);
      break;
    }
    case "play-all": playList(listCtx.ids, null, listCtx.name, false); break;
    case "shuffle-all": playList(listCtx.ids, null, listCtx.name, true); break;
    case "track-menu": trackMenu(id, plId); break;
    case "toggle-play": togglePlay(); break;
    case "next": next(false); break;
    case "prev": prev(); break;
    case "shuffle": toggleShuffle(); break;
    case "repeat": cycleRepeat(); break;
    case "open-np": if (!e.target.closest("button")) openNP(); break;
    case "close-np": closeNP(); break;
    case "show-queue": queueSheet(); break;
    case "q-jump": P.idx = +el.dataset.i; closeSheet(); loadAndPlay(); break;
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

    case "m-like": closeSheet(); await setLike(id, !byId(id).liked); break;
    case "m-addto": addToMenu(id); break;
    case "m-addto-pl": {
      const pl = plById(plId);
      closeSheet();
      if (pl.track_ids.includes(id)) { toast(`Already in ${pl.name}`); break; }
      await savePlaylist(pl, { track_ids: [...pl.track_ids, id] });
      toast(`Added to ${pl.name}`);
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
      toast(`Added to ${pl.name}`);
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
      toast("Removed from playlist");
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
      render(); renderPlayer();
      toast("Deleted");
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
    case "open-pl": go("playlist", { id: plId }); break;
    case "open-liked": go("liked"); break;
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
        else toast("No link on your clipboard");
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

async function setLike(id, liked) {
  const t = byId(id);
  await saveTrack(t, { liked });
  renderPlayer();
  if (route.view !== "add") render();
  toast(liked ? "Added to Liked tracks" : "Removed from Liked tracks");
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
  setTimeout(maintainLibrary, 3000);
})();
