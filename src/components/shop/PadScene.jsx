// A drawn phone held by a controller. `demo`: the little game plays by itself (ad). Otherwise the visitor plays:
// stick = left / right, A = faster. A drawing of the product, never presented as its photo.
import { useEffect, useRef, useState } from 'react';
import { draw, newGame, step } from './highway';

const W = 360, H = 170;
export default function PadScene({ demo = false, labels }) {
  const cv = useRef(null); const key = useRef({ x: 0, jump: false }); const [press, setPress] = useState({ x: 0, a: false });
  const set = (k, v) => { key.current[k] = v; setPress((p) => ({ ...p, [k === 'jump' ? 'a' : 'x']: v })); };

  useEffect(() => {
    const c = cv.current; const g = c.getContext('2d'); const d = Math.min(2, window.devicePixelRatio || 1);
    c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = newGame(7, demo ? 1 : 0), font = getComputedStyle(c).fontFamily; const show = () => draw(g, W, H, s, { font, lost: labels.lost });
    for (let i = 0; i < 90; i++) step(s, 1 / 60, null);
    show(); if (still && demo) return undefined;
    let raf = 0, last = 0, on = false, held = false;
    const loop = (now) => { raf = on ? requestAnimationFrame(loop) : 0; const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now; const k = key.current; if (!held && (k.x || k.jump)) { held = true; Object.assign(s, newGame(Math.floor(now) % 9973 + 3, 0)); } // it drives alone until the visitor takes the stick
      const n = Math.ceil(dt / 0.017); for (let i = 0; i < n; i++) step(s, dt / n, held ? { x: k.x, boost: k.jump } : null); show(); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = 0; raf = requestAnimationFrame(loop); } }, { threshold: 0.15 });
    io.observe(c); return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, [demo, labels.lost]);

  const hold = (k, v) => ({ onPointerDown: (e) => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); set(k, v); }, onPointerUp: () => set(k, k === 'jump' ? false : 0), onPointerCancel: () => set(k, k === 'jump' ? false : 0), onLostPointerCapture: () => set(k, k === 'jump' ? false : 0), onContextMenu: (e) => e.preventDefault(),
    onKeyDown: (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(k, v); } }, onKeyUp: () => set(k, k === 'jump' ? false : 0) });
  const hit = { position: 'absolute', background: 'transparent', border: 0, padding: 0, borderRadius: '50%', touchAction: 'none', cursor: 'pointer' };
  return (
    <div dir="ltr" className={demo ? 'pad demo' : 'pad'} style={{ position: 'relative', width: '100%', aspectRatio: '760 / 300', userSelect: 'none', WebkitUserSelect: 'none' }}>
      <svg viewBox="0 0 760 300" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
        <defs><linearGradient id="padGrip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#34363c" /><stop offset="1" stopColor="#131417" /></linearGradient></defs>
        <rect x="120" y="232" width="520" height="26" rx="10" fill="#26282c" />
        <path d="M150 30H78C34 30 14 74 14 138c0 74 16 138 62 138 36 0 42-26 74-26z" fill="url(#padGrip)" />
        <path d="M610 30h72c44 0 64 44 64 108 0 74-16 138-62 138-36 0-42-26-74-26z" fill="url(#padGrip)" />
        <path d="M64 30c4-14 20-20 44-20h34v20zM696 30c-4-14-20-20-44-20h-34v20z" fill="#3b3a36" />
        <rect x="142" y="36" width="476" height="206" rx="24" fill="#0b0b0b" stroke="#55524a" strokeWidth="3" />
        <circle cx="84" cy="108" r="39" fill="#0c0c0e" stroke="#4b4d54" strokeWidth="3" />
        <g className="stick" style={{ transform: `translateX(${press.x * 11}px)`, transition: 'transform .08s' }}><circle cx="84" cy="108" r="26" fill="#161616" stroke="#6b685e" strokeWidth="4" /><circle cx="84" cy="108" r="15" fill="#262522" /></g>
        <path d="M76 172h16v14h14v16H92v14H76v-14H62v-16h14z" fill="#08080a" stroke="#4b4d54" strokeWidth="2" />
        {[[676, 72, 'Y'], [710, 106, 'B'], [642, 106, 'X']].map(([x, y, l]) => (<g key={l}><circle cx={x} cy={y} r="17" fill="#08080a" stroke="#4b4d54" strokeWidth="2" /><text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" fontFamily="sans-serif">{l}</text></g>))}
        <g className="btnA" style={{ transform: press.a ? 'translateY(4px)' : 'none' }}><circle cx="676" cy="142" r="21" fill="#E9CD86" /><text x="676" y="149" textAnchor="middle" fontSize="20" fontWeight="700" fill="#111" fontFamily="sans-serif">A</text></g>
        <circle cx="676" cy="202" r="25" fill="#0c0c0e" stroke="#4b4d54" strokeWidth="3" /><circle cx="676" cy="202" r="16" fill="#1d1e21" /><circle cx="648" cy="240" r="7" fill="none" stroke="#fff" strokeWidth="3.5" />
      </svg>
      <canvas ref={cv} role="img" aria-label={labels.screen} style={{ position: 'absolute', left: '20.4%', top: '15%', width: '59.2%', height: '62.6%', borderRadius: '3%', display: 'block' }} />
      {demo ? null : (<>
        <button type="button" aria-label={labels.left} {...hold('x', -1)} style={{ ...hit, left: '3.5%', top: '18%', width: '7.6%', height: '36%', borderRadius: '99px 0 0 99px' }} />
        <button type="button" aria-label={labels.right} {...hold('x', 1)} style={{ ...hit, left: '11.1%', top: '18%', width: '7.6%', height: '36%', borderRadius: '0 99px 99px 0' }} />
        <button type="button" aria-label={labels.jump} {...hold('jump', true)} style={{ ...hit, left: '83%', top: '34%', width: '12%', height: '28%' }} />
      </>)}
      <style jsx>{`
        .demo .stick{animation:st 3.2s ease-in-out infinite}
        .demo .btnA{animation:ba 1.1s steps(1) infinite}
        @keyframes st{0%,100%{transform:translateX(0)}35%{transform:translateX(9px)}70%{transform:translateX(-6px)}}
        @keyframes ba{0%,70%{transform:none}71%,90%{transform:translateY(4px)}}
        @media (prefers-reduced-motion: reduce){.demo .stick,.demo .btnA{animation:none}}
      `}</style>
    </div>
  );
}
