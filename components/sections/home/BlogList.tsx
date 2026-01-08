
import Image from 'next/image';

const POSTS = [
    { title: 'Bio-Collagen: How It Works (PEPTIDE-132)', category: 'Science', image: '/oldsite/images/sections/blog-thumb-1.jpg' },
    { title: 'How to Layer Serums for Glass Skin', category: 'Routine', image: '/oldsite/images/sections/dry-skin.webp' }, // Reusing relevant image
    { title: 'Snail Mucin 101: Repair, Hydrate, Glow', category: 'Ingredients', image: '/oldsite/images/sections/radiant-skin.webp' } // Reusing relevant image
];

export function BlogList() {
    return (
        <section className="py-24 bg-white container mx-auto px-4">
            <div className="flex justify-between items-end mb-12 border-b border-black/10 pb-6">
                <h2 className="text-3xl font-light">Blog posts</h2>
                <a href="#" className="text-xs uppercase tracking-widest hover:underline">View All</a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-8">
                {POSTS.map((post, i) => (
                    <div key={i} className="group cursor-pointer">
                        <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-neutral-100">
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        <span className="text-[10px] uppercase tracking-widest text-neutral-500 mb-2 block">{post.category}</span>
                        <h3 className="text-xl font-medium leading-tight group-hover:underline decoration-1 underline-offset-4">{post.title}</h3>
                    </div>
                ))}
            </div>
        </section>
    );
}
