const logoUrl = "/truegether-footer-logo.png";

interface FooterProps {
  onNavigate?: (page: string) => void;
}

function Footer({ onNavigate }: FooterProps) {
  function nav(page: string) {
    return (e: React.MouseEvent) => {
      e.preventDefault();
      onNavigate?.(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  return (
    <footer className="w-full bg-white mt-2 px-4 pt-10 pb-44 lg:mt-12 lg:py-10">
      <div className="mx-auto max-w-[1280px] sm:px-6 lg:px-8">

        {/* Top Section */}
        <div className="flex flex-col items-center justify-between gap-7 pb-8 md:flex-row">

          {/* Logo */}
          <div className="flex items-center shrink-0">
            <a href="/" onClick={nav("listing")} className="cursor-pointer">
              <img src={logoUrl} alt="TrueGether" className="h-14 w-auto object-contain md:h-16" width="224" height="64" loading="lazy" decoding="async" />
            </a>
          </div>

          {/* Nav links */}
          <div className="flex flex-col items-center justify-center gap-5 text-[12px] font-semibold text-gray-700 md:flex-row md:gap-x-8 md:text-sm">
            <a href="/about" onClick={nav("about")}
              className="hover:text-[#04352A] transition-colors">About Us</a>
            <a href="/contact" onClick={nav("contact")}
              className="hover:text-[#04352A] transition-colors">Contact Us</a>
            <a href="/how-it-works" onClick={nav("how-it-works")}
              className="hover:text-[#04352A] transition-colors">How it works</a>
            <a href="https://blog.truegether.com/" target="_blank" rel="noopener noreferrer"
              className="hover:text-[#04352A] transition-colors">Blog</a>
            <a href="https://www.truegether.com/categories.html" target="_blank" rel="noopener noreferrer"
              className="hover:text-[#04352A] transition-colors">All Categories</a>
          </div>

          {/* Find Us + Social Icons */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Find Us</span>
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a href="http://www.facebook.com/pages/TrueGether/438931359487195" target="_blank" rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-90 transition-opacity"
                aria-label="TrueGether on Facebook">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-3 7h-1.924c-.615 0-.8.4-.8.8v1.2h2.724l-.362 3h-2.362v8h-3v-8h-2v-3h2v-2.084c0-2.24 1.36-3.416 3.416-3.416.984 0 1.832.072 2.076.104v2.416z"/>
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://www.linkedin.com/company/truegether/" target="_blank" rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded bg-[#0A66C2] text-white hover:opacity-90 transition-opacity"
                aria-label="TrueGether on LinkedIn">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="https://twitter.com/TrueGether_" target="_blank" rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white hover:opacity-80 transition-opacity"
                aria-label="TrueGether on X (Twitter)">
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Separator */}
        <hr className="border-gray-200" />

        {/* Resources Section */}
        <div className="py-5 text-center">
          <h4 className="mb-3 text-xs font-bold text-gray-900 uppercase tracking-wide">Resources</h4>
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-0 gap-y-1 text-[11px] font-medium text-gray-500">
            <a href="https://www.truegether.com/sell.html" target="_blank" rel="noopener noreferrer"
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Sell on TrueGether</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/bestebayalternative.html" target="_blank" rel="noopener noreferrer"
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Best eBay Alternative</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/bestshopifyalternative.html" target="_blank" rel="noopener noreferrer"
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Best Shopify Alternative</a>
            <span className="text-gray-300">|</span>
            <a href="/pricing" onClick={nav("pricing")}
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Pricing</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/returnpolicy.html" target="_blank" rel="noopener noreferrer"
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Returns and Refunds</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/termsandconditions.html" target="_blank" rel="noopener noreferrer"
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Terms and Conditions</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/buyerprotection.html" target="_blank" rel="noopener noreferrer"
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Payment Information and Buyer Protection</a>
            <span className="text-gray-300">|</span>
            <a href="/contact" onClick={nav("contact")}
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Contact Information</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/handlingtimestatic.html" target="_blank" rel="noopener noreferrer"
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Shipping Policy</a>
            <span className="text-gray-300">|</span>
            <a href="https://www.truegether.com/privacypolicy.html" target="_blank" rel="noopener noreferrer"
              className="px-1.5 hover:text-[#04352A] hover:underline transition-colors">Privacy Policy</a>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="py-4 text-center border-t border-gray-100">
          <h4 className="mb-3 text-xs font-bold text-gray-900 uppercase tracking-wide">Payment Methods</h4>
          <div className="flex justify-center items-center gap-3">
            {/* PayPal */}
            <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm">
              <svg className="h-4 w-4 text-[#003087] fill-current" viewBox="0 0 24 24">
                <path d="M20.01 6.81C20.01 3.05 17.5 1 13.06 1H5.72c-.44 0-.81.33-.87.77L1.6 22.09c-.07.47.29.91.76.91h4.94c.39 0 .73-.28.79-.67l1.37-8.7c.06-.39.4-.67.79-.67h1.4c3.82 0 6.8-1.55 7.68-6 .22-1.07.33-2.1.33-3.15z"/>
              </svg>
            </div>
            {/* Stripe */}
            <div className="flex h-8 w-8 cursor-pointer select-none items-center justify-center rounded-full bg-[#635BFF] text-sm font-black italic text-white shadow-sm">
              S
            </div>
            {/* Amazon Pay */}
            <div className="flex h-8 w-8 cursor-pointer select-none items-center justify-center rounded-full bg-[#232F3E] text-[10px] font-extrabold text-[#FF9900] shadow-sm">
              pay
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-4 text-center text-xs text-gray-400 font-medium">
          © 2026 PixalSoft. All Rights Reserved
        </div>

      </div>
    </footer>
  );
}

export default Footer;
