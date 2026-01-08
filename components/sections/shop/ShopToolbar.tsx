
import { AlignJustify, Grid3X3 } from "lucide-react";

export function ShopToolbar({ count }: { count: number }) {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center py-8 mb-8 border-b border-neutral-100">
            <p className="text-neutral-500 text-sm mb-4 md:mb-0">
                Showing all {count} results
            </p>
            <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-2 text-neutral-400">
                    <Grid3X3 className="w-5 h-5 text-black cursor-pointer" />
                    <AlignJustify className="w-5 h-5 cursor-pointer hover:text-black" />
                </div>
                <select className="bg-transparent text-sm border-none focus:ring-0 cursor-pointer text-neutral-600 font-medium">
                    <option>Default sorting</option>
                    <option>Sort by popularity</option>
                    <option>Sort by average rating</option>
                    <option>Sort by latest</option>
                    <option>Sort by price: low to high</option>
                    <option>Sort by price: high to low</option>
                </select>
            </div>
        </div>
    );
}
