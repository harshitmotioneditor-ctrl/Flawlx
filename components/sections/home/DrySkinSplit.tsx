
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function DrySkinSplit() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 min-h-[600px] bg-[#222] text-white">
            <div className="flex flex-col justify-center items-start px-8 py-16 md:p-24 order-2 md:order-1">
                <h2 className="text-3xl md:text-5xl font-light mb-6">
                    Tired of Dry, <br />
                    <span className="font-serif italic text-4xl md:text-6xl text-[#E0C0A8]">Dehydrated Skin?</span>
                </h2>
                <p className="text-lg md:text-xl text-neutral-300 mb-8 max-w-md leading-relaxed">
                    Our Bio-Collagen Face Mask delivers deep hydration and a natural glow in just three hours. Experience the difference of true moisture retention.
                </p>
                <Button
                    variant="outline"
                    className="rounded-full border-white text-white hover:bg-white hover:text-black px-8 py-6 text-base uppercase tracking-widest transition-colors duration-300 bg-transparent"
                >
                    Shop Hydration
                </Button>
            </div>
            <div className="relative h-[400px] md:h-auto w-full order-1 md:order-2">
                <Image
                    src="/oldsite/images/sections/dry-skin.webp"
                    alt="Dry Skin Solution"
                    fill
                    className="object-cover"
                />
            </div>
        </section>
    );
}
