
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function QuizCTA() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 bg-white border-t border-neutral-100">
            <div className="flex flex-col justify-center items-start p-12 md:p-24 bg-[#F2F2F2]">
                <span className="text-xs font-bold tracking-widest uppercase mb-4 text-neutral-500">#SKINCARE QUIZ</span>
                <h2 className="text-3xl md:text-5xl font-light mb-6 leading-tight">
                    Not Sure What Your Skin Really Needs?
                </h2>
                <p className="text-lg text-neutral-600 mb-8 max-w-md">
                    Take our quick skincare quiz to discover the perfect Flawlx routine tailored to your unique skin goals.
                </p>
                <Button className="bg-black text-white rounded-none px-8 py-4 uppercase tracking-widest text-xs hover:bg-neutral-800">
                    Take the Quiz
                </Button>
            </div>
            <div className="relative h-[400px] md:h-auto min-h-[500px]">
                {/* Fallback to local image since we can't use external placeholders */}
                <Image
                    src="/oldsite/images/sections/radiant-skin.webp"
                    alt="Skincare Quiz"
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
            </div>
        </section>
    );
}
