import { Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { product } from "@/data/listing";

interface HeaderProps {
  onNavigate?: (page: string) => void;
}

function Header({ onNavigate }: HeaderProps) {
  const cartCount = product.cartCount;

  function nav(page: string) {
    return (e: React.MouseEvent) => {
      e.preventDefault();
      onNavigate?.(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  return (
    <header className="hidden w-full md:block">

      {/* Top utility bar */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-end gap-0 py-1.5 text-[11px] text-gray-500">
            <a href="https://www.truegether.com/sell.html" target="_blank" rel="noopener noreferrer"
              className="px-3 hover:text-[#04352A] transition-colors font-medium">Sell</a>
            <span className="text-gray-300">|</span>
            <a href="/contact" onClick={nav("contact")}
              className="px-3 hover:text-[#04352A] transition-colors font-medium">Help &amp; Contact</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/login.html" target="_blank" rel="noopener noreferrer"
              className="px-3 hover:text-[#04352A] transition-colors font-medium">Register</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/secure/myprofile.html" target="_blank" rel="noopener noreferrer"
              className="px-3 hover:text-[#04352A] transition-colors font-medium">Sign In</a>
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-4 px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <a href="/" onClick={nav("listing")} aria-label="TrueGether Home" className="flex shrink-0 items-center">
            <img
              src="/truegether-footer-logo.png"
              alt="TrueGether"
              className="h-10 w-auto object-contain"
              width="160"
              height="40"
              fetchPriority="high"
              decoding="async"
            />
          </a>

          {/* Search bar */}
          <div className="flex flex-1 items-center">
            <div className="relative w-full max-w-2xl">
              <input
                type="text"
                placeholder="Search for anything on TrueGether"
                className="h-10 w-full rounded-full border border-gray-200 bg-gray-50 pl-4 pr-11 text-sm text-gray-700 placeholder:text-gray-400 focus:border-[#10887a] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#10887a]/20 transition-colors"
              />
              <button
                type="button"
                aria-label="Search"
                className="absolute right-0 top-0 flex h-10 w-10 items-center justify-center rounded-full text-gray-400 hover:text-[#04352A] transition-colors"
              >
                <Search size={18} strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Right icons */}
          <nav className="flex items-center gap-1 shrink-0">
            <a
              href="#account"
              aria-label="Account"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#04352A]"
            >
              <UserRound size={22} strokeWidth={1.8} />
            </a>

            <a
              href="#cart"
              aria-label={`Cart with ${cartCount} items`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#04352A]"
            >
              <ShoppingBag size={22} strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#04352A] px-1 text-[9px] font-bold leading-none text-white">
                  {cartCount}
                </span>
              )}
            </a>

            <button
              type="button"
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#04352A]"
            >
              <Menu size={22} strokeWidth={1.8} />
            </button>
          </nav>

        </div>
      </div>

    </header>
  );
}

export default Header;
