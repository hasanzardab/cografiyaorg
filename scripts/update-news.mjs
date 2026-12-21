// data/news.json faylını edu.gov.az xəbər səhifəsindən yeniləyir.
// Yalnız "auto-" ilə başlayan id-li xəbərləri idarə edir; əl ilə yazılan xəbərlərə toxunmur.
// Node 18+ (xarici paket lazım deyil).
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../data/news.json', import.meta.url);
const SOURCE_URL = 'https://edu.gov.az/az/news-and-updates';
const SOURCE_NAME = 'Elm və Təhsil Nazirliyi';
const AUTO_PREFIX = 'auto-';
const MAX_AUTO = 15;          // faylda saxlanan avtomatik xəbərlərin sayı
const MAX_AGE_DAYS = 45;      // bundan köhnə avtomatik xəbərlər silinir

const decode = s => s
  .replace(/<[^>]+>/g, '')
  .replace(/&quot;|&#34;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&ldquo;|&rdquo;/g, '"').replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// Tag: başlıqdakı açar sözlərə görə (mövcud tag-lar: mekteb, elm, nazirlik, ali-tehsil, beynelxalq, pese-tehsili)
function guessTag(t) {
  const s = t.toLowerCase();
  if (/universitet|ali təhsil|magistr|bakalavr|tələbə|rektor/.test(s)) return 'ali-tehsil';
  if (/peşə/.test(s)) return 'pese-tehsili';
  if (/elm|alim|akademiya|qrant/.test(s)) return 'elm';
  if (/səfər|görüş|konfrans|forum|tbilisi|beynəlxalq|xarici/.test(s)) return 'beynelxalq';
  if (/məktəb|şagird|müəllim|dərslik|imtahan|sinif|təhsil müəssisə/.test(s)) return 'mekteb';
  return 'nazirlik';
}

// Səhifədən [{title, url, date}] çıxarır: <a href=".../news-and-updates/23475-1">başlıq</a> + yaxınlıqda DD/MM/YYYY
function parse(html) {
  const out = [];
  const re = /<a[^>]+href="((?:https?:\/\/edu\.gov\.az)?\/az\/news-and-updates\/(\d+)-\d+)"[^>]*>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const title = decode(m[3]);
    if (title.length < 15) continue;
    const after = html.slice(m.index, m.index + 1500);
    const d = after.match(/(\d{2})\/(\d{2})\/(\d{4})/);
    if (!d) continue;
    const url = m[1].startsWith('http') ? m[1] : 'https://edu.gov.az' + m[1];
    out.push({ id: AUTO_PREFIX + m[2], title, url, date: `${d[3]}-${d[2]}-${d[1]}` });
  }
  const seen = new Set();
  return out.filter(x => !seen.has(x.id) && seen.add(x.id));
}

// Bağlantı kəsilərsə (ECONNRESET və s.) bir neçə dəfə yenidən cəhd edilir
async function download(tries = 4) {
  for (let n = 1; ; n++) {
    try {
      const res = await fetch(SOURCE_URL, {
        headers: { 'user-agent': 'Mozilla/5.0 (compatible; cografiya.org-news-bot/1.0)', 'accept-language': 'az' },
        signal: AbortSignal.timeout(30000)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.text();
    } catch (e) {
      console.log(`Cəhd ${n}/${tries} alınmadı: ${e.cause?.code || e.message}`);
      if (n === tries) return null;
      await new Promise(r => setTimeout(r, n * 10000));
    }
  }
}

const html = await download();
if (html === null) {
  // Müvəqqəti şəbəkə xətası workflow-u yıxmır; 7 gündən çox xəbər gəlməyibsə, xəta verilir
  const { updated } = JSON.parse(await readFile(FILE, 'utf8'));
  if (Date.now() - Date.parse(updated) > 7 * 864e5) throw new Error('Mənbəyə qoşulmaq olmur, son yenilənmə: ' + updated);
  console.log('::warning::Mənbəyə qoşulmaq olmadı, növbəti dəfə yenidən yoxlanacaq.');
  process.exit(0);
}
const fresh = parse(html);

// Qoruyucu: heç nə tapılmadısa fayla toxunma və xəta ilə bitir (Actions bildiriş göndərir).
if (fresh.length < 3) throw new Error('Parse alınmadı (' + fresh.length + ' xəbər). Saytın HTML quruluşu dəyişmiş ola bilər.');

const data = JSON.parse(await readFile(FILE, 'utf8'));
const manual = data.items.filter(i => !String(i.id).startsWith(AUTO_PREFIX));
const oldAuto = data.items.filter(i => String(i.id).startsWith(AUTO_PREFIX));
const known = new Map(oldAuto.map(i => [i.id, i]));

const merged = new Map(known);
for (const f of fresh) {
  merged.set(f.id, known.get(f.id) || { id: f.id, source: SOURCE_NAME, tag: guessTag(f.title), date: f.date, title: f.title, url: f.url });
}
const cutoff = Date.now() - MAX_AGE_DAYS * 864e5;
const auto = [...merged.values()]
  .filter(i => new Date(i.date + 'T00:00:00').getTime() >= cutoff)
  .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
  .slice(0, MAX_AUTO);

const items = [...auto, ...manual].sort((a, b) => b.date.localeCompare(a.date));
const next = { updated: items[0]?.date || data.updated, items };
const text = JSON.stringify(next, null, 2) + '\n';
if (text === (await readFile(FILE, 'utf8'))) { console.log('Dəyişiklik yoxdur.'); process.exit(0); }
await writeFile(FILE, text);
console.log(`Yeniləndi: ${auto.length} avtomatik + ${manual.length} əl ilə xəbər.`);
