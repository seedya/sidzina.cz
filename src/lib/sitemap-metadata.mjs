import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const pageTypes = new Set([
    'WebPage', 'ProfilePage', 'AboutPage', 'ContactPage', 'CollectionPage',
    'ItemPage', 'Article', 'BlogPosting', 'NewsArticle', 'TechArticle',
]);

function validDate(value) {
    if (typeof value !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)) return undefined;
    const time = Date.parse(value);
    if (!Number.isFinite(time) || time > Date.now()) return undefined;
    return value;
}

function belongsToPage(node, url) {
    const identity = node.url ?? node['@id'];
    return !identity || (typeof identity === 'string' && identity.split('#')[0] === url);
}

// Read explicit publication/update dates from the actual rendered page, not from build time.
export function getPageLastModified(html, url) {
    const dates = [];
    for (const match of html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
        let schema;
        try {
            schema = JSON.parse(match[1]);
        } catch {
            continue;
        }
        const nodes = Array.isArray(schema) ? schema : schema['@graph'] ?? [schema];
        for (const node of nodes) {
            if (!node || typeof node !== 'object') continue;
            const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
            if (!types.some(type => pageTypes.has(type)) || !belongsToPage(node, url)) continue;
            const date = validDate(node.dateModified) ?? validDate(node.datePublished);
            if (date) dates.push(date);
        }
    }
    return dates.sort((a, b) => Date.parse(b) - Date.parse(a))[0];
}

export function readSitemapPageMetadata(url, outDir) {
    const pathname = decodeURIComponent(new URL(url).pathname);
    const relative = pathname.replace(/^\/+|\/+$/g, '');
    try {
        const html = readFileSync(join(outDir, relative, 'index.html'), 'utf8');
        return { lastmod: getPageLastModified(html, url) };
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        return {};
    }
}
