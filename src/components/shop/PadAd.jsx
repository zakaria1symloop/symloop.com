// The ad on the games list: says it is an ad, one link to the product page, one event to count the clicks.
import Link from 'next/link';
import { track } from '@vercel/analytics';
import PadScene from './PadScene';
import { PRODUCT } from '../../data/shop/manette';

const T = {
  fr: { tag: 'Annonce', h: 'Passez entre les voitures avec une vraie manette', p: 'Le stick sous le pouce, toute la route devant vous. Livraison gratuite.', b: 'Essayer la manette, 9 800 DA', s: 'Dessin animé d’une course entre les voitures sur un téléphone tenu par une manette', lost: 'Perdu' },
  en: { tag: 'Ad', h: 'Slip between the cars with a real controller', p: 'The stick under your thumb, the whole road in front of you. Free delivery.', b: 'Try the controller, 9,800 DA', s: 'Animated drawing of a race through traffic on a phone held by a controller', lost: 'Crash' },
  ar: { tag: 'إعلان', h: 'مُرّ بين السيارات بيد تحكم حقيقية', p: 'العصا تحت إصبعك والطريق كله أمامك. التوصيل مجاني.', b: 'جرّب يد التحكم، 9800 دج', s: 'رسم متحرك لسباق بين السيارات على هاتف تمسكه يد تحكم', lost: 'خسرت' },
};
export default function PadAd({ locale }) {
  const L = T[locale] ? locale : 'fr'; const t = T[L];
  return (
    <aside aria-label={t.tag} style={{ marginTop: 30 }}>
      <Link href={PRODUCT.path} className="pad-ad" onClick={() => track('manette_ad_click', { locale: L })}>
        <span className="tx"><small>{t.tag}</small><strong>{t.h}</strong><span>{t.p}</span><b>{t.b}</b></span>
        <span className="sc"><PadScene demo labels={{ screen: t.s, lost: t.lost }} /></span>
      </Link>
      <style jsx global>{`
        .pad-ad{display:grid;grid-template-columns:1fr 1.25fr;gap:28px;align-items:center;background:#E9CD86;color:#111;border-radius:14px;padding:22px 28px;text-decoration:none;overflow:hidden}
        .pad-ad .tx{display:flex;flex-direction:column;align-items:flex-start;gap:8px}
        .pad-ad small{font-size:13px;color:#4a3c12}
        .pad-ad strong{font-size:clamp(23px,3vw,32px);font-weight:600;line-height:1.2}
        .pad-ad .tx>span{font-size:16px;line-height:1.55;color:#2b2410}
        .pad-ad b{margin-top:6px;background:#111;color:#fff;font-weight:600;font-size:16px;padding:12px 22px;border-radius:8px;transition:transform .15s}
        .pad-ad:hover b{transform:translateY(-2px)}
        .pad-ad:focus-visible{outline:3px solid #fff;outline-offset:3px}
        .pad-ad .sc{display:block}
        @media (max-width:720px){.pad-ad{grid-template-columns:1fr;gap:14px;padding:16px}.pad-ad .sc{order:-1}.pad-ad b{align-self:stretch;text-align:center}}
      `}</style>
    </aside>
  );
}
