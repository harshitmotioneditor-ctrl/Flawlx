import { HeroSection } from '@/components/sections/home/HeroSection';
import { HydrogelBanner } from '@/components/sections/home/HydrogelBanner';
import { WakeUpSplit } from '@/components/sections/home/WakeUpSplit';
import { DrySkinSplit } from '@/components/sections/home/DrySkinSplit';
import { EmailSignup } from '@/components/sections/home/EmailSignup';
import { ResultsAnimation } from '@/components/sections/home/ResultsAnimation';
import { Bestsellers } from '@/components/sections/home/Bestsellers';
import { Reviews } from '@/components/sections/home/Reviews';
import { QuizCTA } from '@/components/sections/home/QuizCTA';
import { BlogList } from '@/components/sections/home/BlogList';
import { FAQ } from '@/components/sections/home/FAQ';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col font-sans">
      <HeroSection />
      <HydrogelBanner />
      <WakeUpSplit />
      <DrySkinSplit />
      <EmailSignup />
      <ResultsAnimation />
      <Bestsellers />
      <Reviews />
      <QuizCTA />
      <BlogList />
      <FAQ />
    </main>
  );
}
