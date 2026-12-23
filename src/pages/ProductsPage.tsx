import { useState } from 'react';
import { Info, MessageCircle, Send } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { useQuotationModal } from '../components/QuotationContext';
import { COMPANY } from '../data/company';
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory } from '../data/products';

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const { openQuotationModal } = useQuotationModal();

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Products Catalogue | Powerline Engineering Pvt. Ltd."
        description="Browse electrical equipment and engineering products: EV chargers, MCB/MCCB/RCCB protection devices, LT distribution panels, solar equipment, UPS/inverters, batteries, and earthing kits."
        path="/products"
      />

      <PageBanner
        eyebrow="Equipment & Supply Catalogue"
        title="Products"
        description="Engineering equipment and electrical protection components supplied and installed by Powerline Engineering Pvt. Ltd."
        currentPage="Products"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Catalogue-Only Notice */}
        <div className="mb-8 flex items-start gap-3 rounded-lg border border-[#BCCCDC] bg-white p-4 text-sm text-[#263445]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1677D2]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Enquiry-Based Equipment Catalogue:</strong> This page is a technical product
            catalogue, not an online checkout store. Brand options, kVA/ampere ratings, stock
            availability, and installation pricing are provided on quotation request.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter products by category"
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                activeCategory === category
                  ? 'bg-[#102A43] text-white'
                  : 'border border-[#D9E2EC] bg-white text-[#263445] hover:border-[#1677D2]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[#D9E2EC] bg-white transition hover:border-[#1677D2]"
            >
              <div className="relative h-56 overflow-hidden bg-[#102A43]">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded bg-[#102A43]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                  {product.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="text-lg font-bold text-[#102A43]">{product.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#52606D]">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-[#F0F4F8] pt-4">
                  <p className="text-[11px] text-[#627D98]">{product.availabilityNote}</p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openQuotationModal({
                          service: 'Product & Equipment Enquiry',
                          subjectHint: `${product.name} (${product.category})`,
                        })
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#1677D2] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1261AD]"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      Enquire Now
                    </button>
                    <a
                      href={COMPANY.whatsappPrefillUrl(
                        `Hello Powerline Engineering, I would like availability and specifications for: ${product.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp enquiry for ${product.name}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CBD2D9] px-3 py-2.5 text-xs font-semibold text-[#102A43] transition hover:border-[#102A43] hover:bg-[#F4F6F8]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
