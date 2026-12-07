import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://www.truegether.com/contactus.html",
    name: "Contact TrueGether Support",
    description: "Contact TrueGether's support team for help with buying, selling, payments, and account issues. Live chat, phone callback, and email support available.",
    url: "https://www.truegether.com/contactus.html",
    inLanguage: "en-US",
    dateModified: "2026-12-04",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://www.truegether.com/#website",
      name: "TrueGether",
      url: "https://www.truegether.com",
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.truegether.com" },
        { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://www.truegether.com/contactus.html" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.truegether.com/#organization",
    name: "TrueGether",
    url: "https://www.truegether.com",
    logo: "https://www.truegether.com/truegether-footer-logo.png",
    sameAs: [
      "https://www.facebook.com/TrueGether",
      "https://www.linkedin.com/company/truegether",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        availableLanguage: ["English"],
        contactOption: ["TollFree", "HearingImpairedSupported"],
        areaServed: "Worldwide",
        url: "https://www.truegether.com/contactus.html",
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        availableLanguage: "English",
        url: "https://www.truegether.com/sellontruegether.html",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the fastest way to get support from TrueGether?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Live chat is the fastest channel — our agents respond in under 5 minutes during business hours (Mon–Fri, 9 AM–6 PM EST). Outside hours, our AI assistant handles common questions instantly.",
        },
      },
      {
        "@type": "Question",
        name: "Does TrueGether charge fees to list items?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. TrueGether's basic marketplace is completely free — no listing fees, no monthly subscription. Sellers can optionally upgrade to a Promoted plan starting at $19/month for extra visibility.",
        },
      },
      {
        "@type": "Question",
        name: "How do I report a problem with an order on TrueGether?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Select 'Order or Payment Issue' from the contact form's Topic dropdown, describe the problem, and our team will investigate within 1 business day. For urgent cases, use live chat for immediate assistance.",
        },
      },
      {
        "@type": "Question",
        name: "How do I become a seller on TrueGether?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sign up for a free account at truegether.com and start listing immediately — no approval wait and no credit card required. Visit our Seller Onboarding page for a step-by-step guide.",
        },
      },
    ],
  },
];

const NAV_LINKS = [
  { label: "Home",                             href: "/",          page: "listing" },
  { label: "How it works",                     href: "/how-it-works", page: "how-it-works" },
  { label: "Sell on TrueGether",               href: "https://www.truegether.com/sellontruegether.html" },
  { label: "About Us",                         href: "/about",      page: "about" },
  { label: "Pricing",                          href: "/pricing",   page: "pricing" },
  { label: "Bulk Upload using Inventory File", href: "https://www.truegether.com/bulkupload.html" },
  { label: "Buyer Protection",                 href: "https://www.truegether.com/buyerprotection.html" },
  { label: "Videos",                           href: "https://www.truegether.com/videos.html" },
  { label: "Contact Us",                       href: "/contact",   current: true },
  { label: "Privacy Policy",                   href: "https://www.truegether.com/privacypolicy.html" },
  { label: "Terms and Conditions",             href: "https://www.truegether.com/termsandconditions.html" },
  { label: "Seller Onboarding Processes",      href: "https://www.truegether.com/selleronboardingprocess.html" },
  { label: "Best eBay Alternative",            href: "https://www.truegether.com/bestebayalternative.html" },
  { label: "Best Shopify Alternative",         href: "https://www.truegether.com/bestshopifyalternative.html" },
  { label: "Return Policy",                    href: "https://www.truegether.com/returnpolicy.html" },
];

const TOPIC_OPTIONS = [
  "Select a topic…",
  "Order or Payment Issue",
  "Item Not Received",
  "Listing or Product Question",
  "Account or Login Help",
  "Shipping & Delivery",
  "Seller Onboarding",
  "Bulk Upload / Inventory",
  "Billing & Subscription",
  "Report a Seller or Buyer",
  "Technical Issue",
  "General Inquiry",
];

const QUICK_HELP = [
  {
    title: "Account & Password",
    desc: "Reset your password, update email, or manage account settings.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="11" cy="8" r="4" stroke="#10887a" strokeWidth="1.6" />
        <path d="M3 20c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    href: "https://www.truegether.com/secure/myprofile.html",
  },
  {
    title: "Seller Help Center",
    desc: "Find answers to listing, shipping, payment, and onboarding questions.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 3h16l-1.5 10H4.5L3 3z" stroke="#10887a" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="8" cy="19" r="1.5" stroke="#10887a" strokeWidth="1.4" />
        <circle cx="15" cy="19" r="1.5" stroke="#10887a" strokeWidth="1.4" />
      </svg>
    ),
    href: "https://www.truegether.com/sellontruegether.html",
  },
];

const FAQ_ITEMS = [
  {
    q: "What is the fastest way to reach support?",
    a: "Live chat is the fastest channel — our agents respond in under 5 minutes during business hours (Mon–Fri, 9 AM–6 PM EST). For non-urgent issues, submit the contact form and expect a reply within 1–2 business days.",
  },
  {
    q: "How do I report a problem with an order?",
    a: "Select 'Order or Payment Issue' or 'Item Not Received' from the Topic dropdown in the form below. Include your order ID and item details. Our team investigates most disputes within 1 business day.",
  },
  {
    q: "Does TrueGether charge listing fees?",
    a: "No. Listing is 100% free with no monthly subscription. The optional Promoted plan starts at $19/month and gives your listings priority placement and more traffic.",
  },
  {
    q: "How do I start selling on TrueGether?",
    a: "Sign up for a free account at truegether.com — no credit card required, no approval wait. Once registered, go to 'Sell' and create your first listing in minutes. You can also import existing inventory from eBay, Shopify, or Amazon using our Bulk Upload tool.",
  },
];

interface ContactUsPageProps {
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

export default function ContactUsPage({ onBack, onNavigate }: ContactUsPageProps) {
  useSEO({
    title: "Contact TrueGether Support | Help for Buyers & Sellers",
    description: "Need help with TrueGether? Contact our support team via live chat, phone callback, or email. Fast responses for order issues, listing questions, payments, and more.",
    keywords: "contact truegether, truegether support, truegether customer service, truegether help, online marketplace support, ebay alternative help",
    canonical: "https://www.truegether.com/contactus.html",
    ogImage: "https://www.truegether.com/og-contact.jpg",
    jsonLd: SCHEMA,
  });

  const [form, setForm] = useState({ name: "", email: "", topic: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const poppins = { fontFamily: "'Poppins', sans-serif" } as const;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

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
            <a href="/" itemProp="item" className="hover:text-[#04352A] transition-colors" onClick={(e) => { e.preventDefault(); onBack?.(); }}>
              <span itemProp="name">Home</span>
            </a>
            <meta itemProp="position" content="1" />
          </li>
          <li aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-gray-400"><polyline points="9 18 15 12 9 6" /></svg>
          </li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-gray-900 font-medium" aria-current="page">Contact Us</span>
            <meta itemProp="position" content="2" />
            <link itemProp="item" href="https://www.truegether.com/contactus.html" />
          </li>
        </ol>
      </nav>

      {/* Page Body */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6">
        <div className="flex gap-8 items-stretch">

          {/* Left Sidebar Nav */}
          <aside className="hidden lg:block w-[200px] xl:w-[220px] shrink-0" aria-label="Page navigation">
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm h-full">
              <nav aria-label="Contact page navigation">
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

            {/* Page heading */}
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 mb-1" style={poppins}>Contact Us</h1>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl" style={poppins}>
                We're here to help buyers and sellers succeed on TrueGether. Reach our team via live chat or the form below — most issues are resolved the same day.
              </p>
            </div>

            {/* Row: Form + Support Cards */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-6 items-stretch flex-1">

              {/* Contact Form */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm h-full" itemScope itemType="https://schema.org/ContactPage">
                <h2
                  className="text-gray-900 mb-1"
                  style={{ ...poppins, fontSize: "clamp(17px,2.2vw,21px)", fontWeight: 700 }}
                >
                  Send Us a Message
                </h2>
                <p className="text-gray-400 text-[13px] mb-6" style={poppins}>
                  Typical reply time: <strong className="text-gray-600">1–2 business days</strong>. For urgent help, use live chat below.
                </p>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center" aria-live="polite" role="status">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "#e8f5f3" }} aria-hidden="true">
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                        <path d="M6 16L13 23L26 9" stroke="#10887a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3 className="text-gray-900 mb-2" style={{ ...poppins, fontWeight: 700, fontSize: "20px" }}>Message Sent!</h3>
                    <p className="text-gray-500 text-[15px] max-w-xs" style={poppins}>
                      Thank you for reaching out. We'll reply to your email within 1–2 business days. Check your inbox (and spam folder) for a confirmation.
                    </p>
                    <button
                      type="button"
                      className="mt-6 text-sm font-medium transition-colors"
                      style={{ color: "#10887a", ...poppins }}
                      onClick={() => { setSubmitted(false); setForm({ name: "", email: "", topic: "", subject: "", message: "" }); }}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1.5" style={poppins}>Full Name</label>
                        <input
                          id="contact-name" name="name" type="text" autoComplete="name"
                          value={form.name} onChange={handleChange} placeholder="Your full name"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-900 text-[14px] placeholder-gray-400 outline-none transition-all focus:border-[#10887a] focus:ring-2 focus:ring-[#10887a]/10"
                          style={poppins}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1.5" style={poppins}>
                          Email Address <span className="text-red-500" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-email" name="email" type="email" autoComplete="email" required
                          value={form.email} onChange={handleChange} placeholder="you@example.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-900 text-[14px] placeholder-gray-400 outline-none transition-all focus:border-[#10887a] focus:ring-2 focus:ring-[#10887a]/10"
                          style={poppins}
                        />
                      </div>
                    </div>

                    {/* Topic */}
                    <div>
                      <label htmlFor="contact-topic" className="block text-sm font-medium text-gray-700 mb-1.5" style={poppins}>
                        Topic <span className="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="contact-topic" name="topic" required
                        value={form.topic} onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-[14px] outline-none transition-all focus:border-[#10887a] focus:ring-2 focus:ring-[#10887a]/10 bg-white"
                        style={poppins}
                      >
                        {TOPIC_OPTIONS.map((t) => (
                          <option key={t} value={t === "Select a topic…" ? "" : t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700 mb-1.5" style={poppins}>
                        Subject <span className="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-subject" name="subject" type="text" required
                        value={form.subject} onChange={handleChange} placeholder="Brief description of your issue"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-900 text-[14px] placeholder-gray-400 outline-none transition-all focus:border-[#10887a] focus:ring-2 focus:ring-[#10887a]/10"
                        style={poppins}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1.5" style={poppins}>
                        Message <span className="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message" name="message" required rows={5}
                        value={form.message} onChange={handleChange}
                        placeholder="Describe your issue in detail — include order numbers, item IDs, or screenshots where helpful. The more context you provide, the faster we can help."
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-900 text-[14px] placeholder-gray-400 outline-none transition-all focus:border-[#10887a] focus:ring-2 focus:ring-[#10887a]/10 resize-none"
                        style={poppins}
                      />
                    </div>

                    <button
                      type="submit"
                      className="sm:w-auto px-8 py-3 rounded-xl text-white font-semibold text-[14px] transition-all hover:opacity-90 active:scale-[0.98]"
                      style={{ background: "#10887a", ...poppins }}
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* Right Cards */}
              <div className="flex flex-col gap-4 h-full">

                {/* Live Chat */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#e8f5f3" }} aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                        <path d="M4 4H18C19.1 4 20 4.9 20 6V14C20 15.1 19.1 16 18 16H8L4 20V6C4 4.9 4.9 4 6 4H4Z" stroke="#10887a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-bold text-[14px]" style={poppins}>Live Chat</h3>
                      <p className="text-[12px] text-gray-500" style={poppins}>Avg. wait: <strong className="text-[#10887a]">&lt; 5 minutes</strong></p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-[12px] leading-relaxed mb-3" style={poppins}>
                    Chat with a support agent in real time. AI-assisted routing connects you to the right specialist fast.
                  </p>
                  <button
                    type="button"
                    className="w-full py-2 rounded-xl text-white text-[13px] font-semibold transition-all hover:opacity-90"
                    style={{ background: "#10887a", ...poppins }}
                    aria-label="Open live chat support"
                  >
                    Start Chat
                  </button>
                </div>

                {/* Support Hours */}
                <div className="rounded-2xl p-5 border flex-grow" style={{ background: "#eef6f1", borderColor: "#c8e8e1" }}>
                  <h3 className="text-gray-800 mb-3 font-bold text-[13px]" style={poppins}>Support Hours &amp; Response Times</h3>
                  <ul className="space-y-3">
                    {[
                      { label: "Live Chat",    detail: "Mon–Fri, 9 AM–6 PM EST", badge: "< 5 min" },
                      { label: "Email / Form", detail: "24 / 7 submission",       badge: "1–2 days" },
                    ].map(({ label, detail, badge }) => (
                      <li key={label} className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-gray-700 text-[12px] font-semibold" style={poppins}>{label}</p>
                          <p className="text-gray-400 text-[11px]" style={poppins}>{detail}</p>
                        </div>
                        <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap" style={{ background: "#04352A", color: "#fff", ...poppins }}>{badge}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-3 border-t border-[#b8d8d1]">
                    <p className="text-[11px] text-gray-500 leading-relaxed" style={poppins}>
                      Holiday hours may vary. Ticket confirmations are sent automatically — if you don't receive one, check your spam folder.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Help Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUICK_HELP.map(({ title, desc, icon, href }) => (
                <a
                  key={title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex items-start gap-4 hover:border-[#10887a] hover:shadow-md transition-all group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5f3] shrink-0 group-hover:bg-[#d0ede9] transition-colors">
                    {icon}
                  </div>
                  <div>
                    <h3 className="text-[14px] font-bold text-gray-900 mb-1" style={poppins}>{title}</h3>
                    <p className="text-[12px] text-gray-500 leading-relaxed" style={poppins}>{desc}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* FAQ Section */}
            <section aria-labelledby="faq-heading" className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2
                  id="faq-heading"
                  className="text-gray-900"
                  style={{ ...poppins, fontSize: "clamp(16px,2vw,19px)", fontWeight: 700 }}
                >
                  Frequently Asked Questions
                </h2>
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
                          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                          aria-hidden="true"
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

          </div>
        </div>
      </div>
    </div>
  );
}
