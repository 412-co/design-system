import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navigation />
      
      {/* Hero Introduction */}
      <section className="bg-black py-20 lg:py-40 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Design System Guide V2
          </h1>
          <p className="text-xl lg:text-2xl text-secondary max-w-3xl mx-auto leading-relaxed">
            A comprehensive visual reference for building the 412 interface with
            dark mode-first design
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 lg:py-40 px-6 lg:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-12 text-center">
            Explore the Design System
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link
              href="/colors"
              className="bg-surface rounded-2xl p-8 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
            >
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
                Colors
              </h3>
              <p className="text-secondary leading-relaxed">
                Dark mode-first color palette with minimal color usage
              </p>
            </Link>

            <Link
              href="/typography"
              className="bg-surface rounded-2xl p-8 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
            >
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
                Typography
              </h3>
              <p className="text-secondary leading-relaxed">
                Refined type scale optimized for dark backgrounds
              </p>
            </Link>

            <Link
              href="/components"
              className="bg-surface rounded-2xl p-8 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
            >
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
                Components
              </h3>
              <p className="text-secondary leading-relaxed">
                Modern, polished components with minimal color usage
              </p>
            </Link>

            <Link
              href="/layouts"
              className="bg-surface rounded-2xl p-8 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
            >
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
                Layouts
              </h3>
              <p className="text-secondary leading-relaxed">
                Sample pages showing real-world component usage
              </p>
            </Link>

            <Link
              href="/assets"
              className="bg-surface rounded-2xl p-8 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
            >
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
                Assets
              </h3>
              <p className="text-secondary leading-relaxed">
                Logos, images, and icons library
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
