import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export function Navigation() {
  return (
    <nav className="bg-black border-b border-subtle sticky top-0 z-50 backdrop-blur-sm bg-black/95">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-white">
              412
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            <Link
              href="/components"
              className="text-secondary hover:text-white transition-colors font-medium"
            >
              Components
            </Link>
            <Link
              href="/colors"
              className="text-secondary hover:text-white transition-colors font-medium"
            >
              Colors
            </Link>
            <Link
              href="/typography"
              className="text-secondary hover:text-white transition-colors font-medium"
            >
              Typography
            </Link>
            <Link
              href="/layouts"
              className="text-secondary hover:text-white transition-colors font-medium"
            >
              Layouts
            </Link>
            <Link
              href="/assets"
              className="text-secondary hover:text-white transition-colors font-medium"
            >
              Assets
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="#login"
              className="text-secondary hover:text-white font-medium"
            >
              Login
            </Link>
            <Button className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition-all duration-200">
              Register
            </Button>
          </div>

          <button className="lg:hidden p-2 text-secondary">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}

