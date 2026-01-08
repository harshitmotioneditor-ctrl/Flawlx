import * as cheerio from "cheerio";

const TARGET_URL = "https://flawlx.com/?v=84de8e2b14bb";

async function run() {
    console.log(`Fetching ${TARGET_URL}...`);
    try {
        const response = await fetch(TARGET_URL);
        const text = await response.text();
        const $ = cheerio.load(text);

        const images = new Set();
        const fonts = new Set();
        const links = new Set();

        // Images
        $("img").each((_, el) => {
            const src = $(el).attr("src");
            if (src) images.add(src);
            const dataSrc = $(el).attr("data-src");
            if (dataSrc) images.add(dataSrc);
        });

        // Background images (inline styles)
        $("*").each((_, el) => {
            const style = $(el).attr("style");
            if (style && style.includes("url(")) {
                const matches = style.match(/url\(['"]?([^'")]+)['"]?\)/);
                if (matches && matches[1]) images.add(matches[1]);
            }
        });

        // Sources (picture > source)
        $("source").each((_, el) => {
            const srcset = $(el).attr("srcset");
            if (srcset) {
                const src = srcset.split(" ")[0];
                images.add(src);
            }
        });

        // Links for sitemap
        $("a").each((_, el) => {
            const href = $(el).attr("href");
            if (href && (href.startsWith("/") || href.includes("flawlx.com"))) {
                links.add(href);
            }
        });

        console.log("--- ASSETS START ---");
        console.log(JSON.stringify({
            images: Array.from(images),
            fonts: Array.from(fonts),
            links: Array.from(links)
        }, null, 2));
        console.log("--- ASSETS END ---");

    } catch (err) {
        console.error("Error fetching:", err);
    }
}

run();
