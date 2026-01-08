
const fs = require('fs');
const path = require('path');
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
    // Fonts
    { url: 'https://flawlx.com/wp-content/uploads/custom-fonts/2025/03/Lato-Regular.ttf', dest: 'public/oldsite/fonts/Lato-Regular.ttf' },
    { url: 'https://flawlx.com/wp-content/themes/xstore/fonts/xstore-icons-light.woff2', dest: 'public/oldsite/fonts/xstore-icons-light.woff2' },

    // Logo
    { url: 'https://flawlx.com/wp-content/uploads/2025/01/1-e1740113167319.png', dest: 'public/oldsite/images/logo.png' },

    // Hero Images (Unsplash guessing based on order/look)
    { url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1800&auto=format&fit=crop', dest: 'public/oldsite/images/hero/hero-1.webp' },
    { url: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1600&auto=format&fit=crop', dest: 'public/oldsite/images/hero/hero-2.webp' },
    { url: 'https://images.unsplash.com/photo-1556228453-efd1e3f7e6d1?q=80&w=1800&auto=format&fit=crop', dest: 'public/oldsite/images/hero/hero-3.webp' },

    // Sections
    { url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1600&auto=format&fit=crop', dest: 'public/oldsite/images/sections/radiant-skin.webp' }, // Guessing
    { url: 'https://images.unsplash.com/photo-1562240020-ce31ccb0fa88?q=80&w=1800&auto=format&fit=crop', dest: 'public/oldsite/images/sections/dry-skin.webp' }, // Guessing

    // Products
    { url: 'https://flawlx.com/wp-content/uploads/2025/03/Photoroom_20250306_150345-1024x1024.png', dest: 'public/oldsite/images/products/mask-pack.png' },
    { url: 'https://flawlx.com/wp-content/uploads/2025/02/Render_Mockup_4000_3000_2025-02-21-1-e1741300793741.png', dest: 'public/oldsite/images/products/wrapping-mask.png' },
    { url: 'https://flawlx.com/wp-content/uploads/2025/01/6-300x300.png', dest: 'public/oldsite/images/products/bestseller-thumb.png' },

    // Other
    { url: 'https://flawlx.com/wp-content/uploads/2025/10/9f3064a66fb37d0019edbcf424a4ebaa-300x300.jpg', dest: 'public/oldsite/images/sections/blog-thumb-1.jpg' }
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
