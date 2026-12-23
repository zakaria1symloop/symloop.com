"use client";
import { useEffect, useRef } from "react";

// ============================================================================
// SYMLOOP — FogGlass (the opening of the home page)
//
// The page starts behind a misted window pane. The pane is glass, not paint:
// the site shows through it, blurred and veiled, with condensation on it.
// A hand then wipes the pane, and where it has passed the site is sharp.
// The wipe is drawn afresh on every visit: across, down, on a slant or in
// arcs like a windscreen wiper, from either side, with its own number of
// passes and its own wobble.
//
// Two layers make the pane:
//   - `.slh-fog-blur`: blurs the page behind it (backdrop-filter). It is cut
//     away with a clip-path as the hand passes.
//   - the canvas: the veil and the droplets, erased under the hand.
// Both are in the HTML from the first paint (styled in the hero), so nothing
// flashes before the script runs. Reduced motion: no pane at all. If the
// script never runs, the pane fades out on its own.
// ============================================================================

const WIPE_DELAY_MS = 450;    // the pane stays misted for a moment
const WIPE_MS = 1500;         // the whole wipe, however many passes it has
const FADE_MS = 480;          // what is left on the glass after the last pass
const SAMPLES = 22;           // points along a pass, for the cut in the blurred layer

const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function FogGlass() {
  const box = useRef(null);
  const blur = useRef(null);
  const cv = useRef(null);

  useEffect(() => {
    const el = box.current;
    const glass = blur.current;
    const canvas = cv.current;
    if (!el || !canvas || !glass) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.display = 'none'; return undefined; }

    const W = window.innerWidth, H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rand = Math.random;

    // the veil: a thin cold mist, mostly transparent, uneven like real condensation
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(214,225,236,0.20)');
    g.addColorStop(1, 'rgba(184,199,215,0.26)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 46; i += 1) {
      const x = rand() * W, y = rand() * H, r = 90 + rand() * 260;
      const b = ctx.createRadialGradient(x, y, 0, x, y, r);
      b.addColorStop(0, rand() < 0.6 ? 'rgba(255,255,255,0.07)' : 'rgba(96,116,140,0.05)');
      b.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = b;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // fine droplets
    const drops = Math.min(900, Math.round((W * H) / 2600));
    for (let i = 0; i < drops; i += 1) {
      const x = rand() * W, y = rand() * H, r = 0.6 + rand() * rand() * 2.6;
      ctx.fillStyle = 'rgba(40,56,78,0.2)';
      ctx.beginPath(); ctx.arc(x + r * 0.35, y + r * 0.45, r, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
    }

    // from here the canvas carries the veil; the CSS veil underneath is switched off
    el.classList.add('slh-fog-live');

    // ── today's wipe ────────────────────────────────────────────────────────
    // The pane is cut into n bands, side by side, in a frame of its own: `s` runs along a band,
    // `c` across the bands, and `map` turns (s, c) into a point of the screen. The hand follows the
    // middle of one band after the other; the bands share their edges, so together they cover the pane.
    const pick = (list) => list[Math.floor(rand() * list.length)];
    const jit = (v) => (rand() - 0.5) * 2 * v;
    const flip = rand() < 0.5;
    const style = pick(['across', 'across', 'down', 'slant', 'arcs']);
    let n = 3, s0 = 0, s1 = 1, c0 = 0, c1 = 1, map = (s, c) => [s, c];
    if (style === 'across') { n = pick([2, 3, 3, 4]); s0 = 0; s1 = W; c0 = 0; c1 = H; }
    else if (style === 'down') { n = Math.max(3, Math.min(5, Math.round((W / H) * 2.4) + pick([0, 1]))); s0 = 0; s1 = H; c0 = 0; c1 = W; map = (s, c) => [c, s]; }
    else if (style === 'slant') {
      const ang = (0.3 + rand() * 0.32) * (rand() < 0.5 ? 1 : -1);
      const dx = Math.cos(ang), dy = Math.sin(ang), nx = -dy, ny = dx;
      const corners = [[0, 0], [W, 0], [0, H], [W, H]];
      const across = corners.map(([x, y]) => x * nx + y * ny), along = corners.map(([x, y]) => x * dx + y * dy);
      n = pick([3, 3, 4]); s0 = Math.min(...along); s1 = Math.max(...along); c0 = Math.min(...across); c1 = Math.max(...across);
      map = (s, c) => [s * dx + c * nx, s * dy + c * ny];
    } else {
      // arcs from a pivot under the pane, like a windscreen wiper: `s` is the angle, `c` the radius
      const px = W * (0.25 + rand() * 0.5), py = H * (1.12 + rand() * 0.2);
      n = pick([3, 3, 4]); s0 = Math.PI * 1.02; s1 = Math.PI * 1.98; c0 = py - H; c1 = Math.max(Math.hypot(px, py), Math.hypot(W - px, py));
      map = (s, c) => [px + Math.cos(s) * c, py + Math.sin(s) * c];
    }
    const pitch = (c1 - c0) / n;
    const wob = style === 'arcs' ? 0 : 1;
    const bands = Array.from({ length: n }, (_, j) => ({ a: c0 + pitch * (j + 0.5) + jit(pitch * 0.06) * wob, b: jit(pitch * 0.1) * wob, bow: jit(pitch * 0.16) * wob }));
    const centre = (j, s) => { const t = (s - s0) / (s1 - s0); return bands[j].a + bands[j].b * (t - 0.5) + Math.sin(t * Math.PI) * bands[j].bow; };
    const edge = (j, s) => (j < 0 ? c0 - pitch : j >= n - 1 ? c1 + pitch : (centre(j, s) + centre(j + 1, s)) / 2);   // between band j and band j + 1
    const R = Math.max(80, pitch * 0.72);                       // the width of the hand
    const lead = style === 'arcs' ? R / Math.max(1, (c0 + c1) / 2) : R;   // how far past the screen a pass starts and ends, in units of s
    const fromEnd = rand() < 0.5;
    const order = Array.from({ length: n }, (_, k) => (fromEnd ? n - 1 - k : k));          // which band the k-th pass wipes
    const forward = Array.from({ length: n }, (_, k) => (k % 2 === 0) !== flip);           // and in which direction
    const PASS_MS = WIPE_MS / n;
    const headS = (k, f) => { const a = forward[k] ? f : 1 - f; return s0 - lead + (s1 - s0 + 2 * lead) * a; };
    const span = Math.hypot(W, H) + R * 2;

    const wipeAt = (x, y) => {
      const b = ctx.createRadialGradient(x, y, R * 0.5, x, y, R);
      b.addColorStop(0, 'rgba(0,0,0,1)');
      b.addColorStop(0.72, 'rgba(0,0,0,0.9)');
      b.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = b;
      ctx.beginPath(); ctx.arc(x, y, R, 0, 6.283); ctx.fill();
    };
    // the blurred layer keeps everything except the bands already wiped (each band is a hole in the clip)
    const cut = (u) => {
      let d = `M-20 -20H${W + 20}V${H + 20}H-20Z`;
      for (let k = 0; k < n; k += 1) {
        const f = Math.max(0, Math.min(1, u - k));
        if (f <= 0) break;
        const j = order[k];
        const from = forward[k] ? s0 - lead : s1 + lead;
        const to = f >= 1 ? (forward[k] ? s1 + lead : s0 - lead) : headS(k, ease(f));
        let a = '', b = '';
        for (let i = 0; i <= SAMPLES; i += 1) {
          const s = from + ((to - from) * i) / SAMPLES;
          const [x1, y1] = map(s, edge(j - 1, s));
          const [x2, y2] = map(s, edge(j, s));
          a += `${i ? 'L' : 'M'}${x1.toFixed(1)} ${y1.toFixed(1)}`;
          b = `L${x2.toFixed(1)} ${y2.toFixed(1)}${b}`;
        }
        d += `${a}${b}Z`;
      }
      const v = `path(evenodd, "${d}")`;
      glass.style.clipPath = v;
      glass.style.webkitClipPath = v;
    };

    let raf = 0;
    let done = null;
    let begun = 0;
    let lastU = 0;
    const frame = (now) => {
      if (!begun) begun = now;
      const u = Math.min(n, (now - begun) / PASS_MS);
      ctx.globalCompositeOperation = 'destination-out';
      // erase the veil along the hand's path since the last frame, closely enough to leave no gaps
      const steps = Math.max(1, Math.ceil(((u - lastU) * span * 1.6) / (R * 0.16)));
      for (let i = 1; i <= steps; i += 1) {
        const uu = lastU + ((u - lastU) * i) / steps;
        const k = Math.min(n - 1, Math.floor(uu));
        const s = headS(k, ease(Math.min(1, uu - k)));
        const [x, y] = map(s, centre(order[k], Math.max(s0, Math.min(s1, s))));
        wipeAt(x, y);
      }
      cut(u);
      lastU = u;
      if (u < n) { raf = requestAnimationFrame(frame); return; }
      glass.style.display = 'none';
      canvas.style.transition = `opacity ${FADE_MS}ms ease`;
      canvas.style.opacity = '0';
      done = setTimeout(() => { el.style.display = 'none'; }, FADE_MS + 60);
    };
    const start = setTimeout(() => { raf = requestAnimationFrame(frame); }, WIPE_DELAY_MS);

    return () => {
      clearTimeout(start);
      if (done) clearTimeout(done);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={box} className="slh-fog" aria-hidden="true">
      <div ref={blur} className="slh-fog-blur" />
      <canvas ref={cv} style={{ position: 'absolute', inset: 0, display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}
