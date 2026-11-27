// PRAVAH offline mock of the Figma Plugin API surface the kit uses, plus layout checks. Written new for this build.
// Usage: node deck/tools/mock.js < composed_slide.js   (env METRICS=path/to/metrics.json; DUMP=1 prints every text)
const fs = require("fs");
let MET = null; try { MET = JSON.parse(fs.readFileSync(process.env.METRICS || "", "utf8")); } catch (e) { MET = null; }
const SCALE = { "Noto Sans|Display Bold": 1.04, "Noto Sans|Display ExtraBold": 1.07, "Noto Sans|Display Condensed ExtraBold": 0.80, "Noto Sans|Regular": 1.0,
  "Noto Sans|SemiBold": 1.02, "Noto Sans|Bold": 1.04, "Noto Sans|SemiCondensed": 0.90, "Noto Sans|SemiCondensed SemiBold": 0.92, "Noto Sans|SemiCondensed Bold": 0.94,
  "Noto Sans|Condensed Bold": 0.85 };
const FALLBACK = !MET;
function em(ch, fam) {
  if (MET && MET[fam] && MET[fam][ch] !== undefined) return MET[fam][ch];
  if (fam.startsWith("IBM Plex Mono")) return 0.6;
  let b = ch === " " ? 0.26 : /[MW@%]/.test(ch) ? 0.86 : /[A-Z₹]/.test(ch) ? 0.66 : /[0-9]/.test(ch) ? 0.572 : /[a-z]/.test(ch) ? 0.54 : 0.34;
  return b * (SCALE[fam] || 1) * 1.04;
}
function measure(s, fams, size, ls) { let w = 0; const a = Array.from(s); for (let i = 0; i < a.length; i++) w += em(a[i], fams[i] || fams[fams.length - 1]) * size + (ls || 0) * size / 100; return w; }
let idc = 0; const issues = []; const W_GLOBAL = [];
class Node {
  constructor(type) { this.id = "m" + (++idc); this.type = type; this.x = 0; this.y = 0; this.width = 100; this.height = 100; this.children = []; this.parent = null; this.name = type;
    this.fills = []; this.strokes = []; }
  appendChild(n) { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); n.parent = this; this.children.push(n); }
  resize(w, h) { if (!(w > 0) || !(h > 0)) throw new Error("resize(" + w + "," + h + ") invalid on " + this.name); this.width = w; this.height = h; }
  remove() { if (this.parent) this.parent.children.splice(this.parent.children.indexOf(this), 1); this.parent = null; }
  findAll(fn) { const r = []; const walk = n => { for (const c of n.children) { if (!fn || fn(c)) r.push(c); walk(c); } }; walk(this); return r; }
  set vectorPaths(v) { this._vp = v; let mx = 0, my = 0; (v || []).forEach(p => { const n = String(p.data).match(/-?\d+(\.\d+)?/g) || []; for (let i = 0; i + 1 < n.length; i += 2) { mx = Math.max(mx, +n[i]); my = Math.max(my, +n[i + 1]); } });
    this.width = Math.max(0.01, mx); this.height = Math.max(0.01, my); }
  get vectorPaths() { return this._vp; }
  set relativeTransform(m) { this._rt = m; if (Math.abs(m[0][0]) < 1e-6) { this._rot = true; this.x = m[0][2]; this.y = m[1][2]; } }
  get relativeTransform() { return this._rt; }
  get abs() { let x = this.x, y = this.y, w = this.width, h = this.height; if (this._rot) { y = this.y - this.width; w = this.height; h = this.width; }
    let p = this.parent; while (p && p.type !== "SLIDE") { x += p.x; y += p.y; p = p.parent; } return { x, y, w, h }; }
  get absoluteBoundingBox() { const a = this.abs; return { x: a.x, y: a.y, width: a.w, height: a.h }; }
}
class Text extends Node {
  constructor() { super("TEXT"); this._fn = { family: "Noto Sans", style: "Regular" }; this._fs = 18; this._chars = ""; this._auto = "WIDTH_AND_HEIGHT"; this._lh = null; this._ls = 0; this._fam = []; this.textAlignHorizontal = "LEFT"; this.textAlignVertical = "TOP"; }
  set fontName(f) { this._fn = f; this._fam = []; this._reflow(); } get fontName() { return this._fn; }
  set fontSize(v) { this._fs = v; this._reflow(); } get fontSize() { return this._fs; }
  set lineHeight(v) { this._lh = v; this._reflow(); } get lineHeight() { return this._lh; }
  set letterSpacing(v) { this._ls = v && v.value || 0; this._reflow(); } get letterSpacing() { return { unit: "PERCENT", value: this._ls }; }
  set characters(s) { if (typeof s !== "string") throw new Error("characters must be a string"); if (/undefined|NaN|\bnull\b/.test(s)) W_GLOBAL.push("suspicious text: " + s.slice(0, 60)); this._chars = s; this._fam = []; this._reflow(); }
  get characters() { return this._chars; }
  set textAutoResize(v) { this._auto = v; this._reflow(); } get textAutoResize() { return this._auto; }
  set hyperlink(v) { this._link = v; } get hyperlink() { return this._link; }
  setRangeFontName(a, b, f) { const base = this._fn.family + "|" + this._fn.style; const arr = Array.from(this._chars).map((c, i) => this._fam[i] || base); for (let i = a; i < b; i++) arr[i] = f.family + "|" + f.style; this._fam = arr; this._reflow(); }
  setRangeFills() {} setRangeHyperlink(a, b, v) { this._link = v; }
  fams() { const base = this._fn.family + "|" + this._fn.style; return this._fam.length ? this._fam : [base]; }
  lh() { return this._lh && this._lh.unit === "PERCENT" ? this._fs * this._lh.value / 100 : this._fs * 1.36; }
  wrap(width) { const out = []; for (const para of this._chars.split("\n")) { const words = para.split(" "); let line = "";
      for (const wd of words) { const cand = line ? line + " " + wd : wd; if (measure(cand, this.fams(), this._fs, this._ls) <= width + 0.5) line = cand; else { if (line) out.push(line); line = wd; } }
      out.push(line); } return out; }
  _reflow() { if (this._chars === undefined) return; const lh = this.lh();
    if (this._auto === "WIDTH_AND_HEIGHT") { const ls = this._chars.split("\n"); this.width = Math.max(...ls.map(l => measure(l, this.fams(), this._fs, this._ls))); this.height = ls.length * lh; }
    else if (this._auto === "HEIGHT") { this.height = this.wrap(this.width).length * lh; }
    else { this._wrapH = this.wrap(this.width).length * lh; } }
  resize(w, h) { this.width = w; this.height = h; this._auto = "NONE"; this._reflow(); }
}
const slides = {}; for (let i = 1; i <= 11; i++) { const s = new Node("SLIDE"); s.id = "S" + i; s.name = "S" + i; s.width = 1920; s.height = 1080; slides["S" + i] = s; }
global.figma = { createFrame: () => new Node("FRAME"), createRectangle: () => new Node("RECTANGLE"), createEllipse: () => new Node("ELLIPSE"), createVector: () => new Node("VECTOR"),
  createText: () => new Text(), loadFontAsync: async () => {}, getNodeByIdAsync: async id => slides[id], listAvailableFontsAsync: async () => [] };
const code = fs.readFileSync(0, "utf8");
const AF = Object.getPrototypeOf(async function () {}).constructor;
(async () => {
  let res; try { res = await new AF(code)(); } catch (e) { console.log("RUNTIME ERROR:", e.message); console.log((e.stack || "").split("\n").slice(0, 5).join("\n")); process.exit(1); }
  const KEY = /^(EXH:|CARD:|CONCL|LANE:|KPI:|MAP:)/;
  for (const [sid, s] of Object.entries(slides)) {
    if (!s.children.length) continue;
    const all = s.findAll(() => true), texts = all.filter(n => n.type === "TEXT");
    for (const c of s.children) { const a = c.abs; if (a.x < -1 || a.y < -1 || a.x + a.w > 1921 || a.y + a.h > 1081) issues.push(`[${sid}] offSlide: ${c.name} (${Math.round(a.x)},${Math.round(a.y)} ${Math.round(a.w)}x${Math.round(a.h)})`);
      if (KEY.test(c.name) && !/^LANE:/.test(c.name) && c.y + c.height > 1028 && sid !== "S1" && sid !== "S11") issues.push(`[${sid}] belowContent: ${c.name} bottom ${Math.round(c.y + c.height)}`); }
    const top = s.children.filter(c => KEY.test(c.name));
    for (let i = 0; i < top.length; i++) for (let j = i + 1; j < top.length; j++) { const a = top[i].abs, b = top[j].abs;
      const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y); if (ox > 2 && oy > 2) issues.push(`[${sid}] overlap: ${top[i].name} x ${top[j].name}`); }
    for (const n of all) { const p = n.parent; if (!p || p.type === "SLIDE" || n._rot || (n.type === "ELLIPSE" && n.arcData)) continue; const a = n.abs, b = p.abs;
      if (a.x < b.x - 1 || a.y < b.y - 1 || a.x + a.w > b.x + b.w + 1 || a.y + a.h > b.y + b.h + 1) issues.push(`[${sid}] childOut: ${n.type} "${String(n.name).slice(0, 24)}${n.type === "TEXT" ? " " + n.characters.slice(0, 30) : ""}" in ${String(p.name).slice(0, 30)} by ${Math.round(Math.max(b.x - a.x, b.y - a.y, a.x + a.w - b.x - b.w, a.y + a.h - b.y - b.h))}px`); }
    const box = t => { const a = t.abs; if (t._auto !== "NONE") return a; const wh = Math.min(a.h, t._wrapH || a.h); const ww = Math.min(a.w, Math.max(...t.wrap(t.width).map(l => measure(l, t.fams(), t._fs, t._ls))));
      const x = t.textAlignHorizontal === "CENTER" ? a.x + (a.w - ww) / 2 : t.textAlignHorizontal === "RIGHT" ? a.x + a.w - ww : a.x; const y = t.textAlignVertical === "CENTER" ? a.y + (a.h - wh) / 2 : a.y; return { x, y, w: ww, h: wh }; };
    for (const t of texts) { const nmx = String(t.name || ""), fs2 = t.fontSize;
      const floor = nmx === "SOURCE" ? 14 : nmx.startsWith("META") ? 13 : nmx.startsWith("MICRO") ? 18 : 20;
      if (fs2 < floor) issues.push(`[${sid}] fontFloor ${fs2}<${floor}: "${t.characters.slice(0, 40)}"`);
      if (t._auto === "NONE" && t._wrapH > t.height + 1) issues.push(`[${sid}] cellWrap: "${t.characters.slice(0, 40)}" needs ${Math.round(t._wrapH)} has ${Math.round(t.height)}`);
      if (t._auto !== "WIDTH_AND_HEIGHT") { const mw = Math.max(0, ...t.characters.split(/\s+/).filter(Boolean).map(wd => measure(wd, t.fams(), t._fs, t._ls))); if (mw > t.width + 1) issues.push(`[${sid}] wordBreak: "${t.characters.slice(0, 40)}"`); } }
    for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) { if (!texts[i].characters.trim() || !texts[j].characters.trim()) continue;
      const a = box(texts[i]), b = box(texts[j]); const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ox > 2 && oy > 2) issues.push(`[${sid}] textCollision: "${texts[i].characters.slice(0, 26)}" x "${texts[j].characters.slice(0, 26)}"`); }
    console.log(`[${sid}] nodes ${all.length} texts ${texts.length} top ${s.children.length}`);
    if (process.env.DUMP) console.log("@@T" + JSON.stringify(texts.map(t => t.characters)));
  }
  const w = ((res && res.warnings) || []).concat(W_GLOBAL);
  console.log("metrics:", FALLBACK ? "FALLBACK (approximate; run probe.js in Figma)" : "EXACT");
  console.log("warnings: " + JSON.stringify(w)); console.log("ISSUES " + issues.length); issues.slice(0, 150).forEach(i => console.log("  " + i));
})();
