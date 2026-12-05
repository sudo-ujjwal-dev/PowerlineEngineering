import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { QuotationForm } from '../components/QuotationForm';
import { SeoHead } from '../components/SeoHead';
import { useQuotationModal } from '../components/QuotationContext';
import { COMPANY } from '../data/company';

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.29-.04-1.31-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
    </svg>
  );
}

export function ContactPage() {
  const { openQuotationModal } = useQuotationModal();
  const hasFacebookUrl = Boolean(COMPANY.facebookUrl);

  return (
    <>
      <SeoHead
        title="Contact Us & Request a Quotation | Powerline Engineering Pvt. Ltd."
        description="Contact Powerline Engineering Pvt. Ltd. in Pokhara, Nepal via phone, WhatsApp, or submit an online quotation request for electrical, EV charging, solar, and backup projects."
        path="/contact"
      />

      <PageBanner
        eyebrow="Engineering Desk"
        title="Contact Us & Request a Quotation"
        description="Reach our engineering team directly by phone or WhatsApp, or submit your project details below for a structured quotation."
        currentPage="Contact Us"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Contact Details & Map Placeholder */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-[#D9E2EC] bg-white p-6">
              <h2 className="text-lg font-bold text-[#102A43]">Company Contact Information</h2>
              <p className="mt-1 text-xs text-[#627D98]">
                Direct phone and WhatsApp are active; office street address, email, and hours show
                placeholders until verified by management.
              </p>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1677D2]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#627D98] uppercase">
                      Official Office Address (Placeholder)
                    </dt>
                    <dd className="mt-0.5 text-[#263445]">{COMPANY.placeholders.streetAddress}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#F0F4F8] pt-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1677D2]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#627D98] uppercase">
                      Phone / Engineering Hotline
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={COMPANY.phoneHref}
                        className="font-bold text-[#102A43] hover:text-[#1677D2]"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                      <span className="mt-0.5 block text-xs text-[#627D98]">
                        (Optional office landline placeholder if different)
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#F0F4F8] pt-4">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#627D98] uppercase">WhatsApp</dt>
                    <dd className="mt-0.5">
                      <a
                        href={COMPANY.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#1677D2] hover:underline"
                      >
                        Chat on WhatsApp ({COMPANY.phoneDisplay})
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#F0F4F8] pt-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1677D2]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#627D98] uppercase">
                      Official Email (Placeholder)
                    </dt>
                    <dd className="mt-0.5">
                      <span className="font-medium text-[#102A43]">
                        {COMPANY.placeholders.email}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#627D98]">
                        {COMPANY.placeholders.emailStatusNote}
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#F0F4F8] pt-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1677D2]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#627D98] uppercase">
                      Business Hours (Placeholder)
                    </dt>
                    <dd className="mt-0.5 text-[#263445]">{COMPANY.placeholders.businessHours}</dd>
                  </div>
                </div>
              </dl>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#D9E2EC] pt-5">
                {hasFacebookUrl ? (
                  <a
                    href={COMPANY.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Powerline Engineering Facebook Page"
                    className="inline-flex items-center gap-2 rounded-md border border-[#CBD2D9] px-3.5 py-2 text-xs font-semibold text-[#102A43] transition hover:border-[#1677D2] hover:text-[#1677D2]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#1677D2]" />
                    Facebook
                  </a>
                ) : (
                  <span
                    role="img"
                    aria-label="Facebook icon (company link pending)"
                    title="Facebook page link pending — configure facebookUrl in src/data/company.ts"
                    className="inline-flex items-center gap-2 rounded-md border border-dashed border-[#CBD2D9] px-3.5 py-2 text-xs font-medium text-[#52606D]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#1677D2]" />
                    Facebook (Link Pending)
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => openQuotationModal()}
                  className="inline-flex items-center rounded-md bg-[#102A43] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1677D2]"
                >
                  Quick Quote Modal
                </button>
              </div>
            </div>

            {/* Verified Location Map Placeholder */}
            <div className="rounded-lg border border-dashed border-[#9FB3C8] bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#102A43]">
                <MapPin className="h-5 w-5 text-[#1677D2]" aria-hidden="true" />
                <h3 className="text-sm font-bold">Business Location Map (Placeholder)</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#52606D]">
                To avoid displaying an inaccurate street pin, an interactive Google Map embed is
                held back until Powerline Engineering Pvt. Ltd. confirms its exact verified office
                address and coordinates in Pokhara, Nepal.
              </p>
              <div className="mt-4 flex h-40 items-center justify-center rounded-md border border-[#D9E2EC] bg-[#F4F6F8] px-4 text-center">
                <p className="font-mono text-xs text-[#627D98]">
                  Map Embed Ready &mdash; Awaiting Verified Pokhara Coordinates
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Full Quotation Request Form */}
          <div
            id="quotation"
            className="scroll-mt-24 rounded-lg border border-[#D9E2EC] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 border-b border-[#F0F4F8] pb-4">
              <p className="font-mono text-xs font-semibold tracking-widest text-[#1677D2] uppercase">
                Quotation Request Form
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#102A43]">
                Submit Your Project Requirements
              </h2>
              <p className="mt-1.5 text-sm text-[#52606D]">
                Fill in your contact details, required service, and site location. Required fields
                are marked with <span className="text-red-600">*</span>.
              </p>
            </div>

            <QuotationForm />
          </div>
        </div>
      </section>
    </>
  );
}
