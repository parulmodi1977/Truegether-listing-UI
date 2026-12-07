import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { useSEO } from "@/hooks/useSEO";

const poppins = { fontFamily: "'Poppins', sans-serif" } as const;

interface PressPageProps {
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

const NAV_LINKS = [
  { label: "Home",                             href: "/",             page: "listing" },
  { label: "How it works",                     href: "/how-it-works", page: "how-it-works" },
  { label: "Sell on TrueGether",               href: "/sell",         page: "sell" },
  { label: "About Us",                         href: "/about",        page: "about" },
  { label: "Pricing",                          href: "/pricing",      page: "pricing" },
  { label: "Bulk Upload using Inventory File", href: "/learn-more",   page: "learn-more" },
  { label: "Buyer Protection",                 href: "https://www.truegether.com/buyerprotection.html" },
  { label: "Videos",                           href: "https://www.truegether.com/videos.html" },
  { label: "Contact Us",                       href: "/contact",      page: "contact" },
  { label: "Press Coverage",                   href: "/press",        page: "press", current: true },
  { label: "Privacy Policy",                   href: "https://www.truegether.com/privacypolicy.html" },
  { label: "Terms and Conditions",             href: "https://www.truegether.com/termsandconditions.html" },
  { label: "Seller Onboarding Processes",      href: "https://www.truegether.com/selleronboarding.html" },
  { label: "Best eBay Alternative",            href: "https://www.truegether.com/bestebayalternative.html" },
  { label: "Best Shopify Alternative",         href: "https://www.truegether.com/bestshopifyalternative.html" },
];

const PRESS_ITEMS = [
  {
    outlet: "The Huffington Post",
    headline: "10 Useful Tools that Every Entrepreneur Should Have",
    href: "http://www.huffingtonpost.in/entry/10-useful-tools-that-ever_b_12324544",
  },
  {
    outlet: "Lifehack",
    headline: "Have Too Much Stuff? Here's How to Sell It",
    href: "http://www.lifehack.org/481319/have-too-much-stuff-heres-how-to-sell-it",
  },
  {
    outlet: "Lifehack",
    headline: "7 Best Peer to Peer Commerce Sites for Making & Saving Money",
    href: "http://www.lifehack.org/493427/7-best-peer-to-peer-commerce-sites-for-making-saving-money",
  },
  {
    outlet: "Tech.co",
    headline: "Look for the Best Online Marketplaces",
    href: "http://tech.co/secrets-startup-thrive-competition-2017-03",
  },
  {
    outlet: "Entrepreneur",
    headline: "Know What Stresses Out Your Employees",
    href: "https://www.entrepreneur.com/article/285696",
  },
  {
    outlet: "Harvard",
    headline: "Top 4 eBay Alternatives for Buyers and Sellers",
    href: "https://exed.canvas.harvard.edu/eportfolios/931/Home/Top_4_eBay_Alternatives_for_Buyers_and_Sellers",
  },
  {
    outlet: "WN.com",
    headline: "Buy and Sell Smarter Online by Gaining Customer Confidence",
    href: "https://article.wn.com/view/2016/10/19/Buy_and_sell_smarter_online_by_gaining_customer_confidence/",
  },
];

function OutletLogo({ outlet, size = "card" }: { outlet: string; size?: "bar" | "card" | "featured" }) {
  const fs = size === "featured" ? { huff: "17px", hack: "20px", tech: "20px", entr: "19px", harv: "18px", wn: "21px" }
            : size === "card"     ? { huff: "13px", hack: "15px", tech: "15px", entr: "15px", harv: "14px", wn: "16px" }
            :                       { huff: "11px", hack: "13px", tech: "12px", entr: "12px", harv: "12px", wn: "13px" };
  switch (outlet) {
    case "The Huffington Post":
      return (
        <span style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontWeight: 900,
          color: "#000",
          fontSize: fs.huff,
          letterSpacing: "0.5px",
          lineHeight: 1,
          whiteSpace: "nowrap" as const,
        }}>
          THE HUFFINGTON POST
        </span>
      );
    case "Lifehack":
      return (
        <span style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          color: "#3DB54A",
          fontSize: fs.hack,
          lineHeight: 1,
          whiteSpace: "nowrap" as const,
        }}>
          @Lifehack
        </span>
      );
    case "Tech.co":
      return (
        <span style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 800,
          fontSize: fs.tech,
          lineHeight: 1,
          whiteSpace: "nowrap" as const,
          letterSpacing: "0.5px",
        }}>
          <span style={{ color: "#1a1a1a" }}>tech</span><span style={{ color: "#0ea5e9" }}>.co</span>
        </span>
      );
    case "Entrepreneur":
      return (
        <span style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontWeight: 700,
          color: "#2d7a2d",
          fontSize: fs.entr,
          fontStyle: "italic",
          lineHeight: 1,
          whiteSpace: "nowrap" as const,
        }}>
          Entrepreneur
        </span>
      );
    case "Harvard":
      return (
        <span style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontWeight: 700,
          color: "#A51C30",
          fontSize: fs.harv,
          letterSpacing: "2px",
          lineHeight: 1,
          whiteSpace: "nowrap" as const,
        }}>
          HARVARD
        </span>
      );
    case "WN.com":
      return (
        <span style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 800,
          color: "#005fa3",
          fontSize: fs.wn,
          lineHeight: 1,
          whiteSpace: "nowrap" as const,
        }}>
          WN<span style={{ color: "#6b7280", fontWeight: 500 }}>.com</span>
        </span>
      );
    default:
      return <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, color: "#333", fontSize: "14px" }}>{outlet}</span>;
  }
}

export default function PressPage({ onNavigate }: PressPageProps) {
  useSEO({
    title: "Press Coverage | TrueGether in the News",
    description: "TrueGether has been featured in The Huffington Post, Lifehack, Entrepreneur, Harvard, and more. Read what the press is saying about our free marketplace.",
    keywords: "TrueGether press, TrueGether news, TrueGether media coverage, online marketplace press",
    robots: "index, follow",
    canonical: "https://www.truegether.com/press.html",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "TrueGether Press Coverage",
      description: "News articles and media coverage about TrueGether marketplace.",
      url: "https://www.truegether.com/press.html",
      publisher: { "@type": "Organization", name: "TrueGether", url: "https://www.truegether.com" },
    },
  });

  function nav(page: string) {
    return (e: React.MouseEvent) => {
      e.preventDefault();
      onNavigate?.(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/", onClick: nav("listing") },
          { label: "Press Coverage" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6 items-start">

          {/* Sidebar */}
          <aside className="hidden lg:block w-[200px] xl:w-[220px] shrink-0">
            <nav className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm sticky top-20">
              <ul className="space-y-0.5">
                {NAV_LINKS.map(({ label, href, page, current }) => {
                  const isExternal = href.startsWith("http");
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={page && !isExternal ? nav(page) : undefined}
                        style={{
                          ...poppins,
                          ...(current ? { color: "#04352A", background: "#f0f7f5", borderLeft: "3px solid #04352A" } : {}),
                        }}
                        className={`flex items-center px-4 py-2 text-[13px] text-gray-600 transition-colors hover:text-[#04352A] hover:bg-gray-50 rounded-lg ${
                          current ? "font-semibold rounded-l-none" : "font-medium"
                        }`}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0 flex flex-col gap-6">

            {/* Heading */}
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 mb-1" style={poppins}>Press Coverage</h1>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl" style={poppins}>
                TrueGether has been recognized by leading publications for making online selling simpler, fairer, and more accessible.
              </p>
            </div>

            {/* Featured in bar */}
            <div className="px-1 py-4 mb-4">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6" style={poppins}>As featured in</p>
              <div className="flex flex-wrap items-center gap-x-12 gap-y-6">
                {PRESS_ITEMS.filter((item, i, arr) => arr.findIndex(a => a.outlet === item.outlet) === i).map(({ outlet, href }) => (
                  <a
                    key={outlet}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity duration-300"
                    title={`Read article on ${outlet}`}
                  >
                    <OutletLogo outlet={outlet} size="featured" />
                  </a>
                ))}
              </div>
            </div>

            {/* Press cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRESS_ITEMS.map(({ outlet, headline, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all flex flex-col gap-4 min-h-[150px]"
                >
                  {/* Logo + external icon */}
                  <div className="flex items-start justify-between gap-3">
                    <OutletLogo outlet={outlet} size="card" />
                    <svg
                      width="15" height="15" viewBox="0 0 24 24" fill="none"
                      stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      className="group-hover:stroke-[#10887a] transition-colors shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </div>

                  {/* Headline */}
                  <p
                    className="text-[14px] font-bold text-gray-800 leading-snug group-hover:text-[#10887a] transition-colors flex-1"
                    style={poppins}
                  >
                    "{headline}"
                  </p>
                </a>
              ))}
            </div>

            {/* Press contact CTA */}
            <div className="rounded-2xl bg-[#10887a] p-7 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div>
                <h2 className="text-lg font-bold text-white mb-1" style={poppins}>Press & Media Enquiries</h2>
                <p className="text-sm text-white/70 max-w-md" style={poppins}>
                  Interested in covering TrueGether? We'd love to connect with journalists, bloggers, and content creators.
                </p>
              </div>
              <a
                href="/contact"
                onClick={nav("contact")}
                className="shrink-0 inline-flex h-11 items-center rounded-full bg-white hover:bg-gray-100 px-7 text-sm font-bold text-[#10887a] transition-colors"
                style={poppins}
              >
                Contact Us →
              </a>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}
