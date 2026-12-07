import { useState, useRef, useCallback } from "react";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { useSEO } from "@/hooks/useSEO";

const poppins = { fontFamily: "'Poppins', sans-serif" } as const;

interface UploadFilePageProps {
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
  { label: "Press Coverage",                   href: "/press",        page: "press" },
  { label: "Privacy Policy",                   href: "https://www.truegether.com/privacypolicy.html" },
  { label: "Terms and Conditions",             href: "https://www.truegether.com/termsandconditions.html" },
  { label: "Seller Onboarding Processes",      href: "https://www.truegether.com/selleronboarding.html" },
  { label: "Best eBay Alternative",            href: "https://www.truegether.com/bestebayalternative.html" },
  { label: "Best Shopify Alternative",         href: "https://www.truegether.com/bestshopifyalternative.html" },
];

type UploadStatus = "idle" | "ready" | "uploading" | "success" | "error";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UploadFilePage({ onNavigate }: UploadFilePageProps) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useSEO({
    title: "Upload Inventory File | Bulk Import Listings | TrueGether",
    description: "Import your product inventory into TrueGether by uploading an Excel file. Supports .xls and .xlsx formats with variations.",
    keywords: "TrueGether bulk upload, inventory import, upload excel listings, seller tools",
    robots: "noindex, nofollow",
    canonical: "https://www.truegether.com/secure/uploadFile.html",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "TrueGether Inventory File Upload",
      description: "Upload your inventory file to bulk import product listings into TrueGether.",
      url: "https://www.truegether.com/secure/uploadFile.html",
    },
  });

  function nav(page: string) {
    return (e: React.MouseEvent) => {
      e.preventDefault();
      onNavigate?.(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  const validateAndSet = useCallback((f: File) => {
    const ext = f.name.split(".").pop()?.toLowerCase();
    if (ext !== "xls" && ext !== "xlsx") {
      setFile(null);
      setStatus("error");
      return;
    }
    setFile(f);
    setStatus("ready");
  }, []);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) validateAndSet(f);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) validateAndSet(f);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleUpload() {
    if (!file || status !== "ready") return;
    setStatus("uploading");
    // Simulate upload (in production this would POST to the actual endpoint)
    setTimeout(() => setStatus("success"), 2000);
  }

  function handleReset() {
    setFile(null);
    setStatus("idle");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/", onClick: nav("listing") },
          { label: "Bulk Upload using Inventory File", href: "/learn-more", onClick: nav("learn-more") },
          { label: "Upload File" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6 items-start">

          {/* Sidebar */}
          <aside className="hidden lg:block w-[200px] xl:w-[220px] shrink-0">
            <nav className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm sticky top-20">
              <ul className="space-y-0.5">
                {NAV_LINKS.map(({ label, href, page }) => {
                  const isExternal = href.startsWith("http");
                  const isActive = label === "Bulk Upload using Inventory File";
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
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl font-extrabold text-gray-900 mb-1" style={poppins}>Import from Inventory File</h1>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xl" style={poppins}>
                  Upload your .xls or .xlsx file to bulk-create or update listings. Only the first workbook is imported.
                </p>
              </div>
              <a
                href="/learn-more"
                onClick={nav("learn-more")}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#10887a] hover:text-[#0d7368] transition-colors shrink-0"
                style={poppins}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                View column guide
              </a>
            </div>

            {/* Upload card */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

              {/* Drop zone */}
              {status !== "success" && (
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                  className={`m-5 border-2 border-dashed rounded-2xl cursor-pointer transition-colors flex flex-col items-center justify-center gap-3 py-12 px-6 text-center ${
                    isDragging
                      ? "border-[#10887a] bg-[#e8f5f3]"
                      : status === "error"
                      ? "border-red-300 bg-red-50"
                      : file
                      ? "border-[#10887a] bg-[#f0fbf9]"
                      : "border-gray-200 bg-gray-50 hover:border-[#10887a] hover:bg-[#f5fffe]"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                    className="sr-only"
                    onChange={handleFileChange}
                  />

                  {/* Icon */}
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                    status === "error" ? "bg-red-100" : file ? "bg-[#e8f5f3]" : "bg-white border border-gray-200"
                  }`}>
                    {status === "error" ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                      </svg>
                    ) : file ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10887a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 12 18 15 15"/><line x1="12" y1="12" x2="12" y2="18"/>
                      </svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
                        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                      </svg>
                    )}
                  </div>

                  {/* Text */}
                  {status === "error" ? (
                    <div>
                      <p className="text-[14px] font-semibold text-red-600 mb-1" style={poppins}>Invalid file type</p>
                      <p className="text-[13px] text-red-400" style={poppins}>Only .xls and .xlsx files are accepted. Click to try again.</p>
                    </div>
                  ) : file ? (
                    <div>
                      <p className="text-[14px] font-semibold text-gray-900 mb-0.5" style={poppins}>{file.name}</p>
                      <p className="text-[12px] text-gray-400" style={poppins}>{formatBytes(file.size)} · Click to change file</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[14px] font-semibold text-gray-700 mb-1" style={poppins}>
                        {isDragging ? "Drop your file here" : "Drag & drop your file here"}
                      </p>
                      <p className="text-[13px] text-gray-400" style={poppins}>or <span className="text-[#10887a] font-semibold">click to browse</span> — .xls and .xlsx only</p>
                    </div>
                  )}
                </div>
              )}

              {/* Success state */}
              {status === "success" && (
                <div className="m-5 rounded-2xl bg-[#e8f5f3] border border-[#10887a]/20 p-8 flex flex-col items-center gap-3 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10887a]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[16px] font-bold text-gray-900 mb-1" style={poppins}>File uploaded successfully!</p>
                    <p className="text-[13px] text-gray-500" style={poppins}>
                      Your inventory is being processed. New and updated listings will appear in your seller dashboard shortly.
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="px-5 pb-5 flex flex-wrap items-center gap-3">
                {status === "success" ? (
                  <>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-11 items-center rounded-full bg-[#10887a] hover:bg-[#0d7368] px-7 text-sm font-bold text-white transition-colors"
                      style={poppins}
                    >
                      Upload Another File
                    </button>
                    <a
                      href="https://www.truegether.com/secure/mylistings.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center rounded-full border border-gray-200 bg-white hover:border-[#10887a] hover:text-[#10887a] px-7 text-sm font-semibold text-gray-700 transition-colors"
                      style={poppins}
                    >
                      View My Listings →
                    </a>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleUpload}
                      disabled={status !== "ready"}
                      className={`inline-flex h-11 items-center gap-2 rounded-full px-7 text-sm font-bold text-white transition-colors ${
                        status === "ready"
                          ? "bg-[#10887a] hover:bg-[#0d7368]"
                          : status === "uploading"
                          ? "bg-[#10887a]/70 cursor-not-allowed"
                          : "bg-gray-200 cursor-not-allowed text-gray-400"
                      }`}
                      style={poppins}
                    >
                      {status === "uploading" ? (
                        <>
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                          </svg>
                          Uploading…
                        </>
                      ) : (
                        <>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
                            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                          </svg>
                          Upload File
                        </>
                      )}
                    </button>
                    {file && status !== "uploading" && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-[13px] font-medium text-gray-400 hover:text-gray-600 transition-colors"
                        style={poppins}
                      >
                        Remove
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Quick tips */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-[14px] font-bold text-gray-900 mb-4" style={poppins}>Before you upload</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: "📄", tip: "File must be .xls or .xlsx format." },
                  { icon: "🔑", tip: "Every row needs a UNIQUEID — it's how TrueGether identifies and updates your listings." },
                  { icon: "📋", tip: "Do not change the first two header rows — column order must match the template." },
                  { icon: "📑", tip: "Only the first workbook (sheet tab) is imported." },
                  { icon: "✅", tip: "TITLE, DESCRIPTION, PRICE, QUANTITY, CONDITION, and CATEGORY are required." },
                  { icon: "🔄", tip: "Re-uploading a file with the same UNIQUEID updates existing listings, not duplicates." },
                ].map(({ icon, tip }) => (
                  <div key={tip} className="flex items-start gap-3">
                    <span className="text-base shrink-0 mt-0.5">{icon}</span>
                    <span className="text-[13px] text-gray-600 leading-relaxed" style={poppins}>{tip}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap gap-4">
                <a
                  href="https://www.truegether.com/sampleinventoryfile/sample.xls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#10887a] hover:text-[#0d7368] transition-colors"
                  style={poppins}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download sample (without variations)
                </a>
                <a
                  href="https://www.truegether.com/sampleinventoryfile/sampleWithVariations.xls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#10887a] hover:text-[#0d7368] transition-colors"
                  style={poppins}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download sample (with variations)
                </a>
                <a
                  href="/learn-more"
                  onClick={nav("learn-more")}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-gray-500 hover:text-[#10887a] transition-colors"
                  style={poppins}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  Full column reference guide
                </a>
              </div>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}
