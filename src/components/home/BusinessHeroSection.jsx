"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useRouter } from 'next/router';
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import HeroSnow from './HeroSnow';
import FogGlass from './FogGlass';
import { openAssistant } from '../onboarding/assistant';

// ============================================================================
// SYMLOOP — BusinessHeroSection (v8 — the logo that draws itself)
//
// The Symloop logo draws itself: its open frame in one pen stroke (bottom third,
// left side, top, right side down to three fifths), then the SYMLOOP name,
// letter by letter, in the open bottom-right corner, where it sits in the logo.
// That logo is the field of the AI assistant. The headline is the same words
// as v7; the intro sentence stays in the page for screen readers and search
// but is not shown.
// Opening: the page starts behind a misted window pane; the site shows through
// it, blurred, until a hand wipes it clear (<FogGlass />, a new wipe each visit).
// End of year: <HeroSnow /> lays a light snow over the hero: it falls, settles
// on the frame and on the name, and touching the bank makes a snowball; the
// pointer is frosted over the hero and never pushes snow. The snow and the
// greeting stop on their own after SNOW_UNTIL; the offer line stops after
// OFFER_UNTIL. From top to bottom: the greeting, big, written in snow, with
// the offer under it; the headline, its
// second line in a gold box; then the Symloop logo as a field: its open frame
// is the box the visitor writes in, its name sits in the open corner, and what
// is written goes to the site's AI assistant. Snow lies on the logo's lines and
// letters and passes behind the field, never over what is typed.
// ============================================================================

const WHATSAPP_URL = 'https://wa.me/213549575512';
const GOLD = '#E9CD86';
const SNOW_UNTIL = '2027-01-04T00:00:00+01:00';   // snow and greeting are shown through 3 January 2027
const OFFER_UNTIL = '2027-01-24T00:00:00+01:00';  // the 25% offer runs one month, from 23 December 2026 through 23 January 2027 (user, 23 Dec 2026)

// ── Background effects (kept at the user's request) ─────────────────────
function AuroraWaves() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <style jsx>{`
        @keyframes wave1 {
          0%, 100% { transform: translateX(-10%) rotate(-5deg); opacity: 0.4; }
          50% { transform: translateX(10%) rotate(-5deg); opacity: 0.7; }
        }
        @keyframes wave2 {
          0%, 100% { transform: translateX(10%) rotate(3deg); opacity: 0.5; }
          50% { transform: translateX(-10%) rotate(3deg); opacity: 0.8; }
        }
        .aurora-wave-1 { animation: wave1 12s ease-in-out infinite; }
        .aurora-wave-2 { animation: wave2 15s ease-in-out infinite; }
      `}</style>
      <div className="aurora-wave-1 absolute w-[200%] h-[300px]" style={{ top: '20%', left: '-50%', background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 20%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.05) 80%, transparent 100%)', filter: 'blur(30px)', willChange: 'transform, opacity' }} />
      <div className="aurora-wave-2 absolute w-[200%] h-[200px]" style={{ top: '50%', left: '-50%', background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.04) 70%, transparent 100%)', filter: 'blur(40px)', willChange: 'transform, opacity' }} />
    </div>
  );
}

function LightOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          50% { transform: translate(50px, -40px) scale(1.2); opacity: 0.6; }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          50% { transform: translate(-30px, 30px) scale(0.9); opacity: 0.5; }
        }
        .orb-1 { animation: float1 20s ease-in-out infinite; }
        .orb-2 { animation: float2 25s ease-in-out infinite 5s; }
      `}</style>
      <div className="orb-1 absolute rounded-full" style={{ width: 300, height: 300, left: '10%', top: '15%', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', filter: 'blur(40px)', willChange: 'transform, opacity' }} />
      <div className="orb-2 absolute rounded-full" style={{ width: 250, height: 250, left: '75%', top: '40%', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', filter: 'blur(40px)', willChange: 'transform, opacity' }} />
    </div>
  );
}

const NOISE_BG = "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")";

// ── Content per locale ──────────────────────────────────────────────────
const CONTENT = {
  fr: {
    intro: 'Symloop construit des applications mobiles, des plateformes web, des SaaS et des agents IA pour les entreprises en Algérie et les fondateurs installés en France.',
    holiday: 'Bonnes fêtes de fin d’année',
    offer: '−25 % sur tous nos services, jusqu’au 23 janvier 2027',
    askLabel: 'Assistant IA Symloop',
    askHint: 'Décrivez votre projet, il vous répond tout de suite.',
    askPlaceholder: 'Écrivez ici : votre idée, votre question…',
    askSend: 'Demander',
    hint: 'Touchez la neige : celle des lettres, et celle du sol.',
    line1: 'Vous investissez dans un produit.',
    line2: 'Regardez-le se construire.',
    ctaWhatsapp: 'Parler de votre produit',
    ctaProof: 'Voir ce qu’on peut vérifier',
  },
  en: {
    intro: 'Symloop builds mobile apps, web platforms, SaaS and AI agents for companies in Algeria and founders settled in France.',
    holiday: 'Happy holidays',
    offer: '25% off all our services, until 23 January 2027',
    askLabel: 'Symloop AI assistant',
    askHint: 'Describe your project, it answers right away.',
    askPlaceholder: 'Write here: your idea, your question…',
    askSend: 'Ask',
    hint: 'Touch the snow: in the letters, and on the ground.',
    line1: 'You are investing in a product.',
    line2: 'Watch it get built.',
    ctaWhatsapp: 'Talk about your product',
    ctaProof: 'See what can be verified',
  },
  ar: {
    intro: 'تبني Symloop تطبيقات الهاتف والمنصات الإلكترونية وSaaS ووكلاء الذكاء الاصطناعي للشركات في الجزائر والمؤسسين المقيمين في فرنسا.',
    holiday: 'عطلة سعيدة وسنة طيبة',
    offer: 'تخفيض 25% على كل خدماتنا إلى غاية 23 جانفي 2027',
    askLabel: 'المساعد الذكي لسيملوب',
    askHint: 'صفوا مشروعكم، يجيب فوراً.',
    askPlaceholder: 'اكتبوا هنا: فكرتكم، سؤالكم…',
    askSend: 'اسأل',
    hint: 'المسوا الثلج: في الحروف وعلى الأرض.',
    line1: 'أنتم تستثمرون في منتج.',
    line2: 'شاهدوه وهو يُبنى.',
    ctaWhatsapp: 'تحدثوا عن منتجكم',
    ctaProof: 'ما يمكن التحقق منه',
  },
};

// ── The SYMLOOP name, as strokes (cap height 130, stroke 15, letter gap 31:
//    the geometry measured on the logo), so each letter can be drawn ───────
const LETTERS = [
  { x: 0,   d: 'M105.5 36.25A28.75 28.75 0 0 0 76.75 7.5H36.25A28.75 28.75 0 0 0 36.25 65H76.75A28.75 28.75 0 0 1 76.75 122.5H36.25A28.75 28.75 0 0 1 7.5 93.75' },
  { x: 144, d: 'M-4.5 -20L62 82L128.5 -20M62 80V130' },
  { x: 299, d: 'M7.5 130V0M1.5 -15L65 123.7L128.5 -15M122.5 0V130' },
  { x: 460, d: 'M7.5 0V122.5H113' },
  { x: 604, o: true },
  { x: 765, o: true },
  { x: 926, d: 'M7.5 130V7.5H75.75A28.75 28.75 0 0 1 75.75 65H7.5' },
];
const NAME_START = 2.0;   // seconds: the frame is almost closed when the name starts

function Wordmark() {
  return (
    <svg data-snow-wordmark="" viewBox="0 0 1038 130" className="block w-full h-auto text-white" role="img" aria-label="Symloop" style={{ overflow: 'hidden' }}>
      <g fill="none" stroke="currentColor" strokeWidth="15" strokeMiterlimit="10">
        {LETTERS.map((l, i) => (
          <g key={l.x} transform={`translate(${l.x} 0)`}>
            {l.o
              ? <circle cx="65" cy="65" r="57.5" pathLength="1" className="slh-draw" transform="rotate(-90 65 65)" style={{ animationDelay: `${NAME_START + i * 0.09}s` }} />
              : <path d={l.d} pathLength="1" className="slh-draw" style={{ animationDelay: `${NAME_START + i * 0.09}s` }} />}
          </g>
        ))}
      </g>
    </svg>
  );
}

// Four landmarks on the snow bank, in the logo's thin line: Maqam Echahid (Algiers), Big Ben (London), Burj Khalifa
// (Dubai) and the Eiffel Tower (Paris). Each is drawn stroke by stroke, like the logo, then a little snow settles on it.
// `d` is the time at which its drawing starts, in seconds.
const LM = { fill: '#050608', stroke: 'rgba(255,255,255,.82)' };
function Draw({ d, at, w = 1.6 }) {
  return <path d={d} pathLength="1" fill="none" stroke={LM.stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" className="slh-draw slh-lm" style={{ animationDelay: `${at}s` }} />;
}
// a flat top of a landmark on which the falling snow settles (HeroSnow reads it); `after` = once it has been drawn
function Ledge({ x, y, w, cap = 6, after = 5.4 }) {
  return <rect x={x} y={y} width={w} height="1" fill="none" data-snow-ledge="" data-snow-cap={cap} data-snow-grab="1" data-snow-after={after} />;
}
function Snowcap({ d, at }) {
  return <path d={d} fill="#fff" className="slh-fade" style={{ animationDelay: `${at}s` }} />;
}

function MaqamEchahid({ className = '', d = 2.4 }) {
  return (
    <svg data-snow-tree="" data-snow-still="" viewBox="0 0 240 304" className={className} aria-hidden="true">
      {/* the three palm-leaf fins: the middle one behind, the two outer ones in front */}
      <path d="M102 296C111 224 115 142 115 64H125C125 142 129 224 138 296Z" fill={LM.fill} />
      <path d="M8 296C58 250 98 172 106 64H117C114 182 94 252 66 296Z" fill={LM.fill} />
      <path d="M232 296C182 250 142 172 134 64H123C126 182 146 252 174 296Z" fill={LM.fill} />
      <Draw at={d} d="M102 296C111 224 115 142 115 64M125 64C125 142 129 224 138 296" />
      <Draw at={d + 0.15} d="M8 296C58 250 98 172 106 64H117C114 182 94 252 66 296" />
      <Draw at={d + 0.3} d="M232 296C182 250 142 172 134 64H123C126 182 146 252 174 296" />
      {/* ribs on the outer fins */}
      <Draw at={d + 0.7} w={1} d="M34 280C70 246 99 180 110 96M208 280C172 246 143 180 132 96" />
      {/* the turret and its dome at the top, where the fins meet */}
      <path d="M104 64V40H136V64Z" fill={LM.fill} />
      <Draw at={d + 0.9} d="M104 64V40H136V64M104 52H136M108 40C108 26 132 26 132 40M120 28V10" />
      {/* the terrace */}
      <Draw at={d + 1.1} d="M0 296H240M84 296V284H156V296" />
      <Snowcap at={d + 1.9} d="M105 40C106 27 134 27 135 40C130 43 124 41 120 44C116 41 110 43 105 40Z" />
      <Ledge x={84} y={284} w={72} cap={7} />
      <Ledge x={0} y={296} w={84} cap={5} />
      <Ledge x={156} y={296} w={84} cap={5} />
    </svg>
  );
}

function BigBen({ className = '', d = 2.7 }) {
  return (
    <svg data-snow-tree="" data-snow-still="" viewBox="0 0 90 324" className={className} aria-hidden="true">
      <path d="M22 318V128H16V70H20V52L34 30V22L45 2L56 22V30L70 52V70H74V128H68V318Z" fill={LM.fill} />
      {/* the shaft and its ribs */}
      <Draw at={d} d="M22 318V128M68 318V128M14 318H76" />
      <Draw at={d + 0.3} w={1} d="M31 312V136M40 312V136M50 312V136M59 312V136M22 176H68M22 232H68" />
      {/* the clock stage */}
      <Draw at={d + 0.5} d="M16 128V70H74V128Z" />
      <circle cx="45" cy="99" r="20" pathLength="1" fill="none" stroke={LM.stroke} strokeWidth="1.6" className="slh-draw slh-lm" style={{ animationDelay: `${d + 0.7}s` }} />
      <path d="M45 99V85M45 99L55 104" fill="none" stroke="#E9CD86" strokeWidth="1.8" strokeLinecap="round" className="slh-fade" style={{ animationDelay: `${d + 1.3}s` }} />
      {/* the belfry, the roof and the spire */}
      <Draw at={d + 0.9} d="M20 70V52H70V70M20 52L34 30H56L70 52M34 30V22H56V30M34 22L45 2L56 22" />
      <Draw at={d + 1.1} w={1} d="M28 66V56M36 66V56M45 66V56M54 66V56M62 66V56" />
      <Snowcap at={d + 1.9} d="M18 54L33 30H57L72 54C66 52 62 48 58 44C54 36 50 34 45 34C40 34 36 36 32 44C28 48 24 52 18 54Z" />
      <Snowcap at={d + 2} d="M36 22L45 3L54 22C50 20 48 15 45 12C42 15 40 20 36 22Z" />
      <Ledge x={14} y={70} w={8} cap={4} />
      <Ledge x={68} y={70} w={8} cap={4} />
      <Ledge x={14} y={128} w={10} cap={4} />
      <Ledge x={66} y={128} w={10} cap={4} />
    </svg>
  );
}

function EiffelTower({ className = '', d = 2.5 }) {
  return (
    <svg data-snow-tree="" data-snow-still="" viewBox="0 0 160 324" className={className} aria-hidden="true">
      <path d="M10 318C44 254 62 172 73 40L80 4L87 40C98 172 116 254 150 318H126Q80 240 34 318Z" fill={LM.fill} />
      {/* the two legs, up to the top */}
      <Draw at={d} d="M10 318C44 254 62 172 73 40L80 4" />
      <Draw at={d + 0.1} d="M150 318C116 254 98 172 87 40L80 4" />
      {/* the arch, the inner legs, the three platforms */}
      <Draw at={d + 0.6} d="M34 318Q80 240 126 318M34 318H10M126 318H150" />
      <Draw at={d + 0.8} d="M38 242H122V232H38ZM56 176H104V168H56ZM70 64H90V58H70Z" />
      <Draw at={d + 1} w={1} d="M49 232C60 214 64 194 66 176M111 232C100 214 96 194 94 176" />
      {/* the lattice */}
      <Draw at={d + 1.2} w={1} d="M42 232L66 176M118 232L94 176M54 232L60 176M106 232L100 176M62 168L76 64M98 168L84 64M70 168L74 64M90 168L86 64M24 296L44 262M136 296L116 262M30 318L24 296M130 318L136 296" />
      <Draw at={d + 1.3} d="M80 4V-6" />
      <Ledge x={38} y={232} w={84} cap={8} />
      <Ledge x={56} y={168} w={48} cap={7} />
      <Ledge x={70} y={58} w={20} cap={4} />
    </svg>
  );
}

// Burj Khalifa (Dubai): a stepped needle, its setbacks at different heights on each side.
function BurjKhalifa({ className = '', d = 2.9 }) {
  return (
    <svg data-snow-tree="" data-snow-still="" viewBox="0 0 70 334" className={className} aria-hidden="true">
      <path d="M4 328V320H14V252H19V198H23V152H27V110H30V72H33V36L35 4L37 36V88H40V126H43V168H47V216H51V264H56V320H66V328Z" fill={LM.fill} />
      <Draw at={d} d="M14 320V252H19V198H23V152H27V110H30V72H33V36L35 4" />
      <Draw at={d + 0.15} d="M56 320V264H51V216H47V168H43V126H40V88H37V36L35 4" />
      <Draw at={d + 0.7} w={1} d="M35 36V320M27 152V320M43 168V320M19 252H51M23 198H47M27 152H43" />
      <Draw at={d + 0.9} d="M4 328V320H66V328M0 328H70M35 4V-8" />
      <Ledge x={4} y={320} w={10} cap={4} />
      <Ledge x={56} y={320} w={10} cap={4} />
      <Snowcap at={d + 2} d="M13 253C15 249 18 251 20 249V253ZM50 265C52 261 55 263 57 261V265ZM18 199C20 195 22 197 24 195V199ZM46 217C48 213 50 215 52 213V217Z" />
    </svg>
  );
}

// words that rise one after the other
function Rise({ text, start = 0, gap = 0.045 }) {
  const words = text.split(' ');
  return words.map((w, i) => (
    <Fragment key={`${w}-${i}`}>
      <span className="slh-w"><span style={{ animationDelay: `${start + i * gap}s` }}>{w}</span></span>{i < words.length - 1 ? ' ' : ''}
    </Fragment>
  ));
}

// the frosted pointer shown over the hero (links and buttons keep their own cursor)
const FROST_CURSOR = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff'/%3E%3Cstop offset='.5' stop-color='%23e4f3ff'/%3E%3Cstop offset='1' stop-color='%239fd0f5'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M5 3L5 24.5L10.6 19.4L14.6 28.3L18.3 26.6L14.3 17.9L22 17.9Z' fill='url%28%23g%29' stroke='%234f9fdc' stroke-width='1.3' stroke-linejoin='round'/%3E%3Cpath d='M8.2 9.2v7.6M6.3 11.1l3.8 3.8M10.1 11.1l-3.8 3.8' stroke='%237fbdea' stroke-width='.9' stroke-linecap='round'/%3E%3Cpath d='M12.2 16.2l2.4 5.2M11 19.3l3.2-.6' stroke='%23a9d6f5' stroke-width='.8' stroke-linecap='round'/%3E%3Cpath d='M5 6.5l-2.4-1.1M5 11.5H2.2M5 16.5l-2.4 1.1M5 21l-1.9 1.8M9 6.9l2-2.2M13.5 11.2l2.4-1.6M18 15.4l2.6-1' stroke='%23d6ecff' stroke-width='1' stroke-linecap='round'/%3E%3Cpath d='M24 5v5M21.5 7.5h5M22.2 5.7l3.6 3.6M25.8 5.7l-3.6 3.6' stroke='%23ffffff' stroke-width='.8' stroke-linecap='round'/%3E%3Ccircle cx='27.5' cy='14' r='.9' fill='%23e4f3ff'/%3E%3Ccircle cx='21.5' cy='23.5' r='.8' fill='%23ffffff'/%3E%3C/svg%3E\") 5 3, auto";

const HERO_CSS = `
.slh-hero{cursor:FROST_CURSOR}
.slh-bar{position:absolute;background:#fff;pointer-events:none}
.slh-b{left:0;bottom:0;width:33%;height:2px;transform-origin:right;animation:slh-x .2s linear .85s both}
.slh-l{left:0;top:0;width:2px;height:100%;transform-origin:bottom;animation:slh-y .32s linear 1.05s both}
.slh-t{left:0;top:0;width:100%;height:2px;transform-origin:left;animation:slh-x .55s linear 1.37s both}
.slh-r{right:0;top:0;width:2px;height:61.5%;transform-origin:top;animation:slh-y .22s linear 1.92s both}
@keyframes slh-x{from{transform:scaleX(0)}}
@keyframes slh-y{from{transform:scaleY(0)}}
.slh-draw{stroke-dasharray:1;stroke-dashoffset:0;animation:slh-draw .6s cubic-bezier(.4,0,.2,1) both}
.slh-lm{animation-duration:1.1s}
@keyframes slh-draw{from{stroke-dashoffset:1}}
.slh-w{display:inline-block;overflow:hidden;vertical-align:top;padding:.14em 0 .18em;margin:-.14em 0 -.18em}
.slh-w>span{display:inline-block;animation:slh-rise .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes slh-rise{from{transform:translateY(112%)}}
.slh-hl{display:inline-block;padding:.02em .22em .1em;margin:.34em -.06em 0;line-height:1.12;color:#0a0a0a;font-weight:400;background:linear-gradient(#E9CD86,#E9CD86) no-repeat 0 0/100% 100%;-webkit-box-decoration-break:clone;box-decoration-break:clone;animation:slh-hl .55s cubic-bezier(.2,.8,.2,1) 1.2s both}
[dir=rtl] .slh-hl{background-position:100% 0}
@keyframes slh-hl{from{background-size:0% 100%}}
.slh-fade{animation:slh-fade .5s ease both}
/* the greeting: shown as plain text only if the snow script does not take it over (it then draws it in snow) */
.slh-snowtext{animation:slh-fade .6s ease 3.2s both}
.slh-snowtext-live{color:transparent!important;animation:none!important}
/* the logo as a field: its lines turn gold while someone is writing in it */
.slh-bar{transition:background-color .25s ease}
.slh-box:focus-within .slh-bar{background:#E9CD86}
/* the opening: the page is behind a misted window pane that a hand wipes clear (FogGlass.jsx). The pane is glass:
   .slh-fog-blur blurs the page behind it, and a veil lies over that. The veil here is the one shown before the
   script runs; the script then paints it on a canvas (.slh-fog-live) and wipes both layers. */
.slh-fog{position:fixed;inset:0;z-index:90;pointer-events:none;background:linear-gradient(180deg,rgba(214,225,236,.2),rgba(184,199,215,.26));animation:slh-fog-out .7s ease 4.5s forwards}
.slh-fog-blur{position:absolute;inset:0;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.slh-fog-live{background:none!important;animation:none!important}
@keyframes slh-fog-out{to{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion: reduce){.slh-bar,.slh-draw,.slh-w>span,.slh-fade,.slh-flake{animation:none!important}.slh-hl{animation:none!important}.slh-snowtext{animation:none!important}.slh-fog{display:none}}
`.replace('FROST_CURSOR', FROST_CURSOR);

export default function BusinessHeroSection() {
  const router = useRouter();
  const locale = router.locale || 'fr';
  const isRTL = locale === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';
  const c = CONTENT[locale] || CONTENT.fr;
  const reduced = useReducedMotion();
  const [festive, setFestive] = useState(true);
  const [question, setQuestion] = useState('');
  const ask = (e) => { e.preventDefault(); openAssistant(question.trim()); setQuestion(''); };
  // typing shakes the field, and the snow on it comes loose (HeroSnow listens for 'slh-shake' on the section)
  const field = useRef(null);
  const lastShake = useRef(0);
  const onType = (e) => {
    setQuestion(e.target.value);
    const el = field.current;
    const now = Date.now();
    if (!el || reduced || now - lastShake.current < 90) return;
    lastShake.current = now;
    if (el.animate) el.animate([{ transform: 'translate(0,0) rotate(0deg)' }, { transform: 'translate(-2.5px,1px) rotate(-0.3deg)' }, { transform: 'translate(2.5px,-1px) rotate(0.25deg)' }, { transform: 'translate(-1px,0) rotate(0deg)' }, { transform: 'translate(0,0) rotate(0deg)' }], { duration: 190, easing: 'ease-out' });
    const host = el.closest('section');
    if (host) host.dispatchEvent(new CustomEvent('slh-shake'));
  };
  const [offerOn, setOfferOn] = useState(true);
  useEffect(() => {
    if (Date.now() > new Date(SNOW_UNTIL).getTime()) setFestive(false);
    if (Date.now() > new Date(OFFER_UNTIL).getTime()) setOfferOn(false);
  }, []);
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const arrowCls = `w-4 h-4 transition-transform ${isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`;
  const fade = (delay, y = 0) => reduced ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay } };
  const line1Words = c.line1.split(' ').length;

  return (
    <section dir={dir} className="slh-hero relative min-h-screen bg-black overflow-hidden flex items-start lg:items-center pt-24 md:pt-28 pb-28 lg:pb-[clamp(84px,11vh,128px)]">
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
      <FogGlass />
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: NOISE_BG }} />
        <LightOrbs />
        <AuroraWaves />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black z-[1]" />

      <div className="relative z-10 w-full">
        <div className="mx-auto w-full max-w-[860px] px-5 text-center">
          {/* the greeting, big: written in snow that falls into the letters (HeroSnow); plain text without motion. Under it, the holiday offer. */}
          {(festive || offerOn) && (
            <div>
              {festive && <p data-snow-text="" className="slh-snowtext text-white font-semibold tracking-tight leading-[1.12] text-[32px] sm:text-[46px] lg:text-[clamp(36px,6.4vh,60px)]">{c.holiday}</p>}
              {offerOn && <p className="slh-fade mt-2 text-[19px] sm:text-[22px] lg:text-[clamp(18px,2.9vh,26px)] font-medium" style={{ animationDelay: '3s', color: GOLD }}>{c.offer}</p>}
              {festive && <p className="slh-fade mt-1.5 text-[12.5px] text-white/45" style={{ animationDelay: '3.2s' }}>{c.hint}</p>}
            </div>
          )}

          <h1 className="slh-h1 mt-8 lg:mt-[clamp(16px,3.6vh,36px)] text-4xl sm:text-5xl lg:text-[clamp(30px,5.6vh,50px)] font-light tracking-tight leading-[1.16]">
            <span className="text-white"><Rise text={c.line1} start={0.95} /></span>
            <br />
            {/* the line that matters, in a gold box */}
            <span className="slh-hl"><Rise text={c.line2} start={0.95 + line1Words * 0.045 + 0.12} /></span>
          </h1>

          {/* what Symloop is, in one sentence: kept in the page for screen readers and search, not shown in the hero */}
          <p className="sr-only">{c.intro}</p>

          {/* the Symloop logo, as a field: its open frame is the box you write in, its name sits in the open corner.
              Writing here talks to the site's AI assistant. Snow lies on its lines; none falls inside. */}
          <form ref={field} onSubmit={ask} data-snow-shelter="" className="slh-box relative mx-auto mt-9 lg:mt-[clamp(22px,4.8vh,46px)] w-full max-w-[760px] bg-black/50 px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-5 text-start">
            <i className="slh-bar slh-t" data-snow-ledge="" data-snow-cap="12" data-snow-grab="0.4" aria-hidden="true" />
            <i className="slh-bar slh-l" aria-hidden="true" />
            <i className="slh-bar slh-b" data-snow-ledge="" data-snow-cap="9" aria-hidden="true" />
            <i className="slh-bar slh-r" aria-hidden="true" />

            <label htmlFor="hero-ask" className="slh-fade flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]" style={{ animationDelay: '1.9s' }}>
              <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} style={{ color: GOLD }} aria-hidden="true" />
              <span className="text-white font-medium">{c.askLabel}</span>
              <span className="hidden sm:inline text-white/50">{c.askHint}</span>
            </label>
            <textarea id="hero-ask" rows={2} value={question} onChange={onType} maxLength={500} placeholder={c.askPlaceholder}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) ask(e); }}
              className="slh-fade mt-3 block w-full resize-none bg-transparent text-[18px] sm:text-[20px] leading-snug text-white placeholder-white/35 focus:outline-none" style={{ animationDelay: '2s' }} />

            {/* the button on the left, the name in the open corner on the right (the same in Arabic: the logo is not mirrored) */}
            <div dir="ltr" className="mt-2 flex items-end justify-between gap-4">
              <motion.div {...fade(2.1, 6)}>
                <button type="submit" dir={dir} className="group inline-flex items-center gap-2.5 bg-white text-black px-5 py-3 text-sm font-medium hover:bg-white/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  <span>{c.askSend}</span>
                  <Arrow className={arrowCls} strokeWidth={1.75} />
                </button>
              </motion.div>
              <div className="w-[46%] max-w-[300px] -mr-2 sm:-mr-3 -mb-4 sm:-mb-5 text-left">
                <Wordmark />
                <p className="slh-fade mt-1.5 pb-1 text-[10px] sm:text-[12px] tracking-[0.08em] text-white/70" style={{ animationDelay: `${NAME_START + 0.9}s` }}>Loop In Technology</p>
              </div>
            </div>
          </form>

          {/* two quiet links: larger screens only (phones have the fixed contact bar) */}
          <motion.p {...fade(2.3)} className="mt-6 hidden sm:flex items-center justify-center gap-x-7 text-[13px] text-white/55">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white underline decoration-white/25 underline-offset-[5px] hover:decoration-white transition-colors">{c.ctaWhatsapp}</a>
            <a href="#trust-title" className="hover:text-white underline decoration-white/25 underline-offset-[5px] hover:decoration-white transition-colors">{c.ctaProof}</a>
          </motion.p>
        </div>
      </div>

      {/* on the snow bank, each side of the centre: Algiers and London on the left, Dubai and Paris on the right (wide
          screens only). The snow settles on their flat tops. On the right they keep clear of the corner, where the chat button sits. */}
      <div className="hidden xl:flex absolute bottom-[6px] left-0 z-[5] items-end justify-center gap-[6%] pointer-events-none" style={{ width: 'calc((100% - 860px) / 2)' }}>
        <MaqamEchahid className="block w-[62%] max-w-[214px] h-auto" />
        <BigBen className="block w-[19%] max-w-[64px] h-auto" />
      </div>
      <div className="hidden xl:flex absolute bottom-[6px] right-0 z-[5] items-end justify-end gap-[5%] pe-[104px] pointer-events-none" style={{ width: 'calc((100% - 860px) / 2)' }}>
        <BurjKhalifa className="block w-[24%] max-w-[66px] h-auto" />
        <EiffelTower className="block w-[60%] max-w-[158px] h-auto" />
      </div>

      {festive && <HeroSnow until={SNOW_UNTIL} />}
    </section>
  );
}
