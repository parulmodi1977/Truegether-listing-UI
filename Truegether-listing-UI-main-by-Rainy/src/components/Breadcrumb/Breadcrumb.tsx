import { product } from "@/data/listing";
import type { BreadcrumbItem } from "@/types/product.types";

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
}

const ChevronSep = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-gray-400 shrink-0" aria-hidden="true">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

function Breadcrumb({ items = product.breadcrumb }: BreadcrumbProps) {
  const lastIndex = items.length - 1;

  return (
    <nav aria-label="Breadcrumb" className="border-b border-gray-100 bg-white" itemScope itemType="https://schema.org/BreadcrumbList">
      <div className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6 lg:px-8">
        <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-gray-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {items.map((item, index) => {
            const isLast = index === lastIndex;
            return (
              <li key={index} className="flex items-center gap-1.5" itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                {isLast ? (
                  <span className="font-medium text-gray-900" aria-current="page" itemProp="name">{item.label}</span>
                ) : (
                  <>
                    <a
                      href={item.href ?? "/"}
                      itemProp="item"
                      className="transition-colors hover:text-[#04352A]"
                      onClick={item.onClick}
                    >
                      <span itemProp="name">{item.label}</span>
                    </a>
                    <ChevronSep />
                  </>
                )}
                <meta itemProp="position" content={String(index + 1)} />
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

export default Breadcrumb;
