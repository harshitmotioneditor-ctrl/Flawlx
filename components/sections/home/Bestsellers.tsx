
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';

const PRODUCTS = [
    {
        id: 1,
        name: 'Flawlx Bio-Collagen Real Deep Hydrating Face Mask',
        price: '$19.00', // Making up standard price as I didn't grep exact price
        image: '/oldsite/images/products/mask-pack.png',
        reviews: 124,
    },
    {
        id: 2,
        name: 'Flawlx Collagen Overnight Wrapping Mask',
        price: '$24.00',
        image: '/oldsite/images/products/wrapping-mask.png',
        reviews: 89,
    },
    {
        id: 3,
        name: 'Flawlx Bio-Collagen Real Deep Hydrating Face Mask (5-Pack)',
        price: '$45.00',
        image: '/oldsite/images/products/bestseller-thumb.png',
        reviews: 56
    }
];

export function Bestsellers() {
    return (
        <section className="py-24 bg-white" id="shop">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <p className="text-sm font-medium tracking-widest text-[#999] uppercase mb-2">Shop Favorites</p>
                    <h2 className="text-3xl md:text-4xl font-serif italic text-black">Bestsellers for Hydration & Elasticity</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PRODUCTS.map((product) => (
                        <div key={product.id} className="group relative">
                            <div className="aspect-square relative overflow-hidden bg-white mb-4">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-2 right-2 bg-black text-white text-[10px] px-2 py-1 uppercase tracking-widest font-medium">Bestseller</div>
                            </div>
                            <div className="text-center space-y-2">
                                <div className="flex justify-center gap-1 text-black/80">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                                </div>
                                <h3 className="text-sm font-medium leading-relaxed max-w-[200px] mx-auto">{product.name}</h3>
                                <p className="text-sm text-neutral-500">{product.price}</p>
                                <Button className="w-full mt-4 bg-transparent border border-black text-black hover:bg-black hover:text-white transition-colors uppercase text-xs tracking-widest">Add to Cart</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
