import { useSEO } from "@/hooks/useSEO";

/* ── JSON-LD structured data ── */
const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TrueGether",
    url: "https://www.truegether.com",
    logo: "https://www.truegether.com/favicon.svg",
    sameAs: [
      "https://www.facebook.com/truegether",
      "https://www.linkedin.com/company/truegether",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.truegether.com/pricing#webpage",
    name: "Seller Pricing | TrueGether – Free & Promoted Selling Plans",
    description:
      "List for free or choose a Promoted Selling plan starting at $19/month + 2% transaction contribution on TrueGether.",
    url: "https://www.truegether.com/pricing",
    inLanguage: "en-US",
    isPartOf: { "@id": "https://www.truegether.com/#website" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.truegether.com" },
        { "@type": "ListItem", position: 2, name: "Pricing", item: "https://www.truegether.com/pricing" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TrueGether Seller Plans",
    description: "Compare free and promoted selling plans on TrueGether marketplace.",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Product",
          name: "Free Marketplace",
          description:
            "List, sell, and keep 100% of your sale on TrueGether. No listing fees, no monthly subscription, no marketplace transaction fee.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "0",
              priceCurrency: "USD",
              billingDuration: "P1M",
              unitCode: "MON",
            },
            availability: "https://schema.org/InStock",
            url: "https://www.truegether.com/register",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Product",
          name: "Promoted Selling",
          description:
            "Get more traffic and sales with TrueGether's managed promotion across Google, social media and other channels.",
          offers: {
            "@type": "Offer",
            price: "19",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "19",
              priceCurrency: "USD",
              billingDuration: "P1M",
              unitCode: "MON",
            },
            availability: "https://schema.org/InStock",
            url: "https://www.truegether.com/promoted-selling",
          },
        },
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are there any listing fees on TrueGether?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. TrueGether's Free Marketplace plan has no listing fees, no monthly subscription, and no marketplace transaction fee. You keep 100% of your sale.",
        },
      },
      {
        "@type": "Question",
        name: "How much does Promoted Selling cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Promoted Selling starts at $19/month plus a 2% or more transaction contribution. Flexible promotion levels are available based on your catalog and growth goals.",
        },
      },
      {
        "@type": "Question",
        name: "Why is there a monthly subscription for Promoted Selling?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Advertising platforms charge for clicks and traffic even when they don't lead to a sale. Your subscription helps fund those campaign costs, while your transaction contribution helps TrueGether reinvest more into your campaigns as your products generate sales.",
        },
      },
      {
        "@type": "Question",
        name: "Can the Promoted Selling subscription be waived?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sellers with strong recent feedback on other marketplaces may qualify from the start. TrueGether may also waive the subscription after you establish enough selling history to evaluate campaign costs, sales and transaction contribution.",
        },
      },
    ],
  },
];


interface PricingPageProps {
  onBack?: () => void;
}

export default function PricingPage({ onBack: _onBack }: PricingPageProps) {
  useSEO({
    title: "Seller Pricing | TrueGether – Free & Promoted Selling Plans",
    description:
      "List for free on TrueGether with no listing fees, no subscription, and no transaction fees. Or choose a Promoted Selling plan from $19/month + 2% to get more traffic and sales.",
    keywords:
      "truegether pricing, sell online free, promoted listings, online marketplace seller plans, no listing fees marketplace, free online selling, sell without fees",
    canonical: "https://www.truegether.com/pricing",
    ogImage: "https://www.truegether.com/og-pricing.jpg",
    jsonLd: SCHEMA,
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-6 sm:px-10 pt-3 pb-0"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        <ol className="flex items-center gap-1.5 text-[12px] text-gray-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
          <li
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <a
              href="/"
              itemProp="item"
              className="hover:text-[#04352A] transition-colors"
            >
              <span itemProp="name">Home</span>
            </a>
            <meta itemProp="position" content="1" />
          </li>
          <li aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-gray-400" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </li>
          <li
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <span itemProp="name" className="text-gray-900 font-medium" aria-current="page">Pricing</span>
            <meta itemProp="position" content="2" />
            <link itemProp="item" href="https://www.truegether.com/pricing" />
          </li>
        </ol>
      </nav>

      {/* ══ HERO ══ */}
      <section
        aria-labelledby="pricing-heading"
        style={{ background: "#F5F0E8" }}
        className="relative overflow-hidden"
      >
        {/* Photo — absolutely positioned relative to section (not the content container),
            so it extends all the way to the right viewport edge */}
        <div
          className="hidden md:block absolute top-0 bottom-0 right-0 w-[58%]"
          aria-hidden="true"
        >
          <img
            src="/hero-banner.jpg"
            alt=""
            aria-hidden="true"
            width={796}
            height={225}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
            style={{ objectPosition: "center center", display: "block" }}
          />
          {/* Beige-to-transparent gradient blending the image into the banner */}
          <div
            className="absolute inset-y-0 left-0 w-[45%] pointer-events-none"
            style={{ background: "linear-gradient(to right, #F5F0E8 0%, rgba(245,240,232,0) 100%)" }}
          />
        </div>

        {/* Left text block — inside max-width container, image breaks out behind it */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 min-h-[180px] flex items-center">
          <div className="py-8 md:max-w-[46%]">
            <h1
              id="pricing-heading"
              className="font-extrabold leading-tight mb-3"
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: "clamp(28px,5.2vw,52px)", fontWeight: 800, color: "#1a1a1a" }}
            >
              Seller Pricing
            </h1>
            <p
              className="text-[15px] sm:text-[16px] leading-relaxed"
              style={{ fontFamily: "'Poppins', sans-serif", color: "#555" }}
            >
              A simple, transparent way to sell on TrueGether. List for free,{" "}
              or choose a promoted plan to get more traffic and sales.
            </p>
          </div>
        </div>
      </section>

      {/* ══ PRICING CARDS ══ */}
      <main
        aria-label="Pricing plans"
        className="max-w-7xl mx-auto px-6 sm:px-10 py-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] gap-5 items-stretch">

          {/* ─ Free Marketplace ─ */}
          <article
            aria-label="Free Marketplace plan — $0 per month"
            className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col"
            itemScope
            itemType="https://schema.org/Product"
          >
            <meta itemProp="name" content="Free Marketplace" />
            <meta itemProp="description" content="List, sell, and keep 100% of your sale on TrueGether with no listing fees." />

            <h2
              className="text-[22px] text-gray-900 leading-tight mb-1"
              style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}
              itemProp="name"
            >
              Free Marketplace
            </h2>
            <p className="text-gray-500 text-[14px] mb-5 leading-snug">
              List, sell, and keep 100% of your sale<br />on TrueGether.
            </p>

            {/* Price */}
            <div
              itemProp="offers"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <meta itemProp="price" content="0" />
              <meta itemProp="priceCurrency" content="USD" />
              <link itemProp="availability" href="https://schema.org/InStock" />
              <p
                className="text-[#04352A] leading-none mb-7"
                style={{ fontSize: "clamp(56px,9vw,88px)", fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}
                aria-label="Free — $0 per month"
              >
                $0
              </p>
            </div>

            {/* Features */}
            <ul className="flex-1 space-y-[14px] mb-8" role="list" aria-label="Free Marketplace features">
              {[
                { label: "No listing fees",                  icon: "tag" },
                { label: "No monthly subscription",          icon: "calendar" },
                { label: "No marketplace transaction fee",   icon: "percent" },
                { label: "Unlimited product listings",       icon: "package" },
                { label: "Organic marketplace exposure",     icon: "leaf" },
              ].map(({ label }) => (
                <li key={label} className="flex items-center gap-3 text-[14.5px] text-gray-700">
                  <span className="w-[18px] h-[18px] text-[#10887a] shrink-0 flex items-center justify-center" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-full h-full">
                      {label === "No listing fees" && <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>}
                      {label === "No monthly subscription" && <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="10" y1="14" x2="14" y2="14"/></>}
                      {label === "No marketplace transaction fee" && <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>}
                      {label === "Unlimited product listings" && <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></>}
                      {label === "Organic marketplace exposure" && <><path d="M17 8C8 10 5.9 16.17 3.82 19.4a1 1 0 0 0 .93 1.56c3-.38 7.44-2 10.75-7.07"/><path d="M12 20c0-5 2.5-10 10-10"/></>}
                    </svg>
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <a
              href="/register"
              className="w-full py-3 rounded-xl border-2 border-[#04352A] text-[#04352A] font-semibold text-[14.5px] hover:bg-[#04352A]/5 transition-colors text-center block"
              aria-label="Start Selling Free on TrueGether — no listing fees required"
              rel="nofollow"
            >
              Start Selling Free
            </a>
          </article>

          {/* ─ Promoted Selling ─ */}
          <article
            aria-label="Promoted Selling plan — from $19 per month"
            className="rounded-2xl flex flex-col overflow-hidden"
            style={{ border: "2px solid #04352A", background: "#eef6f1" }}
            itemScope
            itemType="https://schema.org/Product"
          >
            <meta itemProp="name" content="Promoted Selling" />
            <meta itemProp="description" content="Get more traffic and sales with TrueGether's managed promotion across Google, social media and other channels." />

            <div className="px-7 pt-7 flex-1 flex flex-col">

              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 bg-[#04352A] text-white text-[13px] font-semibold px-4 py-[6px] rounded-full mb-5 self-start"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
                  <rect x="3" y="12" width="4" height="9" rx="1"/>
                  <rect x="10" y="7" width="4" height="14" rx="1"/>
                  <rect x="17" y="3" width="4" height="18" rx="1"/>
                </svg>
                Promoted Selling
              </div>

              <h2 className="sr-only">Promoted Selling</h2>

              <p className="text-gray-900 text-[16.5px] font-medium mb-5 leading-snug max-w-lg">
                Get more traffic and sales with TrueGether's managed promotion.
              </p>

              {/* Price row */}
              <div
                className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 mb-6"
                aria-label="From $19 per month plus 2 percent or more transaction contribution"
                itemProp="offers"
                itemScope
                itemType="https://schema.org/Offer"
              >
                <meta itemProp="price" content="19" />
                <meta itemProp="priceCurrency" content="USD" />
                <link itemProp="availability" href="https://schema.org/InStock" />
                <span className="text-gray-700 text-[16px] font-medium" aria-hidden="true">From</span>
                <span
                  className="text-[#10887a] leading-none"
                  style={{ fontSize: "clamp(38px,5vw,52px)", fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}
                  aria-hidden="true"
                >
                  $19
                </span>
                <span className="text-gray-600 text-[16px]" aria-hidden="true">/month</span>
                <span className="text-gray-900 text-[20px] font-bold mx-0.5" aria-hidden="true">+</span>
                <span
                  className="text-[#10887a] leading-none"
                  style={{ fontSize: "clamp(26px,3.5vw,36px)", fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}
                  aria-hidden="true"
                >
                  2%+
                </span>
                <span className="text-gray-600 text-[16px]" aria-hidden="true">transaction contribution</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6" role="list" aria-label="Promoted Selling features">
                {[
                  { icon: "megaphone",  text: "Paid promotion across Google, social media and other channels" },
                  { icon: "layers",    text: "Choose your transaction contribution, starting at 2%" },
                  { icon: "sliders",   text: "Flexible promotion levels based on your catalog and growth goals" },
                  { icon: "settings",  text: "TrueGether manages the advertising campaigns" },
                  { icon: "refresh",   text: "Increase, reduce, or cancel your promotion plan anytime" },
                ].map(({ icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-[14.5px] text-gray-800">
                    <span className="w-[18px] h-[18px] text-[#10887a] shrink-0 mt-0.5 flex items-center justify-center" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-full h-full">
                        {icon === "megaphone" && <><path d="M3 11l19-9-9 19-2-8-8-2z"/></>}
                        {icon === "layers" && <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>}
                        {icon === "sliders" && <><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></>}
                        {icon === "settings" && <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>}
                        {icon === "refresh" && <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></>}
                      </svg>
                    </span>
                    {text}
                  </li>
                ))}
              </ul>

              {/* Info boxes — FAQ content matches FAQPage schema */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <section aria-labelledby="faq-sub" className="bg-white rounded-xl p-4 border border-gray-100">
                  <h3 id="faq-sub" className="flex items-start gap-2 text-[12.5px] font-bold text-gray-900 mb-2 leading-snug">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#10887a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5">
                      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                    </svg>
                    Why is there a monthly subscription?
                  </h3>
                  <p className="text-[11.5px] text-gray-500 leading-relaxed">
                    Advertising platforms charge for clicks and traffic even when they don't lead to a sale. Your subscription helps fund those campaign costs, while your transaction contribution helps us{" "}
                    <strong className="text-gray-700">reinvest more into your campaigns as your products generate sales.</strong>
                  </p>
                </section>

                <section aria-labelledby="faq-waive" className="bg-white rounded-xl p-4 border border-gray-100">
                  <h3 id="faq-waive" className="flex items-start gap-2 text-[12.5px] font-bold text-gray-900 mb-2 leading-snug">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    The subscription may be waived
                  </h3>
                  <p className="text-[11.5px] text-gray-500 leading-relaxed">
                    Sellers with strong recent feedback on other marketplaces may qualify from the start. We may also waive the subscription after you establish enough selling history for us to evaluate campaign costs, sales and transaction contribution.
                  </p>
                </section>
              </div>
            </div>

            {/* CTA */}
            <div className="px-7 pb-7">
              <a
                href="/promoted-selling"
                className="w-full py-[14px] rounded-xl bg-[#10887a] hover:bg-[#0d7368] text-white font-bold text-[15.5px] transition-colors text-center block tracking-wide"
                aria-label="Choose a Promoted Selling plan on TrueGether"
                rel="nofollow"
              >
                Choose a Promotion Plan
              </a>
            </div>
          </article>
        </div>

        {/* ══ BOTTOM STRIP ══ */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-gray-200 pt-5">
          <p className="flex items-center gap-2.5 text-[13.5px] text-gray-700">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4 text-[#10887a] shrink-0">
              <rect x="3" y="12" width="4" height="9" rx="1"/>
              <rect x="10" y="7" width="4" height="14" rx="1"/>
              <rect x="17" y="3" width="4" height="18" rx="1"/>
            </svg>
            <span>
              <strong>Choose the plan that fits your goals.</strong>{" "}
              Higher plans can support more promoted products and greater advertising reach.
            </span>
          </p>
          <a
            href="/seller-faq"
            className="text-[13.5px] text-[#04352A] font-semibold hover:underline inline-flex items-center gap-1 shrink-0 whitespace-nowrap"
            aria-label="Visit TrueGether Seller FAQ for more pricing questions"
          >
            Have more questions? Visit our Seller FAQ
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-3.5 h-3.5">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>
      </main>
    </div>
  );
}
