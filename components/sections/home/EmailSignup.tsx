'use client';

import { Button } from '@/components/ui/button';

export function EmailSignup() {
    return (
        <section className="py-24 px-4 text-center bg-white">
            <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-3xl font-light tracking-wide text-black">Discover Exclusives.</h2>
                <p className="text-neutral-600">
                    Sign up, <strong className="font-medium text-black">stack points</strong>, and unlock exclusive VIP benefits as you journey from Dreamer to Visionary.
                </p>
                <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4" onSubmit={(e) => e.preventDefault()}>
                    <input
                        type="email"
                        placeholder="Enter email"
                        className="flex-1 border-b border-black/20 py-2 focus:outline-none focus:border-black bg-transparent text-center sm:text-left transition-colors"
                    />
                    <Button
                        className="bg-black text-white hover:bg-neutral-800 rounded-none px-8 py-2 uppercase tracking-wider text-xs"
                    >
                        Subscribe
                    </Button>
                </form>
            </div>
        </section>
    );
}
