"use client";

import { Check } from "lucide-react";

export function CardShowcase() {
  return (
    <div className="mb-16">
      <h3 className="text-3xl font-semibold text-white mb-8">
        Process Stage Cards
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Stage 1 Card */}
        <div className="bg-surface rounded-2xl border border-subtle shadow-dark-soft p-10 space-y-6 hover:shadow-dark-medium transition-all duration-300 group">
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-subtle flex items-center justify-center text-white font-bold text-xl shadow-dark-soft">
            1
          </div>

          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
            🗺️
          </div>

          <div className="space-y-4">
            <h3 className="text-3xl font-semibold text-white">
              Map Your Process
            </h3>
            <p className="text-base text-secondary leading-relaxed">
              Build a BPMN-style workflow diagram in minutes using our intuitive
              drag-and-drop interface.
            </p>
          </div>

          <div className="flex items-center gap-2 text-secondary pt-6 border-t border-subtle">
            <span>⏱️</span>
            <span className="text-sm font-medium">10-15 min</span>
          </div>
        </div>

        {/* Stage 2 Card */}
        <div className="bg-surface rounded-2xl border border-subtle shadow-dark-soft p-10 space-y-6 hover:shadow-dark-medium transition-all duration-300 group">
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-subtle flex items-center justify-center text-white font-bold text-xl shadow-dark-soft">
            2
          </div>

          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
            💰
          </div>

          <div className="space-y-4">
            <h3 className="text-3xl font-semibold text-white">
              Quantify Savings
            </h3>
            <p className="text-base text-secondary leading-relaxed">
              Calculate precise ROI using real Australian salary data and
              automation potential percentages.
            </p>
          </div>

          <div className="flex items-center gap-2 text-secondary pt-6 border-t border-subtle">
            <span>⏱️</span>
            <span className="text-sm font-medium">5-10 min</span>
          </div>
        </div>

        {/* Stage 3 Card */}
        <div className="bg-surface rounded-2xl border border-subtle shadow-dark-soft p-10 space-y-6 hover:shadow-dark-medium transition-all duration-300 group">
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-subtle flex items-center justify-center text-white font-bold text-xl shadow-dark-soft">
            3
          </div>

          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
            🎯
          </div>

          <div className="space-y-4">
            <h3 className="text-3xl font-semibold text-white">
              Plan Your Roadmap
            </h3>
            <p className="text-base text-secondary leading-relaxed">
              Generate an implementation plan with phased approach and
              technology recommendations.
            </p>
          </div>

          <div className="flex items-center gap-2 text-secondary pt-6 border-t border-subtle">
            <span>⏱️</span>
            <span className="text-sm font-medium">5 min</span>
          </div>
        </div>
      </div>

      {/* Benefit Cards */}
      <div className="mt-16">
        <h3 className="text-3xl font-semibold text-white mb-8">
          Benefit Cards
        </h3>

        <div className="max-w-4xl space-y-6">
          <div className="flex items-start gap-6 p-6 bg-surface rounded-xl border border-subtle hover:shadow-dark-soft transition-all duration-300">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-subtle flex items-center justify-center">
              <Check className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-2 flex-1">
              <h4 className="text-2xl font-semibold text-white">
                Industry-Specific Task Library
              </h4>
              <p className="text-base text-secondary leading-relaxed">
                Pre-loaded with 50+ mining-specific process tasks based on
                Australian operations
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6 p-6 bg-surface rounded-xl border border-subtle hover:shadow-dark-soft transition-all duration-300">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-subtle flex items-center justify-center">
              <Check className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-2 flex-1">
              <h4 className="text-2xl font-semibold text-white">
                Defensible ROI Calculations
              </h4>
              <p className="text-base text-secondary leading-relaxed">
                Government-sourced salary data ensures your business case stands
                up to scrutiny
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6 p-6 bg-surface rounded-xl border border-subtle hover:shadow-dark-soft transition-all duration-300">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-subtle flex items-center justify-center">
              <Check className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-2 flex-1">
              <h4 className="text-2xl font-semibold text-white">
                Collaborative AI-Assisted Creation
              </h4>
              <p className="text-base text-secondary leading-relaxed">
                Smart suggestions help you build comprehensive process maps
                faster
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Instructions */}
      <div className="bg-surface p-8 rounded-2xl border border-subtle mt-8">
        <h4 className="text-lg font-semibold text-white mb-4">Implementation</h4>
        <div className="bg-dark rounded-xl p-4 overflow-x-auto border border-subtle mb-4">
          <pre className="text-xs text-secondary font-mono">
            <code>{`// Process Stage Card
<div className="bg-surface rounded-2xl border border-subtle shadow-dark-soft p-10 space-y-6 hover:shadow-dark-medium transition-all duration-300 group">
  // Stage Badge
  <div className="w-14 h-14 rounded-2xl bg-white/10 border border-subtle flex items-center justify-center text-white font-bold text-xl shadow-dark-soft">
    1
  </div>
  
  // Icon with hover animation
  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
    🗺️
  </div>
  
  // Content
  <div className="space-y-4">
    <h3 className="text-3xl font-semibold text-white">Map Your Process</h3>
    <p className="text-base text-secondary leading-relaxed">
      Build a BPMN-style workflow diagram in minutes.
    </p>
  </div>
  
  // Footer with border
  <div className="flex items-center gap-2 text-secondary pt-6 border-t border-subtle">
    <span>⏱️</span>
    <span className="text-sm font-medium">10-15 min</span>
  </div>
</div>

// Benefit Card
<div className="flex items-start gap-6 p-6 bg-surface rounded-xl border border-subtle hover:shadow-dark-soft transition-all duration-300">
  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-subtle flex items-center justify-center">
    <Check className="w-6 h-6 text-white" />
  </div>
  <div className="space-y-2 flex-1">
    <h4 className="text-2xl font-semibold text-white">Industry-Specific Task Library</h4>
    <p className="text-base text-secondary leading-relaxed">
      Pre-loaded with 50+ mining-specific process tasks.
    </p>
  </div>
</div>`}</code>
          </pre>
        </div>
        <div className="text-sm text-secondary">
          <p className="mb-2">
            <strong className="text-white">Key Classes:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>
              <code className="text-accent">bg-surface</code> - Card background color (#1A1A1A)
            </li>
            <li>
              <code className="text-accent">border border-subtle</code> - Subtle border (#2A2A2A)
            </li>
            <li>
              <code className="text-accent">rounded-2xl</code> - 16px border radius
            </li>
            <li>
              <code className="text-accent">shadow-dark-soft hover:shadow-dark-medium</code> - Depth shadows with hover enhancement
            </li>
            <li>
              <code className="text-accent">p-10</code> - 40px padding for stage cards
            </li>
            <li>
              <code className="text-accent">group</code> - Enables group hover effects for child elements
            </li>
            <li>
              <code className="text-accent">transition-all duration-300</code> - Smooth transitions for hover effects
            </li>
          </ul>
          <div className="mt-4 pt-4 border-t border-subtle">
            <p className="mb-2">
              <strong className="text-white">Usage Guidelines:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Use rounded-2xl (16px) for all card corners</li>
              <li>Padding: p-10 (40px) for stage cards, p-6 (24px) for benefit cards</li>
              <li>Always include hover states for interactivity</li>
              <li>Use group class for coordinated hover animations</li>
              <li>Border color: border-subtle (#2A2A2A) for consistency</li>
              <li>Shadows: Start with shadow-dark-soft, enhance on hover</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

