import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, LayoutDashboard, Settings, User, Sparkles } from "lucide-react";

export default function LayoutsPage() {
  const layouts = [
    {
      title: "Dashboard",
      description: "Admin dashboard with stats, activity feed, and progress tracking",
      href: "/layouts/dashboard",
      icon: LayoutDashboard,
      features: ["Stats Grid", "Activity Feed", "Progress Bars", "Data Cards"],
    },
    {
      title: "Settings",
      description: "Settings page with tabs, forms, inputs, and toggles",
      href: "/layouts/settings",
      icon: Settings,
      features: ["Tabs", "Forms", "Inputs", "Switches"],
    },
    {
      title: "Profile",
      description: "User profile page with avatar, tabs, and stats",
      href: "/layouts/profile",
      icon: User,
      features: ["Avatar", "Tabs", "Badges", "Cards"],
    },
    {
      title: "Landing",
      description: "Marketing landing page with hero, features, and testimonials",
      href: "/layouts/landing",
      icon: Sparkles,
      features: ["Hero Section", "Carousel", "Testimonials", "CTA"],
    },
  ];

  return (
    <>
      <Navigation />
      <section className="bg-black py-20 lg:py-40 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Layout Examples
          </h1>
          <p className="text-xl lg:text-2xl text-secondary max-w-3xl mx-auto leading-relaxed">
            Sample pages demonstrating real-world component usage and layout patterns
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-40 px-6 lg:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {layouts.map((layout) => {
              const Icon = layout.icon;
              return (
                <Link key={layout.title} href={layout.href}>
                  <Card className="bg-surface rounded-2xl border border-subtle shadow-dark-soft hover:shadow-dark-medium transition-all duration-300 group h-full">
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                          <Icon className="h-6 w-6 text-accent" />
                        </div>
                        <CardTitle className="text-white text-2xl group-hover:text-accent transition-colors">
                          {layout.title}
                        </CardTitle>
                      </div>
                      <CardDescription className="text-secondary leading-relaxed">
                        {layout.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {layout.features.map((feature) => (
                          <span
                            key={feature}
                            className="text-xs px-2 py-1 rounded-lg bg-white/10 text-secondary border border-subtle"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center text-accent group-hover:gap-2 transition-all">
                        <span className="text-sm font-medium">View Layout</span>
                        <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

