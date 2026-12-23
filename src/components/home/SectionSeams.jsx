"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/router";

// ============================================================================
// SYMLOOP — SectionSeams (home page) — DRAFT, 23 Dec 2026
//
// What happens between two sections. Scrolling from one to the next hands
// something over, and each hand-over is different:
//   1 hero → trust          100 small Symloop frames fall out of the snow and line up; a 101st, in gold, stays open: yours
//   2 trust → insights      a line comes down and becomes three pages that write themselves
//   3 insights → road       the logo's frame opens and the reader goes through it into the scene
//   4 road → services       the van drives out of the scene and drops eight boxes: the eight capabilities
//   5 services → industries a white band runs across with the seven sectors drawn on it
//   6 industries → contact  the pieces fly together into the logo, and a gold line leads to the form
//
// SEO: this is decoration only. It is loaded in the browser after the page (ssr: false), so the HTML that search
// engines and assistants read is the same with or without it. It holds no text, moves nothing in the page (canvases
// laid over the gaps, no layout shift), never covers a word, and takes no click. The sections are not touched.
// Reduced motion: each seam is drawn once, finished, and does not move.
//
// Every seam follows the scroll, both ways. A canvas only holds pixels while it is near the screen.
// ============================================================================

const GOLD = '#E9CD86';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (p, a, b) => clamp((p - a) / (b - a));
const out = (t) => 1 - Math.pow(1 - t, 3);
const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a, b, t) => a + (b - a) * t;
// a steady pseudo-random number for item i, so nothing jumps between two frames
const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

// the open frame of the logo: top and left whole, bottom about a third, right about three fifths; `t` draws it
function frame(g, x, y, w, h, t = 1) {
  const total = w * 0.33 + h + w + h * 0.6;
  let left = total * t;
  const seg = (x0, y0, x1, y1, len) => { const k = clamp(left / len); if (k > 0) g.lineTo(mix(x0, x1, k), mix(y0, y1, k)); left -= len; };
  if (t <= 0) return;
  g.beginPath();
  g.moveTo(x + w * 0.33, y + h);
  seg(x + w * 0.33, y + h, x, y + h, w * 0.33);
  if (left > 0) seg(x, y + h, x, y, h);
  if (left > 0) seg(x, y, x + w, y, w);
  if (left > 0) seg(x + w, y, x + w, y + h * 0.6, h * 0.6);
  g.stroke();
}

// the seven sectors of the industries section, in its order, as line drawings in a 24-unit box
const SECTORS = [
  'M9.5 4H14.5V9.5H20V14.5H14.5V20H9.5V14.5H4V9.5H9.5Z',                                                        // health
  'M3 17V7H14V17M14 10H18L21 13V17H3M7 17a1.8 1.8 0 1 0 .01 0M17 17a1.8 1.8 0 1 0 .01 0',                         // transport
  'M5 8H19L20 20H4ZM8.5 11V7A3.5 3.5 0 0 1 15.5 7V11',                                                          // retail
  'M3 20V10L8.5 14V10L14 14V5H18L19 14V20ZM7 17H7.5M11 17H11.5M15 17H15.5',                                      // industry
  'M5 20V4H14V20M14 9H20V20M3 20H22M8 8H8.5M11 8H11.5M8 12H8.5M11 12H11.5M8 16H8.5M11 16H11.5M17 13H17.5M17 17H17.5', // property
  'M12 20V10M12 13C7 13 5 10 5 6C10 6 12 9 12 13M12 11C12 7 15 5 19 5C19 9 16 11 12 11M4 20H20',                  // farming
  'M2 9L12 5L22 9L12 13ZM6 11V16C9 19 15 19 18 16V11M22 9V15',                                                  // education
];

// SYMLOOP, as strokes (the geometry of the logo: cap height 130, stroke 15, width 1038)
const LETTERS = [
  [0, 'M105.5 36.25A28.75 28.75 0 0 0 76.75 7.5H36.25A28.75 28.75 0 0 0 36.25 65H76.75A28.75 28.75 0 0 1 76.75 122.5H36.25A28.75 28.75 0 0 1 7.5 93.75'],
  [144, 'M4 0L62 82L120 0M62 80V130'],
  [299, 'M7.5 130V6L65 118L122.5 6V130'],
  [460, 'M7.5 0V122.5H113'],
  [604, 'M65 7.5a57.5 57.5 0 1 0 .01 0'],
  [765, 'M65 7.5a57.5 57.5 0 1 0 .01 0'],
  [926, 'M7.5 130V7.5H75.75A28.75 28.75 0 0 1 75.75 65H7.5'],
];

// ── the six seams ───────────────────────────────────────────────────────────
// draw(g, p, s): p is the progress (0 the seam enters the screen, 1 it has settled); s holds the sizes:
// W the width, z the free zone { x, w } beside the section's title (null on small screens), pad the free height above
// the title, rtl, and time for the two things that keep breathing. The origin is the line between the two sections.

function falling(g, p, s) {
  const cols = s.z ? 10 : 25, rows = 100 / cols;
  const cell = s.z ? Math.min(38, s.z.w / 10) : (s.W - 48) / 25;
  const size = cell * 0.62;
  const x0 = s.z ? s.z.x + s.z.w - cell * cols : 24;
  const y0 = s.z ? s.pad : s.pad * 0.2;
  g.lineWidth = s.z ? 1.5 : 1.1;
  for (let i = 0; i <= 100; i += 1) {
    const last = i === 100;
    const c = last ? 0 : i % cols, r = last ? rows : Math.floor(i / cols);
    const wait = last ? 0.62 : (rows - 1 - r) / rows * 0.22 + rnd(i) * 0.3;
    const t = span(p, wait, wait + 0.38);
    if (t <= 0) continue;
    const tx = x0 + (s.rtl ? cols - 1 - c : c) * cell, ty = y0 + r * cell;
    const sx = mix(tx, rnd(i, 1) * s.W, 0.75), sy = -8 - rnd(i, 2) * 26;
    // it falls like a flake (sideways drift), then stops dead in its place
    const e = t * t * (3 - 2 * t);
    const x = mix(sx, tx, out(t)) + Math.sin(t * 7 + i) * (1 - t) * 14, y = mix(sy, ty, e);
    g.save();
    g.translate(x + size / 2, y + size / 2);
    g.rotate((1 - t) * (rnd(i, 3) - 0.5) * 3);
    const k = last ? 1 + Math.sin(s.time * 2.6) * 0.07 * s.live : 1;
    g.scale(k, k);
    g.globalAlpha = Math.min(1, t * 4) * (last ? 1 : mix(0.95, 0.5, t));
    g.strokeStyle = last ? GOLD : '#fff';
    if (last) g.lineWidth = s.z ? 2.2 : 1.6;
    frame(g, -size / 2, -size / 2, size, size * 0.78);
    g.restore();
  }
}

function pages(g, p, s) {
  const h = s.z ? 232 : s.pad * 0.6, w = h * 0.72;
  const cx = s.z ? s.z.x + s.z.w - w * 1.28 : s.W / 2, cy = s.z ? s.pad + h * 0.56 : s.pad * 0.42;
  // the line that comes down from the section above
  const d = span(p, 0, 0.28);
  g.lineWidth = 1.5; g.strokeStyle = '#fff'; g.globalAlpha = 0.75 * (1 - span(p, 0.35, 0.55));
  const from = -s.pad * 0.9;
  g.beginPath(); g.moveTo(cx, mix(from, cy - h / 2, span(p, 0.2, 0.42))); g.lineTo(cx, mix(from, cy - h / 2, out(d))); g.stroke();
  for (let k = 0; k < 3; k += 1) {
    const i = [0, 2, 1][k];                   // the middle page is drawn last, on top
    const t = out(span(p, 0.24 + k * 0.05, 0.62 + k * 0.05));
    if (t <= 0) continue;
    const side = (i - 1) * (s.rtl ? -1 : 1);
    g.save();
    g.translate(cx + side * w * 0.52 * t, cy + Math.abs(side) * h * 0.06 * t);
    g.rotate(side * 0.13 * t);
    g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(-w / 2, -h / 2, w, h * t);
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = s.z ? 1.5 : 1.1;
    g.strokeRect(-w / 2, -h / 2, w, h * t);
    // it writes itself: a heading, a figure (a different one on each page), then lines
    const u = w / 20;
    const write = (n, x, y, len, col, lw = 1) => { const q = span(p, 0.5 + n * 0.035, 0.6 + n * 0.035); if (!q) return; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); const a = s.rtl ? x + len : x; g.moveTo(a, y); g.lineTo(a + (s.rtl ? -len : len) * q, y); g.stroke(); };
    const L = -w / 2 + u * 2.4, F = w - u * 4.8;
    write(0, L, -h / 2 + u * 3, F * 0.7, i === 1 ? GOLD : '#fff', u * 0.55);
    const q = out(span(p, 0.58, 0.86)), fy = -h / 2 + u * 13;
    g.fillStyle = 'rgba(255,255,255,.85)'; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = u * 0.35;
    if (i === 0) for (let b = 0; b < 5; b += 1) { const bh = u * [2.4, 4, 3.2, 5.4, 6.6][b] * q; g.fillRect(L + b * F / 5, fy - bh, F / 5 - u * 0.7, bh); }
    if (i === 1) { g.beginPath(); for (let b = 0; b <= 20; b += 1) { const v = b / 20; if (v > q) break; const yy = fy - u * (1 + v * 4.6 + Math.sin(v * 9) * 0.9); if (b) g.lineTo(L + F * v, yy); else g.moveTo(L, yy); } g.stroke(); }
    if (i === 2) { g.beginPath(); g.arc(0, fy - u * 3.3, u * 3.1, -1.57, -1.57 + 6.283 * 0.72 * q); g.stroke(); }
    for (let n = 0; n < 5; n += 1) write(3 + n, L, -h / 2 + u * (15.6 + n * 2), F * [1, 0.92, 1, 0.84, 0.55][n], 'rgba(255,255,255,.4)', Math.max(0.8, u * 0.22));
    g.restore();
  }
}

function opening(g, p, s) {
  // frames, one inside the other, rushing past the reader
  for (let i = 0; i < 5; i += 1) {
    const t = span(p, 0.04 + i * 0.12, 0.5 + i * 0.12);
    if (t <= 0 || t >= 1) continue;
    const e = t * t * t;
    const w = mix(s.W * 0.08, s.W * 1.5, e), h = w * 0.56;
    g.globalAlpha = Math.min(1, t * 5) * (1 - span(t, 0.72, 1));
    g.strokeStyle = i === 4 ? GOLD : '#fff';
    g.lineWidth = mix(1, 7, e);
    frame(g, s.W / 2 - w / 2, mix(0, s.vh * 0.38, e) - h / 2, w, h, out(span(t, 0, 0.3)));
  }
}

function box(g, x, y, a, lift) {
  const d = a * 0.3;
  g.save(); g.translate(x, y); g.rotate(lift * 0.9);
  g.beginPath();
  g.rect(-a / 2, -a / 2, a, a);
  g.moveTo(-a / 2, -a / 2); g.lineTo(-a / 2 + d, -a / 2 - d); g.lineTo(a / 2 + d, -a / 2 - d); g.lineTo(a / 2 + d, a / 2 - d); g.lineTo(a / 2, a / 2);
  g.moveTo(a / 2, -a / 2); g.lineTo(a / 2 + d, -a / 2 - d);
  g.moveTo(-a * 0.1, -a / 2); g.lineTo(-a * 0.1, -a * 0.16); g.lineTo(a * 0.1, -a * 0.16); g.lineTo(a * 0.1, -a / 2);
  g.stroke(); g.restore();
}

function driving(g, p, s) {
  const vw = s.z ? 236 : 158, vh = vw * 0.346;
  const road = s.z ? s.pad * 0.74 : s.pad * 0.84;
  const dir = s.rtl ? -1 : 1;
  const nose = mix(-vw * 0.4, s.W + vw * 1.1, span(p, 0.02, 0.86) * 0.6 + inOut(span(p, 0.02, 0.86)) * 0.4);      // the van, measured along its way
  const X = (v) => (s.rtl ? s.W - v : v);
  // the road it leaves behind: a line, and dashes under it
  g.strokeStyle = '#fff';
  g.globalAlpha = 0.28; g.lineWidth = 1;
  g.beginPath(); g.moveTo(X(0), road); g.lineTo(X(clamp(nose - vw * 0.3, 0, s.W)), road); g.stroke();
  // the eight boxes, four by two like the capabilities below
  for (let i = 0; i < 8; i += 1) {
    const a = s.z ? 46 : 17;
    let tx, ty;
    if (s.z) { const gap = s.z.w / 4; tx = s.z.x + gap * (s.rtl ? 3 - (i % 4) : i % 4) + gap / 2 - 6; ty = s.pad + 92 + Math.floor(i / 4) * 104; } else { tx = X(s.W * (i + 0.7) / 8.6); ty = road - a / 2 - 2; }
    const passed = s.rtl ? s.W - tx : tx;
    const t = span(nose, passed + vw * 0.72, passed + vw * 0.72 + (s.z ? 260 : 90));      // once the van has gone by
    if (t <= 0) continue;
    const e = out(t), y = mix(road - vh * 0.45, ty, s.z ? t * t : e) - Math.sin(t * 3.1416) * (s.z ? 26 : 12);
    g.globalAlpha = Math.min(1, t * 6); g.lineWidth = s.z ? 1.6 : 1.1;
    g.strokeStyle = i === 7 ? GOLD : 'rgba(255,255,255,.85)';
    box(g, mix(tx - dir * 30, tx, e), y, a, (1 - e) * dir);
  }
  if (s.van && nose < s.W + vw) {
    g.save();
    g.globalAlpha = 1;
    g.translate(X(nose), road + vh * 0.1 + Math.sin(nose * 0.09) * 0.8);
    if (s.rtl) g.scale(-1, 1);
    g.drawImage(s.van, -vw, -vh, vw, vh);
    // the logo on its side, never mirrored
    const lw = vw * 0.244;
    g.translate(-vw * 0.5, -vh * 0.62);
    if (s.rtl) g.scale(-1, 1);
    g.strokeStyle = '#000'; g.lineWidth = Math.max(0.8, vw * 0.005);
    frame(g, -lw / 2, -lw * 0.21, lw, lw * 0.4);
    const q = (lw * 0.76) / 1038; g.translate(-lw * 0.27, -lw * 0.0); g.scale(q, q); g.lineWidth = 17;
    s.letters.forEach(([x, path]) => { g.save(); g.translate(x, 0); g.stroke(path); g.restore(); });
    g.restore();
  }
}

function band(g, p, s) {
  const h = s.z ? 74 : 46, step = h * 1.75;
  const inn = out(span(p, 0.02, 0.4));
  if (inn <= 0) return;
  g.save();
  g.translate(s.W / 2, 0);
  g.rotate((s.rtl ? 1 : -1) * 0.022);
  const L = s.W * 0.55, a = s.rtl ? L - 2 * L * inn : -L;
  // the band unrolls from the side
  g.beginPath(); g.rect(a, -h / 2, 2 * L * inn, h); g.clip();
  g.fillStyle = '#f4f4f4'; g.fillRect(-L, -h / 2, 2 * L, h);
  // it runs with the scroll, and keeps going slowly when the reader stops
  const run = p * s.W * 0.9 + s.time * 26 * s.live;
  const n = Math.ceil((2 * L) / step) + 2, off = run % (step * 7);
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = -8; i < n + 1; i += 1) {
    const x = (s.rtl ? 1 : -1) * (-L - 0 + i * step + off) * 1;
    if (Math.abs(x) > L + step) continue;
    const k = (h * 0.52) / 24;
    g.save(); g.translate(x, 0); g.scale(k, k); g.translate(-12, -12);
    g.strokeStyle = '#000'; g.lineWidth = 1.35; g.stroke(s.sectors[((i % 7) + 7) % 7]);
    g.restore();
    // the logo's frame between two sectors
    g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = 1.4;
    frame(g, x + step / 2 - h * 0.1, -h * 0.07, h * 0.2, h * 0.13);
  }
  g.restore();
}

function assembling(g, p, s) {
  const w = s.z ? 300 : 176, h = w * 0.42;
  const cx = s.W / 2, x = cx - w / 2, y = -h * 0.55;
  // pieces: they come from everywhere and dissolve into the frame
  for (let i = 0; i < 28; i += 1) {
    const t = span(p, rnd(i) * 0.22, 0.4 + rnd(i) * 0.12);
    if (t <= 0 || t >= 1) continue;
    const a = rnd(i, 1) * 6.283, far = s.W * (0.3 + rnd(i, 2) * 0.35), e = inOut(t);
    // the point of the frame it is going to
    const side = i % 3, q = rnd(i, 4);
    const tx = side === 0 ? x + w * q : side === 1 ? x : x + w, ty = side === 0 ? y : y + h * q * (side === 1 ? 1 : 0.6);
    const px = mix(cx + Math.cos(a) * far, tx, e), py = mix(Math.sin(a) * Math.min(s.pad * 0.8, far * 0.3), ty, e);
    const b = s.z ? 13 : 8;
    g.save(); g.translate(px, py); g.rotate((1 - e) * (rnd(i, 3) - 0.5) * 7);
    g.globalAlpha = Math.min(1, t * 5) * (1 - span(t, 0.85, 1)); g.strokeStyle = i % 9 === 0 ? GOLD : '#fff'; g.lineWidth = 1.4;
    frame(g, -b / 2, -b * 0.39, b, b * 0.78); g.restore();
  }
  g.globalAlpha = 1; g.strokeStyle = '#fff'; g.lineWidth = s.z ? 2.4 : 1.7; g.lineJoin = 'miter';
  frame(g, x, y, w, h, inOut(span(p, 0.3, 0.62)));
  const q = (w * 0.74) / 1038;
  s.letters.forEach(([lx, path], i) => {
    const t = out(span(p, 0.5 + i * 0.03, 0.66 + i * 0.03));
    if (t <= 0) return;
    g.save(); g.globalAlpha = t; g.translate(x + w * 0.225 + lx * q, y + h * 0.7 - (1 - t) * 26); g.scale(q, q); g.lineWidth = 15; g.stroke(path); g.restore();
  });
  // from the open corner, a gold line to the form
  const t = inOut(span(p, 0.76, 1));
  if (t > 0) {
    const bx = x + w, by = y + h * 1.0, fx = s.form ? s.form.x : cx, fy = s.form ? s.form.y : s.pad * 0.8;
    const a1 = fx - bx, a2 = fy - by, tot = Math.abs(a1) + Math.abs(a2); let left = tot * t;
    g.globalAlpha = 1; g.strokeStyle = GOLD; g.lineWidth = s.z ? 2 : 1.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(bx, by); const k1 = clamp(left / (Math.abs(a1) || 1)); g.lineTo(bx + a1 * k1, by); left -= Math.abs(a1);
    if (left > 0) g.lineTo(fx, by + a2 * clamp(left / (Math.abs(a2) || 1)));
    g.stroke();
  }
}

// `at` finds the section that starts at the seam; up/down: how far the drawing may reach, in px;
// from/to: where the seam is on the screen (share of its height) when it starts and when it has settled
const SEAMS = [
  { at: (r) => r.querySelector('#trust-title'), draw: falling, up: 60, down: 640, from: 1.0, to: 0.34 },
  { at: (r, k) => k[2], draw: pages, up: 140, down: 460, from: 0.92, to: 0.36 },
  { at: (r) => r.querySelector('#delivery-road-title'), draw: opening, up: 460, down: 900, from: 0.98, to: 0.04 },
  { at: (r, k) => k[4], draw: driving, up: 40, down: 460, from: 0.86, to: 0.24 },
  { at: (r, k) => k[5], draw: band, up: 110, down: 110, from: 1.02, to: 0.1, alive: true },
  { at: (r, k) => k[6], draw: assembling, up: 190, down: 320, from: 0.98, to: 0.42 },
];

export default function SectionSeams() {
  const { locale } = useRouter();
  const root = useRef(null);

  useEffect(() => {
    const host = root.current;
    const page = host && host.parentElement;
    if (!page) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rtl = locale === 'ar';
    const letters = LETTERS.map(([x, d]) => [x, new Path2D(d)]);
    const sectors = SECTORS.map((d) => new Path2D(d));
    const van = new Image(); van.decoding = 'async';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const kids = [...page.children].filter((e) => e !== host);

    const seams = SEAMS.map((d) => {
      const el = d.at(page, kids);
      const cv = document.createElement('canvas');
      cv.style.cssText = 'position:absolute;left:0;display:none';
      host.append(cv);
      return { ...d, el: el && (el.closest('section') || el), cv, g: cv.getContext('2d'), shown: -1, on: false };
    }).filter((x) => x.el);

    let W = 0, vh = 0, raf = 0;
    const t0 = performance.now();

    const measure = () => {
      W = page.clientWidth; vh = window.innerHeight;
      const top0 = page.getBoundingClientRect().top;
      seams.forEach((m) => {
        m.top = m.el.getBoundingClientRect().top - top0;
        m.y = m.top + top0 + window.scrollY;
        // the free zone beside the title, and the free height above it: read from the page, never assumed
        const title = m.el.querySelector('h1,h2');
        const block = title && title.parentElement.getBoundingClientRect();
        const wrap = m.el.querySelector('.max-w-7xl');
        const w = wrap && wrap.getBoundingClientRect(), st = wrap && getComputedStyle(wrap);
        m.pad = st ? parseFloat(st.paddingTop) || 96 : 96;
        m.z = null;
        if (w && block && W >= 1024) {
          const l = w.left + parseFloat(st.paddingLeft), r = w.right - parseFloat(st.paddingRight);
          const z = rtl ? { x: l, w: block.left - 40 - l } : { x: block.right + 40, w: r - block.right - 40 };
          if (z.w >= 260) m.z = z;
        }
        // where the gold line goes: the top of the form when it stands beside the title, else straight down to the title
        if (m.draw === assembling) {
          const sec = m.el.getBoundingClientRect(), f = m.el.querySelector('.grid > :nth-child(2)');
          const b = f && f.getBoundingClientRect();
          if (b && b.top - sec.top < m.down - 20) m.form = { x: b.left + b.width / 2, y: b.top - sec.top };
          else m.form = { x: W / 2 + 88, y: m.pad * 0.86 };
        }
        if (m.draw === opening) {
          const before = m.el.previousElementSibling;
          m.words = [title, title && title.nextElementSibling, before && [...before.querySelectorAll('a')].pop()].filter(Boolean);
        }
        m.cv.style.top = `${m.top - m.up}px`;
        m.on = false; m.shown = -1;
      });
    };

    const paint = (m, p, now) => {
      const g = m.g, H = m.up + m.down;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      g.translate(0, m.up);
      g.save();
      m.draw(g, p, { W, vh, z: m.z, pad: m.pad, form: m.form, rtl, letters, sectors, van: van.complete && van.naturalWidth ? van : null, time: (now - t0) / 1000, live: still ? 0 : 1 });
      g.restore();
      // the frames pass behind the words, never over them: the words are cut out of the drawing
      if (m.words) {
        const o = m.cv.getBoundingClientRect();
        m.words.forEach((e) => { const b = e.getBoundingClientRect(); if (b.width) g.clearRect(b.left - o.left - 10, b.top - o.top - m.up - 4, b.width + 20, b.height + 8); });
      }
    };

    const step = (now) => {
      raf = 0;
      let again = false;
      const sy = window.scrollY;
      seams.forEach((m) => {
        const pos = m.y - sy;                                      // the seam, measured from the top of the screen
        const near = pos - m.up < vh + 80 && pos + m.down > -80;
        if (!near) {
          if (m.on) { m.on = false; m.cv.style.display = 'none'; m.cv.width = 0; m.cv.height = 0; }      // give the memory back
          m.shown = -1;
          return;
        }
        if (!m.on) {
          m.on = true; const H = m.up + m.down;
          m.cv.width = Math.round(W * dpr); m.cv.height = Math.round(H * dpr);
          m.cv.style.width = `${W}px`; m.cv.style.height = `${H}px`; m.cv.style.display = 'block';
        }
        if (m.draw === driving && !van.src) { van.onload = wake; van.src = '/home/road/van.webp'; }
        const wanted = still ? 1 : clamp((m.from - pos / vh) / (m.from - m.to));
        const next = m.shown < 0 ? wanted : m.shown + (wanted - m.shown) * 0.24;
        const settled = Math.abs(wanted - next) < 0.0008;
        const breathing = !still && (m.alive || (m.draw === falling && wanted > 0.6));
        m.shown = settled ? wanted : next;
        paint(m, m.shown, now);
        if (!settled || breathing) again = true;
      });
      if (again && !document.hidden) raf = requestAnimationFrame(step);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(step); };

    measure(); wake();
    const ro = new ResizeObserver(() => { measure(); wake(); });
    ro.observe(page);
    window.addEventListener('scroll', wake, { passive: true });
    const onResize = () => { measure(); wake(); };
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', wake);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); van.onload = null;
      window.removeEventListener('scroll', wake); window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', wake);
      seams.forEach((m) => m.cv.remove());
    };
  }, [locale]);

  return <div ref={root} aria-hidden="true" dir="ltr" className="pointer-events-none absolute inset-0 z-20 overflow-hidden" />;
}
