import Navbar from "@/components/Navbar";
import Hero from "@/components/portfolio/Hero";
import Projects from "@/components/portfolio/Projects";
import ProcessSection from "@/components/portfolio/ProcessSection";
import PricingSection from "@/components/portfolio/PricingSection";
import TestimonialsSection from "@/components/portfolio/TestimonialsSection";
import CTASection from "@/components/portfolio/CTASection";

export default function Home() {
    return (
        <main className="min-h-screen bg-[#0a0a0a]">
            <Navbar />
            <Hero />
            <Projects />
            <ProcessSection />
            <PricingSection />
            <TestimonialsSection />
            <CTASection />

            <footer className="border-t border-zinc-800 bg-[#0a0a0a] px-6 py-12">
                <div className="mx-auto max-w-7xl text-center">
                    <div className="flex items-center justify-center gap-2">
                        <div className="h-6 w-6 rounded-sm bg-blue-600" />
                        <span className="text-lg font-bold text-white">Kai</span>
                    </div>
                    <p className="mt-4 text-sm text-zinc-500">
                        © {new Date().getFullYear()} Kai. All rights reserved.
                    </p>
                </div>
            </footer>
        </main>
    );
}
