// Opens the orders of the phone-controller page with the private key kept on this computer and writes a CSV next to it.
// Run from the repo: node scripts/shop/orders.mjs            (prints the count only; the details are in the CSV)
import fs from 'fs'; import { privateDecrypt } from 'crypto';
const DIR = 'E:/Symloop-prive'; const key = fs.readFileSync(`${DIR}/commandes-cle-privee.pem`, 'utf8');
const api = fs.readFileSync('src/lib/firebase.js', 'utf8').match(/apiKey: "([^"]+)"/)[1];
const rows = []; let tok = '', skipped = 0;
do {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/symloop-3b3ad/databases/(default)/documents/shop_orders?pageSize=300&pageToken=${tok}&key=${api}`); const j = await r.json();
  if (!r.ok) throw new Error(`read refused: ${r.status} ${j.error?.status}`);
  for (const d of j.documents || []) { try { rows.push({ date: d.fields.createdAt.timestampValue, ...JSON.parse(privateDecrypt({ key, oaepHash: 'sha256' }, Buffer.from(d.fields.sealed.stringValue, 'base64'))) }); } catch { skipped += 1; } }
  tok = j.nextPageToken || '';
} while (tok);
rows.sort((a, b) => a.date.localeCompare(b.date));
const q = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
fs.writeFileSync(`${DIR}/commandes.csv`, '\ufeff' + ['date;nom;telephone;wilaya;livraison', ...rows.map((r) => [r.date, r.name, `tel ${r.phone}`, r.wilaya, r.delivery === 'home' ? 'domicile' : 'stop desk'].map(q).join(';'))].join('\r\n'));
console.log(`${rows.length} orders (${new Set(rows.map((r) => r.phone)).size} different phones), ${skipped} unreadable -> ${DIR}/commandes.csv`);
