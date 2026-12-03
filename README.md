# sidzina.cz

Statický web Pavla Sidžiny na Astro. Výstup se generuje jako samostatné HTML soubory s čistými adresami.

## Vývoj a build

```sh
npm ci
npm run dev
npm run build
npm run preview
```

- Domovská stránka: `src/pages/index.astro`
- Tvorba webu s AI v Ostravě: `src/pages/web-s-ai-ostrava/index.astro`
- Společná šablona a SEO: `src/layouts/BaseLayout.astro`
- Strukturovaná data: `src/data/`
- Styly, skripty a obrázky: `public/`

Nová stránka v `src/pages/nazev/index.astro` bude dostupná na adrese `/nazev/`. Astro automaticky aktualizuje sitemapu při buildu.

### Publikování nového obsahu a aktualizace

Nové veřejné stránky se zahrnou do `sitemap-index.xml` automaticky. Pro každou stránku nebo článek uvádějte ve strukturovaných datech typu `WebPage` nebo `BlogPosting` datum `dateModified`, případně u nového článku `datePublished` (ISO 8601). Sitemap si ho přečte z vygenerovaného HTML. Datum aktualizujte při skutečné změně obsahu, nikoli při každém nasazení. Pokud datum chybí, stránka bude v sitemapě bez `lastmod`.

Při publikaci nových článků na ně přidejte odkaz z webu a upravte jejich přehled v `public/llms.txt`, pokud je pro ně relevantní. Sitemap pro Google Search Console a Bing Webmaster Tools: `https://sidzina.cz/sitemap-index.xml`.

## Nasazení

Build příkaz: `npm run build`. Publikovat adresář `dist/` (statický hosting bez potřeby Node.js na serveru). Kanonické adresy a sitemap používají `https://sidzina.cz/`.

### Cloudflare Pages

V existujícím projektu Pages nastavte **Settings → Build**:

- Production branch: `main`
- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: kořen repozitáře (prázdné)
- Build system version: Version 3

Node.js je připnutý v `.node-version`. Projekt nepotřebuje Cloudflare Functions ani Astro Cloudflare adapter.
