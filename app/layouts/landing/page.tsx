"use client";

import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ArrowRight, Check, Star } from "lucide-react";

export default function LandingPage() {
  const features = [
    { title: "Dark Mode First", description: "Designed for dark backgrounds with minimal color usage" },
    { title: "Component Library", description: "Comprehensive set of ShadCN UI components" },
    { title: "Responsive Design", description: "Works seamlessly across all devices" },
    { title: "Type Safe", description: "Built with TypeScript for type safety" },
  ];

  const testimonials = [
    { name: "Sarah Smith", role: "Product Designer", content: "The design system has transformed how we build interfaces." },
    { name: "John Doe", role: "Frontend Developer", content: "Clean, consistent, and easy to use components." },
    { name: "Jane Wilson", role: "UI Designer", content: "The dark mode-first approach is exactly what we needed." },
  ];

  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-black py-20 lg:py-40 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <Badge className="bg-accent text-white mb-6">New Release</Badge>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Build Beautiful Interfaces
            </h1>
            <p className="text-xl lg:text-2xl text-secondary max-w-3xl mx-auto leading-relaxed mb-10">
              A comprehensive design system for building modern, dark mode-first
              applications with minimal color usage.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button className="h-14 px-8 lg:px-12 bg-accent hover:bg-accent-hover text-white font-semibold text-lg rounded-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-dark-medium hover:shadow-dark-large">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                className="h-14 px-8 lg:px-12 bg-transparent border-2 border-white/20 text-white font-semibold text-lg rounded-lg hover:border-white/40 hover:bg-white/5 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                View Documentation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-40 px-6 lg:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Features</h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              Everything you need to build modern interfaces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-surface border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
                    <Check className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-secondary leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="py-20 lg:py-40 px-6 lg:px-10 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Showcase</h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              See the design system in action
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3, 4, 5].map((index) => (
                  <CarouselItem key={index}>
                    <div className="p-1">
                      <Card className="bg-surface border-subtle">
                        <AspectRatio ratio={16 / 9} className="bg-dark rounded-t-lg overflow-hidden">
                          <div className="flex items-center justify-center h-full text-secondary">
                            <div className="text-center">
                              <div className="text-4xl font-bold text-white mb-2">
                                Feature {index}
                              </div>
                              <p className="text-secondary">Carousel Item {index}</p>
                            </div>
                          </div>
                        </AspectRatio>
                        <CardContent className="p-6">
                          <CardTitle className="text-white mb-2">
                            Feature Title {index}
                          </CardTitle>
                          <CardDescription className="text-secondary">
                            Description of feature {index} with details about its
                            implementation and usage.
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="bg-surface border-subtle text-white hover:bg-white/10" />
              <CarouselNext className="bg-surface border-subtle text-white hover:bg-white/10" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-40 px-6 lg:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">What People Say</h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              Testimonials from our users
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-surface border-subtle shadow-dark-soft">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <CardDescription className="text-secondary leading-relaxed italic">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-secondary">{testimonial.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-40 px-6 lg:px-10 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-secondary mb-10 leading-relaxed">
            Start building beautiful interfaces with our design system today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="h-14 px-8 lg:px-12 bg-accent hover:bg-accent-hover text-white font-semibold text-lg rounded-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-dark-medium hover:shadow-dark-large">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className="h-14 px-8 lg:px-12 bg-transparent border-2 border-white/20 text-white font-semibold text-lg rounded-lg hover:border-white/40 hover:bg-white/5 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

