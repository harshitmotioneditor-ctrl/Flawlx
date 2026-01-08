
const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('skin_concerns.html', 'utf8');
const $ = cheerio.load(html);

const assets = new Set();

// Helper to add valid URLs
const addUrl = (url) => {
    if (url && !url.startsWith('data:') && !url.includes('base64')) {
        assets.add(url);
    }
};

// IMG tags
$('img').each((i, el) => {
    addUrl($(el).attr('src'));
    addUrl($(el).attr('data-src'));
});

// Styles with background-image
$('[style*="background-image"]').each((i, el) => {
    const style = $(el).attr('style');
    const match = style.match(/url\(['"]?([^'"]+)['"]?\)/);
    if (match) addUrl(match[1]);
});

console.log(JSON.stringify({
    images: Array.from(assets)
}, null, 2));
