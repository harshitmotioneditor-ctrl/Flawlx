
import { ShopHero } from '@/components/sections/shop/ShopHero';
import { ShopToolbar } from '@/components/sections/shop/ShopToolbar';
import { ProductGrid } from '@/components/sections/shop/ProductGrid';

export default function ShopPage() {
    return (
        <main className="flex min-h-screen flex-col font-sans bg-white pb-24">
            <ShopHero />

            <div className="container mx-auto px-4">
                <ShopToolbar count={4} />

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar (Optional - checking if it exists in old site. Grep showed cart widget but maybe not sidebar filter. Will render grid full width for now unless requested) */}
                    <div className="w-full">
                        <ProductGrid />
                    </div>
                </div>

                {/* Pagination (Static for now) */}
                <div className="mt-16 flex justify-center gap-2">
                    <span className="w-10 h-10 flex items-center justify-center border border-black bg-black text-white font-medium cursor-pointer">1</span>
                    <span className="w-10 h-10 flex items-center justify-center border border-neutral-200 hover:border-black text-neutral-600 hover:text-black font-medium transition-colors cursor-pointer">2</span>
                    <span className="w-10 h-10 flex items-center justify-center border border-neutral-200 hover:border-black text-neutral-600 hover:text-black font-medium transition-colors cursor-pointer">→</span>
                </div>
            </div>
        </main>
    );
}
