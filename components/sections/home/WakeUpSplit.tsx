
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function WakeUpSplit() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
            <div className="relative h-[400px] md:h-auto w-full">
                <Image
                    src="/oldsite/images/sections/radiant-skin.webp"
                    alt="Wake Up to Radiant Skin"
                    fill
                    className="object-cover"
                />
            </div>
            <div className="flex flex-col justify-center items-start px-8 py-16 md:p-24 bg-[#F9F9F9]">
                <h2 className="text-3xl md:text-5xl font-light mb-6">
                    Wake Up to <br />
                    <span className="font-serif italic text-4xl md:text-6xl">Radiant Skin</span>
                </h2>
                <p className="text-lg md:text-xl text-neutral-600 mb-8 max-w-md leading-relaxed">
                    Transform your nighttime routine with our Overnight Collagen Face Mask. Enriched with ultra-low molecular collagen for deep hydration, effective skin repair, and a youthful glow.
                </p>
                <Button
                    variant="outline"
                    className="rounded-full border-black text-black hover:bg-black hover:text-white px-8 py-6 text-base uppercase tracking-widest transition-colors duration-300 bg-transparent"
                >
                    Shop Night Care
                </Button>
            </div>
        </section>
    );
}
