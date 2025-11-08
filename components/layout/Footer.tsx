import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black border-t border-subtle py-16 lg:py-20 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div>
            <h4 className="font-semibold mb-4 text-white">PAGES</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/components"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Components
                </Link>
              </li>
              <li>
                <Link
                  href="/colors"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Colors
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">DOCUMENTATION</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/typography"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Typography
                </Link>
              </li>
              <li>
                <Link
                  href="/assets"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Assets
                </Link>
              </li>
              <li>
                <Link
                  href="/layout"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Layout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">RESOURCES</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Register
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-secondary hover:text-white transition-colors"
                >
                  Style Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">CONNECT</h4>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="w-10 h-10 rounded-lg bg-white/10 border border-subtle flex items-center justify-center hover:bg-white/20 transition-colors text-white"
              >
                <span className="text-sm">📧</span>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-lg bg-white/10 border border-subtle flex items-center justify-center hover:bg-white/20 transition-colors text-white"
              >
                <span className="text-sm">🐦</span>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-lg bg-white/10 border border-subtle flex items-center justify-center hover:bg-white/20 transition-colors text-white"
              >
                <span className="text-sm">💼</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-subtle flex flex-col md:flex-row justify-between items-center text-sm text-secondary">
          <p>© 2023 412. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="#"
              className="hover:text-white transition-colors"
            >
              Changelog
            </Link>
            <Link
              href="#"
              className="hover:text-white transition-colors"
            >
              Licence
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

