
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

export function ShopHero() {
    return (
        <>
            <div className="bg-[#fcfcfc] border-b border-neutral-100 py-3">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between text-sm text-[#888]">
                        <Link href="#" className="hover:text-black transition-colors" onClick={(e) => { e.preventDefault(); window.history.back(); }}>
                            Return to previous page
                        </Link>
                        <div className="flex items-center gap-2">
                            <Link href="/" className="hover:text-black transition-colors">Home</Link>
                            <ChevronRight className="w-3 h-3 text-[#ccc]" />
                            <span className="hidden">Shop</span> {/* Breadcrumb logic might hide current page visually in old site but good for SEO */}
                        </div>
                    </div>
                    {/* Title inside breadcrumb bar in old site? No, grep showed h1.title inside page-heading which had the breadcrumbs. */}
                    <div className="text-center mt-2">
                        <h1 className="text-2xl md:text-3xl font-bold text-[#222] uppercase tracking-wide">
                            <span>Shop</span>
                        </h1>
                    </div>
                </div>
            </div>

            {/* Main Hero Banner with Image */}
            <section className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center text-center overflow-hidden">
                <Image
                    src="/oldsite/images/shop/hero/shop-hero.webp"
                    alt="Shop Flawlx"
                    fill
                    className="object-cover object-center"
                    sizes="100vw"
                    priority
                />
                {/* Dark overlay if needed, checking styling... usually these have a slight tint */}
                <div className="absolute inset-0 bg-black/10" />

                <div className="relative z-10 max-w-4xl px-4 flex flex-col items-center">
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-4 drop-shadow-md">
                        Shop Flawlx
                    </h2>
                    <p className="text-white text-lg md:text-xl font-medium tracking-wide drop-shadow-sm max-w-2xl">
                        Elevate Your Routine. Derm-tested, clean formulations designed to boost elasticity, smooth texture, and unlock a healthy glass-skin glow.
                    </p>
                </div>
            </section>
        </>
    );
}
