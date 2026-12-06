/* Tiny IndexedDB wrapper: everything TokTracks keeps lives on this phone. */
"use strict";
const DB = (() => {
  let dbp = null;
  const p = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const done = (t) => new Promise((res, rej) => { t.oncomplete = () => res(); t.onerror = t.onabort = () => rej(t.error); });

  function open() {
    if (!dbp) {
      dbp = new Promise((res, rej) => {
        const r = indexedDB.open("toktracks", 1);
        r.onupgradeneeded = () => {
          const db = r.result;
          db.createObjectStore("tracks", { keyPath: "id" });
          db.createObjectStore("playlists", { keyPath: "id" });
          db.createObjectStore("audio");  // key: track id -> Blob
          db.createObjectStore("covers"); // key: track id -> Blob
        };
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    }
    return dbp;
  }

  return {
    async all(store) {
      const db = await open();
      return p(db.transaction(store).objectStore(store).getAll());
    },
    async get(store, key) {
      const db = await open();
      return p(db.transaction(store).objectStore(store).get(key));
    },
    async allWithKeys(store) {
      const db = await open();
      const s = db.transaction(store).objectStore(store);
      const [keys, vals] = await Promise.all([p(s.getAllKeys()), p(s.getAll())]);
      return keys.map((k, i) => [k, vals[i]]);
    },
    async put(store, value, key) {
      const db = await open();
      const t = db.transaction(store, "readwrite");
      if (key === undefined) t.objectStore(store).put(value);
      else t.objectStore(store).put(value, key);
      return done(t);
    },
    async del(store, key) {
      const db = await open();
      const t = db.transaction(store, "readwrite");
      t.objectStore(store).delete(key);
      return done(t);
    },
  };
})();
