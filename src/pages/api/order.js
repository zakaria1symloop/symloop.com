// Orders of the phone-controller page. Saves one record in Firestore (shop_orders). Name, phone and wilaya are locked with
// a public key first: only the private key kept on the owner's computer opens them (script scripts/shop/orders.mjs).
// `site` is a field people never see: a filled one is a robot.
import { publicEncrypt } from 'crypto';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { ORDER_KEY } from '../../data/shop/order-key';
import { WILAYAS } from '../../data/sources/algeria-wilayas';

const clean = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
export const toPhone = (v) => { const d = String(v ?? '').replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g, '').replace(/^(00)?213/, '0').replace(/^00/, '0'); return /^0[567]\d{8}$/.test(d) ? d : ''; };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = req.body || {};
  if (b.site) return res.status(200).json({ ok: true });
  const name = clean(b.name, 60), phone = toPhone(b.phone), w = WILAYAS.find((x) => x.code === b.wilaya), delivery = ['home', 'desk'].includes(b.delivery) ? b.delivery : '';
  const bad = [name.length < 2 && 'name', !phone && 'phone', !w && 'wilaya', !delivery && 'delivery'].filter(Boolean);
  if (bad.length) return res.status(400).json({ ok: false, bad });
  try {
    const sealed = publicEncrypt({ key: ORDER_KEY, oaepHash: 'sha256' }, Buffer.from(JSON.stringify({ name, phone, wilaya: `${w.code} ${w.fr}`, delivery }))).toString('base64');
    await addDoc(collection(db, 'shop_orders'), { product: 'manette-telephone', sealed, locale: clean(b.locale, 2), createdAt: serverTimestamp() });
    return res.status(200).json({ ok: true });
  } catch (e) { console.error('order not saved:', e.code || e.message); return res.status(500).json({ ok: false }); }
}
