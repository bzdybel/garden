// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';

// Fonty: pliki z zainstalowanych pakietów @fontsource (build działa offline).
// Polskie znaki (ą, ę, ł, ś, ż…) są w podzbiorze latin-ext, dlatego każdy krój ma dwa pliki.
/** @type {[string, ...string[]]} */
const LATIN = ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD'];
/** @type {[string, ...string[]]} */
const LATIN_EXT = ['U+0100-02BA', 'U+02BD-02C5', 'U+02C7-02CC', 'U+02CE-02D7', 'U+02DD-02FF', 'U+0304', 'U+0308', 'U+0329', 'U+1D00-1DBF', 'U+1E00-1E9F', 'U+1EF2-1EFF', 'U+2020', 'U+20A0-20AB', 'U+20AD-20C0', 'U+2113', 'U+2C60-2C7F', 'U+A720-A7FF'];
/**
 * @param {string} dir katalog files/ pakietu
 * @param {(subset: string) => string} file nazwa pliku dla podzbioru
 * @param {{ weight: string | number, style: 'normal' | 'italic' }} props
 * @returns {[FontVariant, FontVariant]}
 * @typedef {{ src: [string], unicodeRange: [string, ...string[]], weight: string | number, style: 'normal' | 'italic' }} FontVariant
 */
const fontFiles = (dir, file, props) => [
  { ...props, src: [`./node_modules/${dir}/${file('latin')}`], unicodeRange: LATIN },
  { ...props, src: [`./node_modules/${dir}/${file('latin-ext')}`], unicodeRange: LATIN_EXT },
];

// Strony wykluczone z indeksowania – muszą też mieć <meta name="robots" content="noindex">
const noindex = ['/dziekujemy/', '/404/'];

// Frontmatter realizacji i poradnika: daty do <lastmod> oraz przykładowe realizacje (noindex) do wykluczenia z mapy
/** @param {string} collection */
const entries = (collection) =>
  readdirSync(`./tresci/${collection}`)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const fm = readFileSync(`./tresci/${collection}/${f}`, 'utf8').split('---')[1] ?? '';
      /** @param {string} name */
      const field = (name) => fm.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim();
      return { path: `/${collection}/${f.replace(/\.md$/, '')}/`, date: field('updated') ?? field('published') ?? field('date'), example: field('example') === 'true' };
    });
const content = [...entries('realizacje'), ...entries('poradnik')];
for (const e of content) if (e.example) noindex.push(e.path);
const lastmod = new Map(content.flatMap((e) => (e.date ? [[e.path, new Date(e.date).toISOString()]] : [])));

export default defineConfig({
  // TODO: docelowa domena (musi zgadzać się z site.url w src/config/site.ts)
  site: 'https://www.studiopergoli.pl',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Astro generuje do fontów fonty zastępcze o dopasowanych metrykach (size-adjust itd.),
  // więc podmiana fontu nie przesuwa układu (CLS). Preloady ustawia <Font> w BaseLayout.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      fallbacks: ['sans-serif'],
      options: {
        variants: fontFiles('@fontsource-variable/figtree/files', (s) => `figtree-${s}-wght-normal.woff2`, { weight: '300 900', style: 'normal' }),
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Instrument Serif',
      cssVariable: '--font-instrument-serif',
      fallbacks: ['serif'],
      options: {
        variants: [
          ...fontFiles('@fontsource/instrument-serif/files', (s) => `instrument-serif-${s}-400-normal.woff2`, { weight: 400, style: 'normal' }),
          ...fontFiles('@fontsource/instrument-serif/files', (s) => `instrument-serif-${s}-400-italic.woff2`, { weight: 400, style: 'italic' }),
        ],
      },
    },
  ],
  integrations: [
    sitemap({
      filter: (page) => !noindex.some((p) => page.endsWith(p)),
      // changefreq/priority Google ignoruje – podajemy tylko prawdziwe daty zmian treści
      serialize: (item) => {
        const date = lastmod.get(new URL(item.url).pathname);
        return date ? { ...item, lastmod: date } : item;
      },
      i18n: { defaultLocale: 'pl', locales: { pl: 'pl-PL' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
