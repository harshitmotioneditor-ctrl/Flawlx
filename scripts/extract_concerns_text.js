
const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('skin_concerns.html', 'utf8');
const $ = cheerio.load(html);

const cards = [];

// The numbers 01-06 are likely in headings.
// Grid structure seems to be: Number (Heading) -> Icon Box (Title, Desc, Link) below it or nearby.

// Let's find all h3s with numbers
$('.elementor-heading-title').each((i, el) => {
    const text = $(el).text().trim();
    if (/^0[1-6]$/.test(text)) {
        // Found a number. The card content should be in the next widget or container.
        const parent = $(el).closest('.elementor-widget-heading');
        // The icon box is usually the next sibling widget
        let nextWidget = parent.next('.elementor-widget-icon-box');

        // If not direct sibling, look up to column/container level
        if (nextWidget.length === 0) {
            const container = parent.closest('.elementor-element').next('.elementor-element');
            nextWidget = container.find('.elementor-widget-icon-box');
        }

        if (nextWidget.length > 0) {
            const title = nextWidget.find('.elementor-icon-box-title span').text().trim();
            const desc = nextWidget.find('.elementor-icon-box-description').text().trim();
            cards.push({
                number: text,
                title,
                desc
            });
        }
    }
});

console.log(JSON.stringify(cards, null, 2));
