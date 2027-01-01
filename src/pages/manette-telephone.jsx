// /manette-telephone/ — product page of the phone controller, demand test. Not indexed, no site header or footer.
// The visitor can play the drawn controller, then leaves a name, a phone number, a wilaya and a place of delivery.
// Price given by the owner on 1 Jan 2027 (9 800 DA, delivery included). Stock is confirmed by phone.
import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { track } from '@vercel/analytics';
import PadScene from '../components/shop/PadScene';
import { PRODUCT } from '../data/shop/manette';

const T = {
  fr: {
    title: 'Manette pour téléphone, 9 800 DA, livraison gratuite', h: 'Passez entre les voitures, toute la route devant vous', lead: 'Une manette qui tient votre téléphone. Vos pouces ne cachent plus la route.',
    try: 'Jouez : le stick à gauche et à droite, A pour accélérer.', form: 'Commander la manette', ship: 'Livraison gratuite', name: 'Nom', phone: 'Téléphone', wil: 'Wilaya', pick: 'Choisissez',
    where: 'Où la recevoir ?', home: 'À la maison', desk: 'Au bureau (stop desk)', cta: 'Commander', wait: 'Envoi…',
    cur: '9 800 DA', incl: 'livraison comprise', snd: 'Mettre le son', bar: 'Commander', feat: [['Sur Android et iPhone', 'Elle se connecte en Bluetooth.'], ['S’ouvre à la taille du téléphone', 'Vous l’écartez, vous posez le téléphone, elle le tient des deux côtés.'], ['Deux sticks, quatre boutons, des gâchettes', 'Sous les pouces et les index, pas sur l’écran.']], free: 'Vous ne payez rien maintenant. Nous vous appelons pour confirmer la commande et la disponibilité avant l’envoi.', priv: 'Votre numéro sert à cette commande, et à rien d’autre.',
    e: { name: 'Écrivez votre nom.', phone: 'Écrivez un numéro mobile à 10 chiffres, par exemple 0550 12 34 56.', wilaya: 'Choisissez votre wilaya.', delivery: 'Choisissez la maison ou le bureau.' }, fail: 'La commande n’est pas partie. Vérifiez votre connexion et réessayez.',
    ok: 'Commande reçue', okp: 'Merci. Nous vous appelons à ce numéro pour confirmer :',
    faq: [['Marche-t-elle avec tous les jeux ?', 'Non. Chaque jeu décide s’il accepte une manette. Dites-nous le vôtre au téléphone et nous vérifions avant l’envoi.'], ['Et avec mon téléphone ?', 'Cela dépend de sa taille et de sa prise. Nous vous demandons le modèle au téléphone.']],
    draw: 'Dessin, et non une photo du produit.', film: 'Film de la manette, dessiné en 3D', screen: 'Petit jeu : passez entre les voitures', lost: 'Perdu', left: 'À gauche', right: 'À droite', jump: 'Accélérer',
  },
  en: {
    title: 'Phone controller, 9,800 DA, free delivery', h: 'Slip between the cars, the whole road in front of you', lead: 'A controller that holds your phone. Your thumbs no longer hide the road.',
    try: 'Play: the stick left and right, A to speed up.', form: 'Order the controller', ship: 'Free delivery', name: 'Name', phone: 'Phone', wil: 'Wilaya', pick: 'Choose',
    where: 'Where do you want it?', home: 'At home', desk: 'At the office (stop desk)', cta: 'Order', wait: 'Sending…',
    cur: '9,800 DA', incl: 'delivery included', snd: 'Turn the sound on', bar: 'Order', feat: [['On Android and iPhone', 'It connects by Bluetooth.'], ['Opens to the size of the phone', 'You pull it apart, set the phone in, and it holds both sides.'], ['Two sticks, four buttons, triggers', 'Under your thumbs and index fingers, not on the screen.']], free: 'You pay nothing now. We call you to confirm the order and availability before sending it.', priv: 'Your number is used for this order and nothing else.',
    e: { name: 'Write your name.', phone: 'Write a 10-digit mobile number, for example 0550 12 34 56.', wilaya: 'Choose your wilaya.', delivery: 'Choose home or office.' }, fail: 'The order was not sent. Check your connection and try again.',
    ok: 'Order received', okp: 'Thank you. We will call you on this number to confirm:',
    faq: [['Does it work with every game?', 'No. Each game decides whether it accepts a controller. Tell us yours on the phone and we check before sending.'], ['And with my phone?', 'It depends on its size and its port. We ask you for the model on the phone.']],
    draw: 'A drawing, not a photo of the product.', film: 'Film of the controller, drawn in 3D', screen: 'Small game: slip between the cars', lost: 'Crash', left: 'Left', right: 'Right', jump: 'Speed up',
  },
  ar: {
    title: 'يد تحكم للهاتف بـ 9800 دج، والتوصيل مجاني', h: 'مُرّ بين السيارات، والطريق كله أمامك', lead: 'يد تحكم تمسك هاتفك. إبهاماك لا يغطيان الطريق بعد اليوم.',
    try: 'العب: العصا يميناً ويساراً، والزر A للسرعة.', form: 'اطلب يد التحكم', ship: 'التوصيل مجاني', name: 'الاسم', phone: 'رقم الهاتف', wil: 'الولاية', pick: 'اختر',
    where: 'أين تريد استلامها؟', home: 'في المنزل', desk: 'في المكتب (Stop desk)', cta: 'اطلب الآن', wait: 'جارٍ الإرسال…',
    cur: '9800 دج', incl: 'والتوصيل مجاني', snd: 'شغّل الصوت', bar: 'اطلبها الآن', feat: [['لهواتف أندرويد وآيفون', 'تتصل بالهاتف عبر البلوتوث.'], ['تتسع حسب حجم هاتفك', 'تفتحها وتضع الهاتف، فتمسكه من الجانبين.'], ['عصوان وأربعة أزرار وزناد على كل جانب', 'تحت أصابعك، لا على الشاشة.']], free: 'لا تدفع شيئاً الآن. نتصل بك لتأكيد الطلب والتوفر قبل الإرسال.', priv: 'رقمك لهذا الطلب فقط، ولا نستعمله لشيء آخر.',
    e: { name: 'اكتب اسمك.', phone: 'اكتب رقم هاتف محمول من 10 أرقام، مثل 0550123456.', wilaya: 'اختر ولايتك.', delivery: 'اختر المنزل أو المكتب.' }, fail: 'لم يُرسل الطلب. تحقق من الاتصال وحاول مرة أخرى.',
    ok: 'وصل طلبك', okp: 'شكراً لك. نتصل بك على هذا الرقم للتأكيد:',
    faq: [['هل تعمل مع كل الألعاب؟', 'لا. كل لعبة تحدد إن كانت تقبل يد تحكم. قل لنا اسم لعبتك في الهاتف ونتحقق قبل الإرسال.'], ['وهل تناسب هاتفي؟', 'يتوقف ذلك على حجمه ونوع منفذه. نسألك عن الطراز في الهاتف.']],
    draw: 'هذا رسم، وليس صورة المنتج.', film: 'فيلم ليد التحكم، مرسوم بالأبعاد الثلاثة', screen: 'لعبة صغيرة: مُرّ بين السيارات', lost: 'خسرت', left: 'يساراً', right: 'يميناً', jump: 'أسرع',
  },
};

export default function ManettePage({ locale, wilayas }) {
  const L = T[locale] ? locale : 'fr'; const t = T[L];
  const [f, setF] = useState({ name: '', phone: '', wilaya: '', delivery: '', site: '' }); const [bad, setBad] = useState([]); const [st, setSt] = useState('idle');
  const film = useRef(null); const buy = useRef(null); const [mute, setMute] = useState(true); const [bar, setBar] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting), { threshold: 0.05 }); io.observe(buy.current); return () => io.disconnect(); }, []); // the order bar leaves when the form is on screen
  const sound = () => { const v = film.current; v.muted = false; v.currentTime = 0; v.play().catch(() => {}); setMute(false); track('manette_film_sound', { locale: L }); };
  useEffect(() => { // the film is the first thing on the page: it starts at once, silent, and stops when it leaves the screen
    const v = film.current; if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!v.controls) v.muted = true; v.play().catch(() => {}); } else v.pause(); }, { threshold: 0.25 }); io.observe(v); return () => io.disconnect();
  }, []);
  const put = (k) => (e) => { const v = e.target.value; setF((p) => ({ ...p, [k]: v })); setBad((b) => b.filter((x) => x !== k)); };
  const send = async (e) => {
    e.preventDefault(); if (st === 'wait') return; setSt('wait');
    try {
      const r = await fetch('/api/order/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...f, locale: L }) }); const j = await r.json();
      if (j.ok) { setSt('ok'); track('manette_order', { locale: L, delivery: f.delivery }); return; }
      if (j.bad) { setBad(j.bad); setSt('idle'); document.getElementById(`o-${j.bad[0]}`)?.focus(); return; }
      setSt('fail');
    } catch { setSt('fail'); }
  };
  const err = (k) => (bad.includes(k) ? <em id={`e-${k}`} role="alert">{t.e[k]}</em> : null);
  const aria = (k) => ({ id: `o-${k}`, 'aria-invalid': bad.includes(k) || undefined, 'aria-describedby': bad.includes(k) ? `e-${k}` : undefined });
  return (
    <>
      <Head><title>{t.title}</title><meta name="description" content={t.lead} key="description" /><meta name="robots" content="noindex, nofollow" key="robots" /></Head>
      <div className="shop" dir={L === 'ar' ? 'rtl' : 'ltr'}>
        <div className="cols">
          <div className="head"><h1>{t.h}</h1><p className="lead">{t.lead}</p></div>
          <section className="show">
            <div className="stage"><PadScene labels={t} /></div>
            <p className="try">{t.try}</p>
          </section>
          <section className="film">
            {PRODUCT.image ? <img src={PRODUCT.image} alt={t.title} /> : null}
            {PRODUCT.video ? <div className="vid"><video ref={film} src={PRODUCT.video} poster={PRODUCT.poster || undefined} muted loop playsInline controls={!mute} preload="auto" aria-label={t.film} />{mute ? <button type="button" onClick={sound}>{t.snd}</button> : null}</div> : null}
            <div><ul>{t.feat.map(([q, w]) => (<li key={q}><strong>{q}</strong>{w}</li>))}</ul>{PRODUCT.image ? null : <small>{t.draw}</small>}</div>
          </section>
          <section className="buy" id="commander" ref={buy}>
            {st === 'ok' ? (<div role="status"><h2>{t.ok}</h2><p>{t.okp}</p><p className="num"><bdi dir="ltr">{f.phone}</bdi></p></div>) : (
              <form onSubmit={send} noValidate>
                <h2>{t.form}</h2>{PRODUCT.price ? <p className="price">{t.cur}</p> : null}<p className="ship">{t.ship}</p>
                <label htmlFor="o-name">{t.name}</label><input {...aria('name')} value={f.name} onChange={put('name')} autoComplete="name" maxLength={60} />{err('name')}
                <label htmlFor="o-phone">{t.phone}</label><input {...aria('phone')} value={f.phone} onChange={put('phone')} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={20} />{err('phone')}
                <label htmlFor="o-wilaya">{t.wil}</label><select {...aria('wilaya')} value={f.wilaya} onChange={put('wilaya')}><option value="">{t.pick}</option>{wilayas.map(([c, n]) => <option key={c} value={c}>{`${c} ${n}`}</option>)}</select>{err('wilaya')}
                <fieldset><legend>{t.where}</legend>{['home', 'desk'].map((k, i) => (<label key={k} className={f.delivery === k ? 'opt on' : 'opt'}><input type="radio" name="delivery" value={k} checked={f.delivery === k} onChange={put('delivery')} {...(i ? {} : aria('delivery'))} />{t[k]}</label>))}</fieldset>{err('delivery')}
                <input className="hp" value={f.site} onChange={put('site')} name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <button type="submit" disabled={st === 'wait'}>{st === 'wait' ? t.wait : t.cta}</button>
                {st === 'fail' ? <em role="alert">{t.fail}</em> : null}
                <p className="note">{t.free}</p><p className="note">{t.priv}</p>
              </form>)}
          </section>
        </div>
        <section className="faq">{t.faq.map(([q, w]) => (<details key={q}><summary>{q}</summary><p>{w}</p></details>))}</section>
        {bar && st !== 'ok' ? <a className="obar" href="#commander"><span><b>{t.cur}</b> {t.incl}</span><strong>{t.bar}</strong></a> : null}
      </div>
      <style jsx global>{`
        header,footer,.wa-fab,[class*="lg:hidden"][class*="fixed"][class*="bottom-0"]{display:none!important}
        .shop{background:#E9CD86;color:#111;min-height:100vh;padding:48px 24px 64px}
        .shop .cols{max-width:1120px;margin:0 auto;display:grid;grid-template-columns:1.35fr 1fr;grid-template-areas:'head buy' 'film buy' 'show buy';grid-template-rows:auto auto 1fr;gap:26px 48px;align-items:start} .shop .head{grid-area:head} .shop .show{grid-area:show;margin-top:18px} .shop .film{grid-area:film;display:grid;grid-template-columns:300px 1fr;gap:34px;align-items:center}
        .shop h1{font-size:clamp(30px,3.4vw,42px);font-weight:700;line-height:1.14;margin:0 0 10px}
        .shop .lead{font-size:19px;line-height:1.55;margin:0}
        .shop .film img{width:100%;border-radius:16px;display:block;grid-column:1/-1} .shop .vid{position:relative} .shop video{width:100%;aspect-ratio:9/16;border-radius:16px;display:block;background:#111} .shop .vid button{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);background:#fff;color:#111;border:0;border-radius:99px;padding:12px 22px;font-size:17px;font-weight:700;white-space:nowrap;cursor:pointer}
        .shop ul{list-style:none;padding:0;margin:0} .shop li{padding:16px 0;border-top:1.5px solid rgba(0,0,0,.35);font-size:16px;line-height:1.5} .shop li strong{display:block;font-size:19px} .shop .film small{font-size:14px;color:#4a3c12}
        .shop .price{font-size:46px;font-weight:800;line-height:1.2;margin:4px 0 0} .shop .obar{display:none}
        .shop .try{font-size:17px;font-weight:500;margin:16px 0 0} .shop .try small{display:block;font-size:14px;font-weight:400;color:#4a3c12;margin-top:4px}
        .shop .buy{grid-area:buy;scroll-margin-top:12px;background:#fff;border-radius:18px;padding:28px}
        .shop h2{font-size:25px;font-weight:700;margin:0 0 4px} .shop .ship{font-size:17px;font-weight:600;color:#11663f;margin:0 0 16px} 
        .shop form>label,.shop legend{display:block;font-size:16px;font-weight:600;margin:14px 0 6px;padding:0}
        .shop form>input:not(.hp),.shop select{width:100%;height:52px;font-size:17px;color:#111;background:#fff;border:1.5px solid #6f6a5c;border-radius:10px;padding:0 14px}
        .shop form>input[dir=ltr]{text-align:start} [dir=rtl].shop form>input[dir=ltr]{text-align:right}
        .shop [aria-invalid]{border-color:#b3261e!important}
        .shop fieldset{border:0;padding:0;margin:14px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:10px} .shop legend{margin-top:0}
        .shop .opt{display:flex;align-items:center;gap:10px;min-height:56px;border:1.5px solid #6f6a5c;border-radius:10px;padding:8px 12px;font-size:16px;line-height:1.3;cursor:pointer} .shop .opt.on{border-color:#111;box-shadow:inset 0 0 0 1.5px #111;background:#fbf3dc} .shop .opt input{width:20px;height:20px;accent-color:#111;flex:none}
        .shop form button{width:100%;height:58px;margin-top:20px;background:#111;color:#fff;border:0;border-radius:12px;font-size:20px;font-weight:700;cursor:pointer;transition:transform .15s} .shop form button:hover{transform:translateY(-2px)} .shop form button:disabled{opacity:.7}
        .shop em{display:block;font-style:normal;font-size:15px;color:#b3261e;margin-top:6px}
        .shop .note{font-size:15px;line-height:1.55;color:#444;margin:12px 0 0} .shop .num{font-size:26px;font-weight:700}
        .shop .hp{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
        .shop .faq{max-width:1120px;margin:44px auto 0} .shop details{border-top:1.5px solid rgba(0,0,0,.35);padding:16px 0} .shop summary{font-size:18px;font-weight:600;cursor:pointer} .shop details p{font-size:16px;line-height:1.6;margin:8px 0 0;max-width:720px}
        .shop input:focus-visible,.shop select:focus-visible,.shop button:focus-visible,.shop summary:focus-visible{outline:3px solid #1b5fd1;outline-offset:2px}
        html{scroll-behavior:smooth}
        @media (max-width:860px){.shop{padding:22px 14px 110px}.shop .cols{grid-template-columns:1fr;grid-template-areas:'head' 'film' 'buy' 'show';grid-template-rows:none;gap:16px}.shop h1{font-size:28px;margin-bottom:6px}.shop .lead{font-size:16px}.shop .buy{margin-top:8px}.shop .film{grid-template-columns:1fr;gap:16px}.shop .vid{max-width:310px;margin:0 auto;width:100%}.shop .buy{padding:22px 16px}.shop .try{margin-top:8px;font-size:16px}
          .shop .obar{position:fixed;z-index:60;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:12px;background:#111;color:#fff;padding:12px 14px calc(12px + env(safe-area-inset-bottom));text-decoration:none}.shop .obar span{font-size:14px;line-height:1.3}.shop .obar b{display:block;font-size:22px}.shop .obar strong{background:#E9CD86;color:#111;font-size:18px;padding:13px 22px;border-radius:10px;white-space:nowrap}}
        @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
      `}</style>
    </>
  );
}

export async function getStaticProps({ locale }) {
  const { WILAYAS } = await import('../data/sources/algeria-wilayas');
  return { props: { locale: locale || 'fr', wilayas: WILAYAS.map((w) => [w.code, locale === 'ar' ? w.ar : w.fr]), ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
