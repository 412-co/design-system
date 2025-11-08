import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default function AssetsPage() {
  return (
    <>
      <Navigation />
      <section className="bg-black py-20 lg:py-40 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Asset Library
          </h1>
          <p className="text-xl lg:text-2xl text-secondary max-w-3xl mx-auto leading-relaxed">
            Logos, images, and icons for building the 412 interface
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-40 px-6 lg:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              href="/assets/logos"
              className="bg-surface rounded-2xl p-10 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
            >
              <h2 className="text-3xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
                Logos
              </h2>
              <p className="text-secondary leading-relaxed">
                Company and product logos in various formats
              </p>
            </Link>

            <Link
              href="/assets/images"
              className="bg-surface rounded-2xl p-10 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
            >
              <h2 className="text-3xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
                Images
              </h2>
              <p className="text-secondary leading-relaxed">
                Default and placeholder images for initial stages
              </p>
            </Link>

            <Link
              href="/assets/icons"
              className="bg-surface rounded-2xl p-10 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
            >
              <h2 className="text-3xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
                Icons
              </h2>
              <p className="text-secondary leading-relaxed">
                Lucide React and Heroicons icon libraries
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

