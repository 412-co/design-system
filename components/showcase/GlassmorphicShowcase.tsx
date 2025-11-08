"use client";

export function GlassmorphicShowcase() {
  return (
    <div className="mb-16">
      <h3 className="text-3xl font-semibold text-white mb-4">
        Liquid Glass Cards (Apple-Style Glassmorphism)
      </h3>
      <p className="text-secondary mb-8 max-w-2xl">
        Frosted glass effect with blurred background showing through. Works best
        over colored backgrounds, gradients, or images.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Example 1: Gradient Background */}
        <div className="relative bg-gradient-to-br from-accent/30 via-accent/10 to-black p-8 rounded-2xl overflow-hidden min-h-[300px]">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50"></div>
          <div className="relative z-10 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-dark-soft p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold text-xl mb-6">
              1
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">
              Gradient Background
            </h3>
            <p className="text-secondary leading-relaxed">
              The gradient background shows through the frosted glass card,
              creating a beautiful depth effect.
            </p>
          </div>
        </div>

        {/* Example 2: Solid Color Background */}
        <div className="relative bg-accent/20 p-8 rounded-2xl overflow-hidden min-h-[300px]">
          <div className="absolute inset-0 bg-accent/10"></div>
          <div className="relative z-10 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-dark-soft p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold text-xl mb-6">
              2
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">
              Solid Color
            </h3>
            <p className="text-secondary leading-relaxed">
              Works beautifully over solid colored backgrounds. The color shows
              through the glass effect.
            </p>
          </div>
        </div>

        {/* Example 3: Pattern Background */}
        <div className="relative bg-dark p-8 rounded-2xl overflow-hidden min-h-[300px]">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          ></div>
          <div className="relative z-10 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-dark-soft p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold text-xl mb-6">
              3
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">
              Pattern Background
            </h3>
            <p className="text-secondary leading-relaxed">
              Patterns and textures show through the glass, creating interesting
              visual depth.
            </p>
          </div>
        </div>
      </div>

      {/* Code Example */}
      <div className="bg-surface p-8 rounded-2xl border border-subtle">
        <h4 className="text-lg font-semibold text-white mb-4">Implementation</h4>
        <div className="bg-dark rounded-xl p-4 overflow-x-auto border border-subtle">
          <pre className="text-xs text-secondary font-mono">
            <code>{`// Container with background
<div className="relative bg-gradient-to-br from-accent/20 to-black p-8 rounded-2xl overflow-hidden">
  // Background shows through
  <div className="absolute inset-0 bg-accent/10"></div>
  
  // Liquid glass card
  <div className="relative z-10 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
    // Card content
  </div>
</div>`}</code>
          </pre>
        </div>
        <div className="mt-4 text-sm text-secondary">
          <p className="mb-2">
            <strong className="text-white">Key Classes:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>
              <code className="text-accent">bg-white/5</code> - Semi-transparent
              background
            </li>
            <li>
              <code className="text-accent">backdrop-blur-xl</code> - 24px blur
              for frosted effect
            </li>
            <li>
              <code className="text-accent">border-white/10</code> - Subtle
              border
            </li>
            <li>
              <code className="text-accent">hover:bg-white/10</code> - More
              visible on hover
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

