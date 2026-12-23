"use client";
import { useEffect, useRef } from "react";

// ============================================================================
// SYMLOOP — CardArt: the drawings and the look of the home page's cards — DRAFT, 24 Dec 2026
//
// Three grids, three looks, one hand (black, white, the charter's gold, thin lines):
//   proof (TrustSection)        light cards; gold rises through the card under the pointer
//   services (ServicesGrid)     the logo's open frame around each card; it closes, in gold, under the pointer
//   industries (IndustriesGrid) no boxes: seven sectors standing on one ground line, like a landscape
//
// Every drawing is decoration (aria-hidden, no text). It draws itself once when its card comes on screen, and again
// when the pointer enters the card; nothing loops. Reduced motion: drawn, still. Titles, texts and links live in the
// sections and are plain HTML.
// ============================================================================

const GOLD = '#E9CD86';

export const CARD_CSS = `
.ca svg{display:block;width:100%;height:100%;overflow:visible}
.ca .dr{stroke-dasharray:1;animation:ca-dr .8s cubic-bezier(.5,0,.2,1) both}
.ca .fa{animation:ca-fa .35s ease both}
.ca .up{animation:ca-up .45s cubic-bezier(.2,.8,.2,1) both}
.ca .gx{transform-box:fill-box;transform-origin:0 50%;animation:ca-gx .45s cubic-bezier(.2,.8,.2,1) both}
.ca .gy{transform-box:fill-box;transform-origin:50% 100%;animation:ca-gy .5s cubic-bezier(.2,.8,.2,1) both}
.ca .po{transform-box:fill-box;transform-origin:50% 50%;animation:ca-po .4s cubic-bezier(.3,1.5,.5,1) both}
.ca .mv{animation:ca-mv 1.1s cubic-bezier(.2,.7,.2,1) both}
.ca .dr,.ca .fa,.ca .up,.ca .gx,.ca .gy,.ca .po,.ca .mv{animation-delay:calc(var(--d,0) * 1s);animation-play-state:paused}
[data-seen] .ca .dr,[data-seen] .ca .fa,[data-seen] .ca .up,[data-seen] .ca .gx,[data-seen] .ca .gy,[data-seen] .ca .po,[data-seen] .ca .mv{animation-play-state:running}
@keyframes ca-dr{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes ca-fa{from{opacity:0}}
@keyframes ca-up{from{opacity:0;transform:translateY(10px)}}
@keyframes ca-gx{from{transform:scaleX(0)}}
@keyframes ca-gy{from{transform:scaleY(0)}}
@keyframes ca-po{from{opacity:0;transform:scale(.4)}}
@keyframes ca-mv{from{transform:translateX(var(--x,-120px))}}

/* services: the open frame of the logo (top and left whole, bottom a third, right three fifths) closes under the pointer */
.cf{position:relative;display:block;height:100%;background:#000;transition:background-color .25s ease}
.cf>i{position:absolute;background:rgba(255,255,255,.34);transition:transform .35s cubic-bezier(.2,.8,.2,1),background-color .2s ease}
.cf>.t{left:0;top:0;width:100%;height:1px}
.cf>.l{left:0;top:0;width:1px;height:100%}
.cf>.b{left:0;bottom:0;width:100%;height:1px;transform:scaleX(.33);transform-origin:0 50%}
.cf>.r{right:0;top:0;width:1px;height:100%;transform:scaleY(.6);transform-origin:50% 0}
.cf:hover,.cf:focus-visible{background:#0c0c0c}
.cf:hover>i,.cf:focus-visible>i{background:${GOLD};transform:none}

/* proof: light cards, gold rises from the bottom */
.cp{position:relative;display:flex;flex-direction:column;height:100%;background:#f3f3f3;color:#000;overflow:hidden;isolation:isolate}
.cp:before{content:'';position:absolute;inset:0;z-index:-1;background:${GOLD};transform:scaleY(0);transform-origin:50% 100%;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.cp:hover:before,.cp:focus-visible:before{transform:none}

/* industries: the ground line under each scene; its part turns gold under the pointer */
.ci-scene{position:relative;height:112px}
.ci-scene:after,.ci-scene:before{content:'';position:absolute;inset-inline:0;bottom:0;height:1px;background:rgba(255,255,255,.55)}
.ci-scene:before{z-index:1;height:2px;background:${GOLD};transform:scaleX(0);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.ci:hover .ci-scene:before{transform:none}

@media (prefers-reduced-motion:reduce){
.ca *{animation:none!important}
.cf,.cf>i,.cp:before,.ci-scene:before{transition:none}
}
`;

// marks a card as seen when it comes on screen, and draws it again when the pointer enters it
export function useCardArt() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const cards = [...el.children];
    const io = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute('data-seen', ''); io.unobserve(e.target); } }), { threshold: 0.3 });
    const again = (e) => { if (e.pointerType === 'mouse' && e.currentTarget.getAnimations) e.currentTarget.getAnimations({ subtree: true }).forEach((a) => { if (/^ca-/.test(a.animationName || '')) { a.currentTime = 0; a.play(); } }); };
    cards.forEach((c) => { io.observe(c); c.addEventListener('pointerenter', again); });
    return () => { io.disconnect(); cards.forEach((c) => c.removeEventListener('pointerenter', again)); };
  }, []);
  return ref;
}

export const OpenFrame = () => (<><i className="t" aria-hidden="true" /><i className="l" aria-hidden="true" /><i className="b" aria-hidden="true" /><i className="r" aria-hidden="true" /></>);

// ── a small drawing kit: L draws a line, B a block that grows, all timed with `d` (seconds) ──
const at = (d, more) => ({ '--d': d, ...more });
const L = ({ p, d = 0, c, w = 1.4, o }) => <path d={p} pathLength="1" className="dr" stroke={c} strokeWidth={w} opacity={o} style={at(d)} />;
const Art = ({ box, slice, children }) => <svg viewBox={box} preserveAspectRatio={slice || 'xMidYMid meet'} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
const Bar = ({ x, y, w, h = 3, d = 0, c = 'currentColor', o = 1, r = 1.5 }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c} stroke="none" opacity={o} className="gx" style={at(d)} />;
const Col = ({ x, y, w, h, d = 0, c = 'currentColor', o = 1 }) => <rect x={x} y={y} width={w} height={h} fill={c} stroke="none" opacity={o} className="gy" style={at(d)} />;
const Dot = ({ x, y, r = 3, d = 0, c = 'currentColor' }) => <circle cx={x} cy={y} r={r} fill={c} stroke="none" className="po" style={at(d)} />;

// ── services: what is being built, being built ──────────────────────────────
export const SERVICE_ART = {
  // the assistant finds its answer in the company's own documents
  ai: (
    <Art box="0 0 240 140">
      {[[22, 26], [32, 36], [42, 46]].map(([x, y], i) => <g key={x} className="up" style={at(i * 0.1)}><rect x={x} y={y} width="46" height="62" fill="#000" /></g>)}
      <Bar x={50} y={58} w={28} d={0.35} o={0.5} /><Bar x={50} y={67} w={30} d={0.4} o={0.5} /><Bar x={50} y={76} w={26} d={0.5} c={GOLD} h={4} /><Bar x={50} y={86} w={30} d={0.45} o={0.5} />
      <L p="M80 78C104 78 100 62 124 62" d={0.6} c={GOLD} />
      <L p="M128 34H220V94H156L142 108V94H128Z" d={0.7} />
      <Bar x={140} y={48} w={52} d={1} o={0.5} /><Bar x={140} y={60} w={66} d={1.1} c={GOLD} h={4} /><Bar x={140} y={73} w={58} d={1.2} o={0.5} />
    </Art>
  ),
  // a management screen: menu, rows, figures, the button that does the work
  engineering: (
    <Art box="0 0 240 140">
      <L p="M28 20H212V120H28Z" /><L p="M28 38H212M74 38V120" d={0.25} o={0.6} />
      {[0, 1, 2].map((i) => <Dot key={i} x={38 + i * 9} y={29} r={2} d={0.3 + i * 0.05} />)}
      {[50, 62, 74, 86].map((y, i) => <Bar key={y} x={38} y={y} w={[24, 18, 26, 20][i]} d={0.45 + i * 0.06} o={i ? 0.45 : 1} />)}
      {[12, 22, 17, 30, 38].map((h, i) => <Col key={i} x={90 + i * 14} y={94 - h} w={9} h={h} d={0.65 + i * 0.07} />)}
      <Bar x={168} y={56} w={32} d={0.8} o={0.45} /><Bar x={168} y={66} w={24} d={0.85} o={0.45} />
      <Bar x={168} y={82} w={34} h={12} r={2} d={1.1} c={GOLD} /><Bar x={90} y={106} w={112} d={0.95} o={0.3} />
    </Art>
  ),
  // two phones, one product
  mobile: (
    <Art box="0 0 240 140">
      <L p="M74 14H108A9 9 0 0 1 117 23V113A9 9 0 0 1 108 122H74A9 9 0 0 1 65 113V23A9 9 0 0 1 74 14ZM86 21H96" />
      <L p="M134 22H168A5 5 0 0 1 173 27V127A5 5 0 0 1 168 132H134A5 5 0 0 1 129 127V27A5 5 0 0 1 134 22ZM151 28H151.1" d={0.15} />
      {[73, 133].map((x, k) => (
        <g key={x}>
          <Bar x={x} y={34 + k * 6} w={36} h={26} r={2} d={0.5 + k * 0.1} o={0.25} />
          <Bar x={x} y={68 + k * 6} w={36} d={0.65 + k * 0.1} /><Bar x={x} y={76 + k * 6} w={24} d={0.7 + k * 0.1} o={0.5} />
          <Bar x={x} y={98 + k * 6} w={36} h={11} r={2} d={0.95 + k * 0.1} c={k ? 'currentColor' : GOLD} />
        </g>
      ))}
    </Art>
  ),
  // a new version goes up while the servers keep running
  cloud: (
    <Art box="0 0 240 140">
      <L p="M84 66A19 19 0 0 1 86 28A27 27 0 0 1 137 22A21 21 0 0 1 154 66" />
      {[88, 108].map((y, i) => <g key={y}><L p={`M48 ${y}H192V${y + 14}H48Z`} d={0.25 + i * 0.12} />{[0, 1, 2].map((k) => <Dot key={k} x={58 + k * 9} y={y + 7} r={2} d={0.6 + i * 0.1 + k * 0.06} />)}<Bar x={150} y={y + 5.5} w={32} d={0.7 + i * 0.1} o={0.4} /></g>)}
      <L p="M119 84V42M108 53L119 42L130 53" d={0.85} c={GOLD} w={2.2} />
    </Art>
  ),
  // a sensor, its signal, the curve it draws
  iot: (
    <Art box="0 0 240 140">
      <L p="M30 50H70V90H30ZM40 60H60V80H40Z" />
      <L p="M38 50V42M50 50V42M62 50V42M38 90V98M50 90V98M62 90V98M30 58H22M30 70H22M30 82H22" d={0.3} o={0.6} />
      {[9, 18, 27].map((r, i) => <L key={r} p={`M${80 + r * 0.35} ${70 - r}A${r * 1.15} ${r * 1.15} 0 0 1 ${80 + r * 0.35} ${70 + r}`} d={0.5 + i * 0.12} c={GOLD} />)}
      <L p="M124 26V114H222" d={0.6} o={0.6} />
      <L p="M130 96L146 88L158 94L172 66L184 74L200 46L214 40" d={0.85} w={2} /><Dot x={214} y={40} r={4} d={1.5} c={GOLD} />
    </Art>
  ),
  // locked, and watched
  security: (
    <Art box="0 0 240 140">
      <L p="M120 12L170 30V68C170 97 147 117 120 128C93 117 70 97 70 68V30Z" />
      <L p="M106 64V54A14 14 0 0 1 134 54V64" d={0.45} w={2} />
      <rect x="98" y="64" width="44" height="34" rx="3" fill="currentColor" stroke="none" className="po" style={at(0.65)} />
      <path d="M120 76V86" stroke={GOLD} strokeWidth="4" className="fa" style={at(0.95)} />
      <L p="M44 40V24H60M196 40V24H180M44 104V120H60M196 104V120H180" d={0.8} o={0.6} />
    </Art>
  ),
  // the route, stage by stage, to a place that is marked
  consulting: (
    <Art box="0 0 240 140">
      <L p="M22 118C62 118 52 76 90 76S132 100 156 88S178 46 206 44" />
      {[[22, 118], [90, 76], [156, 88]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="6" fill="#000" className="po" style={at(0.2 + i * 0.22)} />)}
      <L p="M206 44V14" d={0.85} w={1.8} /><path d="M206 14H230L223 21L230 28H206Z" fill={GOLD} stroke="none" className="gx" style={at(1.1)} />
      <Bar x={36} y={100} w={26} d={0.5} o={0.4} /><Bar x={78} y={94} w={30} d={0.7} o={0.4} /><Bar x={146} y={106} w={28} d={0.9} o={0.4} />
    </Art>
  ),
  // the same product three times: sketched, drawn, finished
  product: (
    <Art box="0 0 240 140">
      <rect x="16" y="28" width="54" height="84" strokeDasharray="4 4" opacity=".6" className="fa" />
      <path d="M24 44H50M24 56H62M24 66H56" strokeDasharray="3 4" opacity=".5" className="fa" style={at(0.1)} />
      <L p="M76 70H86M82 66L86 70L82 74" d={0.3} />
      <L p="M93 28H147V112H93Z" d={0.35} /><L p="M101 38H139V62H101ZM101 72H139M101 80H129M101 96H139V104H101Z" d={0.55} o={0.7} />
      <L p="M153 70H163M159 66L163 70L159 74" d={0.8} />
      <rect x="170" y="28" width="54" height="84" fill="currentColor" stroke="none" className="gy" style={at(0.9)} />
      <Bar x={178} y={38} w={38} h={24} r={1} c="#000" d={1.15} /><Bar x={178} y={71} w={38} c="#000" d={1.2} /><Bar x={178} y={79} w={26} c="#000" d={1.25} o={0.5} /><Bar x={178} y={94} w={38} h={11} r={2} c={GOLD} d={1.35} />
    </Art>
  ),
};

// ── proof, on light cards ───────────────────────────────────────────────────
const STAR = 'M0 -13L3.8 -4.6L13 -3.9L6 2.1L8.2 11.1L0 6.2L-8.2 11.1L-6 2.1L-13 -3.9L-3.8 -4.6Z';
export const PROOF_ART = {
  // an app, a platform, a management screen
  globe: (
    <Art box="0 0 240 110">
      <L p="M62 14H206V96H62ZM62 28H206" /><Bar x={76} y={40} w={46} h={5} d={0.4} /><Bar x={76} y={52} w={62} d={0.45} o={0.4} /><Bar x={76} y={60} w={54} d={0.5} o={0.4} />
      {[14, 24, 19, 36].map((h, i) => <Col key={i} x={152 + i * 12} y={86 - h} w={8} h={h} d={0.55 + i * 0.07} />)}
      <Bar x={76} y={76} w={30} h={10} r={1} d={0.8} />
      <g className="up" style={at(0.3)}><rect x="30" y="34" width="38" height="70" rx="6" fill="#fff" strokeWidth="1.8" /><path d="M45 40H53" strokeWidth="1.8" /></g>
      <Bar x={36} y={50} w={26} h={16} r={1} d={0.65} o={0.25} /><Bar x={36} y={72} w={26} d={0.7} /><Bar x={36} y={88} w={26} h={8} r={1} d={0.9} />
    </Art>
  ),
  // the folder and its key, in the client's hands
  key: (
    <Art box="0 0 240 110">
      <L p="M34 98V20H70L79 31H146V98Z" /><Bar x={48} y={46} w={44} h={4} d={0.45} /><Bar x={48} y={58} w={70} d={0.5} o={0.4} /><Bar x={48} y={67} w={58} d={0.55} o={0.4} /><Bar x={48} y={76} w={66} d={0.6} o={0.4} />
      <g className="mv" style={at(0.35, { '--x': '40px' })}><circle cx="184" cy="38" r="17" strokeWidth="5" /><path d="M184 55V98M184 84H198M184 95H194" strokeWidth="5" /></g>
    </Art>
  ),
  // four weeks of days: something to see on the fourteenth, and again on the twenty-eighth
  repeat: (
    <Art box="0 0 240 110">
      {Array.from({ length: 28 }, (_, i) => { const c = i % 7, r = Math.floor(i / 7), show = i === 13 || i === 27; return <rect key={i} x={47 + c * 21} y={12 + r * 23} width="17" height="18" fill={show ? '#000' : 'none'} strokeWidth="1.2" opacity={show ? 1 : 0.45} className="po" style={at(i * 0.03)} />; })}
      {[[173, 35], [173, 81]].map(([x, y], i) => <path key={y} d={`M${x + 5.5} ${y + 5}L${x + 12.5} ${y + 9}L${x + 5.5} ${y + 13}Z`} fill={GOLD} stroke="none" className="fa" style={at(0.65 + i * 0.4)} />)}
    </Art>
  ),
  // five out of five
  star: (
    <Art box="0 0 240 110">
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${40 + i * 40} 55) scale(1.35)`}><path d={STAR} fill="#000" stroke="none" className="po" style={at(0.1 + i * 0.12)} /></g>)}
      <L p="M24 88H216" d={0.7} o={0.35} />
    </Art>
  ),
};

// ── industries: seven scenes on one ground line (y = 90) ────────────────────
const G = { box: '0 0 240 90', slice: 'xMidYMax meet' };
const Win = ({ x0, y0, c, r, dx, dy, w = 5, h = 6, d = 0, lit = -1 }) => Array.from({ length: c * r }, (_, i) => <rect key={i} x={x0 + (i % c) * dx} y={y0 + Math.floor(i / c) * dy} width={w} height={h} fill={i === lit ? GOLD : 'currentColor'} opacity={i === lit ? 1 : 0.55} stroke="none" className="fa" style={at(d + (i === lit ? 0.6 : (i * 7 % 10) * 0.05))} />);
export const INDUSTRY_ART = {
  healthcare: (
    <Art {...G}>
      <L p="M58 90V28H122V90M122 90V46H186V90M82 90V74H98V90" /><Win x0={132} y0={56} c={4} r={2} dx={13} dy={14} d={0.6} /><Win x0={68} y0={56} c={1} r={1} dx={1} dy={1} d={0.6} /><Win x0={107} y0={56} c={1} r={1} dx={1} dy={1} d={0.65} />
      <path d="M86 34H94V41H101V49H94V56H86V49H79V41H86Z" fill={GOLD} stroke="none" className="po" style={at(0.7)} />
    </Art>
  ),
  logistics: (
    <Art {...G}>
      <L p="M168 40C168 52 178 60 178 60S188 52 188 40A10 10 0 0 0 168 40ZM178 66V90" d={0.6} c={GOLD} w={1.8} /><Dot x={178} y={40} r={3} c={GOLD} d={1.1} />
      <g className="mv" style={at(0.1, { '--x': '-90px' })}><path d="M34 82H28V34H98V82H60M98 48H118L132 62V82H124M108 82H76" /><path d="M106 54H116L124 63H106Z" fill="currentColor" opacity=".55" stroke="none" /><circle cx="68" cy="82" r="7.5" fill="#000" /><circle cx="42" cy="82" r="7.5" fill="#000" /><circle cx="116" cy="82" r="7.5" fill="#000" /></g>
    </Art>
  ),
  retail: (
    <Art {...G}>
      <L p="M66 90V44M174 90V44M58 44L70 22H170L182 44Z" /><L p="M58 44A10.3 10.3 0 0 0 78.6 44A10.3 10.3 0 0 0 99.3 44A10.3 10.3 0 0 0 120 44A10.3 10.3 0 0 0 140.6 44A10.3 10.3 0 0 0 161.3 44A10.3 10.3 0 0 0 182 44" d={0.35} />
      <L p="M144 90V60H164V90M76 62H132V82H76Z" d={0.5} o={0.7} />
      <g className="up" style={at(0.8)}><path d="M92 82V70H106V82ZM95 70V67A4 4 0 0 1 103 67V70" fill={GOLD} stroke={GOLD} /><path d="M112 82V74H124V82Z" fill="currentColor" stroke="none" opacity=".6" /></g>
    </Art>
  ),
  industrial: (
    <Art {...G}>
      <L p="M44 90V52L72 66V52L100 66V52L128 66V90M128 90V16H144V90M144 58H196V90" /><Win x0={54} y0={74} c={5} r={1} dx={14} dy={10} w={7} d={0.6} lit={2} /><Win x0={154} y0={68} c={3} r={1} dx={13} dy={10} w={7} d={0.7} />
      {[[142, 8, 4], [152, 3, 5.5], [165, -1, 7]].map(([x, y, r], i) => <circle key={x} cx={x} cy={y} r={r} opacity={0.7 - i * 0.18} className="po" style={at(0.8 + i * 0.15)} />)}
    </Art>
  ),
  realestate: (
    <Art {...G}>
      <L p="M52 90V34H92V90M92 90V10H140V90M140 90V46H188V90" /><Win x0={61} y0={44} c={2} r={3} dx={15} dy={14} w={7} h={7} d={0.5} /><Win x0={101} y0={20} c={3} r={5} dx={12} dy={13} w={6} h={7} d={0.6} lit={7} /><Win x0={150} y0={56} c={3} r={2} dx={12} dy={14} w={6} h={7} d={0.7} />
    </Art>
  ),
  // the wide one: rows that grow, and the sensor that watches them
  agriculture: (
    <Art box="0 0 480 90" slice="xMidYMax meet">
      {Array.from({ length: 13 }, (_, i) => { const x = 38 + i * 34; if (i === 6) return null; return <g key={i} className="gy" style={at(0.1 + i * 0.05)}><path d={`M${x} 90V62M${x} 76C${x - 12} 76 ${x - 13} 66 ${x - 13} 60C${x - 4} 60 ${x} 67 ${x} 76M${x} 70C${x} 60 ${x + 6} 54 ${x + 14} 54C${x + 14} 64 ${x + 8} 70 ${x} 70`} opacity={0.9} /></g>; })}
      <L p="M242 90V26M232 26H252V38H232Z" d={0.6} c={GOLD} w={1.8} />
      {[9, 17].map((r, i) => <L key={r} p={`M${242 - r} ${20 - r * 0.2}A${r * 1.1} ${r * 1.1} 0 0 1 ${242 + r} ${20 - r * 0.2}`} d={1 + i * 0.12} c={GOLD} />)}
      <circle cx="396" cy="20" r="11" className="po" style={at(0.8)} />
    </Art>
  ),
  education: (
    <Art {...G}>
      <L p="M60 90V46H180V90M50 46L120 16L190 46ZM106 90V64H134V90" /><Win x0={70} y0={56} c={2} r={2} dx={14} dy={15} w={7} h={8} d={0.6} /><Win x0={146} y0={56} c={2} r={2} dx={14} dy={15} w={7} h={8} d={0.65} /><circle cx="120" cy="35" r="5" className="po" style={at(0.7)} />
      <L p="M120 16V2" d={0.7} /><path d="M120 2H138V11H120Z" fill={GOLD} stroke="none" className="gx" style={at(0.95)} />
    </Art>
  ),
};
