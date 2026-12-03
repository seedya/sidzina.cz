import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import { readSitemapPageMetadata } from './src/lib/sitemap-metadata.mjs';

const site = 'https://sidzina.cz';
const outDir = fileURLToPath(new URL('./dist/', import.meta.url));

export default defineConfig({
    site,
    output: 'static',
    trailingSlash: 'always',
    build: { format: 'directory' },
    integrations: [
        sitemap({
            serialize(item) {
                const { lastmod } = readSitemapPageMetadata(item.url, outDir);
                if (lastmod) item.lastmod = lastmod;
                if (item.url === site + '/') {
                    item.img = [site + '/pavel-sidzina.jpg?v=3'];
                } else if (item.url === site + '/web-s-ai-ostrava/') {
                    item.img = [1, 2, 3].map(n => site + '/images/showroom/stredni-4-ostrava-' + n + '.webp');
                }
                return item;
            }
        })
    ]
});
