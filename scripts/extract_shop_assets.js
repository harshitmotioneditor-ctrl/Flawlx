
const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('shop_page.html', 'utf8');
const $ = cheerio.load(html);

const assets = new Set();

// Product images
$('[class*="product"] img').each((i, el) => {
    const src = $(el).attr('src');
    const dataSrc = $(el).attr('data-src');
    if (src) assets.add(src);
    if (dataSrc) assets.add(dataSrc);
});

// All images just in case
$('img').each((i, el) => {
    const src = $(el).attr('src');
    if (src && !src.startsWith('data:')) assets.add(src);
});

console.log(JSON.stringify({
    images: Array.from(assets).filter(url => url && !url.startsWith('data:')).map(url => {
        // Fix relative URLs if any (though usually WP uses absolute)
        return url;
    })
}, null, 2));
