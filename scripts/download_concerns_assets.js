
const fs = require('fs');
const https = require('https');

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(() => resolve(dest));
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => reject(err));
        });
    });
};

const assets = [
    { url: 'https://flawlx.com/wp-content/uploads/2025/02/N0237-scaled-e1740185719532-1024x950.jpg', dest: 'public/oldsite/images/skin-concerns/anti-aging-bg.jpg' },
    { url: 'https://flawlx.com/wp-content/uploads/2025/03/Photoroom_20250310_032353-1-e1760325595778-979x1024.png', dest: 'public/oldsite/images/skin-concerns/hydration-mask.png' },
    { url: 'https://flawlx.com/wp-content/uploads/2022/02/12-Photoroom-768x576.jpg', dest: 'public/oldsite/images/skin-concerns/acne-care.jpg' }, // Guessing context, will verify
    { url: 'https://flawlx.com/wp-content/uploads/2025/10/6b4a1b043acf9896d73b7aca61775c89.jpg', dest: 'public/oldsite/images/skin-concerns/texture-care.jpg' },
    { url: 'https://flawlx.com/wp-content/uploads/2022/02/12-Photoroom-e1760321851100.jpg', dest: 'public/oldsite/images/skin-concerns/redness-care.jpg' },
    { url: 'https://flawlx.com/wp-content/uploads/2022/02/13-Photoroom.png', dest: 'public/oldsite/images/skin-concerns/glow-kit.png' }
];

async function run() {
    for (const asset of assets) {
        try {
            console.log(`Downloading ${asset.url}...`);
            await download(asset.url, asset.dest);
            console.log(`Saved to ${asset.dest}`);
        } catch (e) {
            console.error(`Failed to download ${asset.url}:`, e.message);
        }
    }
}

run();
