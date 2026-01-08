
import Image from 'next/image';

export function SkinConcernsHero() {
    return (
        <section className="relative py-20 bg-white text-center">
            <div className="container mx-auto px-4 max-w-4xl">
                <h5 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-4">Targeted Skin Care</h5>
                <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">Effective Solutions for Your Skin Type</h2>
                <p className="text-neutral-600 leading-relaxed text-lg max-w-2xl mx-auto">
                    At Flawlx, we know that every skin type is different. Our targeted solutions tackle specific issues—whether it’s oiliness, sensitivity, or redness. Our unique blends of natural ingredients and scientific expertise deliver the right care for your skin.
                </p>
            </div>
        </section>
    );
}
