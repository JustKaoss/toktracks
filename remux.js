/* Copies the AAC sound out of an MP4/MOV video into an .m4a file, byte for byte.
   No re-encoding, so it sounds exactly like the TikTok. Returns null if it can't. */
"use strict";
const Remux = (() => {
  const CONTAINERS = new Set(["moov", "trak", "mdia", "minf", "stbl", "dinf", "edts", "udta"]);
  const str4 = (dv, p) => String.fromCharCode(dv.getUint8(p), dv.getUint8(p + 1), dv.getUint8(p + 2), dv.getUint8(p + 3));

  function boxes(dv, start, end) {
    const out = [];
    let p = start;
    while (p + 8 <= end) {
      let size = dv.getUint32(p);
      const type = str4(dv, p + 4);
      let hdr = 8;
      if (size === 1) { size = Number(dv.getBigUint64(p + 8)); hdr = 16; }
      else if (size === 0) size = end - p;
      if (size < hdr || p + size > end) break;
      out.push({ type, start: p, end: p + size, data: p + hdr });
      p += size;
    }
    return out;
  }
  const child = (dv, box, type) => boxes(dv, box.data, box.end).find((b) => b.type === type);
  const path = (dv, box, ...types) => types.reduce((b, t) => (b ? child(dv, b, t) : null), box);

  // ---- tiny box writer ----
  function box(type, ...parts) {
    const len = 8 + parts.reduce((a, p) => a + p.length, 0);
    const out = new Uint8Array(len);
    const dv = new DataView(out.buffer);
    dv.setUint32(0, len);
    for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    let o = 8;
    for (const p of parts) { out.set(p, o); o += p.length; }
    return out;
  }
  function bytes(spec) { // [["u32", v], ["u16", v], ["u8", v], ["str", "abcd"], ["zero", n]]
    const len = spec.reduce((a, [t, v]) => a + ({ u32: 4, u16: 2, u8: 1, str: 4 }[t] || (t === "zero" ? v : 0)), 0);
    const out = new Uint8Array(len);
    const dv = new DataView(out.buffer);
    let o = 0;
    for (const [t, v] of spec) {
      if (t === "u32") { dv.setUint32(o, v >>> 0); o += 4; }
      else if (t === "u16") { dv.setUint16(o, v); o += 2; }
      else if (t === "u8") { dv.setUint8(o, v); o += 1; }
      else if (t === "str") { for (let i = 0; i < 4; i++) out[o + i] = v.charCodeAt(i); o += 4; }
      else if (t === "zero") o += v;
    }
    return out;
  }
  const MATRIX = bytes([["u32", 0x10000], ["zero", 12], ["u32", 0x10000], ["zero", 12], ["u32", 0x40000000]]);

  function toM4a(buffer) {
    try {
      const dv = new DataView(buffer);
      const src = new Uint8Array(buffer);
      const moov = boxes(dv, 0, buffer.byteLength).find((b) => b.type === "moov");
      if (!moov) return null;
      const trak = boxes(dv, moov.data, moov.end).filter((b) => b.type === "trak").find((t) => {
        const hdlr = path(dv, t, "mdia", "hdlr");
        return hdlr && str4(dv, hdlr.data + 8) === "soun";
      });
      if (!trak) return null;
      const mdhd = path(dv, trak, "mdia", "mdhd");
      const stbl = path(dv, trak, "mdia", "minf", "stbl");
      if (!mdhd || !stbl) return null;
      const v1 = dv.getUint8(mdhd.data) === 1;
      const timescale = dv.getUint32(mdhd.data + (v1 ? 20 : 12));
      const duration = v1 ? Number(dv.getBigUint64(mdhd.data + 24)) : dv.getUint32(mdhd.data + 16);

      const get = (t) => child(dv, stbl, t);
      const stsd = get("stsd"), stts = get("stts"), stsc = get("stsc"), stsz = get("stsz");
      const stco = get("stco"), co64 = get("co64");
      if (!stsd || !stts || !stsc || !stsz || !(stco || co64)) return null;

      // sample description: must be AAC; rebuild a clean ISO 'mp4a' entry around its esds
      const entry = stsd.data + 8;
      if (str4(dv, entry + 4) !== "mp4a") return null;
      const entryEnd = entry + dv.getUint32(entry);
      let esds = null;
      for (let p = entry + 8; p + 8 <= entryEnd; p++) {
        if (str4(dv, p + 4) === "esds") {
          const size = dv.getUint32(p);
          if (size >= 12 && p + size <= entryEnd) { esds = src.slice(p, p + size); break; }
        }
      }
      if (!esds) return null;
      let channels = dv.getUint16(entry + 24);
      if (channels < 1 || channels > 8) channels = 2;
      const rate = timescale <= 0xffff ? timescale : 44100;
      const mp4a = box("mp4a", bytes([["zero", 6], ["u16", 1], ["zero", 8], ["u16", channels], ["u16", 16],
        ["zero", 4], ["u16", rate], ["u16", 0]]), esds);

      // where every sample lives in the source file
      const fixed = dv.getUint32(stsz.data + 4);
      const count = dv.getUint32(stsz.data + 8);
      if (!count) return null;
      const sizes = new Uint32Array(count);
      for (let i = 0; i < count; i++) sizes[i] = fixed || dv.getUint32(stsz.data + 12 + i * 4);
      const nChunks = dv.getUint32((stco || co64).data + 4);
      const chunkOff = (i) => (stco ? dv.getUint32(stco.data + 8 + i * 4) : Number(dv.getBigUint64(co64.data + 8 + i * 8)));
      const nStsc = dv.getUint32(stsc.data + 4);
      const stscAt = (i) => [dv.getUint32(stsc.data + 8 + i * 12), dv.getUint32(stsc.data + 12 + i * 12)];
      const offsets = new Float64Array(count);
      let s = 0;
      for (let e = 0; e < nStsc && s < count; e++) {
        const [first, perChunk] = stscAt(e);
        const last = e + 1 < nStsc ? stscAt(e + 1)[0] - 1 : nChunks;
        for (let c = first; c <= last && s < count; c++) {
          let off = chunkOff(c - 1);
          for (let k = 0; k < perChunk && s < count; k++) { offsets[s] = off; off += sizes[s]; s++; }
        }
      }
      if (s !== count) return null;
      let total = 0;
      for (let i = 0; i < count; i++) {
        if (offsets[i] + sizes[i] > buffer.byteLength) return null;
        total += sizes[i];
      }

      // build the new file: ftyp + moov (audio only) + mdat
      const ftyp = box("ftyp", bytes([["str", "M4A "], ["u32", 0x200], ["str", "M4A "], ["str", "isom"], ["str", "iso2"], ["str", "mp41"]]));
      const build = (mdatOffset) => box("moov",
        box("mvhd", bytes([["u32", 0], ["u32", 0], ["u32", 0], ["u32", timescale], ["u32", duration],
          ["u32", 0x10000], ["u16", 0x100], ["zero", 10]]), MATRIX, bytes([["zero", 24], ["u32", 2]])),
        box("trak",
          box("tkhd", bytes([["u32", 7], ["u32", 0], ["u32", 0], ["u32", 1], ["zero", 4], ["u32", duration],
            ["zero", 8], ["u16", 0], ["u16", 0], ["u16", 0x100], ["u16", 0]]), MATRIX, bytes([["u32", 0], ["u32", 0]])),
          box("mdia",
            box("mdhd", bytes([["u32", 0], ["u32", 0], ["u32", 0], ["u32", timescale], ["u32", duration], ["u16", 0x55c4], ["u16", 0]])),
            box("hdlr", bytes([["u32", 0], ["u32", 0], ["str", "soun"], ["zero", 12]]), new TextEncoder().encode("SoundHandler\0")),
            box("minf",
              box("smhd", bytes([["u32", 0], ["u16", 0], ["u16", 0]])),
              box("dinf", box("dref", bytes([["u32", 0], ["u32", 1]]), box("url ", bytes([["u32", 1]])))),
              box("stbl",
                box("stsd", bytes([["u32", 0], ["u32", 1]]), mp4a),
                src.slice(stts.start, stts.end),
                box("stsc", bytes([["u32", 0], ["u32", 1], ["u32", 1], ["u32", count], ["u32", 1]])),
                src.slice(stsz.start, stsz.end),
                box("stco", bytes([["u32", 0], ["u32", 1], ["u32", mdatOffset]])))))));
      const moovSize = build(0).length;
      const newMoov = build(ftyp.length + moovSize + 8);
      const out = new Uint8Array(ftyp.length + moovSize + 8 + total);
      out.set(ftyp, 0);
      out.set(newMoov, ftyp.length);
      const odv = new DataView(out.buffer);
      let o = ftyp.length + moovSize;
      odv.setUint32(o, 8 + total);
      out.set([0x6d, 0x64, 0x61, 0x74], o + 4); // "mdat"
      o += 8;
      for (let i = 0; i < count; i++) {
        out.set(src.subarray(offsets[i], offsets[i] + sizes[i]), o);
        o += sizes[i];
      }
      return { bytes: out, duration: duration / timescale };
    } catch {
      return null;
    }
  }

  return { toM4a };
})();
if (typeof module !== "undefined") module.exports = Remux;
