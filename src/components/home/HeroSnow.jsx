"use client";
import { useEffect, useRef } from "react";

// ============================================================================
// SYMLOOP — HeroSnow (end-of-year hero, seasonal)
//
// A canvas laid over the hero. A light snow falls outside the logo frame and
// settles in three places:
//   - on the ground of the hero (a low bank),
//   - on the bars of the logo frame (elements marked `data-snow-ledge`),
//   - on the letters of the SYMLOOP name (the svg marked `data-snow-wordmark`).
// Nothing is drawn inside the Symloop box (the element marked `data-snow-shelter`):
// the snow passes behind it, so its content stays clear. The other boxes around
// it (`data-snow-tree`) pile up snow and drop a little when the pointer brushes them.
// The greeting above the box (`data-snow-text`) is written in snow: flakes fall
// into the shape of its letters; where the pointer touches them they drop, and
// new ones snow back into place.
//
// The pointer never pushes snow:
//   - a little snow falls from the pointer while it moves outside the frame (none when it rests),
//   - a falling flake the pointer touches melts and disappears,
//   - typing in the field shakes it: snow comes loose from its lines and from the name, and falls,
//   - snow on the logo and on the other boxes comes off once where the pointer
//     brushes it and falls as a few clumps; nothing settles or flows back under
//     the pointer while it stays, and the cap grows back slowly after it has left,
//   - touching the bank makes a snowball: the snow the pointer passes through
//     is packed into a lumpy ball that rolls with the pointer and grows, leaving
//     a track with small ridges and a few crumbs; it stays where the pointer
//     leaves it, and a click throws it: it lands in a crater.
//
// The canvas never takes pointer events, so the hero stays fully clickable.
// Nothing runs with prefers-reduced-motion, after `until`, when the hero is
// off screen or when the tab is hidden.
// ============================================================================

const COL = 2;                // width of one snow column, px
const MELT_R = 26;            // a falling flake this close to the pointer melts
const MAX_TRAIL = 150;
const MAX_SPARKS = 120;
const BALL_MIN = 8, BALL_MAX = 44;   // radius of a snowball, px
const BALL_PACK = 0.36;       // loose snow packs down when it goes into the ball
const MAX_RESTING = 4;        // snowballs left on the bank at once
const MAX_CLUMPS = 130;
const LOGO_DRAWN_MS = 3100;   // the frame and the name have finished drawing

// Tops of the SYMLOOP letters that can carry snow, in the wordmark's own units (1038 x 130).
const arcTop = (cx, r) => (x) => r - Math.sqrt(Math.max(0, r * r - (x - cx) * (x - cx)));
const WM = [
  { x0: 5, x1: 108, y: (x) => (x < 36.25 ? arcTop(36.25, 36.25)(x) : x > 76.75 ? arcTop(76.75, 36.25)(x) : 0) },   // S
  { x0: 143.6, x1: 161.5, y: () => 0 },                               // Y, left arm
  { x0: 250.5, x1: 268.4, y: () => 0 },                               // Y, right arm
  { x0: 299, x1: 316, y: () => 0 },                                   // M, left
  { x0: 412, x1: 429, y: () => 0 },                                   // M, right
  { x0: 460, x1: 475, y: () => 0 },                                   // L, top of the stem
  { x0: 477, x1: 573, y: () => 115, low: true },                      // L, on the foot
  { x0: 612, x1: 726, y: arcTop(669, 65) },                           // O
  { x0: 773, x1: 887, y: arcTop(830, 65) },                           // O
  { x0: 926, x1: 1034, y: (x) => (x <= 1001.75 ? 0 : arcTop(1001.75, 36.25)(x)) },   // P
];

// `track`: the ledges move with the page (the road section): their place is read again on every frame.
// The height of the ground bank can be set by an element marked `data-snow-ground` in the host (its height is the cap).
// `neutral`: grey-white snow with no blue in it, for a black-and-white scene (the road section).
// `bank={false}`: no loose snow along the bottom and no snowball (the road section: the snow lies only on the scene).
export default function HeroSnow({ until, track = false, neutral = false, bank = true }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const host = canvas.parentElement;
    if (!host) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (until && Date.now() > new Date(until).getTime()) return undefined;

    const ctx = canvas.getContext('2d');
    const C = neutral
      ? { ballShadow: 'rgba(40,40,40,0.34)', ball: ['#ffffff', '#f0f0f0', '#d6d6d6', '#b0b0b0'], dimple: 'rgba(120,120,120,0.36)', bank: ['#f6f6f6', '#e4e4e4', '#cbcbcb'], cap: '#f4f4f4', line: 'rgba(95,95,95,0.5)', chunk: 'rgba(150,150,150,0.45)' }
      : { ballShadow: 'rgba(112,134,164,0.30)', ball: ['#ffffff', '#f1f5fa', '#d3dce8', '#b4c1d2'], dimple: 'rgba(140,160,186,0.36)', bank: ['#ffffff', '#e9eef5', '#c2cddb'], cap: '#ffffff', line: 'rgba(120,142,172,0.55)', chunk: 'rgba(160,178,202,0.45)' };
    const t0 = performance.now();
    let W = 0, H = 0, dpr = 1;
    let flakes = [];
    let trail = [];       // the little snow that falls from the pointer
    let trailDebt = 0;
    let sparks = [];      // fine spray when a thrown snowball lands
    let clumps = [];      // small bits of snow that fall: off the logo, off a rolling ball
    let glints = [];      // points of light on the bank
    let shelter = null;   // the inside of the logo frame: no snow there
    let trees = [];       // snowy things on the sides that drop snow when brushed
    let words = [];       // the greeting, written in snow: one particle per point of its letters
    let ledges = [];
    let held = null;      // the snowball rolling with the pointer
    let resting = [];     // snowballs left on the bank
    let flying = [];      // snowballs thrown by a click
    let raf = 0;
    let last = 0;
    let visible = true;
    let time = 0;
    const ptr = { x: -9999, y: -9999, vx: 0, vy: 0, active: false, px: 0, py: 0, pt: 0 };
    const rand = Math.random;

    let shelterEl = null;
    let open = false;     // the box has been opened to the snow (the visitor is looking at the other choice)
    const inShelter = (x, y) => !open && shelter && x > shelter.x0 && x < shelter.x1 && y > shelter.y0 && y < shelter.y1;
    const spawn = (f, anywhere) => {
      f.x = rand() * W;
      f.y = anywhere ? rand() * H : -8 - rand() * 40;
      f.r = 0.8 + rand() * rand() * 2.6;
      f.a = Math.min(1, 0.3 + rand() * 0.6 + (f.r < 1.6 ? 0.15 : 0));
      f.ph = rand() * 6.283;
      f.sp = (20 + rand() * 30) * (0.7 + f.r / 3.4);
      f.vx = 0;
      f.vy = f.sp;
      f.roll = rand();
      f.melt = 0;
      return f;
    };

    const measure = () => {
      const r = host.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      W = r.width; H = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const small = W < 640;
      const sh = host.querySelector('[data-snow-shelter]');
      shelterEl = sh;
      if (sh) { const b = sh.getBoundingClientRect(); shelter = { x0: b.left - r.left + 2, x1: b.right - r.left - 2, y0: b.top - r.top + 2, y1: b.bottom - r.top }; } else shelter = null;
      trees = Array.from(host.querySelectorAll('[data-snow-tree]')).map((el) => { const b = el.getBoundingClientRect(); const old = trees.find((o) => o.el === el); return { el, x0: b.left - r.left, x1: b.right - r.left, y0: b.top - r.top, y1: b.bottom - r.top, inside: false, at: old ? old.at : -9 }; }).filter((q) => q.x1 - q.x0 > 10);
      // on phones a fixed contact bar covers the bottom of the screen: the snow lies above it
      const gEl = host.querySelector('[data-snow-ground]');
      const gCap = gEl ? gEl.getBoundingClientRect().height : 0;
      const defs = [{ key: 'ground', kind: 'ground', x: 0, w: W, cap: !bank ? 0 : gCap > 20 ? gCap : (small ? 30 : 46), grab: 1, floor: H, flatY: H - (small ? 62 : 0) }];
      if (performance.now() - t0 >= LOGO_DRAWN_MS - 50) {
        host.querySelectorAll('[data-snow-ledge]').forEach((el, i) => {
          const b = el.getClientRects()[0] || el.getBoundingClientRect();   // a highlighted line that wraps: its first line
          if (b.width < 12) return;
          defs.push({ key: `bar-${i}`, kind: 'bar', el, x: b.left - r.left, w: b.width, cap: Number(el.dataset.snowCap) || 12, grab: Number(el.dataset.snowGrab) || 0.3, flatY: b.top - r.top, openOnly: el.dataset.snowOpenOnly !== undefined, after: Number(el.dataset.snowAfter) || 0, inBox: !!sh && sh.contains(el) });
        });
        const svg = host.querySelector('[data-snow-wordmark]');
        if (svg) {
          const b = svg.getBoundingClientRect();
          const k = b.width / 1038;
          if (k > 0.05) {
            WM.forEach((t, i) => {
              defs.push({ key: `wm-${i}`, kind: 'letter', x: b.left - r.left + t.x0 * k, w: (t.x1 - t.x0) * k, cap: Math.max(4, 130 * k * (t.low ? 0.1 : 0.17)), grab: 0.7, inBox: !!sh && sh.contains(svg), curve: (px) => b.top - r.top + k * t.y(t.x0 + px / k) });
            });
          }
        }
      }
      ledges = defs.map((d) => {
        const n = Math.max(2, Math.ceil(d.w / COL));
        const by = new Float32Array(n), h = new Float32Array(n), tgt = new Float32Array(n);
        let minY = 1e9, maxY = -1e9;
        for (let i = 0; i < n; i += 1) {
          const px = Math.min(d.w, (i + 0.5) * COL);
          by[i] = d.curve ? d.curve(px) : d.flatY;
          if (by[i] < minY) minY = by[i];
          if (by[i] > maxY) maxY = by[i];
        }
        for (let i = 0; i < n; i += 1) {
          if (d.kind === 'ground') tgt[i] = d.cap * (0.46 + 0.13 * Math.sin(i * COL * 0.007 + 1.3) + 0.07 * Math.sin(i * COL * 0.028 + 0.4));
          else {
            // a blanket of even thickness with rounded ends, a little lumpy on the long bars,
            // and thinner where a letter falls away too steeply to hold it
            const px = (i + 0.5) * COL;
            const edge = Math.min(px, d.w - px);
            const round = Math.sqrt(Math.min(1, edge / Math.max(4, Math.min(16, d.w * 0.3))));
            const slope = Math.abs(by[Math.min(n - 1, i + 1)] - by[Math.max(0, i - 1)]) / (2 * COL);
            const lumps = d.kind === 'bar' ? 0.66 + 0.2 * Math.sin(px * 0.043 + d.x) + 0.14 * Math.sin(px * 0.117 + 1.7) : 0.92;
            tgt[i] = d.cap * lumps * round * Math.max(0, 1 - slope / 0.9);
          }
        }
        const old = ledges.find((o) => o.key === d.key);
        if (old) for (let i = 0; i < n; i += 1) h[i] = old.h[Math.min(old.n - 1, Math.floor((i / n) * old.n))];
        else if (d.kind === 'ground') h.set(tgt);
        return { ...d, n, by, h, tgt, minY, maxY, born: old ? old.born : time, touched: old ? old.touched : -99 };
      });

      if (!glints.length) for (let i = 0; i < 34; i += 1) glints.push({ fx: rand(), d: 2 + rand() * 10, ph: rand() * 6.283, sp: 0.7 + rand() * 1.6 });
      // a light snowfall
      const want = Math.max(24, Math.min(110, Math.round((W * H) / 17000)));
      while (flakes.length < want) flakes.push(spawn({}, true));
      flakes.length = want;
    };

    // the greeting, written in snow: sample the letters of the element marked `data-snow-text`
    const buildText = (settled) => {
      const el = host.querySelector('[data-snow-text]');
      if (!el) return;
      const r = host.getBoundingClientRect(), b = el.getBoundingClientRect();
      if (b.width < 30 || b.height < 10) return;
      const cs = window.getComputedStyle(el);
      const ow = Math.ceil(b.width), oh = Math.ceil(b.height);
      const off = document.createElement('canvas');
      off.width = ow; off.height = oh;
      const o = off.getContext('2d', { willReadFrequently: true });
      o.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      o.textBaseline = 'middle'; o.textAlign = 'center'; o.fillStyle = '#fff';
      if (cs.direction) o.direction = cs.direction;
      const tokens = el.textContent.trim().split(/\s+/);
      const lines = [];
      let cur = '';
      tokens.forEach((w) => { const next = cur ? `${cur} ${w}` : w; if (cur && o.measureText(next).width > ow - 4) { lines.push(cur); cur = w; } else cur = next; });
      if (cur) lines.push(cur);
      const lh = oh / lines.length;
      lines.forEach((ln, i) => o.fillText(ln, ow / 2, lh * (i + 0.5)));
      const data = o.getImageData(0, 0, ow, oh).data;
      const stepPx = ow > 620 ? 2.6 : 2.3;
      const next = [];
      for (let y = 1; y < oh; y += stepPx) {
        for (let x = 1; x < ow; x += stepPx) {
          if (data[(Math.floor(y) * ow + Math.floor(x)) * 4 + 3] < 120) continue;
          const tx = b.left - r.left + x, ty = b.top - r.top + y;
          next.push({ tx, ty, x: settled ? tx : tx + (rand() - 0.5) * 110, y: settled ? ty : -20 - rand() * 280, sx: 0, sy: 0, vx: 0, vy: 0, t: 0, delay: 0.1 + (x / ow) * 1.0 + rand() * 0.6, state: settled ? 2 : 0, r: 1.1 + rand() * 0.8, a: 0.86 + rand() * 0.14 });
        }
      }
      if (next.length < 40) return;      // the font was not ready: keep the plain text
      words = next;
      el.classList.add('slh-snowtext-live');
    };

    const ground = () => ledges[0];
    const addSpark = (x, y, vx, vy) => {
      if (sparks.length >= MAX_SPARKS) return;
      const life = 0.35 + rand() * 0.6;
      sparks.push({ x, y, vx, vy, life, max: life, r: 0.6 + rand() * 1.4 });
    };

    // `free`: it falls in front of the field (snow shaken off the field's own lines), so it is drawn there too
    const addClump = (x, y, vx, vy, mass, r, free) => {
      if (clumps.length >= MAX_CLUMPS) return;
      clumps.push({ x, y, vx, vy, mass, r: r || 1 + rand() * 1.6, free: !!free });
    };
    // lay `amount` (column heights summed) on ledge L as a rounded heap around `centre`
    const heapOn = (L, amount, centre, sigma, top) => {
      const j0 = Math.max(0, Math.floor((centre - 3 * sigma - L.x) / COL)), j1 = Math.min(L.n - 1, Math.ceil((centre + 3 * sigma - L.x) / COL));
      let sum = 0;
      for (let i = j0; i <= j1; i += 1) { const d = (L.x + (i + 0.5) * COL - centre) / sigma; sum += Math.exp(-0.5 * d * d); }
      if (sum <= 0) return;
      for (let i = j0; i <= j1; i += 1) { const d = (L.x + (i + 0.5) * COL - centre) / sigma; L.h[i] = Math.min(top, L.h[i] + (amount / sum) * Math.exp(-0.5 * d * d)); }
    };

    // put `amount` of snow on a ledge around column i
    const deposit = (L, i, amount) => {
      const max = L.cap * (L.kind === 'ground' ? 1.6 : 1.4);
      const put = (k, v) => { if (k >= 0 && k < L.n) L.h[k] = Math.min(max, L.h[k] + v); };
      put(i, amount * 0.4); put(i - 1, amount * 0.2); put(i + 1, amount * 0.2); put(i - 2, amount * 0.1); put(i + 2, amount * 0.1);
    };

    // does a flake moving from y0 to y1 at x land on a ledge? returns true when it settled
    // `light`: the pointer's own snow, which only ever adds to the bank
    const land = (x, y0, y1, mass, roll, light) => {
      for (let k = 0; k < ledges.length; k += 1) {
        const L = ledges[k];
        if (x < L.x || x >= L.x + L.w) continue;
        const i = Math.min(L.n - 1, Math.floor((x - L.x) / COL));
        const top = L.by[i] - L.h[i];
        if (y0 <= top + 2 && y1 >= top) {
          if (roll >= L.grab || (L.openOnly && !open) || time < (L.after || 0)) continue;          // this flake passes through the logo (or the line is not drawn yet)
          // where the pointer is brushing a line, nothing settles: the spot it has cleared stays clear
          const brushed = L.kind !== 'ground' && (light || (ptr.active && time - L.touched < 1.5 && Math.abs(x - ptr.x) < 20));
          if (!brushed && L.h[i] < (L.kind === 'ground' ? L.tgt[i] * 1.2 : L.cap)) deposit(L, i, mass);
          return true;
        }
      }
      return false;
    };

    // take out of ledge L everything a ball of radius R at (cx, cy) overlaps; returns the area removed
    const carve = (L, cx, cy, R) => {
      if (cx < L.x - R || cx > L.x + L.w + R) return 0;
      if (cy + R < L.minY - L.cap * 2.4 || cy - R > L.maxY) return 0;
      const i0 = Math.max(0, Math.floor((cx - R - L.x) / COL));
      const i1 = Math.min(L.n - 1, Math.ceil((cx + R - L.x) / COL));
      let moved = 0;
      for (let i = i0; i <= i1; i += 1) {
        const dx = L.x + (i + 0.5) * COL - cx;
        if (Math.abs(dx) >= R) continue;
        const s = R * Math.cos((dx / R) * 1.5708);      // a soft, rounded ball
        if (cy - s > L.by[i]) continue;
        const allowed = Math.max(0, L.by[i] - (cy + s));
        if (L.h[i] > allowed) { moved += L.h[i] - allowed; L.h[i] = allowed; }
      }
      return moved * COL;
    };

    const radiusOf = (area) => Math.min(BALL_MAX, Math.sqrt(Math.max(0, area) / Math.PI));
    const drop = () => {
      if (!held) return;
      held.held = false;
      held.settle = 1;      // it sinks a little into the snow where it is left
      resting.push(held);
      held = null;
      if (resting.length > MAX_RESTING) resting[0].melting = true;
    };

    const touch = () => {
      const G = ground();
      if (!G) return;
      // the logo: snow disappears where the pointer touches it
      if (ptr.active) {
        for (let k = 1; k < ledges.length; k += 1) {
          const L = ledges[k];
          // while the pointer is on a line of the logo, its snow does not grow back under it
          if (ptr.x > L.x - 16 && ptr.x < L.x + L.w + 16 && ptr.y > L.minY - L.cap * 2 - 16 && ptr.y < L.maxY + 16) L.touched = time;
          const off = carve(L, ptr.x, ptr.y, 14);
          if (off < 10) continue;
          // what comes off falls, as a few small clumps
          const n = Math.min(3, Math.ceil(off / 16));
          for (let j = 0; j < n; j += 1) addClump(ptr.x + (rand() - 0.5) * 16, Math.min(ptr.y, L.maxY) - 1, (rand() - 0.5) * 34 + ptr.vx * 0.05, 8 + rand() * 40, off / n / COL);
        }
      }

      // a tree brushed by the pointer shakes once and drops a little of its snow
      for (let k = 0; k < trees.length; k += 1) {
        const q = trees[k];
        const inside = ptr.active && ptr.x > q.x0 && ptr.x < q.x1 && ptr.y > q.y0 && ptr.y < q.y1;
        if (inside && !q.inside && time - q.at > 2.2) {
          q.at = time;
          const w = q.x1 - q.x0, hh = q.y1 - q.y0;
          for (let j = 0; j < 9; j += 1) { const fy = 0.12 + rand() * 0.62; addClump(q.x0 + w * (0.5 + (rand() - 0.5) * (0.25 + fy * 0.7)), q.y0 + hh * fy, (rand() - 0.5) * 26, rand() * 30, 0.6, 1 + rand() * 1.7); }
          if (q.el.animate && q.el.dataset.snowStill === undefined) q.el.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(1.6deg)' }, { transform: 'rotate(-1.2deg)' }, { transform: 'rotate(0.5deg)' }, { transform: 'rotate(0deg)' }], { duration: 520, easing: 'ease-out', composite: 'add' });
        }
        q.inside = inside;
      }

      // the bank: touching it makes a snowball
      if (!bank) return;
      const here = G.h[Math.max(0, Math.min(G.n - 1, Math.floor(ptr.x / COL)))] || 0;
      const zoneTop = G.flatY - Math.max(here, 12) - 34;      // the pointer is on the bank, or just above it
      const inZone = ptr.active && ptr.y >= zoneTop;
      if (!inZone) { if (held && (!ptr.active || ptr.y < zoneTop - 60)) drop(); }
      else {
        if (!held) {
          // pick up a ball that was left here, or start a new one
          const near = resting.findIndex((b) => !b.melting && Math.abs(b.x - ptr.x) < b.r + 22);
          if (near >= 0) { held = resting.splice(near, 1)[0]; held.held = true; }
          else {
            const i = Math.max(0, Math.min(G.n - 1, Math.floor(ptr.x / COL)));
            if (G.h[i] > 2 || ptr.y >= G.flatY - 8) held = { x: ptr.x, y: G.flatY - BALL_MIN, r: BALL_MIN, area: Math.PI * BALL_MIN * BALL_MIN, rot: 0, held: true, sink: 0, lump: Array.from({ length: 11 }, () => (rand() - 0.5) * 0.13) };
          }
        }
        if (held) {
          const px = held.x;
          held.x += (Math.max(held.r * 0.4, Math.min(W - held.r * 0.4, ptr.x)) - held.x) * 0.34;      // a little weight
          held.rot += (held.x - px) / Math.max(6, held.r);
          // the snow it rolls through goes into the ball; once the ball is full, that snow simply disappears
          const R = Math.max(14, held.r);
          const taken = carve(G, held.x, G.flatY - held.r, R);
          if (taken > 0) {
            // most of it packs into the ball; a little is squeezed out into a ridge on each side of the track
            const ridge = (taken * 0.14) / COL;
            heapOn(G, ridge / 2, held.x - R - 5, 4, G.cap * 1.5);
            heapOn(G, ridge / 2, held.x + R + 5, 4, G.cap * 1.5);
            if (held.r < BALL_MAX) { held.area += taken * 0.86 * BALL_PACK; held.r = Math.max(BALL_MIN, radiusOf(held.area)); }
          }
          // a rolling ball sheds a crumb now and then
          const moved = Math.abs(held.x - px);
          if (moved > 0.6 && rand() < Math.min(0.5, moved * 0.05)) addClump(held.x - Math.sign(held.x - px) * held.r * (0.5 + rand() * 0.5), G.flatY - held.r * (0.3 + rand() * 0.9), -Math.sign(held.x - px) * (10 + rand() * 40), -10 - rand() * 50, 0.5, 0.8 + rand() * 1.3);
          held.sink = 0;
          held.y = G.flatY - held.r;
        }
      }
    };

    // The field shakes when someone types in it, and the snow on it behaves like a slab that has been knocked:
    // it jolts with the field, a piece or two breaks off each line and falls in front of the field as chunks,
    // and a little powder comes loose around the break. What is left stays where it is until it breaks too.
    const shake = () => {
      let budget = 18;
      for (let k = 1; k < ledges.length; k += 1) {
        const L = ledges[k];
        if (!L.inBox) continue;
        L.shaken = time;
        L.jolt = 1;
        const letter = L.kind === 'letter';
        if (letter && rand() > 0.4) continue;              // a letter's cap holds a few shakes, then drops whole
        const breaks = letter ? 1 : (L.w > 300 ? 2 : 1);
        for (let q = 0; q < breaks; q += 1) {
          // break where there is snow: try a few places
          let c = -1;
          for (let tries = 0; tries < 6 && c < 0; tries += 1) { const i = Math.floor(rand() * L.n); if (L.h[i] > 1.5) c = i; }
          if (c < 0) continue;
          const half = letter ? L.n : Math.round((9 + rand() * 16) / COL);
          const i0 = Math.max(0, c - half), i1 = Math.min(L.n - 1, c + half);
          let mass = 0, acc = 0, top = 0;
          for (let i = i0; i <= i1; i += 1) {
            const off = L.h[i] * (0.82 + rand() * 0.18);
            L.h[i] -= off; mass += off; acc += off; if (off > top) top = off;
            // a chunk for every few pixels of the piece that broke off, as big as the snow was thick
            if (acc > 9 && budget > 0) {
              budget -= 1;
              addClump(L.x + (i + 0.5) * COL, L.by[i] - off * 0.5, (rand() - 0.5) * 46, -18 - rand() * 36, acc / 3, Math.max(1.6, Math.min(4.6, top * 0.42)), true);
              acc = 0; top = 0;
            }
          }
          if (mass > 2) for (let j = 0; j < 4; j += 1) addSpark(L.x + (c + (rand() - 0.5) * half * 2) * COL, L.by[c] - 2, (rand() - 0.5) * 90, -20 - rand() * 60);
        }
      }
    };

    const throwBall = () => {
      if (!held) return false;
      const b = held;
      held = null;
      b.held = false;
      b.vx = Math.max(-520, Math.min(520, ptr.vx * 0.5)) + (rand() - 0.5) * 40;
      b.vy = -470 - b.r * 2.2;
      flying.push(b);
      return true;
    };

    const splat = (b) => {
      const G = ground();
      if (G) {
        // the ball breaks where it lands: a crater, and its snow thrown up in a rim on both sides
        const dug = carve(G, b.x, G.flatY - b.r * 0.55, b.r * 0.9);
        const amount = (b.area / BALL_PACK + dug) / COL;
        heapOn(G, amount * 0.5, b.x - b.r * 1.25, Math.max(7, b.r * 0.42), G.cap * 1.7);
        heapOn(G, amount * 0.5, b.x + b.r * 1.25, Math.max(7, b.r * 0.42), G.cap * 1.7);
      }
      const n = Math.min(26, 8 + Math.round(b.r * 0.5));
      for (let j = 0; j < n; j += 1) { const a = -Math.PI * (0.06 + 0.88 * rand()), v = 70 + rand() * 260; addSpark(b.x + (rand() - 0.5) * b.r, b.y + b.r * 0.5, Math.cos(a) * v, Math.sin(a) * v); }
      for (let j = 0; j < 6; j += 1) { const a = -Math.PI * (0.15 + 0.7 * rand()), v = 90 + rand() * 170; addClump(b.x + (rand() - 0.5) * b.r, b.y, Math.cos(a) * v, Math.sin(a) * v, 0.8, 1.4 + rand() * 1.8); }
    };

    const relax = (dt) => {
      for (let k = 0; k < ledges.length; k += 1) {
        const L = ledges[k];
        const h = L.h, by = L.by;
        const isGround = L.kind === 'ground';
        // loose snow on the ground rests at about 35 degrees; the snow sitting on the logo holds together like a blanket
        const S = COL * (isGround ? 0.7 : 2.4);
        // while the pointer is on a line of the logo or on a box, and just after, its snow does not flow back into the cleared spot
        const passes = isGround ? 12 : (time - L.touched < 2.5 ? 0 : 6);
        for (let pass = 0; pass < passes; pass += 1) {
          for (let i = 0; i < L.n - 1; i += 1) {
            const d = (h[i] - by[i]) - (h[i + 1] - by[i + 1]);
            if (d > S) { const m = Math.min(h[i], (d - S) * 0.4); h[i] -= m; h[i + 1] += m; }
            else if (d < -S) { const m = Math.min(h[i + 1], (-d - S) * 0.4); h[i] += m; h[i + 1] -= m; }
          }
        }
        if (isGround) {
          // sharp crests round off, and the snow comes back slowly where it was taken
          let prev = h[0];
          for (let i = 1; i < L.n - 1; i += 1) { const cur = h[i]; h[i] += (0.5 * (prev + h[i + 1]) - cur) * 0.22; prev = cur; }
          for (let i = 0; i < L.n; i += 1) {
            if (h[i] < L.tgt[i]) h[i] += (L.tgt[i] - h[i]) * 0.09 * dt;
            else if (h[i] > L.tgt[i] * 1.5) h[i] -= (h[i] - L.tgt[i] * 1.5) * 0.05 * dt;
          }
        } else {
          // snow slides off the ends of a bar or a letter, and the logo's cap grows back
          const e = L.n - 1;
          if (h[0] > S) h[0] -= (h[0] - S) * 0.3;
          if (h[e] > S) h[e] -= (h[e] - S) * 0.3;
          // the cap settles once when the logo has been drawn; after a touch it comes back only slowly, and only once the pointer has been gone a while
          if (L.openOnly) {
            // snow lies on this line only while the box is open to it; it is gone again when the box is closed
            for (let i = 0; i < L.n; i += 1) h[i] += open ? (L.tgt[i] - h[i]) * 0.9 * dt : -h[i] * 3 * dt;
            continue;
          }
          const since = time - Math.max(L.born, L.after || 0);      // a line drawn later gets its snow later
          if (since < 0) continue;
          const rate = since < 3.5 ? 1.3 : (time - Math.max(L.touched, L.shaken || -99) > 5 ? 0.1 : 0);
          if (rate > 0) for (let i = 0; i < L.n; i += 1) if (h[i] < L.tgt[i]) h[i] += (L.tgt[i] - h[i]) * rate * dt;
        }
      }
    };

    const step = (dt) => {
      time += dt;
      if (track) {
        // the things the snow lies on move with the page: follow them
        const hr = host.getBoundingClientRect();
        for (let k = 1; k < ledges.length; k += 1) {
          const L = ledges[k];
          if (!L.el) continue;
          const b = L.el.getBoundingClientRect();
          L.x = b.left - hr.left;
          const y = b.top - hr.top;
          if (y !== L.flatY) { L.by.fill(y); L.flatY = y; L.minY = y; L.maxY = y; }
        }
      }
      for (let k = 1; k < ledges.length; k += 1) if (ledges[k].jolt > 0) ledges[k].jolt = Math.max(0, ledges[k].jolt - dt * 5);
      const wasOpen = open;
      open = !!shelterEl && shelterEl.dataset.snowOpen === '1';
      if (open !== wasOpen) { setTimeout(measure, 80); setTimeout(measure, 700); }      // the box's content has changed: find the lines again
      ptr.vx *= 0.86; ptr.vy *= 0.86;
      const R2 = MELT_R * MELT_R;
      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        if (f.melt > 0) {
          // touched by the pointer: it melts where it is
          f.melt -= dt;
          if (f.melt <= 0) spawn(f, false);
          continue;
        }
        if (ptr.active) {
          const dx = f.x - ptr.x, dy = f.y - ptr.y;
          if (dx * dx + dy * dy < R2) { f.melt = 0.22; continue; }
        }
        f.vx += (Math.sin(time * 0.7 + f.ph) * 11 - f.vx) * dt * 1.5;
        f.vy += (f.sp - f.vy) * dt * 1.5;
        const y0 = f.y;
        f.x += f.vx * dt; f.y += f.vy * dt;
        if (f.x < -6) f.x += W + 12; else if (f.x > W + 6) f.x -= W + 12;
        if (land(f.x, y0, f.y, 1.4, f.roll) || f.y > H + 12) spawn(f, false);
      }

      // the pointer sheds a little snow: more when it moves, a few flakes when it rests
      const speedNow = Math.hypot(ptr.vx, ptr.vy);
      if (ptr.active && speedNow > 45 && !inShelter(ptr.x, ptr.y)) {
        const speed = speedNow;
        trailDebt += dt * Math.min(26, speed / 26);
        while (trailDebt >= 1) {
          trailDebt -= 1;
          if (trail.length >= MAX_TRAIL) break;
          trail.push({ x: ptr.x + 6 + (rand() - 0.5) * 12, y: ptr.y + 10 + rand() * 8, vx: (rand() - 0.5) * 26 + ptr.vx * 0.06, vy: 14 + rand() * 30, r: 0.7 + rand() * 1.2, ph: rand() * 6.283, sp: 52 + rand() * 42, life: 4.5 + rand() * 2 });
        }
      } else trailDebt = 0;
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const p = trail[i];
        p.life -= dt;
        p.vx += (Math.sin(time * 1.3 + p.ph) * 9 - p.vx) * dt * 2;
        p.vy += (p.sp - p.vy) * dt * 2.2;
        const y0 = p.y;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.life <= 0 || land(p.x, y0, p.y, 0.3, 0, true) || p.y > H + 8) trail.splice(i, 1);
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life -= dt;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        s.vy += 300 * dt; s.vx *= 1 - dt * 2.2; s.vy *= 1 - dt * 1.2;
        s.x += s.vx * dt; s.y += s.vy * dt;
      }

      for (let i = clumps.length - 1; i >= 0; i -= 1) {
        const c = clumps[i];
        c.vy += 620 * dt; c.vx *= 1 - dt * 1.4;
        const y0 = c.y;
        c.x += c.vx * dt; c.y += c.vy * dt;
        if ((c.vy > 0 && land(c.x, y0, c.y, c.mass, 0)) || c.y > H + 8) clumps.splice(i, 1);
      }

      for (let i = 0; i < words.length; i += 1) {
        const p = words[i];
        if (p.state === 0) { p.t += dt; if (p.t >= p.delay) { p.state = 1; p.t = 0; p.sx = p.x; p.sy = p.y; } }
        else if (p.state === 1) {
          // it falls into its place in the letter
          p.t += dt / 1.05;
          const e = 1 - Math.pow(1 - Math.min(1, p.t), 3);
          p.x = p.sx + (p.tx - p.sx) * e + Math.sin(p.t * 5 + p.tx * 0.05) * (1 - e) * 7;
          p.y = p.sy + (p.ty - p.sy) * e;
          if (p.t >= 1) { p.state = 2; p.x = p.tx; p.y = p.ty; }
        } else if (p.state === 2) {
          if (ptr.active) { const dx = p.x - ptr.x, dy = p.y - ptr.y; if (dx * dx + dy * dy < 30 * 30) { p.state = 3; p.t = 0; p.vx = (rand() - 0.5) * 34; p.vy = 6 + rand() * 30; } }
        } else {
          // touched: it drops, and a new flake snows back into its place a little later
          p.t += dt; p.vy += 250 * dt; p.vx *= 1 - dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.t > 2.6) { p.state = 0; p.t = 0; p.delay = 0.3 + rand() * 1.8; p.x = p.tx + (rand() - 0.5) * 110; p.y = -20 - rand() * 220; }
        }
      }

      touch();

      const G = ground();
      for (let i = flying.length - 1; i >= 0; i -= 1) {
        const b = flying[i];
        b.vy += 950 * dt;
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.rot += (b.vx / Math.max(6, b.r)) * dt;
        if (b.x < -60 || b.x > W + 60) { flying.splice(i, 1); continue; }
        if (G && b.vy > 0) {
          const c = Math.max(0, Math.min(G.n - 1, Math.floor(b.x / COL)));
          if (b.y + b.r * 0.6 >= G.by[c] - G.h[c]) { splat(b); flying.splice(i, 1); }
        }
      }
      for (let i = resting.length - 1; i >= 0; i -= 1) {
        const b = resting[i];
        if (b.settle > 0) { b.settle = Math.max(0, b.settle - dt * 5); b.sink = (1 - b.settle) * Math.min(5, b.r * 0.14); }
        if (G) b.y = G.flatY - b.r + (b.sink || 0);
        if (b.melting) { b.r -= 26 * dt; if (b.r < 3) resting.splice(i, 1); }
      }
      relax(dt);
    };

    const drawBall = (b, onSnow) => {
      if (onSnow) {
        // its shadow on the snow
        ctx.fillStyle = C.ballShadow;
        ctx.beginPath(); ctx.ellipse(b.x + b.r * 0.12, b.y + b.r * 0.94, b.r * 0.95, Math.max(2, b.r * 0.2), 0, 0, 6.283); ctx.fill();
      }
      // packed snow is never a perfect circle: a slightly lumpy outline that turns with the ball
      const L = b.lump || [];
      const n = L.length || 1;
      const pt = (j) => { const a = b.rot + (j / n) * 6.283, rr = b.r * (1 + (L[j % n] || 0)); return [b.x + Math.cos(a) * rr, b.y + Math.sin(a) * rr]; };
      ctx.beginPath();
      let [x0, y0] = pt(0);
      let [xp, yp] = pt(n - 1);
      ctx.moveTo((xp + x0) / 2, (yp + y0) / 2);
      for (let j = 0; j < n; j += 1) { const [x1, y1] = pt(j); const [x2, y2] = pt(j + 1); ctx.quadraticCurveTo(x1, y1, (x1 + x2) / 2, (y1 + y2) / 2); }
      ctx.closePath();
      const g = ctx.createRadialGradient(b.x - b.r * 0.38, b.y - b.r * 0.45, b.r * 0.08, b.x, b.y, b.r * 1.05);
      g.addColorStop(0, C.ball[0]); g.addColorStop(0.55, C.ball[1]); g.addColorStop(0.85, C.ball[2]); g.addColorStop(1, C.ball[3]);
      ctx.fillStyle = g;
      ctx.fill();
      // dimples and grains that turn with it
      for (let j = 0; j < 7; j += 1) {
        const a = b.rot + j * 0.93 + (L[j % n] || 0) * 9, d = b.r * (0.22 + 0.1 * (j % 4) + (j % 2) * 0.18);
        ctx.fillStyle = j % 3 === 0 ? 'rgba(255,255,255,0.75)' : C.dimple;
        ctx.beginPath(); ctx.arc(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d, Math.max(0.7, b.r * (j % 3 === 0 ? 0.04 : 0.065)), 0, 6.283); ctx.fill();
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff';
      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        if (inShelter(f.x, f.y)) continue;      // it passes behind the Symloop box
        const m = f.melt > 0 ? f.melt / 0.22 : 1;
        ctx.globalAlpha = f.a * m;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.4 + 0.6 * m), 0, 6.283); ctx.fill();
      }
      for (let i = 0; i < words.length; i += 1) {
        const p = words[i];
        if (p.state === 0 || inShelter(p.x, p.y)) continue;
        const a = p.state === 3 ? p.a * Math.max(0, 1 - p.t / 1.5) : p.a;
        if (a <= 0.02) continue;
        ctx.globalAlpha = a;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      for (let i = 0; i < trail.length; i += 1) {
        const p = trail[i];
        if (inShelter(p.x, p.y)) continue;
        ctx.globalAlpha = Math.min(1, p.life) * 0.95;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      for (let i = 0; i < sparks.length; i += 1) {
        const s = sparks[i];
        ctx.globalAlpha = Math.min(1, (s.life / s.max) * 1.3) * 0.9;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      for (let k = 0; k < ledges.length; k += 1) {
        const L = ledges[k];
        const h = L.h, by = L.by, n = L.n;
        const isGround = L.kind === 'ground';
        const top = (i) => {
          const a = h[Math.max(0, i - 1)], b = h[i], c = h[Math.min(n - 1, i + 1)];
          return by[i] - (a + 2 * b + c) / 4;       // a light blur: a soft surface, no stair steps
        };
        // knocked by the shaking field: the slab jumps with it for a moment
        const jolting = L.jolt > 0.02;
        if (jolting) { ctx.save(); ctx.translate(Math.sin(time * 70 + k) * 2.4 * L.jolt, -Math.abs(Math.sin(time * 55 + k * 2)) * 2.2 * L.jolt); }
        if (isGround) {
          const g = ctx.createLinearGradient(0, L.maxY - L.cap * 1.5, 0, L.floor);
          g.addColorStop(0, C.bank[0]); g.addColorStop(0.55, C.bank[1]); g.addColorStop(1, C.bank[2]);
          ctx.fillStyle = g;
        } else ctx.fillStyle = C.cap;
        ctx.beginPath();
        if (isGround) {
          ctx.moveTo(L.x, L.floor);
          ctx.lineTo(L.x, top(0));
          for (let i = 0; i < n; i += 1) ctx.lineTo(Math.min(L.x + L.w, L.x + (i + 0.5) * COL), top(i));
          ctx.lineTo(L.x + L.w, top(n - 1));
          ctx.lineTo(L.x + L.w, L.floor);
        } else {
          ctx.moveTo(L.x, by[0]);
          for (let i = 0; i < n; i += 1) ctx.lineTo(L.x + (i + 0.5) * COL, top(i));
          ctx.lineTo(L.x + L.w, by[n - 1]);
          for (let i = n - 1; i >= 0; i -= 1) ctx.lineTo(L.x + (i + 0.5) * COL, by[i] + 0.5);
        }
        ctx.closePath(); ctx.fill();
        if (!isGround) {
          // a cool shadow where the snow meets the logo, so the white cap reads on the white line
          ctx.strokeStyle = C.line;
          ctx.lineWidth = 1;
          ctx.beginPath();
          let pen = false;
          for (let i = 0; i < n; i += 1) {
            if (h[i] > 1.2) { const x = L.x + (i + 0.5) * COL; if (pen) ctx.lineTo(x, by[i] - 0.5); else { ctx.moveTo(x, by[i] - 0.5); pen = true; } } else pen = false;
          }
          ctx.stroke();
        }
        if (jolting) ctx.restore();
      }
      // points of light on the bank
      const G = ledges[0];
      if (G) {
        ctx.fillStyle = '#fff';
        for (let i = 0; i < glints.length; i += 1) {
          const q = glints[i];
          const c = Math.min(G.n - 1, Math.floor(q.fx * G.n));
          if (G.h[c] < q.d + 3) continue;
          ctx.globalAlpha = 0.25 + 0.75 * Math.max(0, Math.sin(time * q.sp + q.ph));
          ctx.fillRect(q.fx * W, G.by[c] - G.h[c] + q.d, 1.6, 1.6);
        }
        ctx.globalAlpha = 1;
      }
      for (let i = 0; i < resting.length; i += 1) drawBall(resting[i], true);
      if (held) drawBall(held, true);
      for (let i = 0; i < flying.length; i += 1) drawBall(flying[i], false);
      ctx.fillStyle = '#fff';
      for (let i = 0; i < clumps.length; i += 1) {
        const c = clumps[i];
        if (!c.free && inShelter(c.x, c.y)) continue;
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 6.283); ctx.fill();
        if (c.r > 2.4) { ctx.fillStyle = C.chunk; ctx.beginPath(); ctx.arc(c.x + c.r * 0.25, c.y + c.r * 0.3, c.r * 0.55, 0, 6.283); ctx.fill(); }
      }
    };

    const frame = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.034, (now - (last || now)) / 1000);
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };

    const moveTo = (cx, cy) => {
      const r = host.getBoundingClientRect();
      const x = cx - r.left, y = cy - r.top;
      const now = performance.now();
      const inside = x >= 0 && x <= r.width && y >= 0 && y <= r.height;
      if (inside && ptr.active && now - ptr.pt < 120) {
        const dt = Math.max(0.008, (now - ptr.pt) / 1000);
        ptr.vx = ptr.vx * 0.5 + ((x - ptr.px) / dt) * 0.5;
        ptr.vy = ptr.vy * 0.5 + ((y - ptr.py) / dt) * 0.5;
      }
      ptr.x = x; ptr.y = y; ptr.px = x; ptr.py = y; ptr.pt = now; ptr.active = inside;
      return inside;
    };
    const onPointer = (e) => moveTo(e.clientX, e.clientY);
    const onDown = (e) => { if (e.pointerType === 'mouse' && moveTo(e.clientX, e.clientY)) throwBall(); };
    const onTouch = (e) => { const t = e.touches[0]; if (t) moveTo(t.clientX, t.clientY); };
    const onLeave = () => { ptr.active = false; };
    const onVisibility = () => start();

    measure();
    let textTimer = 0;
    const writeGreeting = (settled) => { const go = () => buildText(settled); if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go(); };
    textTimer = setTimeout(() => writeGreeting(false), 2100);      // once the misted pane has been wiped
    const remeasure = setTimeout(measure, LOGO_DRAWN_MS);   // once the logo has finished drawing, snow settles on it
    const ro = new ResizeObserver(() => { measure(); if (words.length) writeGreeting(true); });
    ro.observe(host);
    const io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; start(); }, { threshold: 0 });
    io.observe(host);
    host.addEventListener('slh-shake', shake);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchend', onLeave, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(remeasure);
      clearTimeout(textTimer);
      ro.disconnect(); io.disconnect();
      host.removeEventListener('slh-shake', shake);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchend', onLeave);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [until, track, neutral, bank]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none z-20" />;
}
