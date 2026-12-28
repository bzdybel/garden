// Zgłasza wszystkie strony z mapy witryny do Binga i innych wyszukiwarek przez IndexNow (Google go nie używa).
// Użycie po wdrożeniu większych zmian: npm run indexnow
// Klucz nie jest tajny – ma potwierdzać, że zgłoszenie robi właściciel domeny (plik public/<klucz>.txt).
const KEY = '662212188029bf4e4b06d898d84dfd2f';
const HOST = 'www.studiopergoli.pl';
const site = `https://${HOST}`;

const text = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.text();
};

const keyLocation = `${site}/${KEY}.txt`;
if ((await text(keyLocation)).trim() !== KEY) throw new Error('Plik klucza na stronie ma inną treść');

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urlList = (await Promise.all(locs(await text(`${site}/sitemap-index.xml`)).map(text))).flatMap(locs);
if (!urlList.length) throw new Error('Mapa witryny jest pusta');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
});
console.log(`IndexNow: HTTP ${res.status}, zgłoszono adresów: ${urlList.length}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
