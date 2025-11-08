"use client";

export function TypographyScale() {
  return (
    <div className="py-20 lg:py-40 px-6 lg:px-10 bg-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-4 text-center">
          Typography
        </h2>
        <p className="text-xl text-secondary text-center mb-12 max-w-2xl mx-auto">
          Refined type scale optimized for dark backgrounds
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Type Scale */}
          <div className="bg-surface p-10 rounded-2xl border border-subtle shadow-dark-soft">
            <h3 className="text-2xl font-semibold text-white mb-8">
              Type Scale
            </h3>

            <div className="space-y-8">
              <div>
                <h1 className="text-6xl lg:text-7xl font-bold text-white leading-tight mb-2">
                  Heading 1 (64px)
                </h1>
                <code className="text-xs text-secondary">
                  text-6xl lg:text-7xl font-bold text-white
                </code>
              </div>

              <div>
                <h2 className="text-5xl font-bold text-white mb-2">
                  Heading 2 (48px)
                </h2>
                <code className="text-xs text-secondary">
                  text-5xl font-bold text-white
                </code>
              </div>

              <div>
                <h3 className="text-3xl font-semibold text-white mb-2">
                  Heading 3 (32px)
                </h3>
                <code className="text-xs text-secondary">
                  text-3xl font-semibold text-white
                </code>
              </div>

              <div>
                <h4 className="text-2xl font-semibold text-white mb-2">
                  Heading 4 (24px)
                </h4>
                <code className="text-xs text-secondary">
                  text-2xl font-semibold text-white
                </code>
              </div>

              <div>
                <p className="text-lg text-secondary leading-relaxed mb-2">
                  Body Large (20px) - This is large body text with improved line
                  height for better readability.
                </p>
                <code className="text-xs text-secondary">
                  text-lg text-secondary leading-relaxed
                </code>
              </div>

              <div>
                <p className="text-base text-secondary leading-relaxed mb-2">
                  Body Regular (16px) - This is the standard body text with 1.7
                  line height for optimal readability in long-form content.
                </p>
                <code className="text-xs text-secondary">
                  text-base text-secondary leading-relaxed
                </code>
              </div>

              <div>
                <p className="text-sm text-muted mb-2">Body Small (14px)</p>
                <code className="text-xs text-secondary">
                  text-sm text-muted
                </code>
              </div>
            </div>
          </div>

          {/* Metrics / Numbers */}
          <div className="bg-surface p-10 rounded-2xl border border-subtle shadow-dark-soft">
            <h3 className="text-2xl font-semibold text-white mb-8">
              Metrics & Numbers
            </h3>

            <div className="space-y-10">
              <div>
                <div className="text-sm font-medium text-secondary uppercase tracking-wider mb-3">
                  Large Metric
                </div>
                <div className="text-6xl font-bold text-white mb-2">
                  $68,000
                </div>
                <code className="text-xs text-secondary">
                  text-6xl font-bold text-white
                </code>
              </div>

              <div>
                <div className="text-sm font-medium text-secondary uppercase tracking-wider mb-3">
                  Medium Metric
                </div>
                <div className="text-5xl font-semibold text-white mb-2">
                  $109,000
                </div>
                <code className="text-xs text-secondary">
                  text-5xl font-semibold text-white
                </code>
              </div>

              <div>
                <div className="text-sm font-medium text-secondary uppercase tracking-wider mb-3">
                  Small Metric with Percentage
                </div>
                <div className="text-3xl font-medium text-secondary mb-2">
                  62% <span className="text-xl">automation</span>
                </div>
                <code className="text-xs text-secondary">
                  text-3xl font-medium text-secondary
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

