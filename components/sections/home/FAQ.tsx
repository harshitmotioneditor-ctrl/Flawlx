export function FAQ() {
    return (
        <section className="py-24 bg-[#FAFAFA]" id="faq">
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-light text-center mb-12">FAQs</h2>

                <div className="bg-white p-8 shadow-sm">
                    {/* Since I haven't installed shadcn accordion, I will build a simple one manually to avoid dependency issues if it's missing, or I'll assume standard HTML details for now to be safe and dependency-free for this quick task */}

                    <details className="group border-b border-neutral-100 py-4 cursor-pointer">
                        <summary className="flex justify-between items-center font-medium list-none">
                            Where do you ship?
                            <span className="transition group-open:rotate-180">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                            </span>
                        </summary>
                        <div className="text-neutral-600 mt-4 leading-relaxed text-sm">
                            We currently ship worldwide to most countries. Shipping times vary by location but typically take 5-10 business days.
                        </div>
                    </details>

                    <details className="group border-b border-neutral-100 py-4 cursor-pointer">
                        <summary className="flex justify-between items-center font-medium list-none">
                            How often should I use the mask?
                            <span className="transition group-open:rotate-180">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                            </span>
                        </summary>
                        <div className="text-neutral-600 mt-4 leading-relaxed text-sm">
                            For best results, we recommend using the Bio-Collagen Mask 2-3 times per week as part of your nighttime routine.
                        </div>
                    </details>

                    <details className="group py-4 cursor-pointer">
                        <summary className="flex justify-between items-center font-medium list-none">
                            Is it suitable for sensitive skin?
                            <span className="transition group-open:rotate-180">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                            </span>
                        </summary>
                        <div className="text-neutral-600 mt-4 leading-relaxed text-sm">
                            Yes! Our formula is hypoallergenic and free from harsh chemicals, making it safe for sensitive skin types.
                        </div>
                    </details>
                </div>
            </div>
        </section>
    );
}
