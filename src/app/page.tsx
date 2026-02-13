import HeroSection from '@/components/landing/HeroSection';
import ProblemSection from '@/components/landing/ProblemSection';
import RevenueSection from '@/components/landing/RevenueSection';
import ArchitectureSection from '@/components/landing/ArchitectureSection';
import MarketSection from '@/components/landing/MarketSection';
import FutureSection from '@/components/landing/FutureSection';
import Navbar from '@/components/shared/Navbar';
import ParticleBackground from '@/components/shared/ParticleBackground';

export default function Home() {
  return (
    <main className="relative">
      <ParticleBackground />
      <Navbar />
      <HeroSection />
      <div id="problem"><ProblemSection /></div>
      <div id="revenue"><RevenueSection /></div>
      <div id="architecture"><ArchitectureSection /></div>
      <div id="market"><MarketSection /></div>
      <FutureSection />
      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
              SF
            </div>
            <span className="font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              SmartFare
            </span>
          </div>
          <p className="text-sm text-gray-500">
            Real-Time Dynamic Pricing Engine for On-Demand Home Services
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Built with Next.js, Framer Motion, Chart.js & Tailwind CSS
          </p>
        </div>
      </footer>
    </main>
  );
}
