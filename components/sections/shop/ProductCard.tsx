
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Eye, ShoppingBag, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export interface Product {
    id: number;
    name: string;
    price: string;
    oldPrice?: string;
    image: string;
    rating: number;
    sale?: boolean;
    categories: string[];
}

export function ProductCard({ product }: { product: Product }) {
    return (
        <div className="group relative product-card">
            <div className="relative aspect-square overflow-hidden bg-white mb-4">
                {/* Badges */}
                {product.sale && (
                    <span className="absolute top-2 right-2 bg-white text-black text-[10px] uppercase font-bold px-2 py-1 z-10 shadow-sm">
                        Sale
                    </span>
                )}

                <Link href={`/product/${product.id}`}>
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                    />
                </Link>

                {/* Hover Actions (Desktop) */}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 flex justify-center gap-2 bg-white/90 backdrop-blur-sm md:bg-transparent md:backdrop-blur-0">
                    <Button size="icon" variant="outline" className="rounded-full w-10 h-10 border-neutral-200 hover:bg-black hover:text-white hover:border-black transition-colors" title="Add to Cart">
                        <ShoppingBag className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="outline" className="rounded-full w-10 h-10 border-neutral-200 hover:bg-black hover:text-white hover:border-black transition-colors" title="Quick View">
                        <Eye className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <div className="text-left space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-[#999] mb-1">
                    {product.categories.join(', ')}
                </div>
                <Link href={`/product/${product.id}`} className="block">
                    <h3 className="text-sm font-medium leading-relaxed text-black hover:text-[#999] transition-colors line-clamp-2 min-h-[40px]">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={cn(
                                "w-3 h-3",
                                i < product.rating ? "fill-black text-black" : "fill-neutral-200 text-neutral-200"
                            )}
                        />
                    ))}
                </div>

                <div className="text-sm font-medium">
                    {product.oldPrice && (
                        <span className="text-[#999] line-through mr-2">{product.oldPrice}</span>
                    )}
                    <span className="text-black">{product.price}</span>
                </div>
            </div>
        </div>
    );
}
