import { useState } from "react";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { useSEO } from "@/hooks/useSEO";

const poppins = { fontFamily: "'Poppins', sans-serif" } as const;

interface LearnMorePageProps {
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

const NAV_LINKS = [
  { label: "Home",                             href: "/",             page: "listing" },
  { label: "How it works",                     href: "/how-it-works", page: "how-it-works" },
  { label: "Sell on TrueGether",               href: "/sell",         page: "sell" },
  { label: "About Us",                         href: "/about",        page: "about" },
  { label: "Pricing",                          href: "/pricing",      page: "pricing" },
  { label: "Bulk Upload using Inventory File", href: "/learn-more",   page: "learn-more", current: true },
  { label: "Buyer Protection",                 href: "https://www.truegether.com/buyerprotection.html" },
  { label: "Videos",                           href: "https://www.truegether.com/videos.html" },
  { label: "Contact Us",                       href: "/contact",      page: "contact" },
  { label: "Press Coverage",                   href: "/press",        page: "press" },
  { label: "Privacy Policy",                   href: "https://www.truegether.com/privacypolicy.html" },
  { label: "Terms and Conditions",             href: "https://www.truegether.com/termsandconditions.html" },
  { label: "Seller Onboarding Processes",      href: "https://www.truegether.com/selleronboarding.html" },
  { label: "Best eBay Alternative",            href: "https://www.truegether.com/bestebayalternative.html" },
  { label: "Best Shopify Alternative",         href: "https://www.truegether.com/bestshopifyalternative.html" },
];

type ColumnGroup = "Required" | "Product Info" | "Images" | "Fulfillment" | "Domestic Shipping" | "International Shipping" | "Listing Settings" | "Variations";

interface Column {
  name: string;
  desc: string;
  required: boolean | "variation";
  example: string;
  group: ColumnGroup;
}

const COLUMNS: Column[] = [
  // Required
  { name: "TITLE",       desc: "Product title. Maximum 80 characters.",                                                                      required: true,       example: "Vintage Leather Wallet",          group: "Required" },
  { name: "DESCRIPTION", desc: "Full product description. Maximum 500,000 characters. HTML is supported.",                                   required: true,       example: "Hand-stitched genuine leather...", group: "Required" },
  { name: "PRICE",       desc: "Selling price — numbers only, no currency symbols.",                                                          required: true,       example: "29.99",                           group: "Required" },
  { name: "QUANTITY",    desc: "Number of units available in stock.",                                                                         required: true,       example: "10",                              group: "Required" },
  { name: "UNIQUEID",    desc: "Your unique product identifier. Re-uploading with the same UNIQUEID updates the existing listing.",           required: true,       example: "SKU-001",                         group: "Required" },
  { name: "CONDITION",   desc: "Item condition. Broad values: New, Pre-Owned, Manufacturer Refurbished. Subcategory values may differ.",     required: true,       example: "New",                             group: "Required" },
  { name: "CATEGORY",    desc: "Product category. Use the full path for subcategories, separated by >. 26 broad categories supported.",      required: true,       example: "Books > Catalogs > Agriculture",  group: "Required" },
  // Product Info
  { name: "ASIN",        desc: "Amazon Standard Item Number.",                                                                               required: false,      example: "B00123456",                       group: "Product Info" },
  { name: "BRANDNAME",   desc: "Brand or manufacturer name.",                                                                                required: false,      example: "Nike",                            group: "Product Info" },
  { name: "GTIN",        desc: "Global Trade Item Number — the product's barcode.",                                                          required: false,      example: "012345678901",                    group: "Product Info" },
  { name: "MPN",         desc: "Manufacturer Part Number.",                                                                                  required: false,      example: "PART-XJ-001",                     group: "Product Info" },
  { name: "CURRENCY",    desc: "ISO currency code. 26 currencies supported (AUD, CAD, EUR, GBP, INR, JPY, USD, and more). Unsupported codes default to USD.", required: false, example: "USD",                 group: "Product Info" },
  { name: "LISTPRICE",   desc: "Original / retail price. Shown as a crossed-out 'was' price to highlight savings.",                         required: false,      example: "39.99",                           group: "Product Info" },
  { name: "BULKPRICE",   desc: "Discounted price when a buyer orders in bulk.",                                                              required: false,      example: "24.99",                           group: "Product Info" },
  { name: "BULKQUANTITY",desc: "Minimum quantity a buyer must order to unlock the bulk price.",                                              required: false,      example: "5",                               group: "Product Info" },
  // Images
  { name: "IMAGE1 – IMAGE12",                        desc: "Full URL of a product image. Add up to 12 images using IMAGE1, IMAGE2 … IMAGE12.", required: false, example: "https://example.com/photo.jpg",   group: "Images" },
  { name: "NEWIMAGES",                               desc: "Set to Yes to replace all existing images when updating a listing.",              required: false, example: "Yes / No",                        group: "Images" },
  // Fulfillment
  { name: "FREEDOMESTICSHIPPING",    desc: "Offer free domestic (within-country) shipping.",                                                 required: false, example: "Yes / No",                        group: "Fulfillment" },
  { name: "FREEINTERNATIONALSHIPPING",desc: "Offer free international shipping.",                                                            required: false, example: "Yes / No",                        group: "Fulfillment" },
  { name: "PICKUPONLY",              desc: "Listing is for local pickup only — no shipping offered.",                                        required: false, example: "Yes / No",                        group: "Fulfillment" },
  { name: "RETURNSALLOWED",          desc: "Whether you accept returns for this item.",                                                      required: false, example: "Yes / No",                        group: "Fulfillment" },
  // Domestic Shipping
  { name: "DOMESTICSHIPPINGSERVICE1–3", desc: "Domestic carrier / service name. Add up to 3 options. Allowed values vary by country (US, UK, CA, AU, IN).", required: false, example: "USPS Priority Mail", group: "Domestic Shipping" },
  { name: "DOMESTICSHIPPINGCOST1–3",    desc: "Shipping cost for each domestic service (numbers only).",                                    required: false, example: "4.99",                            group: "Domestic Shipping" },
  { name: "DOMESTICSHIPPINGCOSTAI1–3",  desc: "Additional cost per extra item shipped together.",                                           required: false, example: "1.00",                            group: "Domestic Shipping" },
  // International Shipping
  { name: "INTERNATIONALSHIPPINGSERVICE1–3",  desc: "International carrier / service name. Up to 3 options.",                               required: false, example: "USPS Priority Mail International", group: "International Shipping" },
  { name: "INTERNATIONALSHIPPINGCOST1–3",     desc: "Cost for each international shipping service (numbers only).",                         required: false, example: "12.99",                           group: "International Shipping" },
  { name: "INTERNATIONALSHIPPINGCOSTAI1–3",   desc: "Additional cost per extra item shipped internationally.",                              required: false, example: "2.00",                            group: "International Shipping" },
  { name: "INTERNATIONALSHIPPINGCOUNTRY1–3",  desc: "Countries to ship to. 25 countries supported, plus Worldwide.",                        required: false, example: "Worldwide",                       group: "International Shipping" },
  // Listing Settings
  { name: "EXPORTTOEBAY",    desc: "Cross-list this product on eBay.",                                                                       required: false, example: "Yes / No",                        group: "Listing Settings" },
  { name: "EXPORTTOAMAZON",  desc: "Cross-list this product on Amazon.",                                                                     required: false, example: "Yes / No",                        group: "Listing Settings" },
  { name: "PRIVATELISTING",  desc: "Hide this listing from public search results.",                                                          required: false, example: "Yes / No",                        group: "Listing Settings" },
  // Variations
  { name: "PARENTUNIQUEID",                           desc: "For variation rows: the UNIQUEID of the parent product. The parent row must appear before its variation rows.", required: "variation", example: "SKU-001",             group: "Variations" },
  { name: "VARIATION_ATTR1_NAME – VARIATION_ATTR3_NAME",  desc: "Variation attribute name (e.g. Size, Color, Material).",                  required: "variation", example: "Size",                        group: "Variations" },
  { name: "VARIATION_ATTR1_VALUE – VARIATION_ATTR3_VALUE",desc: "Attribute value for this variation row.",                                 required: "variation", example: "Large",                       group: "Variations" },
  { name: "VARIATION_PRICE",    desc: "Selling price for this specific variation.",                                                          required: "variation", example: "31.99",                       group: "Variations" },
  { name: "VARIATION_QUANTITY", desc: "Stock for this variation. The parent's QUANTITY should equal the sum of all variation quantities.",  required: "variation", example: "5",                           group: "Variations" },
  { name: "VARIATION_SKU",      desc: "Your internal SKU for this variation.",                                                              required: "variation", example: "SKU-001-L-RED",               group: "Variations" },
  { name: "VARIATION_UPC",      desc: "UPC / barcode for this variation.",                                                                  required: "variation", example: "012345678901",                group: "Variations" },
  { name: "VARIATION_IMAGE1 – VARIATION_IMAGE12", desc: "Images specific to this variation (up to 12). Same URL format as IMAGE1–12.",     required: "variation", example: "https://example.com/red.jpg", group: "Variations" },
];

const GROUP_ORDER: ColumnGroup[] = [
  "Required", "Product Info", "Images", "Fulfillment",
  "Domestic Shipping", "International Shipping", "Listing Settings", "Variations",
];

const GROUP_COLORS: Record<ColumnGroup, string> = {
  "Required":               "bg-red-50 text-red-700 border-red-200",
  "Product Info":           "bg-blue-50 text-blue-700 border-blue-200",
  "Images":                 "bg-purple-50 text-purple-700 border-purple-200",
  "Fulfillment":            "bg-orange-50 text-orange-700 border-orange-200",
  "Domestic Shipping":      "bg-teal-50 text-teal-700 border-teal-200",
  "International Shipping": "bg-teal-50 text-teal-700 border-teal-200",
  "Listing Settings":       "bg-gray-50 text-gray-700 border-gray-200",
  "Variations":             "bg-indigo-50 text-indigo-700 border-indigo-200",
};

function RequiredBadge({ value }: { value: boolean | "variation" }) {
  if (value === true)
    return <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700" style={poppins}>Required</span>;
  if (value === "variation")
    return <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-600" style={poppins}>Variation</span>;
  return <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500" style={poppins}>Optional</span>;
}

export default function LearnMorePage({ onNavigate }: LearnMorePageProps) {
  const [activeGroup, setActiveGroup] = useState<ColumnGroup | "All">("All");

  useSEO({
    title: "Bulk Upload via Inventory File | TrueGether Seller Guide",
    description: "Learn how to import your product inventory into TrueGether using an Excel spreadsheet. Full column reference, sample files, and step-by-step upload guidelines.",
    keywords: "TrueGether bulk upload, inventory file, excel import, seller guide, product listing upload",
    robots: "index, follow",
    canonical: "https://www.truegether.com/learnMore.html",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      name: "TrueGether Inventory File Upload Guide",
      description: "Step-by-step guide to importing product inventory into TrueGether using an Excel file.",
      url: "https://www.truegether.com/learnMore.html",
      author: { "@type": "Organization", name: "TrueGether" },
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

  const visibleColumns = activeGroup === "All"
    ? COLUMNS
    : COLUMNS.filter((c) => c.group === activeGroup);

  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/", onClick: nav("listing") },
          { label: "Bulk Upload using Inventory File" },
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
                  const isActive = current;
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={page && !isExternal ? nav(page) : undefined}
                        style={{
                          ...poppins,
                          ...(isActive ? { color: "#04352A", background: "#f0f7f5", borderLeft: "3px solid #04352A" } : {}),
                        }}
                        className={`flex items-center px-4 py-2 text-[13px] text-gray-600 transition-colors hover:text-[#04352A] hover:bg-gray-50 rounded-lg ${
                          isActive ? "font-semibold rounded-l-none" : "font-medium"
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
              <h1 className="text-2xl font-extrabold text-gray-900 mb-1" style={poppins}>Bulk Upload using Inventory File</h1>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl" style={poppins}>
                Already have your inventory in a spreadsheet? Upload it directly to TrueGether and have all your products live in minutes — no manual listing required.
              </p>
            </div>

            {/* Upload Guidelines */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e8f5f3]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10887a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                  </svg>
                </div>
                <h2 className="text-[15px] font-bold text-gray-900" style={poppins}>Upload Guidelines</h2>
              </div>
              <ol className="space-y-3">
                {[
                  { n: 1, text: "File must be in .xls or .xlsx format." },
                  { n: 2, text: "Use the format provided in the sample file below. Do not modify the first two header rows — column names and their order must stay exactly as given." },
                  { n: 3, text: "Fill in every column marked Required in the table below. Listings missing required fields will be skipped." },
                  { n: 4, text: "Assign each product a UNIQUEID. This is your internal identifier. Re-uploading the same file with the same UNIQUEID will update the existing listing rather than create a duplicate." },
                  { n: 5, text: "Only the first workbook (sheet) is imported. Make sure all your listings are on the first tab." },
                ].map(({ n, text }) => (
                  <li key={n} className="flex gap-3 items-start">
                    <span
                      className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white mt-0.5"
                      style={{ background: "#10887a", ...poppins }}
                    >
                      {n}
                    </span>
                    <span className="text-[13px] text-gray-600 leading-relaxed" style={poppins}>{text}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Sample Files */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-1" style={poppins}>Download Sample Files</h2>
              <p className="text-[13px] text-gray-500 mb-4" style={poppins}>
                Start from a template to make sure your spreadsheet matches the required format exactly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://www.truegether.com/sampleinventoryfile/sample.xls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[#10887a] bg-[#e8f5f3] px-5 py-3 text-[13px] font-semibold text-[#10887a] hover:bg-[#d0ede9] transition-colors"
                  style={poppins}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Sample File — Without Variations
                </a>
                <a
                  href="https://www.truegether.com/sampleinventoryfile/sampleWithVariations.xls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[#10887a] bg-[#e8f5f3] px-5 py-3 text-[13px] font-semibold text-[#10887a] hover:bg-[#d0ede9] transition-colors"
                  style={poppins}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Sample File — With Variations
                </a>
              </div>
            </div>

            {/* Column Reference Table */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <h2 className="text-[15px] font-bold text-gray-900 mb-3" style={poppins}>Column Reference</h2>
                {/* Group filter tabs */}
                <div className="flex flex-wrap gap-2">
                  {(["All", ...GROUP_ORDER] as (ColumnGroup | "All")[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setActiveGroup(g)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors border ${
                        activeGroup === g
                          ? "bg-[#10887a] text-white border-[#10887a]"
                          : "bg-white text-gray-500 border-gray-200 hover:border-[#10887a] hover:text-[#10887a]"
                      }`}
                      style={poppins}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="px-5 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap" style={poppins}>Column Name</th>
                      <th className="px-5 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide" style={poppins}>Description</th>
                      <th className="px-5 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap" style={poppins}>Required?</th>
                      <th className="px-5 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide" style={poppins}>Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {visibleColumns.map((col, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5 align-top">
                          <div className="flex flex-col gap-1.5">
                            <code className="text-[12px] font-bold text-gray-900 bg-gray-100 px-1.5 py-0.5 rounded whitespace-nowrap" style={{ fontFamily: "monospace" }}>
                              {col.name}
                            </code>
                            <span className={`inline-flex self-start items-center rounded-full border px-1.5 py-0.5 text-[10px] font-semibold ${GROUP_COLORS[col.group]}`} style={poppins}>
                              {col.group}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-[13px] text-gray-600 leading-relaxed align-top" style={poppins}>{col.desc}</td>
                        <td className="px-5 py-3.5 align-top">
                          <RequiredBadge value={col.required} />
                        </td>
                        <td className="px-5 py-3.5 align-top">
                          <code className="text-[12px] text-gray-500" style={{ fontFamily: "monospace" }}>{col.example}</code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Go upload CTA */}
            <div className="rounded-2xl bg-[#10887a] p-7 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div>
                <h2 className="text-lg font-bold text-white mb-1" style={poppins}>Ready to upload your inventory?</h2>
                <p className="text-sm text-white/70 max-w-md" style={poppins}>
                  Sign in to your seller account and go to the Bulk Upload section to import your file.
                </p>
              </div>
              <a
                href="/upload-file"
                onClick={nav("upload-file")}
                className="shrink-0 inline-flex h-11 items-center rounded-full bg-white hover:bg-gray-100 px-7 text-sm font-bold text-[#10887a] transition-colors"
                style={poppins}
              >
                Go to Bulk Upload →
              </a>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}
