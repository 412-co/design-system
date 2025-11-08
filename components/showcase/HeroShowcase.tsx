"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroShowcase() {
  return (
    <div className="mb-16">
      <h3 className="text-3xl font-semibold text-white mb-4">
        Hero Section with Image Background
      </h3>
      <p className="text-secondary mb-8 max-w-2xl">
        640px high section with mine tunnel background and glassmorphic cards
        showcasing the liquid glass effect over an image.
      </p>

      <section className="relative h-[640px] bg-cover bg-center bg-no-repeat rounded-2xl overflow-hidden shadow-dark-large mb-8">
        <Image
          src="/assets/images/default/Underground Gold Image from Midjourney.png"
          alt="Underground Gold Mine Tunnel"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"></div>

        {/* Content Container */}
        <div className="relative z-10 h-full flex items-center px-6 lg:px-10">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left: Hero Text */}
              <div className="space-y-6">
                <h2 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Quantify Automation ROI with Precision
                </h2>
                <p className="text-xl text-white/90 leading-relaxed max-w-xl">
                  Transform mining processes into defensible automation business
                  cases using Australian government salary data.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button className="h-14 px-8 bg-accent hover:bg-accent-hover text-white font-semibold text-lg rounded-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-dark-medium hover:shadow-dark-large">
                    Get Started
                  </Button>
                  <Button className="h-14 px-8 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-semibold text-lg rounded-lg hover:bg-white/20 hover:border-white/30 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                    Learn More
                  </Button>
                </div>
              </div>

              {/* Right: Glassmorphic Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Card 1 */}
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-dark-soft p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold text-lg mb-4">
                    1
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    Map Your Process
                  </h3>
                  <p className="text-white/80 leading-relaxed text-sm">
                    Build a BPMN-style workflow diagram in minutes using our
                    intuitive interface.
                  </p>
                </div>

                {/* Card 2 */}
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-dark-soft p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold text-lg mb-4">
                    2
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    Calculate ROI
                  </h3>
                  <p className="text-white/80 leading-relaxed text-sm">
                    Calculate precise ROI using real Australian salary data and
                    automation potential.
                  </p>
                </div>

                {/* Card 3 */}
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-dark-soft p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold text-lg mb-4">
                    3
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    Plan Roadmap
                  </h3>
                  <p className="text-white/80 leading-relaxed text-sm">
                    Generate an implementation plan with phased approach and
                    recommendations.
                  </p>
                </div>

                {/* Card 4 */}
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-dark-soft p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold text-lg mb-4">
                    ✓
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    Industry Specific
                  </h3>
                  <p className="text-white/80 leading-relaxed text-sm">
                    Pre-loaded with 50+ mining-specific process tasks based on
                    Australian operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <div className="bg-surface p-8 rounded-2xl border border-subtle">
        <h4 className="text-lg font-semibold text-white mb-4">Implementation</h4>
        <div className="bg-dark rounded-xl p-4 overflow-x-auto border border-subtle">
          <pre className="text-xs text-secondary font-mono">
            <code>{`// 640px high section with background image
<section className="relative h-[640px] bg-cover bg-center rounded-2xl overflow-hidden" 
         style={{backgroundImage: "url('image.png')"}}>
  // Dark overlay for contrast
  <div className="absolute inset-0 bg-black/40"></div>
  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"></div>
  
  // Content with glassmorphic cards
  <div className="relative z-10 h-full flex items-center px-6 lg:px-10">
    <div className="max-w-7xl mx-auto w-full">
      // Hero text and glassmorphic cards
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
        // Card content
      </div>
    </div>
  </div>
</section>`}</code>
          </pre>
        </div>
        <div className="mt-4 text-sm text-secondary">
          <p className="mb-2">
            <strong className="text-white">Key Features:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>
              Image background shows through glassmorphic cards using{" "}
              <code className="text-accent">backdrop-blur-xl</code>
            </li>
            <li>
              Dark overlays (<code className="text-accent">bg-black/40</code>)
              ensure text readability
            </li>
            <li>
              Glassmorphic cards use{" "}
              <code className="text-accent">bg-white/5 backdrop-blur-xl</code>{" "}
              for frosted effect
            </li>
            <li>
              Hover effects enhance interactivity with{" "}
              <code className="text-accent">hover:bg-white/10</code>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

