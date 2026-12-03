import test from 'node:test';
import assert from 'node:assert/strict';
import { getPageLastModified } from '../src/lib/sitemap-metadata.mjs';

const url = 'https://sidzina.cz/clanek/';
const render = schema => '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>';

test('uses the actual update date rather than publication or build time', () => {
    assert.equal(getPageLastModified(render({
        '@type': 'BlogPosting', url, datePublished: '2026-01-01', dateModified: '2026-02-01'
    }), url), '2026-02-01');
});
test('uses publication date for a new article', () => {
    assert.equal(getPageLastModified(render({
        '@type': 'Article', url, datePublished: '2026-01-01'
    }), url), '2026-01-01');
});
test('does not use dates from related entities or other pages', () => {
    assert.equal(getPageLastModified(render({
        '@graph': [
            { '@type': 'Person', dateModified: '2026-02-04' },
            { '@type': 'Article', url: 'https://sidzina.cz/jiny/', dateModified: '2026-02-02' },
            { '@type': 'WebPage', '@id': url + '#webpage', dateModified: '2026-01-01' }
        ]
    }), url), '2026-01-01');
});
test('omits dates that are unavailable, invalid or in the future', () => {
    assert.equal(getPageLastModified(render({ '@type': 'WebPage', url }), url), undefined);
    assert.equal(getPageLastModified(render({ '@type': 'WebPage', url, dateModified: 'bad' }), url), undefined);
    assert.equal(getPageLastModified(render({ '@type': 'WebPage', url, dateModified: '2999-01-01' }), url), undefined);
});
