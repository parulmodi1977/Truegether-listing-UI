import { Menu, Search, User, ShoppingCart } from "lucide-react";
import { product } from "@/data/listing";
import { useScrollDirection } from "@/hooks/useScrollDirection";

interface MobileHeaderProps {
  cartCount?: number;
  onMenuOpen?: () => void;
  onSearchOpen?: () => void;
  onNavigate?: (page: string) => void;
}

function MobileHeader({
  cartCount = product.cartCount,
  onMenuOpen,
  onSearchOpen,
  onNavigate,
}: MobileHeaderProps) {
  const direction = useScrollDirection();
  const isHidden = direction === "down";

  function nav(page: string) {
    return (e: React.MouseEvent) => {
      e.preventDefault();
      onNavigate?.(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white shadow-sm transition-transform duration-300 will-change-transform md:hidden ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Top utility bar — mobile */}
      <div className="flex items-center justify-end gap-0 border-b border-gray-100 bg-gray-50 px-3 py-1 text-[10px] text-gray-500">
        <a href="https://www.truegether.com/sell.html" target="_blank" rel="noopener noreferrer"
          className="px-2 font-medium hover:text-[#04352A]">Sell</a>
        <span className="text-gray-300">|</span>
        <a href="/contact" onClick={nav("contact")}
          className="px-2 font-medium hover:text-[#04352A]">Help</a>
        <span className="text-gray-300">|</span>
        <a href="https://www.truegether.com/secure/myprofile.html" target="_blank" rel="noopener noreferrer"
          className="px-2 font-medium hover:text-[#04352A]">Sign In</a>
      </div>

      {/* Main mobile row */}
      <div className="flex items-center justify-between h-12 px-3">
        <a href="/" onClick={nav("listing")} aria-label="TrueGether Home" className="flex items-center shrink-0">
          <img src="/truegether-footer-logo.png" alt="TrueGether" className="h-8 w-auto object-contain" width="128" height="32" fetchPriority="high" decoding="async" />
        </a>

        {/* Search bar — mobile */}
        <div className="relative mx-3 flex-1">
          <input
            type="text"
            placeholder="Search…"
            className="h-8 w-full rounded-full border border-gray-200 bg-gray-50 pl-3 pr-9 text-xs text-gray-700 placeholder:text-gray-400 focus:border-[#10887a] focus:outline-none focus:ring-1 focus:ring-[#10887a]/20"
          />
          <button type="button" aria-label="Search"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
            <Search size={14} />
          </button>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <a
            href="#account"
            aria-label="Account"
            className="w-8 h-8 flex items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <User size={19} />
          </a>

          <a
            href="#cart"
            aria-label={`Cart with ${cartCount} items`}
            className="relative w-8 h-8 flex items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <ShoppingCart size={19} />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[14px] h-3.5 px-0.5 flex items-center justify-center rounded-full bg-[#04352A] text-[8px] font-bold text-white leading-none">
                {cartCount}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onMenuOpen}
            aria-label="Open menu"
            className="w-8 h-8 flex items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Menu size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default MobileHeader;
