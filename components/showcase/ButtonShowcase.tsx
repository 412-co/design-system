"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ButtonShowcase() {
  return (
    <div className="mb-16">
      <h3 className="text-3xl font-semibold text-white mb-8">Buttons</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-surface p-8 rounded-2xl border border-subtle">
          <h4 className="text-sm font-semibold text-secondary mb-6">
            Primary CTA
          </h4>
          <Button className="w-full h-14 px-8 lg:px-12 bg-accent hover:bg-accent-hover text-white font-semibold text-lg rounded-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-dark-medium hover:shadow-dark-large flex items-center justify-center gap-2">
            Get Started
          </Button>
          <code className="text-xs text-secondary mt-4 block">
            bg-accent hover:bg-accent-hover rounded-lg
          </code>
        </div>

        <div className="bg-surface p-8 rounded-2xl border border-subtle">
          <h4 className="text-sm font-semibold text-secondary mb-6">
            Secondary Button
          </h4>
          <Button
            variant="outline"
            className="w-full h-14 px-8 lg:px-12 bg-transparent border-2 border-white/20 text-white font-semibold text-lg rounded-lg hover:border-white/40 hover:bg-white/5 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Contact Sales
          </Button>
          <code className="text-xs text-secondary mt-4 block">
            border-2 border-white/20 rounded-lg
          </code>
        </div>

        <div className="bg-surface p-8 rounded-2xl border border-subtle">
          <h4 className="text-sm font-semibold text-secondary mb-6">
            Ghost Link
          </h4>
          <Link
            href="#"
            className="text-secondary hover:text-white font-medium underline-offset-4 hover:underline transition-all duration-200 text-lg inline-flex items-center gap-2"
          >
            View Demo Network
            <ArrowRight className="w-4 h-4" />
          </Link>
          <code className="text-xs text-secondary mt-4 block">
            text-secondary hover:text-white
          </code>
        </div>
      </div>

      {/* Usage Instructions */}
      <div className="bg-surface p-8 rounded-2xl border border-subtle mt-8">
        <h4 className="text-lg font-semibold text-white mb-4">Implementation</h4>
        <div className="bg-dark rounded-xl p-4 overflow-x-auto border border-subtle mb-4">
          <pre className="text-xs text-secondary font-mono">
            <code>{`// Primary CTA Button
<Button className="h-14 px-8 lg:px-12 bg-accent hover:bg-accent-hover text-white font-semibold text-lg rounded-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-dark-medium hover:shadow-dark-large">
  Get Started
</Button>

// Secondary Button
<Button variant="outline" className="h-14 px-8 lg:px-12 bg-transparent border-2 border-white/20 text-white font-semibold text-lg rounded-lg hover:border-white/40 hover:bg-white/5 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
  Contact Sales
</Button>

// Ghost Link
<Link href="#" className="text-secondary hover:text-white font-medium underline-offset-4 hover:underline transition-all duration-200 text-lg inline-flex items-center gap-2">
  View Demo Network
  <ArrowRight className="w-4 h-4" />
</Link>`}</code>
          </pre>
        </div>
        <div className="text-sm text-secondary">
          <p className="mb-2">
            <strong className="text-white">Key Classes:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>
              <code className="text-accent">bg-accent hover:bg-accent-hover</code> - Primary CTA background with hover state
            </li>
            <li>
              <code className="text-accent">border-2 border-white/20</code> - Secondary button border
            </li>
            <li>
              <code className="text-accent">hover:scale-[1.02] active:scale-[0.98]</code> - Subtle scale animation on interaction
            </li>
            <li>
              <code className="text-accent">shadow-dark-medium hover:shadow-dark-large</code> - Depth shadows for primary buttons
            </li>
            <li>
              <code className="text-accent">transition-all duration-200</code> - Smooth transitions for all properties
            </li>
          </ul>
          <div className="mt-4 pt-4 border-t border-subtle">
            <p className="mb-2">
              <strong className="text-white">Usage Guidelines:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Use primary CTA buttons sparingly - only for main actions</li>
              <li>Height: 56px (h-14) for consistency across all buttons</li>
              <li>Padding: 32-48px horizontal (px-8 lg:px-12)</li>
              <li>Always include hover and active states for better UX</li>
              <li>Use ghost links for secondary actions or navigation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

