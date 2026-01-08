
'use client';

import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const SLIDES = [
    {
        id: 1,
        image: '/oldsite/images/hero/hero-1.webp',
        eyebrow: 'Cold-Weather Skin?',
        headline: 'Ceramides to Comfort,\nProtect & Glow',
        subhead: 'Strengthen your barrier with Flawlx Ceramide Complex for deep hydration and calm, resilient skin.',
        cta: 'Explore Ceramide',
        link: '#shop-ceramide',
        accentConfig: 'Ceramides', // simplistic way to highlight
    },
    {
        id: 2,
        image: '/oldsite/images/hero/hero-2.webp',
        eyebrow: 'Hydration Boost',
        headline: 'Hyaluronic Surge\nHydration + Weightless SPF',
        subhead: 'Plump and protect your skin with our invisible, non-greasy formula.',
        cta: 'Discover Hyaluronic',
        link: '#shop-hyaluronic',
        accentConfig: 'Hyaluronic',
    },
    {
        id: 3,
        image: '/oldsite/images/hero/hero-3.webp',
        eyebrow: 'Nighttime Repair',
        headline: 'Wake Up to\nRadiant Skin',
        subhead: 'Overnight recovery mask that works while you sleep.',
        cta: 'Shop Night Care',
        link: '#shop-night',
        accentConfig: 'Radiant',
    },
];

export function HeroSection() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 }, [
        Autoplay({ delay: 5000, stopOnInteraction: false }),
    ]);

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    return (
        <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-black text-white group">
            <div className="absolute inset-0 z-0 h-full w-full" ref={emblaRef}>
                <div className="flex h-full w-full touch-pan-y">
                    {SLIDES.map((slide, index) => (
                        <div key={slide.id} className="relative flex-[0_0_100%] h-full w-full min-w-0">
                            <Image
                                src={slide.image}
                                alt={slide.headline}
                                fill
                                priority={index === 0}
                                className="object-cover opacity-80"
                            />
                            <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-10">
                                <div className="max-w-4xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out fill-mode-forwards">
                                    <p className="text-sm md:text-base tracking-[0.2em] uppercase font-medium text-white/90">
                                        {slide.eyebrow}
                                    </p>
                                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]">
                                        {slide.headline.split('\n').map((line, i) => (
                                            <React.Fragment key={i}>
                                                {line.split(' ').map((word) =>
                                                    word.includes(slide.accentConfig) || slide.accentConfig.includes(word.replace(/[^a-zA-Z]/g, '')) ? (
                                                        <span key={word} className="font-serif italic font-medium">{word} </span>
                                                    ) : (
                                                        <span key={word}>{word} </span>
                                                    )
                                                )}
                                                {i < slide.headline.split('\n').length - 1 && <br />}
                                            </React.Fragment>
                                        ))}
                                    </h1>
                                    <p className="text-base md:text-lg text-white/90 max-w-xl mx-auto leading-relaxed">
                                        {slide.subhead}
                                    </p>
                                    <div className="pt-4">
                                        <Button
                                            asChild
                                            variant="outline"
                                            size="lg"
                                            className="rounded-full bg-transparent border-white text-white hover:bg-white hover:text-black px-8 py-6 text-base tracking-wide transition-all duration-300"
                                        >
                                            <a href={slide.link}>{slide.cta}</a>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation - custom style matching request for premium feel */}
            <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center gap-2">
                {/* Dot indicators could go here */}
            </div>

            {/* Arrows */}
            <button
                onClick={scrollPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 md:h-12 md:w-12 border border-white/20 rounded-full flex items-center justify-center text-white/70 hover:bg-white hover:text-black hover:border-white transition-all duration-300 opacity-0 group-hover:opacity-100"
                aria-label="Previous slide"
            >
                <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
            <button
                onClick={scrollNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 md:h-12 md:w-12 border border-white/20 rounded-full flex items-center justify-center text-white/70 hover:bg-white hover:text-black hover:border-white transition-all duration-300 opacity-0 group-hover:opacity-100"
                aria-label="Next slide"
            >
                <ArrowRight className="w-5 h-5" />
            </button>
        </section>
    );
}
