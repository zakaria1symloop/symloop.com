// The controller film as an ad window over the games list, once per visit. Labelled as an ad, closed with the X, Escape, or a tap beside it once the sound is on.
// It asks the browser to start with sound. Browsers refuse that before the visitor has touched the page: the film then starts silent and the first tap or key turns the sound on.
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import { PRODUCT } from '../../data/shop/manette';

const KEY = 'pad-film-visit';
const T = {
  fr: { tag: 'Annonce', b: 'Commander, 9 800 DA', ship: 'Livraison gratuite', x: 'Fermer l’annonce', s: 'Touchez pour le son', v: 'Film d’une manette pour téléphone, dessiné en 3D' },
  en: { tag: 'Ad', b: 'Order, 9,800 DA', ship: 'Free delivery', x: 'Close the ad', s: 'Tap for sound', v: 'Film of a phone controller, drawn in 3D' },
  ar: { tag: 'إعلان', b: 'اطلبها بـ 9800 دج', ship: 'التوصيل مجاني', x: 'إغلاق الإعلان', s: 'المس الشاشة لتشغيل الصوت', v: 'فيلم ليد تحكم للهاتف، مرسوم بالأبعاد الثلاثة' },
};
export default function PadFilm({ locale }) {
  const L = T[locale] ? locale : 'fr'; const t = T[L];
  const [on, setOn] = useState(false); const [loud, setLoud] = useState(false); const v = useRef(null); const box = useRef(null);
  const close = useCallback(() => { track('manette_film_closed', { locale: L, second: Math.round(v.current?.currentTime || 0) }); setOn(false); }, [L]);
  const sound = useCallback(async () => { // from the start, with sound; silent again if the browser still refuses
    const f = v.current; if (!f || !f.muted) return; const at = f.currentTime;
    f.muted = false; if (at < 6) f.currentTime = 0;
    try { await f.play(); setLoud(true); } catch { f.muted = true; f.play().catch(() => {}); }
  }, []);
  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return undefined; } catch { /* private mode: show it */ }
    let id; const go = () => { id = setTimeout(() => { setOn(true); try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ } track('manette_film_shown', { locale: L }); }, 250); };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    return () => { clearTimeout(id); window.removeEventListener('load', go); };
  }, [L]);
  useEffect(() => {
    if (!on) return undefined; const f = v.current; const before = document.activeElement; const old = document.body.style.overflow; document.body.style.overflow = 'hidden'; box.current?.focus({ preventScroll: true });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { f.muted = false; f.play().then(() => setLoud(true)).catch(() => { f.muted = true; f.play().catch(() => {}); }); } else f.muted = true;
    const key = (e) => { if (e.key === 'Escape') { close(); return; } sound(); if (e.key === 'Tab') { const a = [...document.querySelectorAll('.pad-film button,.pad-film a')]; const i = a.indexOf(document.activeElement); e.preventDefault(); a[(i + (e.shiftKey ? a.length - 1 : 1)) % a.length]?.focus(); } };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = old; before?.focus?.({ preventScroll: true }); };
  }, [on, close, sound]);
  if (!on) return null;
  const page = getComputedStyle(document.querySelector('.pad-ad') || document.body); const ar = '--font-ibm-plex-arabic'; // the window sits outside the page, so it takes the page's fonts with it
  return createPortal(
    <div className="pad-film" role="dialog" aria-modal="true" aria-label={`${t.tag}. ${t.v}`} dir={L === 'ar' ? 'rtl' : 'ltr'} style={{ fontFamily: page.fontFamily, [ar]: page.getPropertyValue(ar) }} onClick={(e) => { if (!loud) sound(); else if (e.target === e.currentTarget) close(); }}>
      <div className="box" ref={box} tabIndex={-1}>
        <div className="pic"><video ref={v} src="/shop/manette-pub.mp4" poster="/shop/manette-pub.jpg" playsInline preload="auto" aria-label={t.v} />
          <small>{t.tag}</small>{loud ? null : <span className="snd"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>{t.s}</span>}</div>
        <Link href={PRODUCT.path} onClick={(e) => { e.stopPropagation(); track('manette_ad_click', { locale: L, place: 'film' }); }}><b>{t.b}</b><span>{t.ship}</span></Link>
        <button type="button" aria-label={t.x} onClick={(e) => { e.stopPropagation(); close(); }}><svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></button>
      </div>
      <style jsx global>{`
        .pad-film{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:rgba(0,0,0,.78);padding:16px}
        .pad-film .box{position:relative;outline:0;width:min(80vw,340px,calc((100vh - 150px)*.5625));width:min(80vw,340px,calc((100dvh - 150px)*.5625));background:#E9CD86;border-radius:18px;box-shadow:0 24px 70px rgba(0,0,0,.6)}
        .pad-film .pic{position:relative;border-radius:18px 18px 0 0;overflow:hidden;cursor:pointer}
        .pad-film video{display:block;width:100%;aspect-ratio:9/16;object-fit:cover;background:#111}
        .pad-film small{position:absolute;top:12px;left:12px;background:#111;color:#fff;font-size:13px;line-height:1;padding:6px 9px;border-radius:6px}
        .pad-film .snd{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;background:#fff;color:#111;border-radius:99px;padding:11px 18px;font-size:15px;font-weight:700;white-space:nowrap}
        .pad-film a{display:block;text-align:center;color:#111;text-decoration:none;padding:12px 10px 13px;line-height:1.3;border-radius:0 0 18px 18px}
        .pad-film a b{display:block;font-size:20px;font-weight:800} .pad-film a span{font-size:14px}
        .pad-film button{position:absolute;top:-18px;right:-18px;width:48px;height:48px;border-radius:50%;border:2px solid #111;background:#fff;color:#111;display:grid;place-items:center;cursor:pointer}
        .pad-film a:focus-visible,.pad-film button:focus-visible{outline:3px solid #1b5fd1;outline-offset:2px}
      `}</style>
    </div>, document.body);
}
