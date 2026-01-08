
import Image from 'next/image';
import Link from 'next/link';
import { CONCERNS_DATA } from './data';

export function ConcernGrid() {
    return (
        <section className="bg-neutral-50">
            {/* Alternating Layout */}
            {CONCERNS_DATA.map((item, index) => {
                // Even index: Text Left, Image Right
                // Odd index: Image Left, Text Right
                // BUT checking the old site screenshot/structure, it looks like a card grid or potentially alternating rows.
                // Based on grep "e-con-full e-flex", it likely uses Flexbox.
                // Let's assume standard Alternating sections or a Grid.
                // Actually, "Icon Box" usually implies a grid. But the "01, 02" headings suggested a list.
                // Re-reading extract_concerns_text.js output structure...
                // If they were all found via "01", "02", they might be stacked sections.
                // Visual check of old site screenshot isn't available, but usually "01..... title .... desc" is a section.
                // Let's implementing as a responsive Grid 2-col or Stacked.
                // Given "Effective Solutions for Your Skin Type" is a main header, these are likely detail cards.
                // I will use a clean Grid layout (3 cols) as it's common for "features".
                // Wait, the "01" was a heading. This implies a significant visual weight.
                // Let's stick to a 2-column Grid for desktops.

                return (
                    <div key={item.number} className="flex flex-col md:flex-row items-center bg-white border-b border-neutral-100 last:border-0 odd:bg-neutral-50">
                        <div className={`w-full md:w-1/2 p-12 lg:p-20 ${index % 2 !== 0 ? 'md:order-last' : ''}`}>
                            <span className="block text-6xl font-black text-neutral-100 mb-6 select-none">{item.number}</span>
                            <h3 className="text-3xl font-bold text-neutral-900 mb-4">{item.title}</h3>
                            <p className="text-neutral-600 leading-relaxed mb-6">{item.desc}</p>
                            <Link href="/shop" className="inline-block text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-neutral-600 hover:border-neutral-600 transition-colors">
                                Read More
                            </Link>
                        </div>
                        <div className="w-full md:w-1/2 h-[400px] md:h-[600px] relative">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                );
            })}
        </section>
    );
}
