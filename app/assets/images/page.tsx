"use client";

import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Download } from "lucide-react";

export default function ImagesPage() {
  // List of available images
  const images = [
    {
      name: "Underground Gold",
      path: "/assets/images/default/Underground Gold Image from Midjourney.png",
      description: "Mine tunnel background image",
    },
    {
      name: "Trucks At Dusk",
      path: "/assets/images/default/Trucks_AtDusk.png",
      description: "Trucks at dusk scene",
    },
    {
      name: "50% 640px",
      path: "/assets/images/default/50per640.png",
      description: "640px width placeholder",
    },
    {
      name: "50% 800px",
      path: "/assets/images/default/50per800.png",
      description: "800px width placeholder",
    },
  ];

  return (
    <>
      <Navigation />
      <section className="bg-black py-20 lg:py-40 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-4 text-center">
            Image Library
          </h1>
          <p className="text-xl text-secondary text-center mb-12 max-w-2xl mx-auto">
            Default and placeholder images for initial stages
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image) => (
              <div
                key={image.name}
                className="bg-surface rounded-2xl p-6 border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group"
              >
                <div className="aspect-video bg-dark rounded-xl mb-4 overflow-hidden border border-subtle relative">
                  <Image
                    src={image.path}
                    alt={image.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {image.name}
                </h3>
                <p className="text-sm text-secondary mb-4">
                  {image.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">PNG</span>
                  <a
                    href={image.path}
                    download
                    className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>

          {images.length === 0 && (
            <div className="text-center py-12 bg-surface rounded-2xl border border-subtle">
              <p className="text-secondary">
                No images available. Add images to{" "}
                <code className="text-accent">/public/assets/images/default/</code>
              </p>
            </div>
          )}

          {/* Usage Guidelines */}
          <div className="mt-16 bg-surface rounded-2xl p-8 border border-subtle">
            <h2 className="text-2xl font-semibold text-white mb-6">
              Usage Guidelines
            </h2>
            <div className="space-y-4 text-secondary leading-relaxed">
              <p>
                <strong className="text-white">Optimization:</strong> Use
                Next.js Image component for automatic optimization and lazy
                loading.
              </p>
              <p>
                <strong className="text-white">Formats:</strong> PNG format is
                recommended for images with transparency. Use JPEG for
                photographs when transparency is not needed.
              </p>
              <p>
                <strong className="text-white">Sizing:</strong> Images should be
                optimized for web use. Use appropriate dimensions for the
                intended display size.
              </p>
              <p>
                <strong className="text-white">Placement:</strong> Images work
                best on dark backgrounds. Consider adding dark overlays for
                better text contrast when needed.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

