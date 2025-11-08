"use client";

export function ColorPalette() {
  const primaryColors = [
    { name: "Black", value: "#000000", bg: "bg-black" },
    { name: "Dark", value: "#0A0A0A", bg: "bg-dark" },
    { name: "Surface", value: "#1A1A1A", bg: "bg-surface" },
  ];

  const textColors = [
    { name: "Primary", value: "#FFFFFF", bg: "bg-white" },
    { name: "Secondary", value: "#A0A0A0", bg: "bg-secondary" },
    { name: "Muted", value: "#6B6B6B", bg: "bg-muted" },
  ];

  const accentColors = [
    { name: "Accent", value: "#FF6B35", bg: "bg-accent" },
    { name: "Accent Hover", value: "#FF8C5A", bg: "bg-accent-hover" },
  ];

  return (
    <div className="py-20 lg:py-40 px-6 lg:px-10 bg-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-4 text-center">
          Color Palette
        </h2>
        <p className="text-xl text-secondary text-center mb-12 max-w-2xl mx-auto">
          Dark mode-first with minimal color usage
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Primary Colors */}
          <div className="bg-surface rounded-2xl p-6 border border-subtle shadow-dark-soft">
            <h3 className="text-lg font-semibold text-white mb-6">Primary</h3>
            <div className="space-y-6">
              {primaryColors.map((color) => (
                <div key={color.name}>
                  <div
                    className={`color-swatch ${color.bg} w-full h-20 rounded-xl mb-2 border border-subtle`}
                  ></div>
                  <div className="text-sm font-semibold mt-2 text-white">
                    {color.name}
                  </div>
                  <div className="text-xs text-secondary">{color.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Text Colors */}
          <div className="bg-surface rounded-2xl p-6 border border-subtle shadow-dark-soft">
            <h3 className="text-lg font-semibold text-white mb-6">Text</h3>
            <div className="space-y-6">
              {textColors.map((color) => (
                <div key={color.name}>
                  <div
                    className={`color-swatch ${color.bg} w-full h-20 rounded-xl mb-2 border border-subtle`}
                  ></div>
                  <div className="text-sm font-semibold mt-2 text-white">
                    {color.name}
                  </div>
                  <div className="text-xs text-secondary">{color.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Accent Color */}
          <div className="bg-surface rounded-2xl p-6 border border-subtle shadow-dark-soft">
            <h3 className="text-lg font-semibold text-white mb-6">Accent</h3>
            <div className="space-y-6">
              {accentColors.map((color) => (
                <div key={color.name}>
                  <div
                    className={`color-swatch ${color.bg} w-full h-20 rounded-xl mb-2 border border-subtle`}
                  ></div>
                  <div className="text-sm font-semibold mt-2 text-white">
                    {color.name}
                  </div>
                  <div className="text-xs text-secondary">{color.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Usage Guide */}
          <div className="bg-surface rounded-2xl p-6 border border-subtle shadow-dark-soft">
            <h3 className="text-lg font-semibold text-white mb-6">
              Usage Guide
            </h3>
            <div className="text-sm text-secondary space-y-4">
              <div>
                <strong className="text-white">Black:</strong> Primary
                background
              </div>
              <div>
                <strong className="text-white">Dark:</strong> Section
                backgrounds
              </div>
              <div>
                <strong className="text-white">Surface:</strong> Card
                backgrounds
              </div>
              <div>
                <strong className="text-accent">Accent:</strong> CTAs only
                (sparingly)
              </div>
              <div>
                <strong className="text-secondary">Secondary:</strong> Body text
              </div>
            </div>
          </div>
        </div>

        {/* Glassmorphism Tokens */}
        <div className="bg-surface p-8 rounded-2xl border border-subtle mt-8">
          <h4 className="text-lg font-semibold text-white mb-4">
            Glassmorphism Tokens
          </h4>
          <div className="space-y-4">
            <div className="bg-dark rounded-xl p-4 border border-subtle">
              <div className="text-sm font-medium text-white mb-2">
                Background Opacity
              </div>
              <div className="space-y-2 text-xs text-secondary">
                <div>
                  <code className="text-accent">bg-white/5</code> - Subtle
                  glass effect
                </div>
                <div>
                  <code className="text-accent">bg-white/10</code> - More
                  visible glass effect
                </div>
                <div>
                  <code className="text-accent">hover:bg-white/10</code> -
                  Enhanced on hover
                </div>
              </div>
            </div>
            <div className="bg-dark rounded-xl p-4 border border-subtle">
              <div className="text-sm font-medium text-white mb-2">
                Backdrop Blur
              </div>
              <div className="space-y-2 text-xs text-secondary">
                <div>
                  <code className="text-accent">backdrop-blur-sm</code> - 4px
                  blur
                </div>
                <div>
                  <code className="text-accent">backdrop-blur-md</code> - 12px
                  blur
                </div>
                <div>
                  <code className="text-accent">backdrop-blur-xl</code> - 24px
                  blur (recommended)
                </div>
              </div>
            </div>
            <div className="bg-dark rounded-xl p-4 border border-subtle">
              <div className="text-sm font-medium text-white mb-2">
                Border Opacity
              </div>
              <div className="space-y-2 text-xs text-secondary">
                <div>
                  <code className="text-accent">border-white/10</code> - Subtle
                  border
                </div>
                <div>
                  <code className="text-accent">hover:border-white/20</code> -
                  Enhanced on hover
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tailwind Config Code */}
        <div className="bg-surface p-8 rounded-2xl border border-subtle mt-8">
          <h4 className="text-sm font-semibold text-white mb-4">
            Tailwind Configuration
          </h4>
          <div className="bg-dark rounded-xl p-4 overflow-x-auto border border-subtle">
            <pre className="text-xs text-secondary font-mono">
              <code>{`// tailwind.config.js
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'black': '#000000',
        'dark': '#0A0A0A',
        'surface': '#1A1A1A',
        'subtle': '#2A2A2A',
        'accent': '#FF6B35',
      },
      boxShadow: {
        'dark-soft': '0 2px 8px rgba(0, 0, 0, 0.3)',
        'dark-medium': '0 4px 16px rgba(0, 0, 0, 0.4)',
        'dark-large': '0 8px 32px rgba(0, 0, 0, 0.5)',
      },
    },
  },
}`}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

