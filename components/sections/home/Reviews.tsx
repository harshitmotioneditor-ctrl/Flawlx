
import { Star } from 'lucide-react';

const REVIEWS = [
    {
        id: 1,
        user: 'Sarah M.',
        text: "I woke up and my skin was literally glowing. Usually I have dry patches but this mask erased them overnight. Absolutely obsessed!",
        rating: 5
    },
    {
        id: 2,
        user: 'Jessica K.',
        text: "The hydrogel texture is so cooling. My fine lines looked less visible after just one use. Worth every penny.",
        rating: 5
    },
    {
        id: 3,
        user: 'Emily R.',
        text: "Best collagen mask I've tried. It actually stays on my face and absorbs completely. My skin feels so bouncy the next morning.",
        rating: 5
    }
]

export function Reviews() {
    return (
        <section className="py-24 bg-[#F9F9F9]">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-serif italic text-black mb-4">Real Results, Real Skin</h2>
                <p className="text-neutral-500 mb-12">Three targeted K-beauty essentials to plump, firm, and smooth.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {REVIEWS.map(review => (
                        <div key={review.id} className="bg-white p-8 shadow-sm hover:shadow-md transition-shadow text-left">
                            <div className="flex gap-1 text-[#E0C0A8] mb-4">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                            </div>
                            <p className="text-neutral-700 italic mb-6 leading-relaxed">"{review.text}"</p>
                            <p className="text-sm font-bold uppercase tracking-wide text-black">{review.user}</p>
                            <p className="text-xs text-neutral-400 mt-1">Verified Buyer</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
