import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ButtonShowcase } from "@/components/showcase/ButtonShowcase";
import { CardShowcase } from "@/components/showcase/CardShowcase";
import { GlassmorphicShowcase } from "@/components/showcase/GlassmorphicShowcase";
import { HeroShowcase } from "@/components/showcase/HeroShowcase";
import { ComponentsShowcase } from "@/components/showcase/ComponentsShowcase";

export default function ComponentsPage() {
  return (
    <>
      <Navigation />
      <section className="py-20 lg:py-40 px-6 lg:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-4 text-center">
            Components
          </h2>
          <p className="text-xl text-secondary text-center mb-12 max-w-2xl mx-auto">
            Modern, polished components with minimal color usage
          </p>

          <ButtonShowcase />
          <CardShowcase />
          <GlassmorphicShowcase />
          <HeroShowcase />
          <ComponentsShowcase />
        </div>
      </section>
      <Footer />
    </>
  );
}

