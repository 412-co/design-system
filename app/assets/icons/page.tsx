"use client";

import { useState, useMemo } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import * as LucideIcons from "lucide-react";
import * as HeroiconsOutline from "@heroicons/react/24/outline";
import * as HeroiconsSolid from "@heroicons/react/24/solid";
import { Copy, Check } from "lucide-react";

type IconLibrary = "lucide" | "heroicons-outline" | "heroicons-solid";

export default function IconsPage() {
  const [selectedLibrary, setSelectedLibrary] =
    useState<IconLibrary>("lucide");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);

  // Get Lucide icons
  const lucideIcons = useMemo(() => {
    return Object.keys(LucideIcons)
      .filter((key) => key !== "createLucideIcon" && key !== "default")
      .map((key) => ({
        name: key,
        component: (LucideIcons as any)[key],
      }))
      .filter((icon) =>
        icon.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 100); // Limit to 100 for performance
  }, [searchQuery]);

  // Get Heroicons
  const heroiconsOutline = useMemo(() => {
    return Object.keys(HeroiconsOutline)
      .filter((key) => key !== "default")
      .map((key) => ({
        name: key,
        component: (HeroiconsOutline as any)[key],
      }))
      .filter((icon) =>
        icon.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 100);
  }, [searchQuery]);

  const heroiconsSolid = useMemo(() => {
    return Object.keys(HeroiconsSolid)
      .filter((key) => key !== "default")
      .map((key) => ({
        name: key,
        component: (HeroiconsSolid as any)[key],
      }))
      .filter((icon) =>
        icon.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 100);
  }, [searchQuery]);

  const currentIcons =
    selectedLibrary === "lucide"
      ? lucideIcons
      : selectedLibrary === "heroicons-outline"
      ? heroiconsOutline
      : heroiconsSolid;

  const copyToClipboard = (iconName: string, library: IconLibrary) => {
    let code = "";
    if (library === "lucide") {
      code = `import { ${iconName} } from "lucide-react";\n\n<${iconName} className="w-6 h-6" />`;
    } else if (library === "heroicons-outline") {
      code = `import { ${iconName} } from "@heroicons/react/24/outline";\n\n<${iconName} className="w-6 h-6" />`;
    } else {
      code = `import { ${iconName} } from "@heroicons/react/24/solid";\n\n<${iconName} className="w-6 h-6" />`;
    }

    navigator.clipboard.writeText(code);
    setCopiedIcon(`${library}-${iconName}`);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  return (
    <>
      <Navigation />
      <section className="bg-black py-20 lg:py-40 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-4 text-center">
            Icon Library
          </h1>
          <p className="text-xl text-secondary text-center mb-12 max-w-2xl mx-auto">
            Browse and copy icons from Lucide React and Heroicons
          </p>

          {/* Library Selector */}
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <button
              onClick={() => setSelectedLibrary("lucide")}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                selectedLibrary === "lucide"
                  ? "bg-accent text-white"
                  : "bg-surface border border-subtle text-secondary hover:text-white"
              }`}
            >
              Lucide React
            </button>
            <button
              onClick={() => setSelectedLibrary("heroicons-outline")}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                selectedLibrary === "heroicons-outline"
                  ? "bg-accent text-white"
                  : "bg-surface border border-subtle text-secondary hover:text-white"
              }`}
            >
              Heroicons Outline
            </button>
            <button
              onClick={() => setSelectedLibrary("heroicons-solid")}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                selectedLibrary === "heroicons-solid"
                  ? "bg-accent text-white"
                  : "bg-surface border border-subtle text-secondary hover:text-white"
              }`}
            >
              Heroicons Solid
            </button>
          </div>

          {/* Search */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Search icons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full max-w-md mx-auto block px-4 py-3 bg-surface border border-subtle rounded-lg text-white placeholder-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          {/* Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {currentIcons.map((icon) => {
              const IconComponent = icon.component;
              const iconKey = `${selectedLibrary}-${icon.name}`;
              const isCopied = copiedIcon === iconKey;

              return (
                <div
                  key={icon.name}
                  className="bg-surface rounded-xl p-6 border border-subtle hover:border-accent transition-all duration-200 group cursor-pointer"
                  onClick={() => copyToClipboard(icon.name, selectedLibrary)}
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center text-white group-hover:text-accent transition-colors">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <div className="text-xs text-secondary text-center font-medium">
                      {icon.name}
                    </div>
                    <button
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-accent flex items-center gap-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(icon.name, selectedLibrary);
                      }}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {currentIcons.length === 0 && (
            <div className="text-center py-12">
              <p className="text-secondary">No icons found matching your search.</p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}

