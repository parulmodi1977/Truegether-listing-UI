import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";

const TESTIMONIAL_IDS = [
  "x7rhflGlhVM",
  "pHPdQas-ZQM",
  "8OmabKoynEg",
  "5NkDm_IjBTw",
  "yfOZm0zqygo",
  "ZFamAJMlMDU",
  "wxYdNjumCU4",
  "PG5UT38Xgqs",
];

const HOW_IT_WORKS_VIDEO = "R3_uaG6q2NI";

const poppins = { fontFamily: "'Poppins', sans-serif" } as const;

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.truegether.com/aboutus.html",
    name: "About TrueGether | Free Online Marketplace",
    description: "Learn about TrueGether — a free online marketplace combining social commerce, AI, and zero listing fees to help buyers save and sellers grow.",
    url: "https://www.truegether.com/aboutus.html",
    dateModified: "2026-12-05",
    isPartOf: { "@type": "WebSite", "@id": "https://www.truegether.com/#website", name: "TrueGether", url: "https://www.truegether.com" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.truegether.com/" },
        { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.truegether.com/aboutus.html" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.truegether.com/#organization",
    name: "TrueGether",
    url: "https://www.truegether.com",
    foundingDate: "2012-01",
    logo: "https://www.truegether.com/truegether-footer-logo.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: "98 Paget Ln",
      addressLocality: "Massapequa",
      addressRegion: "NY",
      postalCode: "11758",
      addressCountry: "US",
    },
    sameAs: [
      "https://www.facebook.com/TrueGether",
      "https://www.linkedin.com/company/truegether",
    ],
  },
];

const NAV_LINKS = [
  { label: "Home",                             href: "/",             page: "listing" },
  { label: "How it works",                     href: "/how-it-works", page: "how-it-works" },
  { label: "Sell on TrueGether",               href: "https://www.truegether.com/sellontruegether.html" },
  { label: "About Us",                         href: "/about",        page: "about", current: true },
  { label: "Pricing",                          href: "/pricing",      page: "pricing" },
  { label: "Bulk Upload using Inventory File", href: "https://www.truegether.com/bulkupload.html" },
  { label: "Buyer Protection",                 href: "https://www.truegether.com/buyerprotection.html" },
  { label: "Videos",                           href: "https://www.truegether.com/videos.html" },
  { label: "Contact Us",                       href: "/contact",      page: "contact" },
  { label: "Privacy Policy",                   href: "https://www.truegether.com/privacypolicy.html" },
  { label: "Terms and Conditions",             href: "https://www.truegether.com/termsandconditions.html" },
  { label: "Seller Onboarding Processes",      href: "https://www.truegether.com/selleronboardingprocess.html" },
  { label: "Best eBay Alternative",            href: "https://www.truegether.com/bestebayalternative.html" },
  { label: "Best Shopify Alternative",         href: "https://www.truegether.com/bestshopifyalternative.html" },
  { label: "Return Policy",                    href: "https://www.truegether.com/returnpolicy.html" },
];

const STATS = [
  { value: "2012", label: "Founded" },
  { value: "2M+",  label: "Active Listings" },
  { value: "195",  label: "Countries Reached" },
  { value: "$0",   label: "Listing Fees" },
];

const VALUES = [
  {
    title: "Transparency",
    desc: "No hidden fees, no surprise charges. What you see is what you pay.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="9" stroke="#10887a" strokeWidth="1.6" />
        <path d="M11 7v4l3 2" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Innovation",
    desc: "AI-powered pricing, smart campaigns, and multi-channel reach built in.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2l2.09 6.26H20l-5.45 3.96 2.08 6.26L11 14.52 5.37 18.48l2.08-6.26L2 8.26h6.91L11 2z" stroke="#10887a" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Community",
    desc: "A social marketplace that puts buyers and sellers in direct contact.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="4" stroke="#10887a" strokeWidth="1.6" />
        <path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="17" cy="8" r="3" stroke="#10887a" strokeWidth="1.4" />
        <path d="M14 20c0-2.2 1.8-4 4-4" stroke="#10887a" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Trust",
    desc: "Verified seller ratings, buyer protection, and secure payments on every order.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2l8 3v5c0 4.4-3.4 8.5-8 9.5C3.4 18.5 3 14.4 3 10V5l8-3z" stroke="#10887a" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M7.5 11l2.5 2.5L14.5 9" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

interface AboutUsPageProps {
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

export default function AboutUsPage({ onBack, onNavigate }: AboutUsPageProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useSEO({
    title: "About TrueGether | Free Online Marketplace",
    description: "TrueGether is a free online marketplace founded in 2012, combining AI, social commerce, and zero listing fees to help buyers get the best prices and sellers grow their business globally.",
    keywords: "about truegether, truegether marketplace, free online marketplace, ebay alternative, sell online free, truegether company",
    canonical: "https://www.truegether.com/aboutus.html",
    jsonLd: SCHEMA,
  });

  function handleNavClick(e: React.MouseEvent, link: typeof NAV_LINKS[0]) {
    if ("page" in link && link.page) {
      e.preventDefault();
      if (link.page === "listing") onBack?.();
      else onNavigate?.(link.page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-6 sm:px-10 pt-3 pb-0"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        <ol className="flex items-center gap-1.5 text-[12px] text-gray-500" style={poppins}>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <a href="/" itemProp="item" className="hover:text-[#04352A] transition-colors"
              onClick={(e) => { e.preventDefault(); onBack?.(); }}>
              <span itemProp="name">Home</span>
            </a>
            <meta itemProp="position" content="1" />
          </li>
          <li aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-gray-400">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-gray-900 font-medium" aria-current="page">About Us</span>
            <meta itemProp="position" content="2" />
            <link itemProp="item" href="https://www.truegether.com/aboutus.html" />
          </li>
        </ol>
      </nav>

      {/* Page Body */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6">
        <div className="flex gap-8 items-stretch">

          {/* Left Sidebar Nav */}
          <aside className="hidden lg:block w-[200px] xl:w-[220px] shrink-0" aria-label="Page navigation">
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm h-full">
              <nav aria-label="About page navigation">
                <ul className="py-2">
                  {NAV_LINKS.map((link) => (
                    <li key={link.label}>
                      {"current" in link && link.current ? (
                        <span
                          aria-current="page"
                          className="flex items-center px-4 py-2 text-[13px] font-semibold"
                          style={{ ...poppins, color: "#04352A", background: "#f0f7f5", borderLeft: "3px solid #04352A" }}
                        >
                          {link.label}
                        </span>
                      ) : (
                        <a
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link)}
                          className="flex items-center px-4 py-2 text-[13px] text-gray-600 transition-colors hover:text-[#04352A] hover:bg-gray-50"
                          style={{ ...poppins, borderLeft: "3px solid transparent" }}
                          target={"page" in link && link.page ? undefined : "_blank"}
                          rel={"page" in link && link.page ? undefined : "noopener noreferrer"}
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">

            {/* Heading */}
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 mb-1" style={poppins}>About TrueGether</h1>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl" style={poppins}>
                Founded in 2012, TrueGether is a free online marketplace that combines social commerce, AI, and zero listing fees — helping buyers find the best prices and sellers reach millions of shoppers worldwide.
              </p>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              {STATS.map(({ value, label }, i) => (
                <div key={label} className="flex items-baseline gap-2">
                  <span className="text-xl font-extrabold text-[#10887a]" style={poppins}>{value}</span>
                  <span className="text-[12px] text-gray-500 font-medium" style={poppins}>{label}</span>
                  {i < STATS.length - 1 && <span className="ml-6 text-gray-200 hidden sm:inline">|</span>}
                </div>
              ))}
            </div>

            {/* Mission */}
            <div className="bg-[#10887a] rounded-2xl p-6 sm:p-8">
              <p className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-2" style={poppins}>Our Mission</p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug" style={poppins}>
                A better way to shop — and sell.
              </h2>
              <p className="text-sm text-white/70 mt-3 max-w-xl leading-relaxed" style={poppins}>
                We built TrueGether to level the playing field: a marketplace where buyers get the lowest prices they deserve and sellers keep more of what they earn — with no listing fees, no gatekeeping, and no monthly subscription.
              </p>
            </div>

            {/* Buyers + Sellers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* For Buyers */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f5f3] shrink-0">
                    <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                      <circle cx="11" cy="8" r="4.5" stroke="#10887a" strokeWidth="1.6" />
                      <path d="M3 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h2 className="text-[15px] font-bold text-gray-900" style={poppins}>For Buyers</h2>
                </div>
                <ul className="flex flex-col gap-3">
                  {[
                    "Millions of listings across electronics, fashion, collectibles, home goods, and more.",
                    "AI-powered recommendations surface the best deals for what you're looking for.",
                    "Every purchase is backed by TrueGether Buyer Protection — if something goes wrong, we make it right.",
                    "Pay securely via PayPal, Amazon Payments, Stripe, or major credit cards.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] text-gray-600 leading-relaxed" style={poppins}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
                        <circle cx="7" cy="7" r="7" fill="#e8f5f3" />
                        <path d="M4 7l2 2 4-4" stroke="#10887a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* For Sellers */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f5f3] shrink-0">
                    <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                      <path d="M3 3h16l-1.5 10H4.5L3 3zm0 0L2 1H0M7 17a1 1 0 100 2 1 1 0 000-2zm10 0a1 1 0 100 2 1 1 0 000-2z" stroke="#10887a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h2 className="text-[15px] font-bold text-gray-900" style={poppins}>For Sellers</h2>
                </div>
                <ul className="flex flex-col gap-3">
                  {[
                    "List for free — no listing fees, no monthly subscription, no approval wait.",
                    "AI-driven campaigns automatically publish your products to Google Ads and Bing Ads.",
                    "Sync existing inventory from eBay, Shopify, or Amazon in minutes with Bulk Upload.",
                    "Reach buyers in 195+ countries and grow sales without growing your workload.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] text-gray-600 leading-relaxed" style={poppins}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
                        <circle cx="7" cy="7" r="7" fill="#e8f5f3" />
                        <path d="M4 7l2 2 4-4" stroke="#10887a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STATS.map(({ value, label }) => (
                <div key={label} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col items-center gap-1">
                  <span className="text-2xl font-extrabold text-[#10887a]" style={poppins}>{value}</span>
                  <span className="text-[11px] text-gray-500 font-medium text-center" style={poppins}>{label}</span>
                </div>
              ))}
            </div>

            {/* Values */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-4" style={poppins}>What We Stand For</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {VALUES.map(({ title, desc, icon }) => (
                  <div key={title} className="flex flex-col gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5f3]">
                      {icon}
                    </div>
                    <h3 className="text-[13px] font-bold text-gray-900" style={poppins}>{title}</h3>
                    <p className="text-[12px] text-gray-500 leading-relaxed" style={poppins}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* At a Glance */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-4" style={poppins}>TrueGether at a Glance</h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
                {[
                  { label: "Founded",     value: "January 2012" },
                  { label: "Head Office", value: "98 Paget Ln, Massapequa, NY 11758, US" },
                  { label: "Language",    value: "English" },
                  { label: "Payment Methods", value: "PayPal · Stripe · Amazon Payments · Credit & Debit Cards" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-0.5 py-2 border-b border-gray-100 last:border-0">
                    <dt className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide" style={poppins}>{label}</dt>
                    <dd className="text-[13px] text-gray-700 font-medium" style={poppins}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* How TrueGether Works Video */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-4" style={poppins}>How TrueGether Works</h2>
              <div className="relative w-full rounded-xl overflow-hidden bg-black" style={{ aspectRatio: "16/9" }}>
                <iframe
                  src={`https://www.youtube.com/embed/${HOW_IT_WORKS_VIDEO}?rel=0`}
                  title="How TrueGether Works"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-4" style={poppins}>Our Latest Testimonials</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TESTIMONIAL_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveVideo(id)}
                    className="relative rounded-xl overflow-hidden bg-gray-100 group cursor-pointer"
                    style={{ aspectRatio: "16/9" }}
                    aria-label="Play testimonial video"
                  >
                    <img
                      src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                      alt="Play testimonial video"
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 group-hover:bg-white transition-colors shadow-lg">
                        <svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
                          <path d="M2 1.5l10 6.5-10 6.5V1.5z" fill="#10887a" />
                        </svg>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Video Lightbox */}
            {activeVideo && (
              <div
                className="fixed inset-0 z-[1000] bg-black/70 flex items-center justify-center p-4"
                onClick={() => setActiveVideo(null)}
              >
                <div
                  className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-black shadow-2xl"
                  style={{ aspectRatio: "16/9" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
                    title="Testimonial Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors z-10"
                    aria-label="Close video"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M1 1l10 10M11 1L1 11" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="rounded-2xl bg-[#10887a] p-7 text-center text-white">
              <h2 className="text-lg font-bold mb-1.5" style={poppins}>Ready to get started?</h2>
              <p className="text-sm text-white/70 mb-5 max-w-md mx-auto" style={poppins}>
                Join over 150,000 sellers and millions of buyers — zero fees, no subscription, global reach from day one.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.truegether.com/sell.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full bg-white px-6 text-sm font-bold text-[#10887a] hover:bg-gray-100 transition-colors"
                  style={poppins}
                >
                  Start Selling Free
                </a>
                <a
                  href="https://www.truegether.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                  style={poppins}
                >
                  Browse Products
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
