
import { SkinConcernsHero } from '@/components/sections/skin-concerns/SkinConcernsHero';
import { ConcernGrid } from '@/components/sections/skin-concerns/ConcernGrid';

export default function SkinConcernsPage() {
    return (
        <main className="min-h-screen bg-white">
            <SkinConcernsHero />
            <ConcernGrid />
        </main>
    );
}
