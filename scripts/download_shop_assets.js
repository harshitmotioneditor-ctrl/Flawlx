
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
    { url: 'https://flawlx.com/wp-content/uploads/2025/01/6-300x300.png', dest: 'public/oldsite/images/shop/mask-pack-square.png' },
    { url: 'https://flawlx.com/wp-content/uploads/2025/10/9f3064a66fb37d0019edbcf424a4ebaa-300x300.jpg', dest: 'public/oldsite/images/shop/wrapping-mask-square.jpg' },
    { url: 'https://flawlx.com/wp-content/uploads/2025/10/Render_Mockup_4000_3000_2025-02-06-3.png', dest: 'public/oldsite/images/shop/new-arrival-1.png' }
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
