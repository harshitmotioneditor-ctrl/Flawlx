const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const TARGET_URL = "https://flawlx.com/?v=84de8e2b14bb";

async function run() {
  console.log(`Fetching ${TARGET_URL}...`);
  try {
    const response = await fetch(TARGET_URL);
    const text = await response.text();
    const dom = new JSDOM(text);
    const doc = dom.window.document;

    const images = new Set();
    const fonts = new Set();
    const links = new Set();

    // Images
    doc.querySelectorAll("img").forEach((img) => {
      if (img.src) images.add(img.src);
      // Check lazy load attributes
      if (img.dataset.src) images.add(img.dataset.src);
    });

    // Background images (inline styles)
    doc.querySelectorAll("*").forEach((el) => {
      const style = el.getAttribute("style");
      if (style && style.includes("url(")) {
        const matches = style.match(/url\(['"]?([^'")]+)['"]?\)/);
        if (matches && matches[1]) images.add(matches[1]);
      }
    });
    
    // Pictures sources
    doc.querySelectorAll("source").forEach((source) => {
        if (source.srcset) {
            const src = source.srcset.split(" ")[0]; // Take first if responsive
            images.add(src);
        }
    });

    // Fonts (usually in head provided by link or style, harder to regex from computed styles without browser, but let's check links)
    doc.querySelectorAll("link[href$='.woff2'], link[href$='.woff'], link[href$='.ttf']").forEach(l => fonts.add(l.href));
    
    // Links for sitemap
    doc.querySelectorAll("a").forEach(a => {
        if (a.href && (a.href.startsWith("/") || a.href.includes("flawlx.com"))) {
            links.add(a.href);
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
