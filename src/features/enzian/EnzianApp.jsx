// Modelo de reconstrucción 3D basado en clasificación #Enzian.
// Ported from the standalone NEW_ENZIAN_TEST.html build: the app code is unchanged except
// for module imports/exports and a header inset that leaves room for the site's close button.
import React, { useState, useRef, useEffect } from 'react';

const PAL = {
  uterus: "#dfa1b1",
  ovary: "#dca7ad",
  bladder: "#eecb8c",
  ureter: "#edbe34",
  ligament: "#bb7682",
  rectum: "#d27c58",
  sigma: "#d6835f",
  vagina: "#d79cab",
  bone: "#e9dfc8",
  lesion: "#8e2c3b",
  endo: "#5b3026",
  adh: "#daccb6",
  nerve: "#dcc24e",
  levator: "#a86058",
  hydro: "#e9c5cb",
  tube: "#e0959e",
  fimbria: "#d4808b",
  muscle: "#b0574d",
  perineal: "#bc5a50",
  coccygeus: "#a8665a",
  tendon: "#e3cbb8"
};
const TEAL = "#1a7f7f", TEAL_D = "#136363";
const PANEL = [
  { key: "P", label: "Peritoneo", type: "grade" },
  { key: "O", label: "Ovario (endometrioma)", type: "gradeLR" },
  { key: "T", label: "Condici\xF3n tubo-ov\xE1rica", type: "gradeLR" },
  { key: "A", label: "Retrocervical/tabique rectovaginal", type: "grade" },
  { key: "B", label: "Lig. uterosacro / parametrio", type: "gradeLR" },
  { key: "C", label: "Recto / rectosigmoides", type: "grade" },
  { key: "FA", label: "Adenomiosis", type: "toggle" },
  { key: "FB", label: "Vejiga", type: "toggle" },
  { key: "FU", label: "Ur\xE9ter", type: "toggleLR" },
  { key: "FI", label: "Intestino (sobre rectosigmoides)", type: "toggle" },
  { key: "FO", label: "Otra localizaci\xF3n", type: "toggleText" }
];
const TOGGLES = /* @__PURE__ */ new Set(["FA", "FB", "FI", "FU_l", "FU_r"]);
const DIE_R = { 1: 0.4, 2: 1, 3: 2 };
const ENDO_R = { 1: 1, 2: 2.5, 3: 4 };
const PERI_SITES = [
  [0, -1.5, -2.6],
  [4.2, 0.5, -1.2],
  [-4.2, 0.5, -1.2],
  [0, 0.6, 2.4],
  [3.4, 2.2, -1.6],
  [-3.4, 2.2, -1.6],
  [1.4, -1.8, -2.6],
  [-1.4, -1.8, -2.6],
  [0.8, 2.8, 1.2],
  [2.6, -0.6, 2],
  [-2.6, -0.6, 2],
  [1.8, 0.5, -3],
  [-1.8, 0.5, -3],
  [3, 4, -1],
  [-3, 4, -1],
  [0, 4.6, 1]
];
const PERI_N = [0, 4, 9, 16];
const FA_FOCI = [
  [1.6, 2.4, 0.6],
  [-1.5, 2, 0.5],
  [0.6, 2.8, 1.7],
  [-0.7, 3.2, 1.4],
  [1.5, 1.8, -1],
  [-1.6, 2.6, -0.9],
  [0.5, 1.4, -1.6],
  [-0.4, 3, -1.4],
  [0.3, 2.2, -1.7],
  [1.9, 2.4, -0.2],
  [-1.9, 2, 0.1],
  [0.5, 3.9, 0.2],
  [-0.6, 3.7, -0.3],
  [0.4, 0.9, -0.3],
  [-0.5, 1.1, 0.4]
];
const LABELS = [
  { t: "\xDAtero", p: [0, 3.4, 1.6] },
  { t: "Ovario der.", p: [5.7, 3, 0] },
  { t: "Ovario izq.", p: [-5.7, 3, 0] },
  { t: "Trompa der.", p: [3.7, 4.6, 0.2] },
  { t: "Trompa izq.", p: [-3.7, 4.6, 0.2] },
  { t: "Vejiga", p: [0, -1, 5.4] },
  { t: "Ur\xE9ter der.", p: [3.1, 5.6, -1] },
  { t: "Ur\xE9ter izq.", p: [-3.1, 5.6, -1] },
  { t: "Recto", p: [0, -1.6, -4.6] },
  { t: "Lig. uterosacro der.", p: [2.7, -0.6, -4.2] },
  { t: "Lig. uterosacro izq.", p: [-2.7, -0.6, -4.2] },
  { t: "Vagina", p: [0, -5.3, 1.9] },
  { t: "Intestino", p: [-2.8, 6.7, -2.3] }
];
const BONE_LABELS = [{ t: "Sacro", p: [0, 1.5, -5.6] }, { t: "Pubis", p: [0, -3.4, 4.6] }];
const MUSCLE_LABELS = [
  { t: "Elevador del ano", p: [3.4, -2.9, -0.4] },
  { t: "Puborrectal", p: [0, -5.1, -4.9] },
  { t: "Cocc\xEDgeo", p: [-2.2, -3, -4.9] },
  { t: "Esf\xEDnter anal ext.", p: [0, -7, -5] },
  { t: "Cuerpo perineal", p: [0, -6.5, -0.9] },
  { t: "Bulboesponjoso", p: [-1.8, -6.6, 1.3] },
  { t: "Isquiocavernoso", p: [2.9, -5.4, 2] },
  { t: "Transverso perineal", p: [-2.7, -6, -0.3] }
];
const toRGB = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mixTo = (rgb, t, tg) => rgb.map((v, i) => Math.round(v + (tg[i] - v) * t));
const dshade = (rgb, df) => rgb.map((v) => Math.min(255, Math.round(v * df)));
const css = (rgb, a) => a == null || a >= 1 ? `rgb(${rgb[0]},${rgb[1]},${rgb[2]})` : `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;
const WARM = [255, 249, 240], COOL = [44, 30, 38], DARK = [30, 20, 28];
function ellSamples(c, a) {
  const pts = [[c[0], c[1] + a[1], c[2]], [c[0], c[1] - a[1], c[2]]];
  const lat = 5, lon = 9;
  for (let i = 1; i < lat; i++) {
    const th = Math.PI * i / lat, sy = Math.cos(th), sr = Math.sin(th);
    for (let j = 0; j < lon; j++) {
      const ph = 2 * Math.PI * j / lon;
      pts.push([c[0] + a[0] * sr * Math.cos(ph), c[1] + a[1] * sy, c[2] + a[2] * sr * Math.sin(ph)]);
    }
  }
  return pts;
}
const SAMP_PER = 5;
const SEG_LEN = 0.8;
const v3 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  dist: (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
  norm: (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  }
};
function curvePts(P, per = SAMP_PER) {
  const out = [];
  const run = (fn, len) => {
    const n = Math.max(2, Math.ceil(len * per));
    for (let k = out.length ? 1 : 0; k <= n; k++) out.push(fn(k / n));
  };
  if (P.length === 2) {
    run((t) => v3.lerp(P[0], P[1], t), v3.dist(P[0], P[1]));
    return out;
  }
  let start = P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const s0 = start, c = P[i], e = v3.lerp(P[i], P[i + 1], 0.5);
    run((t) => v3.lerp(v3.lerp(s0, c, t), v3.lerp(c, e, t), t), v3.dist(s0, c) + v3.dist(c, e));
    start = e;
  }
  const s1 = start, last = P[P.length - 1];
  run((t) => v3.lerp(s1, last, t), v3.dist(s1, last));
  return out;
}
function ctrlT(P) {
  const c = [0];
  for (let j = 1; j < P.length; j++) c.push(c[j - 1] + v3.dist(P[j - 1], P[j]));
  const tot = c[c.length - 1] || 1;
  return c.map((x) => x / tot);
}
function prepTube(part) {
  if (part.faint || part.nerve || part.opacity != null && part.opacity < 0.9) {
    part.whole = true;
    return part;
  }
  const P0 = part.pts, ring = part.fibers && v3.dist(P0[0], P0[P0.length - 1]) < 1e-6;
  const PC = ring ? [v3.lerp(P0[0], P0[1], 0.5)].concat(P0.slice(1, -1), [P0[0], v3.lerp(P0[0], P0[1], 0.5)]) : P0;
  const S3 = curvePts(PC, part.samp || SAMP_PER), n = S3.length;
  const cum = [0];
  for (let i = 1; i < n; i++) cum.push(cum[i - 1] + v3.dist(S3[i - 1], S3[i]));
  const total = cum[n - 1] || 1, T = cum.map((c) => c / total), pt = ctrlT(part.pts);
  const radAt = (t) => {
    const r = part.r;
    if (typeof r === "number") return r;
    if (typeof r === "function") return r(t);
    for (let j = 1; j < pt.length; j++) if (t <= pt[j]) {
      const u = (t - pt[j - 1]) / (pt[j] - pt[j - 1] || 1);
      return r[j - 1] + (r[j] - r[j - 1]) * u;
    }
    return r[r.length - 1];
  };
  const R0 = T.map(radAt), R = R0.map((r, i) => r * (part.mod ? part.mod(T[i]) : 1));
  part.R0 = R0;
  if (part.fibers) {
    part.closed = ring;
    if (!part.closed) {
      const e = Math.min(0.32, 0.95 / total);
      for (let i = 0; i < n; i++) {
        const d = Math.min(1, Math.min(T[i], 1 - T[i]) / e);
        R[i] *= 0.3 + 0.7 * d * d * (3 - 2 * d);
      }
      part.tendT = Math.min(0.12, 0.36 / total);
    }
    const nf = Math.max(5, Math.min(14, Math.round(Math.max(...R0) * 34)));
    let seed = Math.abs(Math.round((part.pts[0][0] * 7.1 + part.pts[0][1] * 3.7 + part.pts[0][2] * 5.3) * 1e3)) % 2147483646 + 1;
    const rnd = () => {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
    part.fib = Array.from({ length: nf }, (_, j) => {
      const L = 1.6 + rnd() * 1.8;
      return {
        s: -0.84 + 1.68 * (j + 0.5) / nf + (rnd() - 0.5) * (0.7 / nf),
        t0: part.closed ? -1 : rnd() * 0.07,
        t1: part.closed ? 2 : 1 - rnd() * 0.07,
        a: 0.03 + rnd() * 0.05,
        w: 2 * Math.PI / (part.closed ? total / Math.max(1, Math.round(total / L)) : L),
        ph: rnd() * 6.28,
        tone: (j + (rnd() < 0.25 ? 1 : 0)) % 2
      };
    });
    part.cum = cum;
  }
  const nSeg = Math.max(1, Math.round(total / (part.segLen || SEG_LEN))), segs = [];
  for (let k = 0; k < nSeg; k++) segs.push([Math.round(k * (n - 1) / nSeg), Math.round((k + 1) * (n - 1) / nSeg)]);
  const zoneAt = (t) => {
    if (!part.zones) return { code: part.code, rgb: part.rgb };
    for (const z2 of part.zones) if (z2.upto == null || t <= pt[Math.min(z2.upto, pt.length - 1)]) return { code: z2.code, rgb: toRGB(z2.color) };
    const z = part.zones[part.zones.length - 1];
    return { code: z.code, rgb: toRGB(z.color) };
  };
  const zs = segs.map(([a, b]) => zoneAt(T[a + b >> 1]));
  part.D3 = S3.map((s, i) => v3.dist(S3[Math.max(0, i - 1)], S3[Math.min(n - 1, i + 1)]) / (i > 0 && i < n - 1 ? 2 : 1));
  part.S3 = S3;
  part.R = R;
  part.T = T;
  part.segs = segs;
  part.segCode = zs.map((z) => z.code);
  part.segRGB = zs.map((z) => z.rgb);
  part.foldIdx = (part.folds || []).map((ft) => {
    let b = 0;
    T.forEach((t, i) => {
      if (Math.abs(t - ft) < Math.abs(T[b] - ft)) b = i;
    });
    return b;
  });
  if (part.taenia) {
    part.TU = S3.map((s, i) => {
      if (T[i] < part.taenia.from) return null;
      const p0 = S3[Math.max(0, i - 1)], p1 = S3[Math.min(n - 1, i + 1)];
      const tg = v3.norm([p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]]);
      let A = [0, 0, 1], d = tg[2];
      if (Math.abs(d) > 0.95) {
        A = [0, 1, 0];
        d = tg[1];
      }
      const u0 = v3.norm([A[0] - d * tg[0], A[1] - d * tg[1], A[2] - d * tg[2]]);
      const c = [tg[1] * u0[2] - tg[2] * u0[1], tg[2] * u0[0] - tg[0] * u0[2], tg[0] * u0[1] - tg[1] * u0[0]];
      const rot = (th) => [u0[0] * Math.cos(th) + c[0] * Math.sin(th), u0[1] * Math.cos(th) + c[1] * Math.sin(th), u0[2] * Math.cos(th) + c[2] * Math.sin(th)];
      return [u0, rot(2 * Math.PI / 3), rot(-2 * Math.PI / 3)];
    });
  }
  return part;
}
const mkTube = (pts, r, color, code = null, opacity = 1, faint = false, extra = {}) => prepTube({ kind: "tube", pts, r, rgb: toRGB(color), code, opacity, faint, ...extra });
function buildStatic() {
  const parts = [];
  const ell = (c, a, color, code = null, opacity = 1, extra = {}) => parts.push({ kind: "ell", c, samp: ellSamples(c, a), rgb: toRGB(color), code, opacity, ...extra });
  const tube = (pts, r, color, code = null, opacity = 1, faint = false, extra = {}) => parts.push(mkTube(pts, r, color, code, opacity, faint, extra));
  const boneEll = (groups, opacity) => {
    let samp = [], cx = 0, cy = 0, cz = 0;
    groups.forEach(([c, a]) => {
      samp = samp.concat(ellSamples(c, a));
      cx += c[0];
      cy += c[1];
      cz += c[2];
    });
    parts.push({ kind: "ell", c: [cx / groups.length, cy / groups.length, cz / groups.length], samp, rgb: toRGB(PAL.bone), code: null, opacity, flat: true, bone: true });
  };
  boneEll([[[0, 5, -5.5], [1.7, 1, 0.9]], [[0, 3.2, -5.8], [1.6, 1.1, 0.9]], [[0, 1.4, -5.8], [1.4, 1.1, 0.9]], [[0, -0.4, -5.5], [1.2, 1, 0.9]], [[0, -2, -5], [0.9, 0.9, 0.9]], [[0, -3.2, -4.4], [0.6, 0.8, 0.8]]], 0.3);
  tube([[-4, -5, 1], [-2.2, -4, 3.2], [0, -3.6, 4.2], [2.2, -4, 3.2], [4, -5, 1]], 0.7, PAL.bone, null, 0.55, true, { bone: true });
  tube([[0, 5, -4.8], [5.5, 2.5, -2.5], [4.2, -1, 1.6], [0, -3.4, 4], [-4.2, -1, 1.6], [-5.5, 2.5, -2.5], [0, 5, -4.8]], 0.45, PAL.bone, null, 0.5, true, { bone: true });
  [1, -1].forEach((s) => tube([[s * 1.8, -2.6, 3], [s * 3.4, -2.3, 1.8], [s * 4.4, -3.2, 1], [s * 4, -4.4, 1.2], [s * 2.6, -4.7, 2.4], [s * 1.6, -3.6, 3.1], [s * 1.8, -2.6, 3]], 0.4, PAL.bone, null, 0.5, true, { bone: true }));
  const BOWEL = [
    [0, -6.4, -4],
    [0, -4.3, -3.1],
    [0.1, -3, -3.3],
    [0.15, -1.2, -3.8],
    [0.1, 0.8, -3.9],
    [-0.5, 2.8, -3.6],
    [-1.2, 4.4, -3.3],
    [-2.3, 5.2, -2.9],
    [-2.9, 6.5, -2.6],
    [-2.2, 7.6, -2.45],
    [-0.7, 7.8, -2.6],
    [0.5, 7.1, -2.9],
    [0.8, 6.1, -3.1]
  ];
  const tRS = ctrlT(BOWEL)[6], NH = 8;
  const hPhase = (u) => NH * u + 0.22 * Math.sin(2 * Math.PI * 1.7 * u) + 0.12 * Math.sin(2 * Math.PI * 4.1 * u + 1.3);
  const hHash = (k) => {
    const v = Math.sin(k * 91.7 + 3.1) * 43758.5453;
    return v - Math.floor(v);
  };
  const hFolds = [];
  for (let s = 1, prev = 0; s <= 2e3; s++) {
    const u = s / 2e3, k = Math.floor(hPhase(u));
    if (k !== prev && u < 0.985) hFolds.push(tRS + u * (1 - tRS));
    prev = k;
  }
  tube(BOWEL, [0.55, 0.95, 1.55, 1.75, 1.6, 1.4, 1.05, 1.1, 1.12, 1.12, 1.1, 1.08, 1.05], PAL.rectum, "C", 1, false, {
    zones: [{ upto: 6, code: "C", color: PAL.rectum }, { code: "FI", color: PAL.sigma }],
    samp: 9,
    mod: (t) => {
      if (t <= tRS) return 1;
      const u = (t - tRS) / (1 - tRS), ph = hPhase(u), fade = Math.min(1, u / 0.06);
      return 1 - fade * (0.08 + 0.06 * hHash(Math.floor(ph))) * (1 - Math.pow(Math.abs(Math.sin(Math.PI * ph)), 0.7));
    },
    folds: hFolds,
    taenia: { from: tRS + 0.02 }
    // tenia libre del colon: banda longitudinal (desaparece en la unión rectosigmoidea)
  });
  tube([[1.3, -1.8, -1.4], [1.8, -1.2, -2.6], [2.3, -0.7, -3.8], [2.7, -0.4, -5]], [0.62, 0.54, 0.44, 0.32], PAL.ligament, "B_r");
  tube([[-1.3, -1.8, -1.4], [-1.8, -1.2, -2.6], [-2.3, -0.7, -3.8], [-2.7, -0.4, -5]], [0.62, 0.54, 0.44, 0.32], PAL.ligament, "B_l");
  tube([[3.4, 6.2, -1.6], [3.7, 4.2, -1.2], [3.4, 2, -0.4], [2.6, 0, 0.8], [1.7, -1.4, 2], [1.3, -2.4, 2.6]], 0.28, PAL.ureter, "FU_r");
  tube([[-3.4, 6.2, -1.6], [-3.7, 4.2, -1.2], [-3.4, 2, -0.4], [-2.6, 0, 0.8], [-1.7, -1.4, 2], [-1.3, -2.4, 2.6]], 0.28, PAL.ureter, "FU_l");
  ell([5, 3, -1], [1.05, 1.55, 0.88], PAL.ovary, "O_r", 1, { mottle: [[5.35, 3.5, -0.55], [4.7, 2.5, -0.6], [5.2, 2.7, -0.85], [4.85, 3.5, -0.8]], vessels: [[[5.6, 2.2, -0.7], [5.2, 3.2, -0.5], [4.7, 3.8, -0.8]]] });
  ell([-5, 3, -1], [1.05, 1.55, 0.88], PAL.ovary, "O_l", 1, { mottle: [[-5.35, 3.5, -0.55], [-4.7, 2.5, -0.6], [-5.2, 2.7, -0.85], [-4.85, 3.5, -0.8]], vessels: [[[-5.6, 2.2, -0.7], [-5.2, 3.2, -0.5], [-4.7, 3.8, -0.8]]] });
  tube([[0, -1.9, -0.1], [0, -3.6, 0.35], [0, -5.2, 0.8], [0, -6.5, 1.1]], [1.38, 1.2, 1.05, 0.95], PAL.vagina);
  parts.push({ kind: "ell", c: [0, -1, 4], samp: ellSamples([0, -1.5, 4], [2.55, 1.7, 2.05]).concat(ellSamples([0, -0.1, 3.95], [1.95, 1.45, 1.6])), rgb: toRGB(PAL.bladder), code: "FB", opacity: 0.92, mottle: [[1.2, -0.5, 5.5], [-1, -1.6, 5.3]] });
  let mi = 0;
  const tint = (color) => {
    const k = mi++ * 5 % 7 / 6 - 0.5;
    return mixTo(toRGB(color), Math.abs(k) * 0.16, k > 0 ? WARM : COOL);
  };
  const mus = (pts, r, color = PAL.muscle) => tube(pts, r, color, null, 1, false, { levator: true, fibers: true, samp: 3, segLen: 2, rgb: tint(color) });
  [1, -1].forEach((s) => {
    mus([[s * 1.3, -3.45, 3.45], [s * 1.95, -4, 1], [s * 1.85, -4.15, -1.8], [s * 0.6, -4, -4.35]], [0.22, 0.19, 0.17, 0.14]);
    mus([[s * 1.75, -3.2, 3.15], [s * 2.35, -3.75, 0.9], [s * 2.2, -3.9, -1.7], [s * 0.78, -3.8, -4.5]], [0.22, 0.19, 0.17, 0.14]);
    const icFib = (u) => {
      const o = v3.lerp([s * 2.3, -2.95, 2.4], [s * 3.25, -2.2, -1.7], u), ins = [s * 0.78, -3.55 + 0.1 * u, -4.5 - 0.1 * u];
      return [o, v3.add(v3.lerp(o, ins, 0.5), [0, -0.5, 0]), ins];
    };
    for (let k = 0; k < 6; k++) mus(icFib(k / 5), [0.22, 0.18, 0.13]);
    const pcA = [[s * 1.3, -3.45, 3.45], [s * 1.95, -4, 1], [s * 1.85, -4.15, -1.8], [s * 0.6, -4, -4.35]];
    parts.push({
      kind: "sheet",
      levator: true,
      code: null,
      rgb: toRGB(PAL.muscle),
      c: [s * 2, -3.35, 0.2],
      outline: [].concat(curvePts([[s * 1.3, -3.45, 3.45], [s * 1.75, -3.2, 3.15], [s * 2.3, -2.95, 2.4], [s * 2.8, -2.55, 0.35], [s * 3.25, -2.2, -1.7]]), curvePts(icFib(1)), curvePts(pcA).reverse()),
      fibers: Array.from({ length: 26 }, (_, k) => curvePts(icFib(k / 25), 3)).concat([0, 0.5, 1].map((u) => curvePts([[s * (1.4 + 0.2 * u), -3.4 + 0.1 * u, 3.38 - 0.1 * u], [s * (2.05 + 0.2 * u), -3.95 + 0.1 * u, 0.98], [s * (1.92 + 0.2 * u), -4.1 + 0.1 * u, -1.75], [s * (0.65 + 0.1 * u), -3.95 + 0.05 * u, -4.38]], 3)))
    });
    [[s * 0.85, -1.9, -5], [s * 0.76, -3, -4.62]].forEach((ins) => mus([[s * 3.2, -2.05, -2.2], v3.add(v3.lerp([s * 3.2, -2.05, -2.2], ins, 0.5), [0, -0.15, 0]), ins], [0.21, 0.17, 0.13], PAL.coccygeus));
  });
  mus(
    [[0.9, -3.75, 3.75], [1.6, -4.3, 1.4], [1.5, -4.45, -1.5], [1.15, -4.48, -3.7], [0, -4.5, -4.45], [-1.15, -4.48, -3.7], [-1.5, -4.45, -1.5], [-1.6, -4.3, 1.4], [-0.9, -3.75, 3.75]],
    [0.32, 0.38, 0.42, 0.43, 0.42, 0.43, 0.42, 0.38, 0.32]
  );
  const per = (pts, r) => tube(pts, r, PAL.perineal, null, 1, false, { levator: true, fibers: true, samp: 3, segLen: 2, rgb: tint(PAL.perineal) });
  ell([0, -6, -1.5], [0.55, 0.42, 0.95], PAL.tendon, null, 1, { levator: true });
  tube([[0, -5.35, -4.45], [0, -4.85, -4.5], [0, -4.3, -4.4]], [0.2, 0.18, 0.16], PAL.tendon, null, 1, false, { levator: true });
  [1, -1].forEach((s) => {
    per([[s * 3.7, -5.3, 0.5], [s * 2.1, -5.75, -0.5], [s * 0.5, -6, -1.25]], [0.18, 0.16, 0.15]);
    per([[s * 0.35, -6.15, -0.85], [s * 1.25, -6.25, 0.1], [s * 1.45, -6.15, 1.2], [s * 1.1, -5.8, 2.3], [s * 0.35, -5.3, 3]], [0.24, 0.24, 0.22, 0.19, 0.15]);
    per([[s * 3.8, -5.15, 0.8], [s * 2.6, -4.75, 2.1], [s * 1.4, -4.55, 3], [s * 0.5, -4.5, 3.4]], [0.21, 0.2, 0.17, 0.13]);
  });
  const aax = v3.norm([0, -2.1, -0.9]), ae1 = [1, 0, 0], ae2 = v3.norm([0, aax[2], -aax[1]]);
  const ring = (c, Rr, r) => tube(
    Array.from({ length: 25 }, (_, i) => {
      const t = i / 24 * Math.PI * 2;
      return v3.add(c, v3.add(v3.mul(ae1, Math.cos(t) * Rr), v3.mul(ae2, Math.sin(t) * Rr)));
    }),
    r,
    PAL.perineal,
    null,
    1,
    false,
    { levator: true, fibers: true, samp: 13, segLen: 2, rgb: tint(PAL.perineal), zBias: 0.4 }
  );
  ring(v3.add([0, -5.2, -3.5], v3.mul(aax, 0.25)), 1.08, 0.26);
  ring(v3.add([0, -5.95, -3.82], v3.mul(aax, 0.08)), 0.92, 0.22);
  const nrv = (pts, r = 0.07) => tube(pts, r, PAL.nerve, null, 0.95, false, { nerve: true });
  nrv([[0, 6.3, -2.7], [0, 5.4, -3], [0, 4.5, -3.4], [0, 3.7, -3.7]], 0.09);
  nrv([[0.18, 6.1, -2.75], [0.16, 5.2, -3.05], [0.14, 4.4, -3.4]], 0.05);
  nrv([[-0.18, 6.1, -2.75], [-0.16, 5.2, -3.05], [-0.14, 4.4, -3.4]], 0.05);
  nrv([[-0.18, 5.6, -2.95], [0.18, 5.3, -3]], 0.045);
  nrv([[-0.16, 4.7, -3.25], [0.16, 4.4, -3.35]], 0.045);
  [1, -1].forEach((s) => {
    nrv([[s * 0.2, 3.9, -3.6], [s * 0.9, 2.7, -3.6], [s * 1.5, 1.4, -3.3], [s * 2, 0.1, -2.9]], 0.08);
    nrv([[s * 2, 0.1, -2.9], [s * 2, -1, -2.85], [s * 2, -1.9, -2.7]], 0.06);
    nrv([[s * 2.25, -0.2, -1.95], [s * 2.25, -1.1, -1.9], [s * 2.25, -2, -1.8]], 0.06);
    nrv([[s * 2, 0.1, -2.9], [s * 2.25, -0.2, -1.95]], 0.05);
    nrv([[s * 2, -1.9, -2.7], [s * 2.25, -2, -1.8]], 0.05);
    nrv([[s * 2, -0.5, -2.85], [s * 2.25, -0.7, -1.9]], 0.04);
    nrv([[s * 2.12, 0, -2.45], [s * 2.12, -1.95, -2.3]], 0.04);
    nrv([[s * 2.25, -1.5, -1.85], [s * 1.9, -1.8, -0.7], [s * 1.4, -1.9, 0.4]], 0.05);
    nrv([[s * 0.95, 1.7, -4.7], [s * 1.5, 1, -3.5], [s * 2, 0.2, -2.95]], 0.055);
    nrv([[s * 0.95, 0.3, -4.75], [s * 1.5, -0.3, -3.5], [s * 2.05, -0.8, -2.8]], 0.055);
    nrv([[s * 0.9, -1.1, -4.65], [s * 1.5, -1.5, -3.4], [s * 2, -1.75, -2.7]], 0.055);
  });
  return parts;
}
function buildUterus(fa) {
  const samp = fa ? ellSamples([0, 2.2, 0.15], [2.7, 2.7, 2.25]).concat(ellSamples([0, 3.4, 0.3], [2.3, 1.95, 1.95])).concat(ellSamples([0, 0.3, -0.3], [1.6, 1.5, 1.3])).concat(ellSamples([0, -1, -0.7], [1.1, 1.2, 0.95])) : ellSamples([0, 3.9, 0.4], [2.05, 1.6, 1.5]).concat(ellSamples([0, 2.6, 0.25], [2.05, 1.55, 1.4])).concat(ellSamples([0, 1.2, 0], [1.75, 1.4, 1.25])).concat(ellSamples([0, 0, -0.35], [1.25, 1.15, 1])).concat(ellSamples([0, -1.1, -0.75], [1, 1.15, 0.92]));
  return {
    kind: "ell",
    c: [0, 1.8, 0],
    samp,
    rgb: toRGB(PAL.uterus),
    code: "FA",
    opacity: 1,
    mottle: [[0.8, 3.4, 1.1], [-0.7, 2.8, 1.05], [0.3, 4.2, 0.85]],
    vessels: [[[1.7, 2.2, 0.5], [1, 3.4, 1.05], [0.3, 4.4, 0.9]], [[-1.6, 2.4, 0.55], [-0.85, 3.5, 1.05], [0, 4.5, 0.85]], [[0.2, 1, 0.95], [0.4, 2.6, 1.2], [0.15, 3.9, 1]]]
  };
}
function buildTubes(v) {
  const L = [];
  [["T_r", 1], ["T_l", -1]].forEach(([code, s]) => {
    const grd = v[code] || 0;
    if (grd >= 2) {
      const pts = grd >= 3 ? [[s * 1.75, 4.55, 0.1], [s * 2.6, 4.9, -0.05], [s * 3.4, 5.3, -0.3], [s * 4.3, 5.45, -0.5], [s * 5.2, 5.05, -0.68], [s * 5.75, 4.25, -0.72], [s * 5.45, 3.5, -0.55]] : [[s * 1.75, 4.55, 0.1], [s * 2.6, 4.85, -0.05], [s * 3.5, 5.1, -0.28], [s * 4.4, 5.1, -0.5], [s * 5.25, 4.75, -0.68], [s * 5.8, 4.1, -0.78]];
      const r = grd >= 3 ? [0.17, 0.2, 0.55, 0.85, 0.95, 1, 0.98] : [0.17, 0.18, 0.38, 0.52, 0.6, 0.62];
      L.push(mkTube(pts, r, PAL.hydro, code, 1, false, { hydro: true }));
      return;
    }
    const E = [s * 5.95, 3.45, -0.42], Pm = [s * 5.85, 4, -0.5];
    L.push(mkTube(
      [[s * 1.75, 4.55, 0.1], [s * 2.6, 4.85, -0.05], [s * 3.5, 5.05, -0.25], [s * 4.45, 5, -0.4], [s * 5.3, 4.65, -0.5], Pm, E],
      [0.17, 0.15, 0.18, 0.26, 0.33, 0.42, 0.5],
      PAL.tube,
      code
    ));
    const ax = v3.norm(v3.add(E, v3.mul(Pm, -1)));
    const u = v3.norm([ax[1], -ax[0], 0]);
    const w = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]];
    for (let k = 0; k < 14; k++) {
      const outer = k % 2 === 0, ph = k / 14 * Math.PI * 2 + 0.25 * Math.sin(k * 2.3);
      const rad = v3.add(v3.mul(u, Math.cos(ph)), v3.mul(w, Math.sin(ph)));
      const st = v3.add(E, v3.mul(rad, outer ? 0.42 : 0.3));
      const dir = v3.norm(v3.add(v3.add(v3.mul(ax, outer ? 0.45 : 0.7), v3.mul(rad, 1)), [0, -0.3, 0]));
      const len = (outer ? 0.36 : 0.26) + k * 7 % 5 * 0.045;
      const p1 = v3.add(v3.add(st, v3.mul(dir, len * 0.55)), v3.mul(ax, 0.05));
      const p2 = v3.add(st, v3.add(v3.mul(dir, len), [0, -0.05, 0]));
      L.push(mkTube([st, p1, p2], [0.065, 0.05, 0.028], PAL.fimbria, code));
    }
  });
  return L;
}
function buildLesions(v) {
  const L = [];
  const disc = (c, r, color, code, opacity = 1, endo = false, spic = false, oval = null) => L.push({ kind: "disc", c, r, rgb: toRGB(color), code, opacity, endo, spic, oval });
  const pg = v.P || 0;
  if (pg) PERI_SITES.slice(0, PERI_N[pg]).forEach((s) => disc(s, 0.22, PAL.lesion, "P", 1, false, true, [1.1, 0.85]));
  [["O_r", [5, 3, -1]], ["O_l", [-5, 3, -1]]].forEach(([code, c]) => {
    const grd = v[code] || 0;
    if (grd) disc(c, ENDO_R[grd], PAL.endo, code, 0.84, true);
  });
  const veil = (a1, a2, b1, b2, grd, fadeB = false) => L.push({
    kind: "veil",
    a1,
    a2,
    b1,
    b2,
    code: null,
    fadeB,
    c: [0, 1, 2].map((i) => (a1[i] + a2[i] + b1[i] + b2[i]) / 4),
    alpha: [0, 0.24, 0.34, 0.46][grd],
    strands: [0, 3, 4, 6][grd]
  });
  [["T_r", 1], ["T_l", -1]].forEach(([code, s]) => {
    const grd = v[code] || 0;
    if (!grd) return;
    veil([s * 5.95, 3.4, -1.1], [s * 5.85, 2.1, -1.3], [s * 6.8, 2.9, -1.7], [s * 6.7, 1.6, -1.9], grd, true);
    if (grd >= 2) veil([s * 4.1, 3.5, -0.9], [s * 4.15, 2.5, -1.1], [s * 2.05, 3.8, -0.2], [s * 1.95, 2.6, -0.4], grd);
    if (grd >= 3) veil([s * 4.6, 2, -1.6], [s * 5.2, 1.7, -1.7], [s * 2.4, -0.4, -3.3], [s * 2.9, -0.6, -3.6], grd);
  });
  const die = (code, c) => {
    const grd = v[code] || 0;
    if (!grd) return;
    disc(c, DIE_R[grd], PAL.lesion, code, 1, false, true, [1.4, 0.8]);
  };
  die("A", [0, -0.7, -1.7]);
  die("B_r", [2.1, -1.35, -2.05]);
  die("B_l", [-2.1, -1.35, -2.05]);
  die("C", [0, -1.1, -2.3]);
  if (v.FB) disc([0, 0.6, 2.4], 0.9, PAL.lesion, "FB", 1, false, true, [1.4, 0.8]);
  if (v.FI) disc([-2.2, 6.1, -2], 0.9, PAL.lesion, "FI", 1, false, true, [1.4, 0.8]);
  if (v.FU_r) disc([1.7, -1.4, 2], 0.45, PAL.lesion, "FU_r", 1, false, true, [1.3, 0.8]);
  if (v.FU_l) disc([-1.7, -1.4, 2], 0.45, PAL.lesion, "FU_l", 1, false, true, [1.3, 0.8]);
  if (v.FA) FA_FOCI.forEach((c) => disc(c, 0.3, PAL.lesion, "FA"));
  return L;
}
function hull(points) {
  const pts = points.slice().sort((a, b) => a.x - b.x || a.y - b.y);
  if (pts.length < 3) return pts;
  const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo = [];
  for (const p of pts) {
    while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop();
    lo.push(p);
  }
  const up = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop();
    up.push(p);
  }
  lo.pop();
  up.pop();
  return lo.concat(up);
}
function smoothClosed(ctx, p) {
  const n = p.length;
  if (n < 3) {
    ctx.beginPath();
    p.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y));
    ctx.closePath();
    return;
  }
  ctx.beginPath();
  ctx.moveTo((p[n - 1].x + p[0].x) / 2, (p[n - 1].y + p[0].y) / 2);
  for (let i = 0; i < n; i++) {
    const c = p[i], nx = p[(i + 1) % n];
    ctx.quadraticCurveTo(c.x, c.y, (c.x + nx.x) / 2, (c.y + nx.y) / 2);
  }
  ctx.closePath();
}
function pathOpen(ctx, p) {
  ctx.beginPath();
  ctx.moveTo(p[0].x, p[0].y);
  for (let i = 1; i < p.length - 1; i++) ctx.quadraticCurveTo(p[i].x, p[i].y, (p[i].x + p[i + 1].x) / 2, (p[i].y + p[i + 1].y) / 2);
  ctx.lineTo(p[p.length - 1].x, p[p.length - 1].y);
}
function ptInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;
    if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function distPolyline(px, py, p) {
  let m = Infinity;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy;
    let t = l2 ? ((px - a.x) * dx + (py - a.y) * dy) / l2 : 0;
    t = Math.max(0, Math.min(1, t));
    m = Math.min(m, Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy)));
  }
  return m;
}
function GradeBtns({ k, gv, setV }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4 } }, [0, 1, 2, 3].map((n) => {
    const on = gv(k) === n;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: n,
        onClick: () => setV(k, n),
        "aria-label": `${k} grado ${n}`,
        "aria-pressed": on,
        style: { flex: 1, padding: 6, fontSize: 11, border: "none", borderRadius: 5, cursor: "pointer", background: on ? n === 0 ? "#9aa3a3" : TEAL : "#eceeee", color: on ? "white" : "#556", fontWeight: on ? 700 : 500 }
      },
      n
    );
  }));
}
function ToggleBtns({ k, gv, setV }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4 } }, [["Ausente", 0], ["Presente", 1]].map(([lab, n]) => {
    const on = gv(k) === n;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: n,
        onClick: () => setV(k, n),
        "aria-label": `${k} ${lab}`,
        "aria-pressed": on,
        style: { flex: 1, padding: 6, fontSize: 11, border: "none", borderRadius: 5, cursor: "pointer", background: on ? n === 0 ? "#9aa3a3" : TEAL : "#eceeee", color: on ? "white" : "#556", fontWeight: on ? 700 : 500 }
      },
      lab
    );
  }));
}
function Side({ label, k, gv, setV, setHover }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, marginTop: 5 } }, /* @__PURE__ */ React.createElement("span", { onMouseEnter: () => setHover(k), onMouseLeave: () => setHover(null), style: { fontSize: 10, color: "#889", width: 26 } }, label), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement(GradeBtns, { k, gv, setV })));
}
function SideT({ label, k, gv, setV, setHover }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, marginTop: 5 } }, /* @__PURE__ */ React.createElement("span", { onMouseEnter: () => setHover(k), onMouseLeave: () => setHover(null), style: { fontSize: 10, color: "#889", width: 26 } }, label), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement(ToggleBtns, { k, gv, setV })));
}
const DEPTH_R = [83, 61, 51, 39];
const BOWEL_COL = { ser: "#f2dccb", lon: "#d27c62", circ: "#bf644c", sub: "#f3e4c6", muc: "#e9a294", lum: "#fffaf7", lumS: "#d6948a" };
const WALL = {
  C: {
    title: "Corte del recto",
    top: "Vagina",
    bottom: "Posterior (sacro)",
    col: BOWEL_COL,
    folds: [7, 4.5],
    layers: ["Serosa", "Muscular propia", "Submucosa", "Mucosa"],
    btn: ["Serosa", "Muscular", "Submucosa", "Mucosa"],
    txt: ["Compromete solo la capa externa del recto.", "Infiltra la capa muscular de la pared rectal.", "Atraviesa el m\xFAsculo y llega a la submucosa.", "Atraviesa toda la pared y llega a la mucosa."],
    note: "Dato educativo: no modifica el c\xF3digo #Enzian (el grado C se mide por tama\xF1o)."
  },
  FI: {
    title: "Corte del sigma",
    topText: "Cavidad peritoneal",
    bottom: "Mesocolon",
    col: BOWEL_COL,
    folds: [7, 4.5],
    layers: ["Serosa", "Muscular propia", "Submucosa", "Mucosa"],
    btn: ["Serosa", "Muscular", "Submucosa", "Mucosa"],
    txt: ["Compromete solo la capa externa del intestino.", "Infiltra la capa muscular de la pared intestinal.", "Atraviesa el m\xFAsculo y llega a la submucosa.", "Atraviesa toda la pared y llega a la mucosa."],
    note: "Dato educativo: no modifica el c\xF3digo #Enzian."
  },
  FB: {
    title: "Corte de la vejiga",
    top: "\xDAtero",
    bottom: "Anterior (pubis)",
    folds: [5, 2],
    col: { ser: "#f3e6cf", lon: "#d48484", circ: "#c27072", sub: "#f3e4c6", muc: "#f0c2bd", lum: "#fdf8e8", lumS: "#e0b4ad" },
    layers: ["Serosa", "Detrusor", "Submucosa", "Urotelio"],
    btn: ["Serosa", "Detrusor", "Submucosa", "Mucosa"],
    txt: ["Compromete solo la capa externa de la vejiga.", "Infiltra el m\xFAsculo de la vejiga (detrusor).", "Atraviesa el m\xFAsculo y llega a la submucosa.", "Atraviesa toda la pared y llega al urotelio."],
    note: "Dato educativo: no modifica el c\xF3digo #Enzian."
  }
};
function WallSection({ organ, grade, depth, onDepth }) {
  const W = WALL[organ], col = W.col;
  const cx = 112, cy = 124, R = { ser: 88, lon: 82, circ: 72, sub: 58, muc: 48 };
  const f1 = (v) => v.toFixed(1);
  const pt = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const path = (pts, close) => pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])},${f1(p[1])}`).join(" ") + (close ? "Z" : "");
  const lumen = path(Array.from({ length: 72 }, (_, i) => {
    const a = i / 72 * Math.PI * 2;
    return pt(a, 35 + W.folds[1] * Math.cos(W.folds[0] * a) + 1.2 * Math.sin(13 * a));
  }), true);
  const hw = { 1: 0.2, 2: 0.55, 3: 0.95 }[grade] || 0.2, pr = { 1: 5, 2: 9, 3: 13 }[grade] || 5, target = DEPTH_R[depth];
  const rnd = (i) => {
    const v = Math.sin(i * 12.9898 + grade * 7.1) * 43758.5453;
    return v - Math.floor(v);
  };
  const N = 16, outer = [], inner = [];
  for (let i = 0; i <= N; i++) {
    const t = -1 + 2 * i / N, a = -Math.PI / 2 + t * hw;
    outer.push(pt(a, R.ser + pr * Math.sqrt(Math.max(0, 1 - t * t)) + (rnd(i) - 0.5) * 3));
    inner.push(pt(a, target + (R.ser - 3 - target) * Math.pow(Math.abs(t), 3) + (rnd(i + 40) - 0.5) * 3));
  }
  const nodule = path(outer.concat(inner.slice().reverse()), true);
  const nSp = 5 + grade * 2;
  const spOut = Array.from({ length: nSp }, (_, k) => {
    const t = -0.9 + 1.8 * k / (nSp - 1), a = -Math.PI / 2 + t * hw + (rnd(k + 70) - 0.5) * 0.12;
    const r0 = R.ser + pr * Math.sqrt(Math.max(0, 1 - t * t)) - 1, r1 = r0 + 4 + rnd(k + 90) * 6;
    return [pt(a, r0), pt(a + (rnd(k + 110) - 0.5) * 0.1, r1)];
  });
  const spIn = depth >= 1 ? [-0.06, 0, 0.07].map((d, k) => [pt(-Math.PI / 2 + d, target + 1), pt(-Math.PI / 2 + d * 1.6, target - 3 - rnd(k + 130) * 4)]) : [];
  const lab = [[W.layers[0], 85, -56], [W.layers[1], 70, -30], [W.layers[2], 53, -4], [W.layers[3], 42, 22], ["Luz", 0, 48]];
  const reached = W.layers[depth];
  return /* @__PURE__ */ React.createElement("div", { style: { marginTop: 8, padding: 8, background: "white", border: "1px solid #e3ecec", borderRadius: 7 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, fontWeight: 700, color: "#556", marginBottom: 6 } }, W.title, " \xB7 profundidad (opcional)"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4, marginBottom: 6 } }, W.btn.map((b, i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: b,
      onClick: () => onDepth(i),
      "aria-label": `Profundidad ${organ} ${b}`,
      "aria-pressed": depth === i,
      style: { flex: 1, padding: "5px 2px", fontSize: 10, border: "none", borderRadius: 5, cursor: "pointer", background: depth === i ? TEAL : "#eceeee", color: depth === i ? "white" : "#556", fontWeight: depth === i ? 700 : 500 }
    },
    b
  ))), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 300 236", role: "img", "aria-label": `${W.title}: el n\xF3dulo llega hasta la capa ${reached.toLowerCase()}`, style: { width: "100%", height: "auto", display: "block" } }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("radialGradient", { id: `wsNod${organ}`, cx: "45%", cy: "30%", r: "75%" }, /* @__PURE__ */ React.createElement("stop", { offset: "0", stopColor: "#b5485c" }), /* @__PURE__ */ React.createElement("stop", { offset: "0.55", stopColor: PAL.lesion }), /* @__PURE__ */ React.createElement("stop", { offset: "1", stopColor: "#5e1a27" }))), W.top && /* @__PURE__ */ React.createElement("ellipse", { cx, cy: 15, rx: 66, ry: 9, fill: organ === "FB" ? "#eab4c2" : "#e8bcc7", stroke: "#c98fa0", strokeWidth: "1" }), W.top ? /* @__PURE__ */ React.createElement("text", { x: cx - 70, y: 18.5, fontSize: "10", textAnchor: "end", fill: "#7a4a58" }, W.top) : /* @__PURE__ */ React.createElement("text", { x: cx, y: 11, fontSize: "10", textAnchor: "middle", fill: "#99a" }, W.topText), /* @__PURE__ */ React.createElement("circle", { cx, cy, r: R.ser, fill: col.ser, stroke: "#d9b9a4", strokeWidth: "1" }), /* @__PURE__ */ React.createElement("circle", { cx, cy, r: R.lon, fill: col.lon }), Array.from({ length: 36 }, (_, i) => {
    const a = i / 36 * Math.PI * 2, p0 = pt(a, R.circ + 2), p1 = pt(a, R.lon - 2);
    return /* @__PURE__ */ React.createElement("line", { key: i, x1: f1(p0[0]), y1: f1(p0[1]), x2: f1(p1[0]), y2: f1(p1[1]), stroke: "rgba(255,255,255,0.16)", strokeWidth: "0.8" });
  }), /* @__PURE__ */ React.createElement("circle", { cx, cy, r: R.circ, fill: col.circ }), [68, 64, 60.5].map((r) => /* @__PURE__ */ React.createElement("circle", { key: r, cx, cy, r, fill: "none", stroke: "rgba(255,255,255,0.14)", strokeWidth: "0.8" })), /* @__PURE__ */ React.createElement("circle", { cx, cy, r: R.sub, fill: col.sub }), /* @__PURE__ */ React.createElement("circle", { cx, cy, r: R.muc, fill: col.muc }), /* @__PURE__ */ React.createElement("path", { d: lumen, fill: col.lum, stroke: col.lumS, strokeWidth: "1" }), spOut.map((s, k) => /* @__PURE__ */ React.createElement("line", { key: "o" + k, x1: f1(s[0][0]), y1: f1(s[0][1]), x2: f1(s[1][0]), y2: f1(s[1][1]), stroke: "#6e2231", strokeWidth: k % 2 ? 1 : 1.5, strokeLinecap: "round" })), /* @__PURE__ */ React.createElement("path", { d: nodule, fill: `url(#wsNod${organ})`, stroke: "#5e1a27", strokeWidth: "1" }), spIn.map((s, k) => /* @__PURE__ */ React.createElement("line", { key: "i" + k, x1: f1(s[0][0]), y1: f1(s[0][1]), x2: f1(s[1][0]), y2: f1(s[1][1]), stroke: "#6e2231", strokeWidth: "1", strokeLinecap: "round" })), lab.map(([name, r, dy]) => {
    const p = r ? pt(Math.asin(dy / r), r) : [cx + 12, cy + 12], on = name === reached;
    return /* @__PURE__ */ React.createElement("g", { key: name }, /* @__PURE__ */ React.createElement("line", { x1: f1(p[0]), y1: f1(p[1]), x2: "208", y2: cy + dy, stroke: on ? TEAL : "#9aa", strokeWidth: on ? 1.2 : 0.8 }), /* @__PURE__ */ React.createElement("circle", { cx: f1(p[0]), cy: f1(p[1]), r: "1.8", fill: on ? TEAL : "#9aa" }), /* @__PURE__ */ React.createElement("text", { x: "212", y: cy + dy + 3.5, fontSize: "11", fill: on ? TEAL : "#556", fontWeight: on ? 700 : 400 }, name));
  }), /* @__PURE__ */ React.createElement("text", { x: cx, y: 229, fontSize: "10", textAnchor: "middle", fill: "#99a" }, W.bottom)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, color: "#334", marginTop: 4 } }, W.txt[depth]), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 9.5, color: "#9aa", marginTop: 3 } }, W.note));
}
function EnzianApp() {
  const mountRef = useRef(null);
  const [vals, setVals] = useState({});
  const [copied, setCopied] = useState(false);
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" ? window.innerWidth < 760 : false);
  const [hover, setHover] = useState(null);
  const [labelsOn, setLabelsOn] = useState(true);
  const [boneOn, setBoneOn] = useState(true);
  const [nervesOn, setNervesOn] = useState(false);
  const [levatorOn, setLevatorOn] = useState(false);
  const [depths, setDepths] = useState({ C: 1, FI: 1, FB: 1 });
  const staticRef = useRef(null);
  const allRef = useRef([]);
  const hitRef = useRef([]);
  const rotRef = useRef({ yaw: 0.5, pitch: 0.3, zoom: 1.35, tyaw: 0.5, tpitch: 0.3, tzoom: 1.35 });
  const hoverRef = useRef(null);
  const flashRef = useRef(null);
  const flashTimer = useRef(null);
  const faRef = useRef(false);
  const labelsRef = useRef(true);
  const boneRef = useRef(true);
  const nervesRef = useRef(false);
  const levatorRef = useRef(false);
  const wakeRef = useRef(null);
  const flash = (codeKey) => {
    flashRef.current = codeKey;
    if (wakeRef.current) wakeRef.current();
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => {
      flashRef.current = null;
      if (wakeRef.current) wakeRef.current();
    }, 750);
  };
  const gv = (k) => vals[k] || 0;
  const setV = (k, val) => {
    setVals((p) => ({ ...p, [k]: val }));
    flash(k);
  };
  const tap = (codeKey) => setVals((p) => TOGGLES.has(codeKey) ? { ...p, [codeKey]: p[codeKey] ? 0 : 1 } : { ...p, [codeKey]: ((p[codeKey] || 0) + 1) % 4 });
  const reset = () => {
    setVals({});
    setDepths({ C: 1, FI: 1, FB: 1 });
  };
  const setDepth = (organ, i) => {
    setDepths((d) => ({ ...d, [organ]: i }));
    flash(organ);
  };
  const seg = (l, r) => `${l || 0}/${r || 0}`;
  const code = (() => {
    const base = `P${gv("P")} O${seg(vals.O_l, vals.O_r)} T${seg(vals.T_l, vals.T_r)} A${gv("A")} B${seg(vals.B_l, vals.B_r)} C${gv("C")}`;
    const F = [];
    if (vals.FA) F.push("FA");
    if (vals.FB) F.push("FB");
    if (vals.FU_r || vals.FU_l) {
      const s = [];
      if (vals.FU_r) s.push("r");
      if (vals.FU_l) s.push("l");
      F.push(`FU(${s.join(",")})`);
    }
    if (vals.FI) F.push("FI");
    if (vals.FO) F.push(`F(${(vals.FO_text || "otra").trim()})`);
    return `#Enzian ${base}${F.length ? " " + F.join(" ") : ""}`;
  })();
  const copy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement("textarea");
        ta.value = code;
        ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
    }
  };
  useEffect(() => {
    const onR = () => setNarrow(window.innerWidth < 760);
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:none";
    mount.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    staticRef.current = buildStatic();
    allRef.current = staticRef.current.concat(buildUterus(!!vals.FA), buildTubes(vals), buildLesions(vals));
    faRef.current = !!vals.FA;
    let W = 1, H = 1, dpr = 1;
    const resize = () => {
      const r = mount.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (wakeRef.current) wakeRef.current();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    const rot = rotRef.current;
    const D = 46, C = [0, -0.6, 0];
    let cyw = 1, syw = 0, cp = 1, sp = 0, S = 1;
    const pointers = /* @__PURE__ */ new Map();
    const RP = (x, y, z) => {
      const dx = x - C[0], dy = y - C[1], dz = z - C[2];
      const x1 = dx * cyw + dz * syw, z1 = -dx * syw + dz * cyw;
      const y2 = dy * cp - z1 * sp, z2 = dy * sp + z1 * cp;
      const f = D / (D - z2 * 0.7);
      return [W / 2 - x1 * f * S, H / 2 - y2 * f * S, z2, f];
    };
    const drawEll = (part, hit) => {
      const p2 = part.samp.map((s) => {
        const p = RP(s[0], s[1], s[2]);
        return { x: p[0], y: p[1] };
      });
      const hp = hull(p2);
      let cx = 0, cy = 0;
      hp.forEach((p) => {
        cx += p.x;
        cy += p.y;
      });
      cx /= hp.length;
      cy /= hp.length;
      let rad = 0;
      hp.forEach((p) => {
        rad = Math.max(rad, Math.hypot(p.x - cx, p.y - cy));
      });
      const dz = RP(part.c[0], part.c[1], part.c[2])[2];
      const df = Math.max(0.8, Math.min(1.14, 0.97 + dz * 0.022));
      const rgb = dshade(part.rgb, df);
      let op = part.opacity || 1;
      if (part.code === "FA" && faRef.current) op = 0.85;
      const lx = cx - rad * 0.32, ly = cy - rad * 0.4;
      const grd = ctx.createRadialGradient(lx, ly, rad * 0.05, cx, cy, rad * 1.06);
      grd.addColorStop(0, css(mixTo(rgb, 0.58, WARM)));
      grd.addColorStop(0.2, css(mixTo(rgb, 0.32, WARM)));
      grd.addColorStop(0.52, css(rgb));
      grd.addColorStop(0.84, css(mixTo(rgb, 0.2, COOL)));
      grd.addColorStop(1, css(mixTo(rgb, 0.42, COOL)));
      ctx.globalAlpha = op;
      if (part.flat) {
        smoothClosed(ctx, hp);
        ctx.fillStyle = grd;
        ctx.fill();
      } else {
        ctx.save();
        ctx.shadowColor = "rgba(55,35,45,0.22)";
        ctx.shadowBlur = Math.max(5, rad * 0.2);
        ctx.shadowOffsetX = rad * 0.05;
        ctx.shadowOffsetY = rad * 0.12;
        smoothClosed(ctx, hp);
        ctx.fillStyle = grd;
        ctx.fill();
        ctx.restore();
      }
      if ((part.mottle || part.vessels) && !part.flat) {
        ctx.save();
        smoothClosed(ctx, hp);
        ctx.clip();
        if (part.mottle) part.mottle.forEach((m) => {
          const pr = RP(m[0], m[1], m[2]);
          if (pr[2] < dz - 0.2) return;
          const mr = rad * 0.55, mg = ctx.createRadialGradient(pr[0], pr[1], 0, pr[0], pr[1], mr);
          mg.addColorStop(0, css(mixTo(rgb, 0.16, COOL), 0.18 * op));
          mg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(pr[0], pr[1], mr, 0, Math.PI * 2);
          ctx.fill();
        });
        if (part.vessels) {
          ctx.lineCap = "round";
          part.vessels.forEach((vs) => {
            const proj = vs.map((p) => RP(p[0], p[1], p[2]));
            if (proj[Math.floor(proj.length / 2)][2] < dz - 0.2) return;
            pathOpen(ctx, proj.map((p) => ({ x: p[0], y: p[1] })));
            ctx.lineWidth = Math.max(0.8, rad * 0.022);
            ctx.strokeStyle = "rgba(150,42,56,0.16)";
            ctx.stroke();
          });
        }
        ctx.restore();
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = css(mixTo(rgb, 0.5, DARK), part.flat ? 0.42 : 0.36);
      smoothClosed(ctx, hp);
      ctx.stroke();
      if (!part.flat) {
        ctx.save();
        ctx.translate(-1, -1.4);
        smoothClosed(ctx, hp);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = css(mixTo(rgb, 0.5, WARM), 0.35);
        ctx.stroke();
        ctx.restore();
        ctx.save();
        smoothClosed(ctx, hp);
        ctx.clip();
        let sg = ctx.createRadialGradient(lx, ly, 0, lx, ly, rad * 0.5);
        sg.addColorStop(0, `rgba(255,255,255,${0.3 * op})`);
        sg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(cx - rad * 1.3, cy - rad * 1.3, rad * 2.6, rad * 2.6);
        sg = ctx.createRadialGradient(lx, ly, 0, lx, ly, rad * 0.18);
        sg.addColorStop(0, `rgba(255,255,255,${0.5 * op})`);
        sg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
        ctx.restore();
      }
      if (part.code && (part.code === hoverRef.current || part.code === flashRef.current)) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = TEAL;
        ctx.lineWidth = 2.5;
        smoothClosed(ctx, hp);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (part.code) hit.push({ code: part.code, depth: dz, kind: "poly", poly: hp });
    };
    const drawTube = (part, hit) => {
      const proj = part.pts.map((p) => RP(p[0], p[1], p[2]));
      const p2 = proj.map((p) => ({ x: p[0], y: p[1] }));
      const mid = proj[Math.floor(proj.length / 2)];
      const dz = mid[2];
      const w = Math.max(part.faint ? 0.8 : 1.6, 2 * part.r * mid[3] * S);
      const df = Math.max(0.8, Math.min(1.14, 0.97 + dz * 0.022));
      const rgb = dshade(part.rgb, df);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalAlpha = part.opacity || 1;
      pathOpen(ctx, p2);
      ctx.lineWidth = w + 2.4;
      ctx.strokeStyle = css(mixTo(rgb, 0.5, DARK), part.faint ? 0.22 : 0.42);
      ctx.stroke();
      pathOpen(ctx, p2);
      ctx.lineWidth = w;
      ctx.strokeStyle = css(rgb, part.faint ? 0.5 : 1);
      ctx.stroke();
      if (!part.faint) {
        ctx.save();
        ctx.translate(1.2, 1.6);
        pathOpen(ctx, p2);
        ctx.lineWidth = Math.max(1, w * 0.5);
        ctx.strokeStyle = css(mixTo(rgb, 0.26, COOL), 0.5);
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.translate(-1.3, -1.8);
        pathOpen(ctx, p2);
        ctx.lineWidth = Math.max(1, w * 0.34);
        ctx.strokeStyle = css(mixTo(rgb, 0.55, WARM), 0.62);
        ctx.stroke();
        ctx.restore();
      }
      if (part.code && (part.code === hoverRef.current || part.code === flashRef.current)) {
        ctx.globalAlpha = 1;
        pathOpen(ctx, p2);
        ctx.lineWidth = w + 3;
        ctx.strokeStyle = TEAL;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (part.code) hit.push({ code: part.code, depth: dz, kind: "tube", pts: p2, w });
    };
    const LGX = -0.55, LGY = -0.83;
    const projTube = (p) => {
      const n = p.S3.length;
      if (!p._X || p._X.length !== n) {
        p._X = new Float32Array(n);
        p._Y = new Float32Array(n);
        p._Z = new Float32Array(n);
        p._W = new Float32Array(n);
        p._NX = new Float32Array(n);
        p._NY = new Float32Array(n);
        p._HL = new Float32Array(n);
        p._HR = new Float32Array(n);
        p._F = new Float32Array(n);
        p._E = new Uint8Array(n);
      }
      for (let i = 0; i < n; i++) {
        const s = p.S3[i], q = RP(s[0], s[1], s[2]);
        p._X[i] = q[0];
        p._Y[i] = q[1];
        p._Z[i] = q[2];
        p._F[i] = q[3];
        p._W[i] = Math.max(1.6, 2 * p.R[i] * q[3] * S);
      }
      for (let i = 0; i < n; i++) {
        const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
        const scr = Math.hypot(p._X[b] - p._X[a], p._Y[b] - p._Y[a]) / (b - a || 1);
        p._E[i] = scr < 0.45 * p.D3[i] * p._F[i] * S ? 1 : 0;
      }
      let nx = 1, ny = 0;
      for (let i = 0; i < n; i++) {
        const a = i > 0 ? i - 1 : 0, b = i < n - 1 ? i + 1 : n - 1;
        const tx = p._X[b] - p._X[a], ty = p._Y[b] - p._Y[a], l = Math.hypot(tx, ty);
        if (l > 1e-3) {
          let mx = -ty / l, my = tx / l;
          if (i > 0 && mx * nx + my * ny < 0) {
            mx = -mx;
            my = -my;
          }
          nx = mx;
          ny = my;
        }
        p._NX[i] = nx;
        p._NY[i] = ny;
      }
      for (let i = 0; i < n; i++) {
        p._HL[i] = p._W[i] / 2;
        p._HR[i] = p._W[i] / 2;
      }
      for (let i = 1; i < n - 1; i++) {
        const ax = p._X[i] - p._X[i - 1], ay = p._Y[i] - p._Y[i - 1], bx = p._X[i + 1] - p._X[i], by = p._Y[i + 1] - p._Y[i];
        const l1 = Math.hypot(ax, ay), l2 = Math.hypot(bx, by);
        if (l1 < 1e-3 || l2 < 1e-3 || p._E[i]) continue;
        const u1x = ax / l1, u1y = ay / l1, u2x = bx / l2, u2y = by / l2;
        const th = Math.atan2(Math.abs(u1x * u2y - u1y * u2x), u1x * u2x + u1y * u2y);
        if (th < 1e-4) continue;
        const lim = (l1 + l2) / 2 / th * 0.98;
        if ((u2x - u1x) * p._NX[i] + (u2y - u1y) * p._NY[i] > 0) p._HL[i] = Math.min(p._HL[i], lim);
        else p._HR[i] = Math.min(p._HR[i], lim);
      }
    };
    const PROF_S = [-1, -0.75, -0.45, -0.15, 0.15, 0.4, 0.62, 0.85, 1];
    const tubeStops = (rgb, nl, hydro) => PROF_S.map((s) => {
      const c = Math.sqrt(Math.max(0, 1 - s * s));
      const lam = Math.max(0, s * 0.72 * nl + c * 0.69);
      const spec = Math.pow(Math.max(0, s * 0.392 * nl + c * 0.92), hydro ? 40 : 22);
      const rim = Math.pow(Math.abs(s), 6);
      let col = mixTo(rgb, (1 - (0.4 + 0.6 * lam)) * 0.55 + rim * 0.12, COOL);
      if (hydro) col = mixTo(col, rim * 0.55, [176, 96, 116]);
      col = mixTo(col, spec * (hydro ? 0.9 : 0.6), WARM);
      return [(s + 1) / 2, css(col)];
    });
    const musStops = (rgb, nl) => PROF_S.map((s) => {
      const c = Math.sqrt(Math.max(0, 1 - s * s));
      const lam = Math.max(0, s * 0.3 * nl + c * 0.85);
      let col = mixTo(rgb, (1 - (0.5 + 0.5 * lam)) * 0.5 + Math.pow(Math.abs(s), 4) * 0.1, COOL);
      col = mixTo(col, Math.pow(Math.max(0, s * 0.25 * nl + c * 0.95), 6) * 0.1, WARM);
      return [(s + 1) / 2, css(col)];
    });
    const TENDON = toRGB(PAL.tendon);
    const drawSeg = (p, k, hit) => {
      const n = p.S3.length, i0 = p.segs[k][0], i1 = p.segs[k][1], a = i0 > 0 ? i0 - 1 : 0;
      const X = p._X, Y = p._Y, Z = p._Z, Wd = p._W, NX = p._NX, NY = p._NY;
      const code2 = p.segCode[k], base = p.segRGB[k], im = i0 + i1 >> 1, hw = Wd[im] / 2;
      const shadeAt = (j) => dshade(base, Math.max(0.8, Math.min(1.14, 0.97 + Z[j] * 0.022)));
      const gradFor = (f, t) => {
        let nx = NX[f] + NX[t], ny = NY[f] + NY[t];
        const nn = Math.hypot(nx, ny) || 1;
        nx /= nn;
        ny /= nn;
        const m = f + t >> 1, m2 = p.fibers ? f + t + 1 >> 1 : m, cx = (X[m] + X[m2]) / 2, cy = (Y[m] + Y[m2]) / 2, h = (Wd[m] + Wd[m2]) / 4;
        const g = ctx.createLinearGradient(cx - nx * h, cy - ny * h, cx + nx * h, cy + ny * h);
        (p.fibers ? musStops(shadeAt(m), nx * LGX + ny * LGY) : tubeStops(shadeAt(m), nx * LGX + ny * LGY, p.hydro)).forEach(([o, c]) => g.addColorStop(o, c));
        return g;
      };
      const HL = p._HL, HR = p._HR;
      const side = (sd, f, t, cont) => {
        for (let i = f; i <= t; i++) {
          const h = sd > 0 ? HL[i] : -HR[i], x = X[i] + NX[i] * h, y = Y[i] + NY[i] * h;
          if (i === f && !cont) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      };
      ctx.globalAlpha = 1;
      if (p.segs.length === 1 && hw < 3.5 && !p.fibers) {
        const rgbT = shadeAt(im), hlT = code2 && (code2 === hoverRef.current || code2 === flashRef.current);
        const line = (off) => {
          ctx.beginPath();
          for (let i = i0; i <= i1; i++) {
            const x = X[i] + NX[i] * off, y = Y[i] + NY[i] * off;
            if (i === i0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        };
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        line(0);
        ctx.strokeStyle = hlT ? TEAL : css(mixTo(rgbT, 0.26, DARK));
        ctx.lineWidth = Wd[im] + (hlT ? 3 : 1.2);
        ctx.stroke();
        line(0);
        ctx.strokeStyle = css(rgbT);
        ctx.lineWidth = Wd[im];
        ctx.stroke();
        const sgl = NX[im] * LGX + NY[im] * LGY >= 0 ? 1 : -1;
        line(sgl * hw * 0.35);
        ctx.strokeStyle = css(mixTo(rgbT, 0.45, WARM));
        ctx.lineWidth = Math.max(0.6, Wd[im] * 0.3);
        ctx.stroke();
        if (code2) {
          const pts = [];
          for (let i = i0; i <= i1; i++) pts.push({ x: X[i], y: Y[i] });
          hit.push({ code: code2, depth: Z[im], kind: "tube", pts, w: Wd[im] });
        }
        return;
      }
      const a0 = p.fibers ? i0 : a;
      const extV = (j, q) => {
        const tx = X[j] - X[q], ty = Y[j] - Y[q], tl = Math.hypot(tx, ty);
        if (tl < 1e-3) return null;
        const e = Math.min(1.5, tl * 0.5) / tl;
        return [tx * e, ty * e];
      };
      const xb = !p.fibers ? null : i0 > 0 ? extV(i0, i0 - 1) : p.closed ? extV(n - 1, n - 2) : null;
      const xf = !p.fibers ? null : i1 < n - 1 ? extV(i1 + 1, i1) : p.closed ? extV(1, 0) : null;
      let gs = a0;
      for (let i = a0 + 1; i <= i1; i++) {
        const cosT = NX[gs] * NX[i] + NY[gs] * NY[i], dw = Math.abs(Wd[i] - Wd[gs]) / Math.max(2, Wd[gs]);
        if (i === i1 || cosT < (p.hydro ? 0.998 : p.fibers ? 0.985 : 0.9925) || dw > (p.fibers ? 0.08 : 0.06)) {
          const f = p.fibers ? gs : Math.max(a0, gs - 1), b0 = !p.fibers ? null : f === i0 ? xb : extV(f, f - 1), f1 = i === i1 && xf;
          ctx.fillStyle = gradFor(gs, i);
          ctx.beginPath();
          if (b0) ctx.moveTo(X[f] + NX[f] * HL[f] - b0[0], Y[f] + NY[f] * HL[f] - b0[1]);
          side(1, f, i, b0);
          if (f1) {
            ctx.lineTo(X[i] + NX[i] * HL[i] + xf[0], Y[i] + NY[i] * HL[i] + xf[1]);
            ctx.lineTo(X[i] - NX[i] * HR[i] + xf[0], Y[i] - NY[i] * HR[i] + xf[1]);
          }
          for (let j = i; j >= f; j--) ctx.lineTo(X[j] - NX[j] * HR[j], Y[j] - NY[j] * HR[j]);
          if (b0) ctx.lineTo(X[f] - NX[f] * HR[f] - b0[0], Y[f] - NY[f] * HR[f] - b0[1]);
          ctx.closePath();
          ctx.fill();
          gs = i;
        }
      }
      for (let i = i0; i <= i1; i++) if ((i === 0 || i === n - 1) && !p.closed && !p.tendT || p._E[i] && !p.fibers) {
        ctx.fillStyle = gradFor(i, i);
        ctx.beginPath();
        ctx.arc(X[i], Y[i], Wd[i] / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      const rgb = shadeAt(im);
      const taeniaAt = (i, k2) => {
        const uu = p.TU && p.TU[i];
        if (!uu) return null;
        const u = uu[k2], vz = u[1] * sp + (-u[0] * syw + u[2] * cyw) * cp;
        if (vz < 0.06) return null;
        const s3 = p.S3[i], r = p.R0[i] * 0.88, q = RP(s3[0] + u[0] * r, s3[1] + u[1] * r, s3[2] + u[2] * r);
        return { x: q[0], y: q[1], f: q[3], vz };
      };
      const lim = i1 - i0 >= 2 ? i1 - 2 : i1;
      p.foldIdx.forEach((j0) => {
        if (j0 < i0 || j0 >= i1) return;
        const j = Math.min(j0, lim);
        const sTs = [0, 1, 2].map((k2) => taeniaAt(j, k2)).filter((tn) => tn && tn.vz > 0.15).map((tn) => Math.max(-0.9, Math.min(0.9, ((tn.x - X[j]) * NX[j] + (tn.y - Y[j]) * NY[j]) / Math.max(1, Wd[j] / 2)))).sort((x, y) => x - y);
        const groove = (jj, s0, s1, w) => {
          if (s1 - s0 < 0.12) return;
          const h = Wd[jj] / 2, tx = NY[jj], ty = -NX[jj];
          const dz = Z[Math.min(n - 1, jj + 1)] - Z[Math.max(0, jj - 1)];
          const b = (dz > 0 ? -1 : 1) * h * 0.3 * ((s1 - s0) / 1.8), o = Math.max(0.8, h * 0.1) * (b > 0 ? 1 : -1);
          const off = (s) => s >= 0 ? s * HL[jj] : s * HR[jj];
          const ax = X[jj] + NX[jj] * off(s1), ay = Y[jj] + NY[jj] * off(s1), bx = X[jj] + NX[jj] * off(s0), by = Y[jj] + NY[jj] * off(s0);
          const mx = X[jj] + NX[jj] * off((s0 + s1) / 2), my = Y[jj] + NY[jj] * off((s0 + s1) / 2);
          const arc = (d) => {
            ctx.beginPath();
            ctx.moveTo(ax + tx * d, ay + ty * d);
            ctx.quadraticCurveTo(mx + tx * (b + d), my + ty * (b + d), bx + tx * d, by + ty * d);
          };
          ctx.lineCap = "round";
          arc(0);
          ctx.strokeStyle = css(mixTo(rgb, 0.5, COOL), 0.12 * w);
          ctx.lineWidth = Math.max(2, h * 0.28);
          ctx.stroke();
          arc(0);
          ctx.strokeStyle = css(mixTo(rgb, 0.42, COOL), 0.16 * w);
          ctx.lineWidth = Math.max(0.7, h * 0.045);
          ctx.stroke();
          arc(o);
          ctx.strokeStyle = css(mixTo(rgb, 0.6, WARM), 0.18 * w);
          ctx.lineWidth = Math.max(0.7, h * 0.06);
          ctx.stroke();
        };
        if (!sTs.length) {
          groove(j, -0.78, 0.78, 0.85);
          return;
        }
        const g = 0.15, cuts = [-0.88].concat(...sTs.map((s) => [s - g, s + g]), [0.88]);
        for (let q = 0; q + 1 < cuts.length; q += 2) groove(Math.min(lim, j + q / 2 % 2 * 3), cuts[q], cuts[q + 1], 1);
      });
      if (p.TU) {
        const band = (k2) => {
          const pts = [];
          for (let i = a; i <= i1; i++) {
            const tn = taeniaAt(i, k2);
            const fade = tn ? Math.min(1, Math.max(0, (p.T[i] - p.taenia.from) / 0.05)) : 0;
            const sh = tn ? tn.vz * Math.min(1, Math.max(0, (tn.vz - 0.55) / 0.25)) : 0;
            pts.push(tn ? { x: tn.x, y: tn.y, w: 0.32 * p.R0[i] * tn.f * S * sh * fade } : null);
          }
          let run = [];
          const draw = () => {
            if (run.length >= 2) {
              const m = run.length, nx = [], ny = [];
              for (let q = 0; q < m; q++) {
                const p0 = run[Math.max(0, q - 1)], p1 = run[Math.min(m - 1, q + 1)], dx = p1.x - p0.x, dy = p1.y - p0.y, l = Math.hypot(dx, dy) || 1;
                nx.push(-dy / l);
                ny.push(dx / l);
              }
              ctx.beginPath();
              for (let q = 0; q < m; q++) {
                const h = run[q].w / 2;
                if (q) ctx.lineTo(run[q].x + nx[q] * h, run[q].y + ny[q] * h);
                else ctx.moveTo(run[q].x + nx[q] * h, run[q].y + ny[q] * h);
              }
              for (let q = m - 1; q >= 0; q--) {
                const h = run[q].w / 2;
                ctx.lineTo(run[q].x - nx[q] * h, run[q].y - ny[q] * h);
              }
              ctx.closePath();
              ctx.fillStyle = css(mixTo(rgb, 0.17, WARM));
              ctx.fill();
              ctx.beginPath();
              run.forEach((q, k22) => k22 ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y));
              ctx.lineCap = "round";
              ctx.lineJoin = "round";
              ctx.strokeStyle = css(mixTo(rgb, 0.42, WARM), 0.3);
              ctx.lineWidth = Math.max(0.6, run[m >> 1].w * 0.22);
              ctx.stroke();
            }
            run = [];
          };
          pts.forEach((q) => {
            if (q && q.w > 0.3) run.push(q);
            else draw();
          });
          draw();
        };
        band(0);
        band(1);
        band(2);
      }
      if (p.fibers && p.fib) {
        const T = p.T, cum = p.cum, lw = Math.max(0.45, hw * 0.085);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let tone = 0; tone < 2; tone++) {
          ctx.beginPath();
          p.fib.forEach((fb) => {
            if (fb.tone !== tone) return;
            let on = false, x = 0, y = 0;
            for (let i = i0; i <= i1; i++) {
              if (T[i] < fb.t0 || T[i] > fb.t1) {
                on = false;
                continue;
              }
              const o = fb.s + fb.a * Math.sin(fb.w * cum[i] + fb.ph), h = o >= 0 ? HL[i] : HR[i];
              x = X[i] + NX[i] * o * h;
              y = Y[i] + NY[i] * o * h;
              if (on) ctx.lineTo(x, y);
              else {
                if (i === i0 && xb) {
                  ctx.moveTo(x - xb[0], y - xb[1]);
                  ctx.lineTo(x, y);
                } else ctx.moveTo(x, y);
                on = true;
              }
            }
            if (on && xf) ctx.lineTo(x + xf[0], y + xf[1]);
          });
          ctx.lineWidth = tone ? lw * 0.85 : lw;
          ctx.strokeStyle = tone ? css(mixTo(rgb, 0.42, WARM), 0.34) : css(mixTo(rgb, 0.4, DARK), 0.38);
          ctx.stroke();
        }
        if (p.tendT) {
          const tip = (iA, iB) => {
            const f = Math.min(iA, iB), t = Math.max(iA, iB);
            if (t - f < 1) return;
            const g = ctx.createLinearGradient(X[iA], Y[iA], X[iB], Y[iB]);
            g.addColorStop(0, css(TENDON, 0));
            g.addColorStop(0.6, css(TENDON, 0.5));
            g.addColorStop(1, css(TENDON, 0.8));
            ctx.beginPath();
            side(1, f, t);
            for (let j = t; j >= f; j--) ctx.lineTo(X[j] - NX[j] * HR[j], Y[j] - NY[j] * HR[j]);
            ctx.closePath();
            ctx.fillStyle = g;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(X[iB], Y[iB], Wd[iB] / 2, 0, Math.PI * 2);
            ctx.fillStyle = css(mixTo(rgb, 0.78, TENDON));
            ctx.fill();
          };
          if (i0 === 0) {
            let iA = 0;
            while (iA < i1 && T[iA] < p.tendT) iA++;
            tip(iA, 0);
          }
          if (i1 === n - 1) {
            let iA = n - 1;
            while (iA > i0 && T[iA] > 1 - p.tendT) iA--;
            tip(iA, n - 1);
          }
        }
      }
      if (p.hydro && hw > 5) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        [[0.36, 0.9, 0.3], [-0.2, 1.3, 0.22]].forEach(([off, fr, al]) => {
          ctx.beginPath();
          for (let i = a; i <= i1; i++) {
            const o = (off + Math.sin(i * fr) * 0.08) * (Wd[i] / 2);
            const x = X[i] + NX[i] * o, y = Y[i] + NY[i] * o;
            if (i === a) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(165,52,72,${al})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        });
      }
      const hl = code2 && (code2 === hoverRef.current || code2 === flashRef.current);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = hl ? TEAL : p.fibers ? css(mixTo(rgb, 0.4, DARK), 0.5) : css(mixTo(rgb, 0.26, DARK));
      ctx.lineWidth = hl ? 2.5 : p.fibers ? 0.8 : hw > 3 ? 1 : 0.8;
      const cap = (j, j2) => {
        const tx = X[j] - X[j2], ty = Y[j] - Y[j2];
        if (Math.hypot(tx, ty) < 1e-3) return;
        const r = Wd[j] / 2, a02 = Math.atan2(ty, tx) - Math.PI / 2;
        ctx.moveTo(X[j] + r * Math.cos(a02), Y[j] + r * Math.sin(a02));
        ctx.arc(X[j], Y[j], r, a02, a02 + Math.PI, false);
      };
      ctx.beginPath();
      [1, -1].forEach((sd) => {
        const hh = (j) => sd > 0 ? HL[j] : -HR[j];
        if (xb) ctx.moveTo(X[a0] + NX[a0] * hh(a0) - xb[0], Y[a0] + NY[a0] * hh(a0) - xb[1]);
        side(sd, a0, i1, !!xb);
        if (xf) ctx.lineTo(X[i1] + NX[i1] * hh(i1) + xf[0], Y[i1] + NY[i1] * hh(i1) + xf[1]);
      });
      if (i0 === 0 && !p.closed) cap(0, Math.min(n - 1, 2));
      if (i1 === n - 1 && !p.closed) cap(n - 1, Math.max(0, n - 3));
      ctx.stroke();
      if (code2) {
        const pts = [];
        for (let i = i0; i <= i1; i++) pts.push({ x: X[i], y: Y[i] });
        hit.push({ code: code2, depth: p._Z[im], kind: "tube", pts, w: Math.max(Wd[i0], Wd[i1], Wd[im]) });
      }
    };
    const drawSheet = (v) => {
      const P = v.outline.map((q) => RP(q[0], q[1], q[2])), c = RP(v.c[0], v.c[1], v.c[2]);
      let ext = 1;
      P.forEach((q) => {
        ext = Math.max(ext, Math.hypot(q[0] - c[0], q[1] - c[1]));
      });
      const outline = () => {
        ctx.beginPath();
        P.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]));
        ctx.closePath();
      };
      ctx.globalAlpha = 1;
      const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], ext);
      g.addColorStop(0, css(mixTo(v.rgb, 0.1, WARM), 0.74));
      g.addColorStop(1, css(mixTo(v.rgb, 0.22, COOL), 0.66));
      outline();
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 0.8;
      [0, 1].forEach((par) => {
        ctx.beginPath();
        v.fibers.forEach((f, k) => {
          if (k % 2 !== par) return;
          f.forEach((q, i) => {
            const r = RP(q[0], q[1], q[2]);
            if (i) ctx.lineTo(r[0], r[1]);
            else ctx.moveTo(r[0], r[1]);
          });
        });
        ctx.strokeStyle = css(mixTo(v.rgb, 0.36, par ? WARM : DARK), 0.34);
        ctx.stroke();
      });
      outline();
      ctx.strokeStyle = css(mixTo(v.rgb, 0.35, DARK), 0.4);
      ctx.lineWidth = 1;
      ctx.stroke();
    };
    const drawVeil = (v) => {
      const A1 = RP(v.a1[0], v.a1[1], v.a1[2]), A2 = RP(v.a2[0], v.a2[1], v.a2[2]), B1 = RP(v.b1[0], v.b1[1], v.b1[2]), B2 = RP(v.b2[0], v.b2[1], v.b2[2]);
      const cx = (A1[0] + A2[0] + B1[0] + B2[0]) / 4, cy = (A1[1] + A2[1] + B1[1] + B2[1]) / 4;
      const sag = (P, Q, k) => {
        const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2;
        return [mx + (cx - mx) * k, my + (cy - my) * k];
      };
      const s1 = sag(A1, B1, 0.34), s2 = sag(A2, B2, 0.34);
      const base = mixTo(toRGB(PAL.adh), 0.45, WARM), strand = mixTo(toRGB(PAL.adh), 0.22, DARK), al = v.alpha;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(A1[0], A1[1]);
      ctx.quadraticCurveTo(s1[0], s1[1], B1[0], B1[1]);
      ctx.lineTo(B2[0], B2[1]);
      ctx.quadraticCurveTo(s2[0], s2[1], A2[0], A2[1]);
      ctx.closePath();
      const gx0 = (A1[0] + A2[0]) / 2, gy0 = (A1[1] + A2[1]) / 2, gx1 = (B1[0] + B2[0]) / 2, gy1 = (B1[1] + B2[1]) / 2;
      const g = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
      g.addColorStop(0, css(base, al * 1.2));
      g.addColorStop(0.5, css(base, al * 0.7));
      g.addColorStop(1, css(base, v.fadeB ? 0 : al * 1.2));
      ctx.fillStyle = g;
      ctx.fill();
      const sst = (k) => {
        if (!v.fadeB) return css(strand, k);
        const sg = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
        sg.addColorStop(0, css(strand, k));
        sg.addColorStop(0.55, css(strand, k * 0.75));
        sg.addColorStop(1, css(strand, 0));
        return sg;
      };
      ctx.lineCap = "round";
      for (let k = 0; k < v.strands; k++) {
        const u = (k + 0.5) / v.strands, u2 = Math.min(0.98, Math.max(0.02, u + (k * 53 % 7 - 3) * 0.035));
        const P = [A1[0] + (A2[0] - A1[0]) * u, A1[1] + (A2[1] - A1[1]) * u], Q = [B1[0] + (B2[0] - B1[0]) * u2, B1[1] + (B2[1] - B1[1]) * u2];
        const m = sag(P, Q, 0.12);
        ctx.beginPath();
        ctx.moveTo(P[0], P[1]);
        ctx.quadraticCurveTo(m[0], m[1], Q[0], Q[1]);
        ctx.strokeStyle = sst(Math.min(0.8, al * 1.5));
        ctx.lineWidth = k % 2 ? 1.3 : 0.8;
        ctx.stroke();
      }
      ctx.strokeStyle = sst(Math.min(0.85, al * 1.8));
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(A1[0], A1[1]);
      ctx.quadraticCurveTo(s1[0], s1[1], B1[0], B1[1]);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(A2[0], A2[1]);
      ctx.quadraticCurveTo(s2[0], s2[1], B2[0], B2[1]);
      ctx.stroke();
    };
    const drawSpic = (part, p, r, hit) => {
      const cx = p[0], cy = p[1];
      const seed = Math.abs(part.c[0] * 127.1 + part.c[1] * 311.7 + part.c[2] * 74.7) % 1e3;
      const rnd = (i) => {
        const v = Math.sin(seed + i * 12.9898) * 43758.5453;
        return v - Math.floor(v);
      };
      const ovx = part.oval ? part.oval[0] : 1, ovy = part.oval ? part.oval[1] : 1, om = Math.max(ovx, ovy);
      const ox = ovx / om, oy = ovy / om;
      const rot2 = seed * 0.37, cR = Math.cos(rot2), sR = Math.sin(rot2);
      const tx = (lx, ly) => cx + lx * ox * cR - ly * oy * sR;
      const ty = (lx, ly) => cy + lx * ox * sR + ly * oy * cR;
      ctx.globalAlpha = part.opacity || 1;
      ctx.lineCap = "round";
      ctx.strokeStyle = css(mixTo(part.rgb, 0.32, DARK), 0.72);
      const nS = 12;
      for (let i = 0; i < nS; i++) {
        const a = i / nS * Math.PI * 2 + (rnd(i) - 0.5) * 0.6;
        const len = r * (0.84 + rnd(i + 31) * 0.16);
        ctx.lineWidth = Math.max(0.5, r * 0.07 * (0.5 + rnd(i + 17)));
        const x0 = Math.cos(a) * r * 0.45, y0 = Math.sin(a) * r * 0.45, x1 = Math.cos(a) * len, y1 = Math.sin(a) * len;
        ctx.beginPath();
        ctx.moveTo(tx(x0, y0), ty(x0, y0));
        ctx.lineTo(tx(x1, y1), ty(x1, y1));
        ctx.stroke();
      }
      ctx.save();
      ctx.shadowColor = "rgba(50,20,28,0.28)";
      ctx.shadowBlur = Math.max(2, r * 0.3);
      ctx.shadowOffsetY = r * 0.12;
      const g = ctx.createRadialGradient(tx(-r * 0.3, -r * 0.3), ty(-r * 0.3, -r * 0.3), r * 0.05, cx, cy, r);
      g.addColorStop(0, css(mixTo(part.rgb, 0.45, WARM)));
      g.addColorStop(0.55, css(part.rgb));
      g.addColorStop(1, css(mixTo(part.rgb, 0.45, DARK)));
      ctx.fillStyle = g;
      ctx.beginPath();
      const nP = 13;
      for (let i = 0; i <= nP; i++) {
        const a = i / nP * Math.PI * 2;
        const rr = r * (0.5 + rnd(i + 3) * 0.22);
        const lx = Math.cos(a) * rr, ly = Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(tx(lx, ly), ty(lx, ly));
        else ctx.lineTo(tx(lx, ly), ty(lx, ly));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      if (part.code && (part.code === hoverRef.current || part.code === flashRef.current)) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = TEAL;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * ox * 1.12, r * oy * 1.12, rot2, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (part.code) hit.push({ code: part.code, depth: p[2], kind: "disc", c: [cx, cy], r: r * Math.max(ox, oy) * 1.05 });
    };
    const drawDisc = (part, hit) => {
      const p = RP(part.c[0], part.c[1], part.c[2]);
      const r = Math.max(1.4, part.r * p[3] * S);
      ctx.globalAlpha = part.opacity || 1;
      if (part.spic) {
        drawSpic(part, p, r, hit);
        return;
      }
      const grd = ctx.createRadialGradient(p[0] - r * 0.3, p[1] - r * 0.35, r * 0.05, p[0], p[1], r);
      if (part.endo) {
        grd.addColorStop(0, css(mixTo(part.rgb, 0.28, DARK)));
        grd.addColorStop(0.68, css(part.rgb));
        grd.addColorStop(0.92, css(mixTo(part.rgb, 0.34, WARM)));
        grd.addColorStop(1, css(mixTo(part.rgb, 0.2, DARK)));
      } else {
        grd.addColorStop(0, css(mixTo(part.rgb, 0.5, WARM)));
        grd.addColorStop(0.6, css(part.rgb));
        grd.addColorStop(1, css(mixTo(part.rgb, 0.4, DARK)));
      }
      ctx.save();
      if (!part.endo) {
        ctx.shadowColor = "rgba(50,20,28,0.3)";
        ctx.shadowBlur = Math.max(2, r * 0.25);
        ctx.shadowOffsetY = r * 0.1;
      }
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (part.endo) {
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = css(mixTo(part.rgb, 0.4, WARM));
        ctx.lineWidth = Math.max(1, r * 0.06);
        ctx.beginPath();
        ctx.arc(p[0], p[1], r * 0.94, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (part.code && (part.code === hoverRef.current || part.code === flashRef.current)) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = TEAL;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(p[0], p[1], r + 2, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (part.code) hit.push({ code: part.code, depth: p[2], kind: "disc", c: [p[0], p[1]], r });
    };
    const renderFrame = () => {
      cyw = Math.cos(rot.yaw);
      syw = Math.sin(rot.yaw);
      cp = Math.cos(rot.pitch);
      sp = Math.sin(rot.pitch);
      S = Math.min(W, H) * 0.03 * rot.zoom;
      const bg = ctx.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.5, Math.max(W, H) * 0.72);
      bg.addColorStop(0, "#fdfdfd");
      bg.addColorStop(1, "#ebedef");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      const parts = allRef.current;
      const showBone = boneRef.current;
      const showNerves = nervesRef.current;
      const showLevator = levatorRef.current;
      const items = [];
      parts.forEach((p) => {
        if (p.bone && !showBone || p.nerve && !showNerves || p.levator && !showLevator) return;
        if (p.kind === "tube" && !p.whole) {
          projTube(p);
          p.segs.forEach((sgm, k) => items.push({ p, k, d: p._Z[sgm[0] + sgm[1] >> 1] + (p.zBias || 0) }));
        } else {
          const c = p.kind === "tube" ? p.pts[Math.floor(p.pts.length / 2)] : p.c;
          items.push({ p, k: -1, d: RP(c[0], c[1], c[2])[2] });
        }
      });
      items.sort((x, y) => x.d - y.d);
      const hit = [];
      items.forEach(({ p, k }) => {
        if (k >= 0) drawSeg(p, k, hit);
        else if (p.kind === "ell") drawEll(p, hit);
        else if (p.kind === "tube") drawTube(p, hit);
        else if (p.kind === "veil") drawVeil(p);
        else if (p.kind === "sheet") drawSheet(p);
        else drawDisc(p, hit);
      });
      hitRef.current = hit;
      if (labelsRef.current) {
        ctx.font = "600 11px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        let labs = LABELS;
        if (showBone) labs = labs.concat(BONE_LABELS);
        if (showLevator) labs = labs.concat(MUSCLE_LABELS);
        const placed = [];
        const hits = (x0, x1, y0, y1) => placed.some((q) => x0 < q[1] && x1 > q[0] && y0 < q[3] && y1 > q[2]);
        labs.forEach((Lb) => {
          const pr = RP(Lb.p[0], Lb.p[1], Lb.p[2]);
          if (pr[2] < (MUSCLE_LABELS.indexOf(Lb) >= 0 ? -0.6 : -1.5)) return;
          const bone = BONE_LABELS.indexOf(Lb) >= 0, hw2 = ctx.measureText(Lb.t).width / 2 + 2;
          let y = pr[1] + 3;
          for (const dy of [0, 13, -13, 26, -26]) {
            if (!hits(pr[0] - hw2, pr[0] + hw2, pr[1] + 3 + dy - 10, pr[1] + 3 + dy + 3)) {
              y = pr[1] + 3 + dy;
              break;
            }
          }
          placed.push([pr[0] - hw2, pr[0] + hw2, y - 10, y + 3]);
          ctx.lineJoin = "round";
          ctx.lineWidth = 3;
          ctx.strokeStyle = "rgba(255,255,255,0.9)";
          ctx.strokeText(Lb.t, pr[0], y);
          ctx.fillStyle = bone ? "#5a4e30" : "#2a3838";
          ctx.fillText(Lb.t, pr[0], y);
        });
      }
    };
    const EPS = 1e-3;
    const settled = () => pointers.size === 0 && Math.abs(rot.tyaw - rot.yaw) < EPS && Math.abs(rot.tpitch - rot.pitch) < EPS && Math.abs(rot.tzoom - rot.zoom) < EPS;
    let raf = null, running = false;
    const loop = () => {
      rot.yaw += (rot.tyaw - rot.yaw) * 0.15;
      rot.pitch += (rot.tpitch - rot.pitch) * 0.15;
      rot.zoom += (rot.tzoom - rot.zoom) * 0.15;
      if (Math.abs(rot.tyaw - rot.yaw) < EPS) rot.yaw = rot.tyaw;
      if (Math.abs(rot.tpitch - rot.pitch) < EPS) rot.pitch = rot.tpitch;
      if (Math.abs(rot.tzoom - rot.zoom) < EPS) rot.zoom = rot.tzoom;
      renderFrame();
      if (settled()) {
        running = false;
        raf = null;
      } else raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    wakeRef.current = wake;
    wake();
    let moved = false, lastX = 0, lastY = 0, pinch = 0;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const onDown = (e) => {
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        moved = false;
        lastX = e.clientX;
        lastY = e.clientY;
      }
      if (pointers.size === 2) {
        const p = [...pointers.values()];
        pinch = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      }
      wake();
    };
    const onMove = (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) {
        const p = [...pointers.values()];
        const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
        if (pinch) {
          rot.zoom = clamp(rot.zoom * (d / pinch), 0.55, 2.6);
          rot.tzoom = rot.zoom;
        }
        pinch = d;
        wake();
        return;
      }
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      rot.yaw += dx * 7e-3;
      rot.tyaw = rot.yaw;
      rot.pitch = clamp(rot.pitch - dy * 7e-3, -1.35, 1.35);
      rot.tpitch = rot.pitch;
      lastX = e.clientX;
      lastY = e.clientY;
      wake();
    };
    const onUp = (e) => {
      const wasOne = pointers.size === 1;
      pointers.delete(e.pointerId);
      pinch = 0;
      if (wasOne && !moved) {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left, py = e.clientY - rect.top;
        const hits = hitRef.current.slice().sort((a, b) => b.depth - a.depth);
        for (const h of hits) {
          let ok = false;
          if (h.kind === "poly") ok = ptInPoly(px, py, h.poly);
          else if (h.kind === "tube") ok = distPolyline(px, py, h.pts) <= h.w / 2 + 4;
          else ok = Math.hypot(px - h.c[0], py - h.c[1]) <= h.r + 4;
          if (ok) {
            tap(h.code);
            break;
          }
        }
      }
      wake();
    };
    const onWheel = (e) => {
      e.preventDefault();
      rot.zoom = clamp(rot.zoom * (1 - e.deltaY * 1e-3), 0.55, 2.6);
      rot.tzoom = rot.zoom;
      wake();
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      running = false;
      if (flashTimer.current) clearTimeout(flashTimer.current);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("wheel", onWheel);
      wakeRef.current = null;
      try {
        mount.removeChild(canvas);
      } catch (e) {
      }
    };
  }, []);
  useEffect(() => {
    if (staticRef.current) allRef.current = staticRef.current.concat(buildUterus(!!vals.FA), buildTubes(vals), buildLesions(vals));
    faRef.current = !!vals.FA;
    if (wakeRef.current) wakeRef.current();
  }, [vals]);
  useEffect(() => {
    hoverRef.current = hover;
    if (wakeRef.current) wakeRef.current();
  }, [hover]);
  useEffect(() => {
    labelsRef.current = labelsOn;
    if (wakeRef.current) wakeRef.current();
  }, [labelsOn]);
  useEffect(() => {
    boneRef.current = boneOn;
    if (wakeRef.current) wakeRef.current();
  }, [boneOn]);
  useEffect(() => {
    nervesRef.current = nervesOn;
    if (wakeRef.current) wakeRef.current();
  }, [nervesOn]);
  useEffect(() => {
    levatorRef.current = levatorOn;
    if (wakeRef.current) wakeRef.current();
  }, [levatorOn]);
  const isActive = (it) => {
    if (it.type === "grade" || it.type === "toggle") return gv(it.key) > 0;
    if (it.type === "toggleText") return gv("FO") > 0;
    return gv(it.key + "_l") > 0 || gv(it.key + "_r") > 0;
  };
  const topBtn = (active, onClick, label) => /* @__PURE__ */ React.createElement("button", { onClick, "aria-pressed": active, "aria-label": label, style: { padding: "6px 10px", fontSize: 11, border: "none", borderRadius: 7, cursor: "pointer", background: active ? TEAL : "#eef2f2", color: active ? "white" : "#556", fontWeight: 600, boxShadow: "0 1px 3px rgba(0,0,0,0.12)" } }, label);
  const footer = /* @__PURE__ */ React.createElement("div", { style: { ...narrow ? { marginTop: 10 } : {}, padding: narrow ? "10px 14px" : "12px 20px", background: "white", borderTop: "1px solid #eee", fontSize: 11, color: "#667" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 16, marginBottom: 8, flexWrap: "wrap" } }, [{ c: PAL.lesion, l: "N\xF3dulo DIE" }, { c: PAL.endo, l: "Endometrioma" }, { c: PAL.bone, l: "Pelvis \xF3sea" }, { c: PAL.nerve, l: "Nervios aut\xF3nomos" }, { c: PAL.muscle, l: "Piso p\xE9lvico" }].map((it) => /* @__PURE__ */ React.createElement("div", { key: it.l, style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 14, height: 14, background: it.c, borderRadius: 3, display: "inline-block" } }), /* @__PURE__ */ React.createElement("span", null, it.l)))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: narrow ? 10 : 11, color: "#778", marginBottom: 6 } }, /* @__PURE__ */ React.createElement("strong", null, "Autores:"), " Dr. Mauricio Correa D., Ph.D. \xB7 REDEP (Red de Endometriosis y Dolor P\xE9lvico) \xB7 Universidad Austral de Chile"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, lineHeight: 1.45, color: "#9aa", fontSize: narrow ? 10 : 11 } }, /* @__PURE__ */ React.createElement("strong", null, "Disclaimer:"), " Modelo educativo con proporciones promedio y tama\xF1os seg\xFAn umbrales #Enzian. No reemplaza evaluaci\xF3n cl\xEDnica, ecogr\xE1fica, quir\xFArgica o por resonancia."));
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", height: "100dvh", fontFamily: "Segoe UI, sans-serif", background: "#fbfafa" } }, /* @__PURE__ */ React.createElement("div", { style: { padding: narrow ? "12px 64px" : "16px 96px", background: TEAL, color: "white", textAlign: "center", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" } }, /* @__PURE__ */ React.createElement("h1", { style: { margin: "0 0 3px", fontSize: narrow ? 15 : 20, lineHeight: 1.25 } }, "Modelo de reconstrucci\xF3n 3D basado en clasificaci\xF3n #Enzian para orientaci\xF3n del paciente"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: narrow ? 11 : 12.5, opacity: 0.9 } }, "Modelo educativo \xB7 clasificaci\xF3n #Enzian")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: narrow ? "column" : "row", flex: 1, overflow: "hidden", gap: narrow ? 10 : 14, padding: narrow ? 10 : 14, minHeight: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { ...narrow ? { flex: "0 0 auto", height: "46vh", minHeight: 240 } : { flex: 1 }, background: "white", borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", overflow: "hidden", position: "relative", minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: 10, right: 10, zIndex: 4, display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" } }, topBtn(labelsOn, () => setLabelsOn((o) => !o), "Etiquetas"), topBtn(boneOn, () => setBoneOn((o) => !o), "Pelvis"), topBtn(nervesOn, () => setNervesOn((o) => !o), "Nervios"), topBtn(levatorOn, () => setLevatorOn((o) => !o), "M\xFAsculos p\xE9lvicos")), /* @__PURE__ */ React.createElement("div", { ref: mountRef, role: "img", "aria-label": "Modelo 3D interactivo de anatom\xEDa p\xE9lvica con lesiones de endometriosis", style: { flex: 1, position: "relative", minHeight: 0 } }), /* @__PURE__ */ React.createElement("div", { style: { padding: "6px 12px", fontSize: 10.5, color: "#99a", textAlign: "center", borderTop: "1px solid #f0f0f0" } }, "Arrastra para rotar \xB7 pellizca para zoom \xB7 toca un \xF3rgano")), /* @__PURE__ */ React.createElement("div", { style: narrow ? { flex: "1 1 auto", minHeight: 0, overflowY: "auto", overscrollBehavior: "contain", margin: "0 -10px -10px" } : { display: "contents" } }, /* @__PURE__ */ React.createElement("div", { style: { ...narrow ? { flex: "0 0 auto", margin: "0 10px" } : { width: 308, flex: "0 0 308px" }, minHeight: 0, background: "white", borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { ...narrow ? { flex: "0 0 auto" } : { flex: 1, overflowY: "auto" }, padding: 12, borderBottom: "1px solid #eee", minHeight: 80 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "#667", marginBottom: 4 } }, "COMPARTIMENTOS #ENZIAN"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10, color: "#9aa", marginBottom: 10 } }, "P/O: <3 / 3\u20137 / >7 cm \xB7 A/B/C: <1 / 1\u20133 / >3 cm \xB7 T: adherencias (1\u20133) \xB7 F: presencia"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 9 } }, PANEL.map((it) => {
    const active = isActive(it);
    return /* @__PURE__ */ React.createElement("div", { key: it.key, style: { padding: 8, borderRadius: 7, background: active ? "rgba(26,127,127,0.07)" : "#fafafa", border: active ? "1px solid rgba(26,127,127,0.35)" : "1px solid #f0f0f0" } }, /* @__PURE__ */ React.createElement("div", { onMouseEnter: () => setHover(it.type.includes("LR") ? null : it.key), onMouseLeave: () => setHover(null), style: { display: "flex", alignItems: "center", gap: 6, marginBottom: it.type === "grade" || it.type === "toggle" ? 5 : 2 } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 9.5, fontWeight: 700, color: "white", background: active ? TEAL : "#b9c2c2", borderRadius: 4, padding: "1px 5px", minWidth: 22, textAlign: "center" } }, it.key), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11.5, color: "#334", fontWeight: 500, flex: 1 } }, it.label)), it.type === "grade" && /* @__PURE__ */ React.createElement(GradeBtns, { k: it.key, gv, setV }), it.key === "C" && gv("C") > 0 && /* @__PURE__ */ React.createElement(WallSection, { organ: "C", grade: gv("C"), depth: depths.C, onDepth: (i) => setDepth("C", i) }), it.type === "toggle" && /* @__PURE__ */ React.createElement(ToggleBtns, { k: it.key, gv, setV }), (it.key === "FI" || it.key === "FB") && gv(it.key) > 0 && /* @__PURE__ */ React.createElement(WallSection, { organ: it.key, grade: 2, depth: depths[it.key], onDepth: (i) => setDepth(it.key, i) }), it.type === "gradeLR" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Side, { label: "Izq", k: it.key + "_l", gv, setV, setHover }), /* @__PURE__ */ React.createElement(Side, { label: "Der", k: it.key + "_r", gv, setV, setHover })), it.type === "toggleLR" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(SideT, { label: "Izq", k: it.key + "_l", gv, setV, setHover }), /* @__PURE__ */ React.createElement(SideT, { label: "Der", k: it.key + "_r", gv, setV, setHover })), it.type === "toggleText" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(ToggleBtns, { k: "FO", gv, setV }), gv("FO") > 0 && /* @__PURE__ */ React.createElement("input", { "aria-label": "Especificar otra localizaci\xF3n", value: vals.FO_text || "", onChange: (e) => setVals((p) => ({ ...p, FO_text: e.target.value })), placeholder: "especificar (diafragma, ombligo\u2026)", style: { marginTop: 6, width: "100%", boxSizing: "border-box", padding: 6, fontSize: 11, border: "1px solid #ddd", borderRadius: 5 } })));
  }))), /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderBottom: "1px solid #eee" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "#667", marginBottom: 8 } }, "C\xD3DIGO #ENZIAN"), /* @__PURE__ */ React.createElement("div", { style: { padding: 10, background: "#f5f5f5", borderRadius: 6, fontSize: 12, fontFamily: "monospace", color: "#223", wordBreak: "break-word", lineHeight: 1.45, minHeight: 20 } }, code), /* @__PURE__ */ React.createElement("button", { onClick: copy, "aria-label": copied ? "C\xF3digo copiado" : "Copiar c\xF3digo #Enzian", style: { marginTop: 8, width: "100%", padding: 8, fontSize: 11.5, border: "none", borderRadius: 6, cursor: "pointer", background: copied ? TEAL_D : TEAL, color: "white", fontWeight: 600 } }, copied ? "\u2713 Copiado" : "Copiar c\xF3digo")), /* @__PURE__ */ React.createElement("div", { style: { padding: 12 } }, /* @__PURE__ */ React.createElement("button", { onClick: reset, "aria-label": "Limpiar todos los compartimentos", style: { width: "100%", padding: 9, fontSize: 11.5, background: "#f0f0f0", border: "1px solid #ddd", borderRadius: 6, cursor: "pointer", fontWeight: 600, color: "#556" } }, "Limpiar todo"))), narrow && footer)), !narrow && footer);
}

export default EnzianApp;
