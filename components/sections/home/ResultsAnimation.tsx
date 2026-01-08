
'use client';

import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

const STATS = [
    { label: 'Deep Hydration', value: 95 },
    { label: 'Reduced Pores', value: 83 },
    { label: 'Improved Radiance', value: 34 },
];

function ProgressRing({ value, label, inView }: { value: number; label: string; inView: boolean }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (inView) {
            // Animate from 0 to value over 2800ms
            const duration = 2800;
            const startTime = performance.now();

            const animate = (currentTime: number) => {
                const elapsed = currentTime - startTime;
                const fraction = Math.min(elapsed / duration, 1);
                // Ease In Out Cubic
                const ease = fraction < 0.5
                    ? 4 * fraction * fraction * fraction
                    : 1 - Math.pow(-2 * fraction + 2, 3) / 2;

                const currentVal = Math.floor(ease * value);
                setProgress(currentVal);

                if (fraction < 1) {
                    requestAnimationFrame(animate);
                } else {
                    setProgress(value);
                }
            };

            requestAnimationFrame(animate);
        }
    }, [inView, value]);

    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative w-40 h-40">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="50%"
                        cy="50%"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="transparent"
                        className="text-neutral-200"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx="50%"
                        cy="50%"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="text-black transition-all duration-75 ease-linear" // Transition handled by JS state update
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-light">{progress}%</span>
                </div>
            </div>
            <span className="text-sm uppercase tracking-widest text-neutral-600">{label}</span>
        </div>
    );
}

export function ResultsAnimation() {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    return (
        <section ref={ref} className="py-24 bg-white border-t border-neutral-100">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-light">Single Use Results</h2>
                    <p className="text-neutral-500 uppercase tracking-widest text-sm">Real customer experience improvement in single use</p>
                </div>

                <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24">
                    {STATS.map((stat, i) => (
                        <ProgressRing key={i} {...stat} inView={inView} />
                    ))}
                </div>
            </div>
        </section>
    );
}
