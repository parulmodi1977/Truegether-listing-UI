import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";

const poppins = { fontFamily: "'Poppins', sans-serif" } as const;

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.truegether.com/sell.html",
    name: "Sell on TrueGether | No Fee Online Marketplace",
    description: "Start selling on TrueGether for free — no listing fees, no monthly subscription, no commission. Reach millions of buyers with AI-powered campaigns.",
    url: "https://www.truegether.com/sell.html",
    inLanguage: "en-US",
    dateModified: "2026-12-06",
    isPartOf: { "@type": "WebSite", "@id": "https://www.truegether.com/#website", name: "TrueGether", url: "https://www.truegether.com" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.truegether.com/" },
        { "@type": "ListItem", position: 2, name: "Sell on TrueGether", item: "https://www.truegether.com/sell.html" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Sell on TrueGether",
    description: "Start selling on TrueGether in three simple steps — add your products, let AI handle promotion, and get paid.",
    step: [
      { "@type": "HowToStep", position: 1, name: "Add Your Products", text: "List products one at a time or bulk-upload an entire inventory file. Set your price, add photos, and go live instantly." },
      { "@type": "HowToStep", position: 2, name: "Let AI Do the Work", text: "TrueGether automatically optimizes your listings, runs AI-powered ad campaigns on Google Shopping and Bing Ads, and sets competitive pricing to hit your target ROI." },
      { "@type": "HowToStep", position: 3, name: "Get Paid", text: "When a buyer purchases, the payment goes directly to your PayPal or Amazon Payments account. Ship the order and you're done." },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I become a seller on TrueGether?",
        acceptedAnswer: { "@type": "Answer", text: "Register a free account at truegether.com, add your products, and start selling immediately. No approval wait, no paperwork." },
      },
      {
        "@type": "Question",
        name: "Is there any cost to sell on TrueGether?",
        acceptedAnswer: { "@type": "Answer", text: "No. TrueGether charges zero listing fees, no monthly subscription, no final value fee, and no commission. You keep 100% of every sale. The only fees are the standard payment-processor fees from PayPal or Amazon Payments." },
      },
      {
        "@type": "Question",
        name: "What can I sell on TrueGether?",
        acceptedAnswer: { "@type": "Answer", text: "TrueGether supports more than 20,000 product categories — electronics, fashion, cameras, toys, home goods, automotive parts, collectibles, and much more." },
      },
      {
        "@type": "Question",
        name: "How does TrueGether promote my products?",
        acceptedAnswer: { "@type": "Answer", text: "TrueGether uses AI-powered campaigns that automatically advertise your listings on Google Shopping and Bing Ads, optimizing bids and pricing to maximize your ROI without any manual effort." },
      },
    ],
  },
];

const NAV_LINKS = [
  { label: "Home",                             href: "/",             page: "listing" },
  { label: "How it works",                     href: "/how-it-works", page: "how-it-works" },
  { label: "Sell on TrueGether",               href: "/sell",         page: "sell", current: true },
  { label: "About Us",                         href: "/about",        page: "about" },
  { label: "Pricing",                          href: "/pricing",      page: "pricing" },
  { label: "Bulk Upload using Inventory File", href: "/learn-more", page: "learn-more" },
  { label: "Buyer Protection",                 href: "https://www.truegether.com/buyerprotection.html" },
  { label: "Videos",                           href: "https://www.truegether.com/videos.html" },
  { label: "Contact Us",                       href: "/contact",      page: "contact" },
  { label: "Press Coverage",                   href: "/press",        page: "press" },
  { label: "Privacy Policy",                   href: "https://www.truegether.com/privacypolicy.html" },
  { label: "Terms and Conditions",             href: "https://www.truegether.com/termsandconditions.html" },
  { label: "Seller Onboarding Processes",      href: "https://www.truegether.com/selleronboardingprocess.html" },
  { label: "Best eBay Alternative",            href: "https://www.truegether.com/bestebayalternative.html" },
  { label: "Best Shopify Alternative",         href: "https://www.truegether.com/bestshopifyalternative.html" },
  { label: "Return Policy",                    href: "https://www.truegether.com/returnpolicy.html" },
];

const STATS = [
  { value: "10K+",  label: "Active Sellers" },
  { value: "2M+",   label: "Live Listings" },
  { value: "20K+",  label: "Categories" },
  { value: "$0",    label: "Seller Fees" },
];

const WHY_CARDS = [
  {
    title: "Reach Millions of Shoppers",
    desc: "TrueGether's AI-powered campaigns automatically advertise your products on Google Shopping and Bing Ads, putting your listings in front of millions of active buyers worldwide.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="9" stroke="#10887a" strokeWidth="1.6" />
        <path d="M7 11h8M11 7l4 4-4 4" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Easy to Use",
    desc: "List products in minutes, manage your inventory from one dashboard, and let TrueGether handle promotion, pricing optimization, and multi-channel reach automatically.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="16" height="16" rx="3" stroke="#10887a" strokeWidth="1.6" />
        <path d="M7 11l3 3 5-5" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Zero Fees — Keep 100%",
    desc: "No listing fee. No monthly subscription. No commission. No final value fee. You keep every dollar of every sale. TrueGether is completely free to sell on.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="9" stroke="#10887a" strokeWidth="1.6" />
        <path d="M11 7v8M9 9h3.5a1.5 1.5 0 010 3H9m0 0h4" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    num: "1",
    title: "Add Your Products",
    desc: "List products one at a time or upload your entire catalog with an inventory file. Set your price, add photos, write a description, and go live instantly — no approval wait.",
  },
  {
    num: "2",
    title: "Sit Back & Let AI Promote",
    desc: "TrueGether automatically optimizes your listings, runs AI-powered ad campaigns on Google Shopping and Bing Ads, and adjusts pricing to hit your target ROI — zero manual effort required.",
  },
  {
    num: "3",
    title: "Get Paid & Ship",
    desc: "When a buyer purchases, payment goes straight to your PayPal or Amazon Payments account. Ship the order using your preferred carrier — ShipStation integration supported.",
  },
];

const CATEGORIES = [
  "Electronics & Accessories",
  "Cell Phones & Accessories",
  "Laptops & Netbooks",
  "Cameras & Photo",
  "Women's Clothing",
  "Women's Shoes",
  "Women's Bags & Handbags",
  "Toys for Baby",
  "Nursery Bedding",
  "Automobiles",
];

const PROTECTIONS = [
  "No Listing Fee",
  "No Monthly Subscription",
  "No Transaction Fee",
  "No Commission or Final Value Fee",
  "PayPal Seller Protection",
  "Amazon Payment Protection",
];

const TESTIMONIALS = [
  {
    quote: "TrueGether is incredibly easy to use. Adding and selling products is simple and straightforward — I saw results right away.",
    name: "Verified Seller",
    role: "Electronics",
  },
  {
    quote: "I sell on multiple platforms, but TrueGether gives me the best margins. No fees means I can price competitively and still make more.",
    name: "Verified Seller",
    role: "Fashion & Apparel",
  },
  {
    quote: "I've sold clothing, jewelry, baby toys, home décor, and perfume — all at my target prices. Managing everything takes very little time.",
    name: "Verified Seller",
    role: "Multi-Category",
  },
];

const FAQ_ITEMS = [
  {
    q: "How do I become a seller on TrueGether?",
    a: "Register a free account at truegether.com, add your products, and start selling immediately. No approval wait, no paperwork — you're live in minutes.",
  },
  {
    q: "Is there any cost to sell on TrueGether?",
    a: "No. TrueGether charges zero listing fees, no monthly subscription, no final value fee, and no commission. You keep 100% of every sale. The only fees are the standard processing fees charged by PayPal or Amazon Payments when a sale goes through.",
  },
  {
    q: "What can I sell on TrueGether?",
    a: "TrueGether supports more than 20,000 product categories — electronics, fashion, cameras, toys, home goods, automotive, collectibles, baby products, and much more.",
  },
  {
    q: "How does TrueGether promote my products?",
    a: "TrueGether uses AI-powered campaigns that automatically advertise your listings on Google Shopping and Bing Ads, optimizing bids and pricing to maximize your sales and ROI without any manual effort on your part.",
  },
];

interface SellPageProps {
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

export default function SellPage({ onBack, onNavigate }: SellPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useSEO({
    title: "Sell on TrueGether | Free Online Marketplace — No Fees",
    description: "Start selling on TrueGether for free — no listing fees, no monthly subscription, no commission. Reach millions of buyers worldwide with AI-powered campaigns. Keep 100% of every sale.",
    keywords: "sell on truegether, free online marketplace, sell products online, no listing fees, ebay alternative, sell online free, ai marketplace",
    canonical: "https://www.truegether.com/sell.html",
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
    <div className="min-h-screen bg-[#f8f8f6]">

      <Breadcrumb
        items={[
          { label: "Home", href: "/", onClick: (e) => { e.preventDefault(); onBack?.(); } },
          { label: "Sell on TrueGether" },
        ]}
      />

      {/* Page Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6 items-start">

          {/* Left Sidebar */}
          <aside className="hidden lg:block w-[200px] xl:w-[220px] shrink-0" aria-label="Page navigation">
            <nav className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm sticky top-20">
              <ul className="space-y-0.5">
                {NAV_LINKS.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  const isCurrent = "current" in link && link.current;
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={!isExternal ? (e) => handleNavClick(e, link) : undefined}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        aria-current={isCurrent ? "page" : undefined}
                        style={{
                          ...poppins,
                          ...(isCurrent ? { color: "#04352A", background: "#f0f7f5", borderLeft: "3px solid #04352A" } : {}),
                        }}
                        className={`flex items-center px-4 py-2 text-[13px] transition-colors hover:text-[#04352A] hover:bg-gray-50 rounded-lg ${
                          isCurrent ? "font-semibold rounded-l-none text-[#04352A]" : "font-medium text-gray-600"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">

            {/* Heading */}
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 mb-1" style={poppins}>Sell on TrueGether</h1>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl" style={poppins}>
                Join over 10,000 businesses selling on TrueGether — a free marketplace where you keep 100% of every sale, reach millions of buyers worldwide, and let AI handle your promotions.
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

            {/* CTA Banner */}
            <div className="bg-[#10887a] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <p className="text-[11px] font-bold text-white/40 uppercase tracking-widest mb-1" style={poppins}>Free Forever</p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug" style={poppins}>Start selling today — it's completely free.</h2>
                <p className="text-sm text-white/80 mt-1 max-w-lg" style={poppins}>No credit card. No approval wait. No monthly fee. Just add products and go.</p>
              </div>
              <a
                href="https://www.truegether.com/secure/myprofile.html"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex h-11 items-center rounded-full bg-white hover:bg-gray-100 px-7 text-sm font-bold text-[#10887a] transition-colors"
                style={poppins}
              >
                Start Selling Free →
              </a>
            </div>

            {/* How to Sell */}
            <div id="howToSell">
              <h2 className="text-[17px] font-bold text-gray-900 mb-3" style={poppins}>How to sell on TrueGether</h2>
              <div className="flex flex-col gap-3">
                {STEPS.map((step) => (
                  <div key={step.num} className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 flex gap-4 items-start">
                    <div
                      className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{ background: "#04352A", ...poppins }}
                    >
                      {step.num}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] font-bold text-[#04352A] mb-1" style={poppins}>{step.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed" style={poppins}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why TrueGether */}
            <div>
              <h2 className="text-[17px] font-bold text-gray-900 mb-3" style={poppins}>Why sell on TrueGether?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {WHY_CARDS.map(({ title, desc, icon }) => (
                  <div key={title} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5f3]">
                      {icon}
                    </div>
                    <h3 className="text-[14px] font-bold text-gray-900" style={poppins}>{title}</h3>
                    <p className="text-[13px] text-gray-500 leading-relaxed" style={poppins}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What to Sell */}
            <div id="whatToSell" className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-1" style={poppins}>What can you sell?</h2>
              <p className="text-[13px] text-gray-500 mb-4" style={poppins}>Over <strong className="text-gray-800">20,000 product categories</strong> — from everyday essentials to hard-to-find collectibles.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {CATEGORIES.map((cat) => (
                  <div
                    key={cat}
                    className="rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-center text-[12px] font-medium text-gray-700"
                    style={poppins}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            </div>

            {/* No Fee & Protection */}
            <div id="fees" className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-1" style={poppins}>No fees & seller protection</h2>
              <p className="text-[13px] text-gray-500 mb-5" style={poppins}>
                Payments are processed securely through PayPal and Amazon Payments — the only fees are their standard payment-processing rates. TrueGether itself charges nothing.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
                {PROTECTIONS.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0" aria-hidden="true">
                      <circle cx="8" cy="8" r="8" fill="#e8f5f3" />
                      <path d="M4.5 8l2.5 2.5L11.5 6" stroke="#10887a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-[13px] text-gray-700 font-medium" style={poppins}>{item}</span>
                  </div>
                ))}
              </div>
              <a
                href="/pricing"
                onClick={(e) => { e.preventDefault(); onNavigate?.("pricing"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#10887a] hover:text-[#0d7368] transition-colors"
                style={poppins}
              >
                See full pricing details
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </a>
            </div>

            {/* Testimonials */}
            <div id="successStories">
              <h2 className="text-[17px] font-bold text-gray-900 mb-3" style={poppins}>What sellers say</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {TESTIMONIALS.map(({ quote, name, role }) => (
                  <div key={role} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
                    <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
                      <path d="M0 18V10.8C0 7.6 1 5 3 3s4.6-2.8 7.8-3l.6 1.8C9 2.2 7.5 3 6.3 4.2 5.1 5.4 4.4 6.8 4.2 8.4H7.2V18H0zm13.2 0V10.8c0-3.2 1-5.8 3-7.8S20.8.2 24 0l.6 1.8c-2.4.4-3.9 1.2-5.1 2.4-1.2 1.2-1.9 2.6-2.1 4.2h3V18H13.2z" fill="#e8f5f3" />
                    </svg>
                    <p className="text-[13px] text-gray-600 leading-relaxed flex-1" style={poppins}>"{quote}"</p>
                    <div>
                      <p className="text-[13px] font-bold text-gray-900" style={poppins}>{name}</p>
                      <p className="text-[11px] text-gray-400" style={poppins}>{role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <section id="faq" aria-labelledby="faq-heading" className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 id="faq-heading" className="text-[15px] font-bold text-gray-900" style={poppins}>Frequently Asked Questions</h2>
                <span className="text-[12px] text-gray-400" style={poppins}>{FAQ_ITEMS.length} questions</span>
              </div>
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

            {/* Bottom CTA */}
            <div className="rounded-2xl bg-[#10887a] p-7 text-center text-white">
              <h2 className="text-lg font-bold mb-1.5" style={poppins}>Ready to start selling?</h2>
              <p className="text-sm text-white/70 mb-5 max-w-md mx-auto" style={poppins}>
                Join 10,000+ sellers on TrueGether. Zero fees, global reach, and AI-powered promotion — from day one.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.truegether.com/secure/myprofile.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full bg-white px-6 text-sm font-bold text-[#10887a] hover:bg-gray-100 transition-colors"
                  style={poppins}
                >
                  Create Free Account
                </a>
                <a
                  href="/pricing"
                  onClick={(e) => { e.preventDefault(); onNavigate?.("pricing"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="inline-flex h-10 items-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                  style={poppins}
                >
                  View Pricing
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
