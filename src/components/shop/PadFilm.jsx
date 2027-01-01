// Small film of the controller in a corner of the games list, on the first visit only. Says it is an ad, can be closed, never covers the page.
// The film is fetched after the page has loaded, without sound; a phone that saves data gets the picture only.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import { PRODUCT } from '../../data/shop/manette';

const KEY = 'pad-film-seen';
const T = {
  fr: { tag: 'Annonce', b: 'Voir la manette', x: 'Fermer l’annonce', v: 'Film d’une manette pour téléphone, dessiné en 3D' },
  en: { tag: 'Ad', b: 'See the controller', x: 'Close the ad', v: 'Film of a phone controller, drawn in 3D' },
  ar: { tag: 'إعلان', b: 'شاهد يد التحكم', x: 'إغلاق الإعلان', v: 'فيلم ليد تحكم للهاتف، مرسوم بالأبعاد الثلاثة' },
};
export default function PadFilm({ locale }) {
  const L = T[locale] ? locale : 'fr'; const t = T[L];
  const [on, setOn] = useState(false); const [still, setStill] = useState(false); const v = useRef(null);
  useEffect(() => {
    try { if (localStorage.getItem(KEY)) return undefined; } catch { return undefined; }
    let id; const go = () => { id = setTimeout(() => { setStill(Boolean(navigator.connection?.saveData) || window.matchMedia('(prefers-reduced-motion: reduce)').matches); setOn(true); try { localStorage.setItem(KEY, '1'); } catch { /* private mode */ } track('manette_film_shown', { locale: L }); }, 1200); };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    return () => { clearTimeout(id); window.removeEventListener('load', go); };
  }, [L]);
  useEffect(() => { const f = v.current; if (on && !still && f) { f.muted = true; f.play().catch(() => {}); } }, [on, still]);
  if (!on) return null;
  return (
    <aside className="pad-film" aria-label={t.tag} dir={L === 'ar' ? 'rtl' : 'ltr'}>
      <Link href={PRODUCT.path} onClick={() => track('manette_ad_click', { locale: L, place: 'film' })}>
        {still ? <img src="/shop/manette-mini.jpg" alt={t.v} /> : <video ref={v} src="/shop/manette-mini.mp4" poster="/shop/manette-mini.jpg" muted loop playsInline aria-label={t.v} />}
        <small>{t.tag}</small><b>{t.b}</b>
      </Link>
      <button type="button" aria-label={t.x} onClick={() => { setOn(false); track('manette_film_closed', { locale: L }); }}><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></button>
      <style jsx global>{`
        .pad-film{position:fixed;z-index:45;left:24px;bottom:24px;width:190px}
        .pad-film a{display:block;position:relative;background:#E9CD86;color:#111;border-radius:14px;overflow:hidden;text-decoration:none;box-shadow:0 10px 34px rgba(0,0,0,.55)}
        .pad-film video,.pad-film img{display:block;width:100%;aspect-ratio:9/16;object-fit:cover;background:#111}
        .pad-film small{position:absolute;top:8px;left:8px;background:#111;color:#fff;font-size:12px;line-height:1;padding:5px 7px;border-radius:5px}
        .pad-film b{display:block;text-align:center;font-size:15px;font-weight:700;padding:11px 6px}
        .pad-film button{position:absolute;top:-14px;right:-14px;width:44px;height:44px;border-radius:50%;border:2px solid #111;background:#fff;color:#111;display:grid;place-items:center;cursor:pointer}
        .pad-film a:focus-visible,.pad-film button:focus-visible{outline:3px solid #fff;outline-offset:2px}
        @media (max-width:1023px){.pad-film{left:12px;bottom:78px;width:132px}.pad-film b{font-size:14px;padding:10px 4px}}
      `}</style>
    </aside>
  );
}
