
const fs = require('fs');
const cheerio = require('cheerio');
const path = require('path');

const html = fs.readFileSync('oldsite.html', 'utf8');
const $ = cheerio.load(html);

const assets = new Set();
const fonts = new Set();

// Images
$('img').each((i, el) => {
    const src = $(el).attr('src');
    const dataSrc = $(el).attr('data-src');
    const srcset = $(el).attr('srcset');

    if (src) assets.add(src);
    if (dataSrc) assets.add(dataSrc);
    if (srcset) {
        srcset.split(',').forEach(s => {
            const url = s.trim().split(' ')[0];
            if (url) assets.add(url);
        });
    }
});

// Styles (background images)
$('*').each((i, el) => {
    const style = $(el).attr('style');
    if (style && style.includes('url(')) {
        const match = style.match(/url\(['"]?(.*?)['"]?\)/);
        if (match && match[1]) assets.add(match[1]);
    }
});

// Fonts (links)
$('link[rel="stylesheet"]').each((i, el) => {
    // If it's a google font, we might want to note it, but for now just grabbing hrefs
    // Actually, Phase 1 says "Download .woff/.woff2"
    // Usually these are in CSS files.
    // For now, let's just grab the images first.
});

console.log(JSON.stringify({
    images: Array.from(assets).filter(url => !url.startsWith('data:')),
}, null, 2));
