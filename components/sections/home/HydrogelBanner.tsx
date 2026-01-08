
import { Button } from '@/components/ui/button';

export function HydrogelBanner() {
    return (
        <section className="relative py-20 bg-neutral-100 flex items-center justify-center text-center">
            <div className="max-w-3xl px-6 space-y-6">
                <h2 className="text-3xl md:text-5xl font-serif italic text-black">
                    Best Hydrogel Technology
                </h2>
                <p className="text-lg text-neutral-600">
                    Experience the advanced cooling and absorption of our premium hydrogel masks.
                </p>
                <Button variant="link" className="text-sm uppercase tracking-widest underline underline-offset-4">
                    Learn More
                </Button>
            </div>
        </section>
    );
}
