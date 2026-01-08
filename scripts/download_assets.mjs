import fs from "fs";
import path from "path";
import { pipeline } from "stream";
import { promisify } from "util";

const streamPipeline = promisify(pipeline);

const ASSETS = [
    "https://flawlx.com/wp-content/uploads/2025/01/1-e1740113167319.png",
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556228453-efd1e3f7e6d1?q=80&w=1800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1562240020-ce31ccb0fa88?q=80&w=1800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1598440947619-2c35fc9aa808?q=80&w=1600&auto=format&fit=crop",
    "https://flawlx.com/wp-content/uploads/xstore/xstore-placeholder-1x1.png",
    "https://flawlx.com/wp-content/uploads/2025/03/Photoroom_20250306_150345-1024x1024.png",
    "https://flawlx.com/wp-content/uploads/2025/02/Render_Mockup_4000_3000_2025-02-21-1-e1741300793741.png",
    "https://flawlx.com/wp-content/uploads/2025/01/6-300x300.png",
    "https://flawlx.com/wp-content/uploads/2025/10/9f3064a66fb37d0019edbcf424a4ebaa-300x300.jpg",
    "https://flawlx.com/wp-content/uploads/2025/03/Photoroom_20250310_032353.png",
    "https://flawlx.com/wp-content/uploads/xstore/xstore-placeholder.png",
    "https://flawlx.com/wp-content/uploads/2025/03/Payment.png"
];

const DEST_DIR = "public/oldsite/images/home";

async function download(url, index) {
    try {
        // Generate filename
        let filename = path.basename(new URL(url).pathname);
        if (!filename || filename === "/" || filename.length > 50) {
            filename = `image-${index}.jpg`;
        }
        // Clean query params
        if (filename.includes("?")) filename = filename.split("?")[0];

        // Add extension if missing (guess jpg for unsplash)
        if (!filename.includes(".")) filename += ".jpg";

        const response = await fetch(url);
        if (!response.ok) throw new Error(`unexpected response ${response.statusText}`);

        const outputPath = path.join(DEST_DIR, filename);
        await streamPipeline(response.body, fs.createWriteStream(outputPath));
        console.log(`Downloaded ${url} -> ${outputPath}`);
    } catch (error) {
        console.error(`Failed to download ${url}: ${error.message}`);
    }
}

async function run() {
    if (!fs.existsSync(DEST_DIR)) {
        fs.mkdirSync(DEST_DIR, { recursive: true });
    }

    for (let i = 0; i < ASSETS.length; i++) {
        await download(ASSETS[i], i);
    }
}

run();
