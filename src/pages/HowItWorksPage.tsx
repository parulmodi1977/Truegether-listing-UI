import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";

const poppins = { fontFamily: "'Poppins', sans-serif" } as const;

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.truegether.com/howItWorks.html",
    name: "How TrueGether Works | Buy & Sell Online Free",
    description: "Learn how to buy and sell on TrueGether — the free online marketplace. Zero listing fees, buyer protection, and secure payments.",
    url: "https://www.truegether.com/howItWorks.html",
    dateModified: "2026-12-04",
    isPartOf: { "@type": "WebSite", "@id": "https://www.truegether.com/#website", name: "TrueGether", url: "https://www.truegether.com" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.truegether.com/" },
        { "@type": "ListItem", position: 2, name: "How it works", item: "https://www.truegether.com/howItWorks.html" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Buy on TrueGether",
    description: "Buying on TrueGether is simple, secure, and free for buyers. Find products, review sellers, place orders, and track shipments easily.",
    step: [
      { "@type": "HowToStep", position: 1, name: "Find the product", text: "Browse millions of listings or search by keyword, brand, or category. Use filters to narrow by price, condition, and location." },
      { "@type": "HowToStep", position: 2, name: "Review seller feedback", text: "Check the seller's verified rating, response rate, and buyer reviews before purchasing." },
      { "@type": "HowToStep", position: 3, name: "Place your order", text: "Buy at the listed price or make an offer. Pay securely via PayPal, Amazon Payments, or credit card." },
      { "@type": "HowToStep", position: 4, name: "Track your delivery", text: "Receive tracking details by email and follow your package in real time until it arrives." },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is TrueGether really free to use?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. Creating an account, browsing listings, and listing items are all completely free. Sellers can optionally upgrade to a Promoted Listing plan for extra visibility starting at $19/month." },
      },
      {
        "@type": "Question",
        name: "How is TrueGether different from eBay?",
        acceptedAnswer: { "@type": "Answer", text: "TrueGether charges zero listing fees for basic listings and requires no monthly subscription. Our platform syncs with eBay, Shopify, and Amazon for multi-channel reach without the high fees." },
      },
      {
        "@type": "Question",
        name: "How does buyer protection work on TrueGether?",
        acceptedAnswer: { "@type": "Answer", text: "If your item doesn't arrive within the stated delivery window, or arrives significantly not as described, contact us within 30 days. We'll work with the seller to arrange a replacement or full refund." },
      },
    ],
  },
];

const NAV_LINKS = [
  { label: "Home",                             href: "/",          page: "listing" },
  { label: "How it works",                     href: "/how-it-works", page: "how-it-works", current: true },
  { label: "Sell on TrueGether",               href: "https://www.truegether.com/sellontruegether.html" },
  { label: "About Us",                         href: "/about",      page: "about" },
  { label: "Pricing",                          href: "/pricing",   page: "pricing" },
  { label: "Bulk Upload using Inventory File", href: "https://www.truegether.com/bulkupload.html" },
  { label: "Buyer Protection",                 href: "https://www.truegether.com/buyerprotection.html" },
  { label: "Videos",                           href: "https://www.truegether.com/videos.html" },
  { label: "Contact Us",                       href: "/contact",   page: "contact" },
  { label: "Privacy Policy",                   href: "https://www.truegether.com/privacypolicy.html" },
  { label: "Terms and Conditions",             href: "https://www.truegether.com/termsandconditions.html" },
  { label: "Seller Onboarding Processes",      href: "https://www.truegether.com/selleronboardingprocess.html" },
  { label: "Best eBay Alternative",            href: "https://www.truegether.com/bestebayalternative.html" },
  { label: "Best Shopify Alternative",         href: "https://www.truegether.com/bestshopifyalternative.html" },
  { label: "Return Policy",                    href: "https://www.truegether.com/returnpolicy.html" },
];

const STATS = [
  { value: "2M+",   label: "Active Listings" },
  { value: "150K+", label: "Verified Sellers" },
  { value: "$0",    label: "Listing Fees" },
  { value: "195",   label: "Countries Reached" },
];

const BUYER_STEPS = [
  {
    id: 1,
    title: "Find What You're Looking For",
    description: "Browse millions of listings or search by keyword, brand, or category — electronics, collectibles, fashion, tools, home goods, and more. Use price filters, condition selectors, and location search to narrow results instantly.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="#e6f4f1" />
        <rect x="15" y="16" width="22" height="24" rx="3" stroke="#10887a" strokeWidth="1.8" fill="white" />
        <path d="M20 24h12M20 29h8" stroke="#10887a" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="36" cy="18" r="5" fill="#04352A" />
        <path d="M34.5 18l1.2 1.2L38 16.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Review Seller Feedback",
    description: "Every seller on TrueGether has a verified feedback score built from real buyer reviews. Check their star rating, response time, and transaction history. Our transparent rating system ensures you always know who you're buying from.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="#e6f4f1" />
        <circle cx="28" cy="24" r="8" stroke="#10887a" strokeWidth="1.8" fill="white" />
        <path d="M28 32v8M20 42h16" stroke="#10887a" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M28 20l1 2.2 2.4.3-1.7 1.7.4 2.3L28 25.4l-2.1 1.1.4-2.3-1.7-1.7 2.4-.3z" fill="#f5a623" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Place Your Order Securely",
    description: "Buy at the listed price or use our Make an Offer feature to negotiate. Pay securely via PayPal, Amazon Payments (US buyers), or major credit card. Every purchase is backed by TrueGether Buyer Protection — your money is safe.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="#e6f4f1" />
        <rect x="13" y="19" width="26" height="18" rx="3" stroke="#10887a" strokeWidth="1.8" fill="white" />
        <path d="M18 26h20M18 31h12" stroke="#10887a" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="37" cy="35" r="5" fill="#04352A" />
        <path d="M35.5 35l1.2 1.2L39 33.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Track Your Delivery",
    description: "Once the seller ships your order, you'll receive tracking details by email. Follow your package in real time and contact the seller or our support team if anything looks off. If an item doesn't arrive as described, our buyer protection has you covered.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="#e6f4f1" />
        <rect x="12" y="22" width="20" height="14" rx="2" stroke="#10887a" strokeWidth="1.8" fill="white" />
        <path d="M32 26l9 4-9 4V26z" stroke="#10887a" strokeWidth="1.8" strokeLinejoin="round" fill="white" />
        <circle cx="18" cy="38" r="2.5" stroke="#10887a" strokeWidth="1.4" fill="white" />
        <circle cx="30" cy="38" r="2.5" stroke="#10887a" strokeWidth="1.4" fill="white" />
      </svg>
    ),
  },
];

const SELLER_STEPS = [
  {
    id: 1,
    title: "Create Your Free Account",
    description: "Sign up in under 2 minutes with just your email address. No credit card required, no approval wait — your seller account is active instantly and ready to list.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-10 h-10" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="#e6f4f1" />
        <circle cx="28" cy="22" r="7" stroke="#10887a" strokeWidth="1.8" fill="white" />
        <path d="M14 42c0-7.7 6.3-14 14-14s14 6.3 14 14" stroke="#10887a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <circle cx="38" cy="16" r="5" fill="#04352A" />
        <path d="M36 16h4M38 14v4" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "List Your Items",
    description: "Create a listing with photos, description, price, and shipping options in minutes. TrueGether syncs with eBay, Shopify, and Amazon — import your existing inventory for instant multi-channel reach.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-10 h-10" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="#e6f4f1" />
        <rect x="14" y="14" width="28" height="28" rx="4" stroke="#10887a" strokeWidth="1.8" fill="white" />
        <path d="M22 28h12M28 22v12" stroke="#10887a" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Manage Your Orders",
    description: "Get order notifications by email the moment a buyer purchases. Ship with the carrier of your choice, update tracking in one click, and communicate with buyers directly through our messaging system.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-10 h-10" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="#e6f4f1" />
        <rect x="12" y="20" width="20" height="14" rx="2" stroke="#10887a" strokeWidth="1.8" fill="white" />
        <path d="M32 24l10 4-10 4V24z" stroke="#10887a" strokeWidth="1.8" strokeLinejoin="round" fill="white" />
        <circle cx="17" cy="36" r="2.5" stroke="#10887a" strokeWidth="1.4" fill="white" />
        <circle cx="29" cy="36" r="2.5" stroke="#10887a" strokeWidth="1.4" fill="white" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Get Paid Fast",
    description: "Payments go directly to your PayPal or bank account after order confirmation. No monthly fees, no surprise deductions — what you price is what you earn (minus the standard payment processor fee).",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-10 h-10" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="#e6f4f1" />
        <rect x="13" y="19" width="30" height="20" rx="4" stroke="#10887a" strokeWidth="1.8" fill="white" />
        <path d="M13 25h30" stroke="#10887a" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="17" y="29" width="8" height="4" rx="1" fill="#e6f4f1" stroke="#10887a" strokeWidth="1.2" />
        <circle cx="38" cy="36" r="5" fill="#04352A" />
        <path d="M38 33v2l1.5 1.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const BENEFITS = [
  {
    title: "Zero Listing Fees",
    desc: "List as many items as you want for free. No monthly subscription. No hidden charges. Upgrade only if you want extra visibility.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2l2.09 6.26H20l-5.45 3.96 2.08 6.26L11 14.52 5.37 18.48l2.08-6.26L2 8.26h6.91L11 2z" stroke="#10887a" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Buyer Protection",
    desc: "Every purchase is covered. If your order doesn't arrive or isn't as described, we'll arrange a replacement or full refund within 30 days.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2l8 3v5c0 4.4-3.4 8.5-8 9.5C3.4 18.5 3 14.4 3 10V5l8-3z" stroke="#10887a" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M7.5 11l2.5 2.5L14.5 9" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Secure Payments",
    desc: "Pay via PayPal, Amazon Payments, or major credit cards. TrueGether never stores card data. All transactions are encrypted end-to-end.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="2" y="6" width="18" height="13" rx="2" stroke="#10887a" strokeWidth="1.6" />
        <path d="M2 10h18" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="5" y="13" width="5" height="3" rx="0.5" fill="#10887a" />
      </svg>
    ),
  },
  {
    title: "Easy Returns",
    desc: "Our return policy is simple and transparent. Sellers are held to clear standards. Disputes are resolved fairly by our dedicated support team.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M4 7h10a5 5 0 010 10H4" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7 4L4 7l3 3" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const FAQ_ITEMS = [
  {
    q: "Is TrueGether really free?",
    a: "Yes. Creating an account, browsing listings, and listing items are completely free. Buyers pay nothing beyond the item price and shipping. Sellers can optionally upgrade to a Promoted Listing plan starting at $19/month for extra visibility and priority placement.",
  },
  {
    q: "How is TrueGether different from eBay?",
    a: "TrueGether charges zero listing fees for basic listings and requires no monthly subscription. Our platform also syncs with eBay, Shopify, and Amazon, so sellers can import their existing inventory in minutes and reach buyers on multiple channels without paying twice.",
  },
  {
    q: "How does TrueGether's buyer protection work?",
    a: "If your item doesn't arrive within the stated delivery window, or arrives significantly different from the listing description, contact our support team within 30 days of the estimated delivery date. We'll work with the seller to arrange a replacement or issue a full refund.",
  },
  {
    q: "Can I sell internationally on TrueGether?",
    a: "Yes. TrueGether's marketplace reaches buyers in 195+ countries. When you create a listing, you choose which regions you're willing to ship to and set your shipping rates accordingly. International buyers see your listings automatically.",
  },
  {
    q: "What payment methods are accepted?",
    a: "Buyers can pay via PayPal, Amazon Payments (US buyers), Stripe, or major credit and debit cards. Sellers receive payments directly to their PayPal account or bank account — typically within 24 hours of order confirmation.",
  },
];

interface HowItWorksPageProps {
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

export default function HowItWorksPage({ onBack, onNavigate }: HowItWorksPageProps) {
  useSEO({
    title: "How TrueGether Works | Buy & Sell Online Free",
    description: "Learn how to buy and sell on TrueGether — the free online marketplace. Zero listing fees, buyer protection, secure payments, and 2M+ listings.",
    keywords: "how truegether works, buy sell online free, online marketplace guide, truegether buying guide, sell on truegether, free listings",
    canonical: "https://www.truegether.com/howItWorks.html",
    jsonLd: SCHEMA,
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
            <span itemProp="name" className="text-gray-900 font-medium" aria-current="page">How it works</span>
            <meta itemProp="position" content="2" />
            <link itemProp="item" href="https://www.truegether.com/howItWorks.html" />
          </li>
        </ol>
      </nav>

      {/* Page Body */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6">
        <div className="flex gap-8 items-stretch">

          {/* Left Sidebar Nav */}
          <aside className="hidden lg:block w-[200px] xl:w-[220px] shrink-0" aria-label="Page navigation">
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm h-full">
              <nav aria-label="How it works page navigation">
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

            {/* Page heading + intro */}
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 mb-1" style={poppins}>How TrueGether Works</h1>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl" style={poppins}>
                TrueGether is a free online marketplace where buyers discover great deals and sellers reach millions of shoppers worldwide — with zero listing fees and no monthly subscription required.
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

            {/* ── FOR BUYERS ──────────────────────────────────────────────────── */}
            <section aria-labelledby="buyers-heading">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#04352A] shrink-0">
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M6 10a4 4 0 100-8 4 4 0 000 8zm0 2c-4.4 0-8 2-8 4v1h16v-1c0-2-3.6-4-8-4z" fill="white" />
                  </svg>
                </div>
                <h2 id="buyers-heading" className="text-base font-bold text-gray-900" style={poppins}>For Buyers — 4 Simple Steps</h2>
              </div>

              {/* Steps */}
              <div className="flex flex-col gap-3">
                {BUYER_STEPS.map((step, i) => (
                  <div
                    key={step.id}
                    className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 flex gap-4 items-start"
                  >
                    <div
                      className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{ background: "#04352A", ...poppins }}
                    >
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] font-bold text-[#04352A] mb-1" style={poppins}>{step.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── FOR SELLERS ──────────────────────────────────────────────────── */}
            <section aria-labelledby="sellers-heading">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#10887a] shrink-0">
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M3 3h14l-1.5 9H4.5L3 3zm0 0L2 1H0M7 17a1 1 0 100 2 1 1 0 000-2zm10 0a1 1 0 100 2 1 1 0 000-2z" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2 id="sellers-heading" className="text-base font-bold text-gray-900" style={poppins}>For Sellers — Start Selling in Minutes</h2>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full" style={{ background: "#e8f5f3", color: "#10887a", ...poppins }}>Free</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SELLER_STEPS.map((step, i) => (
                  <div
                    key={step.id}
                    className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 flex gap-4 items-start"
                  >
                    <div
                      className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{ background: "#10887a", ...poppins }}
                    >
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] font-bold text-gray-900 mb-1" style={poppins}>{step.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STATS.map(({ value, label }) => (
                <div key={label} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col items-center gap-1">
                  <span className="text-2xl font-extrabold text-[#10887a]" style={poppins}>{value}</span>
                  <span className="text-[11px] text-gray-500 font-medium text-center" style={poppins}>{label}</span>
                </div>
              ))}
            </div>

            {/* ── FAQ ─────────────────────────────────────────────────────────── */}
            <section aria-labelledby="faq-heading" className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
              <h2 id="faq-heading" className="text-[15px] font-bold text-gray-900 mb-4" style={poppins}>Frequently Asked Questions</h2>
              <dl className="divide-y divide-gray-100">
                {FAQ_ITEMS.map((item, i) => (
                  <div key={i} className="py-4">
                    <dt>
                      <button
                        type="button"
                        className="flex w-full items-start justify-between text-left gap-4"
                        aria-expanded={openFaq === i}
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      >
                        <span className="text-gray-900 text-[14px] font-semibold" style={poppins}>{item.q}</span>
                        <svg
                          className={`w-4 h-4 shrink-0 mt-0.5 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                    </dt>
                    {openFaq === i && (
                      <dd className="mt-2 text-gray-500 text-[13px] leading-relaxed pr-8" style={poppins}>
                        {item.a}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </section>

            {/* CTA card */}
            <div className="rounded-2xl bg-[#10887a] p-7 text-center text-white">
              <h2 className="text-lg font-bold mb-1.5" style={poppins}>Ready to get started?</h2>
              <p className="text-sm text-white/70 mb-5 max-w-md mx-auto">
                Join over 150,000 sellers and millions of buyers on TrueGether — zero listing fees, no subscriptions, global reach from day one.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.truegether.com/sell.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full bg-white px-6 text-sm font-bold text-[#10887a] hover:bg-gray-100 transition-colors"
                >
                  Start Selling Free
                </a>
                <a
                  href="https://www.truegether.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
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
