// Inline SVG figure for blog posts. The SVG text stays in the HTML, so search
// engines and LLM crawlers can read the diagram; no image bytes are downloaded.
//
// Reader-driven figures (optional `controls`, declared by the post's visuals module):
//   { type: 'choice',  label, options: [{ value, label }], default }   -> data-choice="<value>"
//   { type: 'toggles', label, options: [{ value, label, on }] }        -> data-t-<value>="1" per option on
//   { type: 'range',   label, min, max, step, default, format(v) }     -> style --v:<n>, data-v="<n>"
//   readout(state, locale?) -> one sentence shown under the controls, recomputed on every change.
// The attributes sit on the wrapper around the SVG; the SVG's own <style> reacts with selectors such
// as [data-choice="b"] .x-b { opacity: 1 }. Every state is drawn in the SVG, so crawlers read all of it.
//
// Animations wait until the figure is on screen: after hydration the wrapper gets data-wait until it
// enters the viewport (globals.css pauses animations under [data-wait]). Without JavaScript nothing
// waits, and prefers-reduced-motion is handled inside each figure.
import { useEffect, useRef, useState } from 'react';

function initial(controls) {
  if (!controls) return null;
  if (controls.type === 'choice') return controls.default ?? controls.options[0].value;
  if (controls.type === 'toggles') return Object.fromEntries(controls.options.map((o) => [o.value, !!o.on]));
  if (controls.type === 'range') return controls.default ?? controls.min;
  return null;
}

function Controls({ controls, state, setState }) {
  const btn = (active) => `px-3 py-1.5 border font-mono text-[11px] tracking-[0.08em] transition-colors ${active ? 'border-[#f2b544] text-[#f2b544] bg-[#f2b544]/[0.08]' : 'border-white/[0.14] text-white/60 hover:text-white hover:border-white/30'}`;
  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      {controls.label && <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/40 me-1">{controls.label}</span>}
      {controls.type === 'choice' && controls.options.map((o) => (
        <button key={o.value} type="button" aria-pressed={state === o.value} className={btn(state === o.value)} onClick={() => setState(o.value)}>{o.label}</button>
      ))}
      {controls.type === 'toggles' && controls.options.map((o) => (
        <button key={o.value} type="button" aria-pressed={!!state[o.value]} className={btn(!!state[o.value])} onClick={() => setState({ ...state, [o.value]: !state[o.value] })}>{state[o.value] ? '✓ ' : '+ '}{o.label}</button>
      ))}
      {controls.type === 'range' && (
        <label className="flex items-center gap-3 grow min-w-[220px]">
          <input type="range" min={controls.min} max={controls.max} step={controls.step || 1} value={state} onChange={(e) => setState(Number(e.target.value))} className="grow accent-[#f2b544]" aria-label={controls.label} />
          <span className="font-mono text-[12px] text-[#f2b544] min-w-[4ch]">{controls.format ? controls.format(state) : state}</span>
        </label>
      )}
    </div>
  );
}

export default function Visual({ svg, caption, alt, controls, className = '' }) {
  const ref = useRef(null);
  const [wait, setWait] = useState(false);
  const [state, setState] = useState(() => initial(controls));

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return undefined; // already visible: play now
    setWait(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setWait(false); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const data = {};
  if (controls && controls.type === 'choice') data['data-choice'] = state;
  if (controls && controls.type === 'toggles') Object.entries(state).forEach(([k, on]) => { if (on) data[`data-t-${k}`] = '1'; });
  if (controls && controls.type === 'range') data['data-v'] = String(state);
  if (wait) data['data-wait'] = '1';
  const style = controls && controls.type === 'range' ? { '--v': state } : undefined;
  const readout = controls && controls.readout ? controls.readout(state) : null;

  return (
    <figure className={`my-14 lg:my-16 ${className}`}>
      {controls && <Controls controls={controls} state={state} setState={setState} />}
      <div
        ref={ref}
        {...data}
        style={style}
        className="border border-white/[0.08] bg-black overflow-hidden"
        role="img"
        aria-label={alt || caption}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {readout && <p className="mt-3 text-[15px] leading-relaxed text-white/80" aria-live="polite">{readout}</p>}
      {caption && (
        <figcaption className="mt-4 font-mono text-[11px] tracking-[0.15em] uppercase text-white/35 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
