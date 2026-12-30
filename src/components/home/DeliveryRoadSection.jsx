"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { Check } from "lucide-react";
import HeroSnow from "./HeroSnow";

// ============================================================================
// SYMLOOP — DeliveryRoadSection (home page, under Insights)
//
// How a project is delivered, told as a road: a van leaves the client's
// company with the project, drives past four roadside boards (written scope,
// a demo every two weeks, seeing a drift early, everything in the client's
// name) and arrives at the door. The scene is pinned while the page scrolls;
// scrolling drives the van. Reduced motion: the road is laid out flat and can
// be scrolled sideways.
//
// The scene (drawings, proportions, scroll logic) comes from the section the
// user supplied on 23 Dec 2026 ("vitrine-section-livraison"), rewritten here as
// a component with Symloop's own words. Only approved Symloop facts are stated.
// The boards are Symloop's own, not static panels (user, 23 Dec 2026): each carries the Symloop mark (the open
// frame, the name, the step) and comes alive when the van reaches it: ticks fill in, and on the demo board a small
// product screen builds itself, one part per demo.
// Drawings: public/home/road/*.webp. All sizes are in `--m`, one metre of road.
//
// Winter (user, 23 Dec 2026: "remove the moon, add snow and let the user interact with it"): the ground and the
// hills are the same drawings repainted as snow (ground-snow.webp, mounts-snow.webp: the relief and its shading
// are kept, so the snow belongs to the scene). Snow falls over it (<HeroSnow track neutral />), lies on the roofs,
// the boards and the van, and a low strip of loose snow along the bottom, in the scene's own greys, can be rolled
// into a snowball. That strip never rises to the road, so it cannot hide the van.
// ============================================================================

const IMG = (k) => `/home/road/${k}.webp`;

// metres along the road. START is negative: the van is already on screen, at the left, when the section is reached
// (user, 23 Dec 2026: "the truck isn't showing").
const SHOP = 0, HOUSE = 45, START = -5.2, END = 3.6, PARCEL = { shop: 0.92, house: 45.19 }, VAN = 10.4, GROUND = 16, MOUNTS = 24, SPEED = 0.3;
const BOARD = { x: -6.598, y: -0.4, w: 9.4 };

const CONTENT = {
  fr: {
    title: 'De votre idée au logiciel livré',
    dek: 'Les étapes d’un projet avec Symloop : un périmètre écrit, une démonstration toutes les deux semaines, le code à votre nom.',
    sign: 'Votre entreprise',
    scope: ['Besoin compris', 'Périmètre écrit', 'Vous validez'],
    demoTitle: 'Une démo toutes les deux semaines',
    demos: [['Semaine 2', 'Démo 1'], ['Semaine 4', 'Démo 2'], ['Semaine 6', 'Démo 3'], ['Semaine 8', 'Démo 4']],
    drift: 'Ça dévie ? Vous le voyez à la démo.',
    ownTitle: 'Tout est à votre nom',
    own: ['Code source', 'Hébergement', 'Comptes des stores', 'Nom de domaine'],
    done: 'Livré.',
    yours: 'Le logiciel vous appartient.',
    step: 'Étape',
    built: 'En ligne',
    note: 'Faites défiler pour suivre la route',
  },
  en: {
    title: 'From your idea to delivered software',
    dek: 'The steps of a project with Symloop: a written scope, a demo every two weeks, the code in your name.',
    sign: 'Your company',
    scope: ['Need understood', 'Written scope', 'You approve'],
    demoTitle: 'A demo every two weeks',
    demos: [['Week 2', 'Demo 1'], ['Week 4', 'Demo 2'], ['Week 6', 'Demo 3'], ['Week 8', 'Demo 4']],
    drift: 'Off track? You see it at the demo.',
    ownTitle: 'Everything in your name',
    own: ['Source code', 'Hosting', 'Store accounts', 'Domain name'],
    done: 'Delivered.',
    yours: 'The software is yours.',
    step: 'Step',
    built: 'Live',
    note: 'Scroll to follow the road',
  },
  ar: {
    title: 'من فكرتكم إلى البرنامج المسلَّم',
    dek: 'مراحل مشروع مع Symloop: نطاق مكتوب، عرض كل أسبوعين، والكود باسمكم.',
    sign: 'مؤسستكم',
    scope: ['فهم الحاجة', 'نطاق مكتوب', 'موافقتكم'],
    demoTitle: 'عرض كل أسبوعين',
    demos: [['الأسبوع 2', 'العرض 1'], ['الأسبوع 4', 'العرض 2'], ['الأسبوع 6', 'العرض 3'], ['الأسبوع 8', 'العرض 4']],
    drift: 'انحراف؟ ترونه في العرض.',
    ownTitle: 'كل شيء باسمكم',
    own: ['الكود المصدري', 'الاستضافة', 'حسابات المتاجر', 'اسم النطاق'],
    done: 'سُلِّم.',
    yours: 'البرنامج ملك لكم.',
    step: 'المرحلة',
    built: 'على الخط',
    note: 'مرّروا الصفحة لمتابعة الطريق',
  },
};

const CSS = `
.srd{--h:max(100lvh,320px);--base:2.2;--m:min(calc(var(--h) / 10.5),20vw);--dir:1;--road:45;--drive:50.6;position:relative;height:calc(var(--h) + (100vw + var(--drive) * var(--m)) / 1.6);background:#000;color:#fff}
.srd[dir="rtl"]{--dir:-1}
@media (max-width:479px){.srd{--m:min(calc(var(--h) / 11.4),20vw)}}
@media (max-height:540px){.srd{--base:1.1;--m:min(calc(var(--h) / 10.2),20vw)}}
.srd-frame{position:sticky;top:min(0px,-320px + 100svh);height:var(--h);overflow:hidden}
.srd-inner{position:absolute;inset:0;overflow:hidden}
.srd-land{position:absolute;inset-inline-start:0;display:flex;width:max-content;will-change:transform}
.srd-land img{display:block;max-width:none;height:100%;width:calc(var(--w) * var(--m) + 1px);margin-inline-end:-1px}
.srd[dir="rtl"] .srd-land img,.srd[dir="rtl"] .srd-thing>img{scale:-1 1}
.srd-world{position:absolute;inset:0;transform:translateX(calc(var(--dir) * 50%));will-change:transform}
.srd-thing{position:absolute;inset-inline-start:calc((var(--at) + var(--x)) * var(--m));bottom:calc((var(--base) + var(--y)) * var(--m));width:calc(var(--w) * var(--m));height:calc(var(--t) * var(--m))}
.srd-thing>img{display:block;width:100%;height:100%;max-width:none}
.srd-van{position:absolute;inset-inline-start:50%;bottom:0;transform:translateX(calc(var(--dir) * -1 * (50vw + 4 * var(--m))));will-change:transform}
.srd-sky{position:absolute;bottom:calc((var(--base) + var(--y)) * var(--m));inset-inline-start:calc(var(--at) * var(--m));width:min(-32px + 100vw,1320px);translate:calc(var(--dir) * -50%) 0;text-align:center}
.srd-note{z-index:30;position:absolute;bottom:calc(100lvh + 16px - 100svh);inset-inline-start:50vw;translate:calc(var(--dir) * -50%) 0;white-space:nowrap;width:fit-content;border-radius:999px;background:#000;padding:4px 12px;font-size:13px;color:#a3a3a3}
.srd-words{position:absolute;display:flex;flex-direction:column;color:#000;inset-inline-start:calc(4.52 * var(--m));width:calc(4.16 * var(--m))}
.srd-words li,.srd-words span{white-space:nowrap}
.srd-dot{display:flex;flex:none;align-items:center;justify-content:center;border-radius:999px;background:#000;color:#fff}
/* the boards come alive when the van reaches them */
.srd-mark{display:flex;align-items:center;color:#000;white-space:nowrap}
.srd-mark-frame{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .7s ease}
[data-on] .srd-mark-frame{stroke-dashoffset:0}
.srd-tk{background:transparent;color:transparent;box-shadow:inset 0 0 0 calc(.03 * var(--m)) #000;transition:background-color .25s ease,color .25s ease}
[data-on] .srd-tk{background:#000;color:#fff}
.srd-line{opacity:.38;transition:opacity .3s ease}
[data-on] .srd-line{opacity:1}
.srd-screen{display:flex;flex-direction:column;background:#000;color:#fff;overflow:hidden}
.srd-b{opacity:0;animation:srd-b1 7s linear infinite paused}
[data-on] .srd-b,[data-on] .srd-w{animation-play-state:running}
.srd-b1{display:flex;align-items:center;flex:none}
.srd-b1 i{display:block;width:calc(.09 * var(--m));height:calc(.09 * var(--m));border-radius:99px;background:rgba(255,255,255,.45)}
.srd-b1 span{margin-left:auto;width:34%;height:42%;border-radius:99px;background:rgba(255,255,255,.3)}
.srd-b2{display:flex;flex-direction:column;justify-content:center;flex:1.1;animation-name:srd-b2}
.srd-b2 span{display:block;height:calc(.11 * var(--m));border-radius:99px;background:rgba(255,255,255,.55)}
.srd-b2 span:nth-child(2){width:72%}.srd-b2 span:nth-child(3){width:86%}
.srd-b3{display:flex;align-items:flex-end;flex:1;animation-name:srd-b3}
.srd-b3 span{display:block;flex:1;background:#fff;border-radius:calc(.03 * var(--m)) calc(.03 * var(--m)) 0 0}
.srd-b4{display:flex;align-items:center;justify-content:center;flex:none;background:#E9CD86;color:#000;font-weight:700;animation-name:srd-b4}
.srd-w{opacity:.35;animation:srd-w1 7s linear infinite paused}
.srd-w2{animation-name:srd-w2}.srd-w3{animation-name:srd-w3}.srd-w4{animation-name:srd-w4}
@keyframes srd-b1{0%,3%{opacity:0}8%,94%{opacity:1}100%{opacity:0}}
@keyframes srd-b2{0%,25%{opacity:0}30%,94%{opacity:1}100%{opacity:0}}
@keyframes srd-b3{0%,47%{opacity:0}52%,94%{opacity:1}100%{opacity:0}}
@keyframes srd-b4{0%,69%{opacity:0}74%,94%{opacity:1}100%{opacity:0}}
@keyframes srd-w1{0%,3%{opacity:.35}8%,25%{opacity:1}30%,100%{opacity:.35}}
@keyframes srd-w2{0%,25%{opacity:.35}30%,47%{opacity:1}52%,100%{opacity:.35}}
@keyframes srd-w3{0%,47%{opacity:.35}52%,69%{opacity:1}74%,100%{opacity:.35}}
@keyframes srd-w4{0%,69%{opacity:.35}74%,94%{opacity:1}100%{opacity:.35}}
.srd-h2{font-weight:300;line-height:1.1;letter-spacing:-.025em;font-size:clamp(1.95rem,4.3vw,calc(var(--m) * .74))}
.srd-dek{margin:0 auto;max-width:620px;padding-top:12px;line-height:1.6;color:#a3a3a3;font-size:clamp(1rem,calc(var(--m) * .21),1.2rem);text-wrap:pretty}
.srd[dir="rtl"] .srd-h2{line-height:1.3;letter-spacing:0}
@media (max-height:540px){.srd-h2{font-size:1.5rem}.srd-dek{padding-top:4px;font-size:14px;line-height:1.5}}
@media (prefers-reduced-motion:reduce){
.srd{height:auto}
.srd-frame{position:relative;top:0;overflow-x:auto}
.srd-inner{position:relative;inset:auto;height:100%;width:calc(100vw + var(--road) * var(--m))}
.srd-world{transform:translateX(calc(var(--dir) * 50vw))}
.srd-van{inset-inline-start:calc(50vw + (var(--road) + 5.2) * var(--m));transform:none}
.srd-loaded{visibility:hidden}
.srd-note{display:none}
.srd-mark-frame{stroke-dashoffset:0}.srd-tk{background:#000;color:#fff}.srd-line{opacity:1}.srd-b{opacity:1;animation:none}.srd-w{opacity:1;animation:none}
}
`;

const m = (n) => `calc(${n} * var(--m))`;
const pos = (at, x, y, w, t) => ({ '--at': at, '--x': x, '--y': y, '--w': w, '--t': t });
const Pic = ({ k, w, h }) => <img alt="" width={w} height={h} draggable="false" decoding="async" src={IMG(k)} />;
// a flat top on which the falling snow settles (read by HeroSnow); positions are fractions of the drawing
const Ledge = ({ from, to, top, cap = 9 }) => (
  <i aria-hidden="true" data-snow-ledge="" data-snow-cap={cap} data-snow-grab="1" style={{ position: 'absolute', insetInlineStart: `${from}%`, width: `${to - from}%`, top: `${top}%`, height: 1 }} />
);
// a tick that fills in when its board comes alive; `i` staggers it
const Tick = ({ size, i = 0 }) => (
  <span className="srd-dot srd-tk" style={{ width: m(size), height: m(size), transitionDelay: `${0.15 + i * 0.28}s` }}><Check style={{ width: '62%', height: '62%' }} strokeWidth={3.4} aria-hidden="true" /></span>
);
// the Symloop mark at the head of each board: the open frame of the logo, the name, and the step
const Mark = ({ step, n }) => (
  <span dir="ltr" className="srd-mark" style={{ fontSize: m(0.17), gap: m(0.1), height: m(0.3) }}>
    <svg viewBox="0 0 40 24" style={{ height: '100%', width: 'auto' }} aria-hidden="true"><path className="srd-mark-frame" d="M13 22H2V2H38V15" pathLength="1" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg>
    <b style={{ fontWeight: 600, letterSpacing: '0.16em' }}>SYMLOOP</b>
    <span style={{ marginInlineStart: 'auto', opacity: 0.6 }}>{step} {n}/3</span>
  </span>
);

export default function DeliveryRoadSection() {
  const { locale } = useRouter();
  const loc = CONTENT[locale] ? locale : 'en';
  const c = CONTENT[loc];
  const rtl = loc === 'ar';
  const box = useRef(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const $ = (k) => el.querySelector(`[data-r=${k}]`);
    const frame = $('frame');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { frame.tabIndex = 0; return undefined; }
    const dir = rtl ? -1 : 1;
    const ease = (d, s = 2) => (d <= -s ? 0 : d >= s ? d : (d + s) ** 2 / (4 * s));
    const between = (v, a, b) => a + ease(v - a) - ease(v - b);
    const loop = (x, w) => ((x % w) + w) % w;
    const part = (k) => el.querySelector(`[data-parcel=${k}]`);
    const move = (e, x, y = 0) => { e.style.transform = `translate3d(${(dir * x).toFixed(1)}px,${y.toFixed(1)}px,0)`; };
    const boards = [...el.querySelectorAll('[data-board]')];
    let shown = -1, id = 0;
    const step = () => {
      id = 0;
      const r = el.getBoundingClientRect();
      const wanted = Math.min(1, Math.max(0, (parseFloat(getComputedStyle(frame).top) - r.top) / (r.height - frame.clientHeight)));
      const next = shown < 0 || Math.abs(wanted - shown) > 0.4 ? wanted : shown + (wanted - shown) * 0.16;
      const done = Math.abs(wanted - next) < 0.0003;
      shown = done ? wanted : next;
      const unit = $('van').firstElementChild.getBoundingClientRect().width / VAN;
      if (!unit) return;
      const w = frame.clientWidth / unit, from = Math.min(SHOP - 2, SHOP - w / 2 - START), van = from + shown * (HOUSE + w / 2 + END - from), cam = between(van, SHOP, HOUSE), s = cam - w / 2;
      move($('world'), -s * unit); move($('land'), -loop(s, GROUND) * unit); move($('far'), -loop(s * SPEED, MOUNTS) * unit);
      move($('van'), (van - cam) * unit, Math.sin(van * 2.3) * Math.sin(van * 0.9) * 0.018 * unit);
      // a board comes alive when the van reaches it, and rests again once the van is well back before it
      boards.forEach((b) => { const at = +b.dataset.board; if (van > at - 7.5) b.setAttribute('data-on', ''); else if (van < at - 10) b.removeAttribute('data-on'); });
      part('shop').style.visibility = van < PARCEL.shop ? 'visible' : 'hidden';
      part('house').style.visibility = van > PARCEL.house ? 'visible' : 'hidden';
      if (!done) id = requestAnimationFrame(step);
    };
    const wake = () => { if (!id) id = requestAnimationFrame(step); };
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => { cancelAnimationFrame(id); window.removeEventListener('scroll', wake); window.removeEventListener('resize', wake); };
  }, [rtl]);

  return (
    <section ref={box} className="srd" dir={rtl ? 'rtl' : 'ltr'} aria-labelledby="delivery-road-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="srd-frame" data-r="frame">
        <div className="srd-inner">
          {/* far hills and the road: tiles that loop */}
          <div aria-hidden="true" className="srd-land srd-far" data-r="far" style={{ '--w': 24, bottom: `calc((var(--base) + 0.85) * var(--m))`, height: m(4.2) }}>
            {[0, 1, 2, 3].map((i) => <Pic key={i} k="mounts-snow" w={2304} h={403} />)}
          </div>
          <div aria-hidden="true" className="srd-land srd-ground" data-r="land" style={{ '--w': 16, bottom: `calc((var(--base) - 2.3) * var(--m))`, height: m(5) }}>
            {[0, 1, 2, 3, 4, 5].map((i) => <Pic key={i} k="ground-snow" w={1920} h={600} />)}
          </div>

          <div className="srd-world" data-r="world">
            <div className="srd-sky" style={{ '--at': 0, '--y': 5.05 }}>
              <h2 id="delivery-road-title" className="srd-h2">{c.title}</h2>
              <p className="srd-dek">{c.dek}</p>
            </div>

            {/* where the road starts: the client's company, and the project at its door */}
            <div className="srd-thing" style={pos(-0.3, -9.604, -0.35, 15.4, 5.1)}>
              <Pic k="shop" w={1848} h={612} />
              <Ledge from={36} to={93.5} top={5.5} cap={12} />
              <p style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', fontWeight: 600, lineHeight: 1, fontSize: m(0.44), insetInlineStart: m(5.95), width: m(7.24), bottom: m(3.945), height: m(0.8) }}>{c.sign}</p>
            </div>
            <div className="srd-thing srd-loaded" data-parcel="shop" style={pos(0.92, -1.5, 0.443, 2.5, 1.15)}><Pic k="parcel" w={384} h={177} /></div>

            {/* the four boards are Symloop's: each carries the mark, and comes alive when the van reaches it (data-on, set on scroll) */}
            <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {/* 1. the written scope: the three lines tick in */}
              <li>
                <div className="srd-thing" data-board="11.5" style={pos(11.5, BOARD.x, BOARD.y, BOARD.w, 6.25)}>
                  <Pic k="board" w={1128} h={750} />
                  <Ledge from={48.2} to={96.8} top={1.6} />
                  <div className="srd-words" style={{ justifyContent: 'space-between', padding: `${m(0.04)} 0`, bottom: m(3.827), height: m(2.16) }}>
                    <Mark step={c.step} n={1} />
                    {c.scope.map((t, i) => (
                      <span key={t} className="srd-line" style={{ display: 'flex', alignItems: 'center', gap: m(0.18), fontWeight: 600, lineHeight: 1.2, fontSize: m(0.29), transitionDelay: `${0.15 + i * 0.28}s` }}><Tick size={0.36} i={i} />{t}</span>
                    ))}
                  </div>
                </div>
              </li>
              {/* 2. a demo every two weeks: a small product screen builds itself, one part per demo */}
              <li>
                <div className="srd-thing" data-board="19.5" style={pos(19.5, BOARD.x, BOARD.y, BOARD.w, 6.75)}>
                  <Pic k="tall" w={1128} h={810} />
                  <Ledge from={46.2} to={94.4} top={1.6} />
                  <div className="srd-words" style={{ justifyContent: 'space-between', padding: `${m(0.04)} 0`, bottom: m(3.677), height: m(2.81) }}>
                    <Mark step={c.step} n={2} />
                    <p style={{ fontWeight: 600, lineHeight: 1.2, fontSize: m(0.215), whiteSpace: 'nowrap' }}>{c.demoTitle}</p>
                    <div className="srd-screen" dir="ltr" aria-hidden="true" style={{ height: m(1.42), borderRadius: m(0.1), padding: m(0.13), gap: m(0.1) }}>
                      <div className="srd-b srd-b1" style={{ height: m(0.2), gap: m(0.06) }}><i /><i /><i /><span /></div>
                      <div style={{ display: 'flex', flex: 1, gap: m(0.12), minHeight: 0 }}>
                        <div className="srd-b srd-b2" style={{ gap: m(0.09) }}><span /><span /><span /></div>
                        <div className="srd-b srd-b3" style={{ gap: m(0.07) }}><span style={{ height: '45%' }} /><span style={{ height: '70%' }} /><span style={{ height: '55%' }} /><span style={{ height: '92%' }} /></div>
                      </div>
                      <div className="srd-b srd-b4" style={{ height: m(0.24), fontSize: m(0.15), borderRadius: m(0.05) }}>{c.built}</div>
                    </div>
                    <div dir={rtl ? 'rtl' : 'ltr'} style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: m(0.19), lineHeight: 1 }}>
                      {c.demos.map(([, b], i) => <span key={b} className={`srd-w srd-w${i + 1}`}>{b}</span>)}
                    </div>
                  </div>
                </div>
              </li>
              {/* 3. a drift is seen early */}
              <li>
                <div className="srd-thing" data-board="27.5" style={pos(27.5, BOARD.x, BOARD.y, BOARD.w, 7.1)}>
                  <Pic k="warning" w={1128} h={852} />
                  <Ledge from={48.4} to={62} top={32.4} cap={7} />
                  <Ledge from={84} to={96.8} top={32.4} cap={7} />
                  <div className="srd-words" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center', bottom: m(3.487), height: m(1.2) }}>
                    <p className="srd-line" style={{ fontWeight: 700, lineHeight: 1.2, fontSize: m(0.33), textWrap: 'balance', whiteSpace: 'normal', transitionDelay: '.15s' }}>{c.drift}</p>
                  </div>
                </div>
              </li>
              {/* 4. everything in the client's name: the four lines tick in */}
              <li>
                <div className="srd-thing" data-board="35.5" style={pos(35.5, BOARD.x, BOARD.y, BOARD.w, 6.75)}>
                  <Pic k="tall" w={1128} h={810} />
                  <Ledge from={46.2} to={94.4} top={1.6} />
                  <div className="srd-words" style={{ justifyContent: 'space-between', padding: `${m(0.04)} 0`, bottom: m(3.677), height: m(2.81) }}>
                    <Mark step={c.step} n={3} />
                    <p style={{ fontWeight: 700, lineHeight: 1.2, fontSize: m(0.28) }}>{c.ownTitle}</p>
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: m(0.1) }}>
                      {c.own.map((t, i) => (
                        <li key={t} className="srd-line" style={{ display: 'flex', alignItems: 'center', gap: m(0.16), fontWeight: 600, lineHeight: 1.15, fontSize: m(0.28), transitionDelay: `${0.15 + i * 0.28}s` }}><Tick size={0.32} i={i} />{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            </ol>

            {/* where it ends: the door, the project delivered */}
            <div className="srd-thing" style={pos(44.8, -9.456, -0.35, 14.8, 4.6)}><Pic k="house" w={1776} h={552} /><Ledge from={40.5} to={95.5} top={1.2} cap={12} /></div>
            <div className="srd-thing" data-parcel="house" style={pos(45.19, -1.5, 0.479, 2.5, 1.15)}><Pic k="parcel" w={384} h={177} /></div>
            <div className="srd-sky" style={{ '--at': 45, '--y': 4.55 }}>
              <p style={{ fontWeight: 300, lineHeight: 1, letterSpacing: rtl ? 0 : '-0.04em', fontSize: `min(${m(1.5)}, 15vw)`, paddingBottom: rtl ? '0.12em' : 0 }}>{c.done}</p>
              <p style={{ paddingTop: m(0.2), fontWeight: 500, fontSize: `clamp(1.05rem, ${m(0.3)}, 1.7rem)`, color: '#E9CD86' }}>{c.yours}</p>
            </div>
          </div>

          {/* the van: it carries the Symloop logo */}
          <div aria-hidden="true" className="srd-van" data-r="van">
            <div className="srd-thing" style={pos(0, -6.4, -0.75, 10.4, 3.6)}>
              <Pic k="van" w={1248} h={432} />
              <Ledge from={37} to={72} top={12.6} cap={7} />
              {/* the Symloop logo on the side of the van: the open frame with the name in its corner (never mirrored) */}
              <svg viewBox="0 -297.5 1372.5 551" aria-hidden="true" style={{ position: 'absolute', insetInlineStart: '37.8%', width: '24.4%', top: '21.5%', height: 'auto', color: '#000', overflow: 'visible' }}>
                <defs><clipPath id="srd-wm"><rect x="-1" y="0" width="1040" height="130" /></clipPath></defs>
                <g fill="none" stroke="currentColor" strokeWidth="17" strokeMiterlimit="10">
                  <path d="M214 232H8.5V-289H1364V-74" />
                  <g transform="translate(300 0)" clipPath="url(#srd-wm)">
                    <path d="M105.5 36.25A28.75 28.75 0 0 0 76.75 7.5H36.25A28.75 28.75 0 0 0 36.25 65H76.75A28.75 28.75 0 0 1 76.75 122.5H36.25A28.75 28.75 0 0 1 7.5 93.75" />
                    <path transform="translate(144 0)" d="M-4.5 -20L62 82L128.5 -20M62 80V130" />
                    <path transform="translate(299 0)" d="M7.5 130V0M1.5 -15L65 123.7L128.5 -15M122.5 0V130" />
                    <path transform="translate(460 0)" d="M7.5 0V122.5H113" />
                    <circle cx="669" cy="65" r="57.5" />
                    <circle cx="830" cy="65" r="57.5" />
                    <path transform="translate(926 0)" d="M7.5 130V7.5H75.75A28.75 28.75 0 0 1 75.75 65H7.5" />
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* the snow: it falls, and lies on the roofs, the boards and the van; nothing is laid over the foreground */}
          <HeroSnow track neutral bank={false} />
          <p className="srd-note">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
