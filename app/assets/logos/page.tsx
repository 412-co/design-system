"use client";

import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Download } from "lucide-react";

export default function LogosPage() {
  // Placeholder data - replace with actual logo files
  const companyLogos = [
    {
      name: "Company Logo",
      format: "SVG",
      path: "/assets/logos/company/logo.svg",
      description: "Primary company logo",
    },
  ];

  const productLogos = [
    {
      name: "Product Logo",
      format: "SVG",
      path: "/assets/logos/product/logo.svg",
      description: "Primary product logo",
    },
  ];

  return (
    <>
      <Navigation />
      <section className="bg-black py-20 lg:py-40 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-4 text-center">
            Logo Library
          </h1>
          <p className="text-xl text-secondary text-center mb-12 max-w-2xl mx-auto">
            Company and product logos in various formats
          </p>

          {/* Company Logos */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-white mb-8">
              Company Logos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {companyLogos.map((logo) => (
                <div
                  key={logo.name}
                  className="bg-surface rounded-2xl p-8 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300"
                >
                  <div className="aspect-video bg-dark rounded-xl mb-4 flex items-center justify-center border border-subtle">
                    <p className="text-secondary text-sm">Logo Preview</p>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {logo.name}
                  </h3>
                  <p className="text-sm text-secondary mb-4">
                    {logo.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted">Format: {logo.format}</span>
                    <button className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors text-sm">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {companyLogos.length === 0 && (
              <div className="text-center py-12 bg-surface rounded-2xl border border-subtle">
                <p className="text-secondary">
                  No company logos available. Add logos to{" "}
                  <code className="text-accent">/public/assets/logos/company/</code>
                </p>
              </div>
            )}
          </div>

          {/* Product Logos */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-white mb-8">
              Product Logos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productLogos.map((logo) => (
                <div
                  key={logo.name}
                  className="bg-surface rounded-2xl p-8 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300"
                >
                  <div className="aspect-video bg-dark rounded-xl mb-4 flex items-center justify-center border border-subtle">
                    <p className="text-secondary text-sm">Logo Preview</p>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {logo.name}
                  </h3>
                  <p className="text-sm text-secondary mb-4">
                    {logo.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted">Format: {logo.format}</span>
                    <button className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors text-sm">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {productLogos.length === 0 && (
              <div className="text-center py-12 bg-surface rounded-2xl border border-subtle">
                <p className="text-secondary">
                  No product logos available. Add logos to{" "}
                  <code className="text-accent">/public/assets/logos/product/</code>
                </p>
              </div>
            )}
          </div>

          {/* Usage Guidelines */}
          <div className="bg-surface rounded-2xl p-8 border border-subtle">
            <h2 className="text-2xl font-semibold text-white mb-6">
              Usage Guidelines
            </h2>
            <div className="space-y-4 text-secondary leading-relaxed">
              <p>
                <strong className="text-white">Format:</strong> Use SVG format
                for logos when possible for scalability. PNG format is available
                for fallback scenarios.
              </p>
              <p>
                <strong className="text-white">Sizing:</strong> Maintain
                minimum clear space around logos equal to the height of the logo
                mark.
              </p>
              <p>
                <strong className="text-white">Background:</strong> Logos should
                be used on dark backgrounds (black, dark, or surface) for best
                visibility.
              </p>
              <p>
                <strong className="text-white">Color:</strong> Use white or
                light-colored logos on dark backgrounds. Avoid using colored logos
                unless necessary.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

