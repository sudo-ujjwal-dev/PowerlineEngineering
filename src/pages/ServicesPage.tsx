import { Check, FileText, MessageCircle } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { ServiceIcon } from '../components/ServiceIcon';
import { useQuotationModal } from '../components/QuotationContext';
import { COMPANY } from '../data/company';
import { ENGINEERING_SERVICES, SERVICE_GROUPS } from '../data/services';

export function ServicesPage() {
  const { openQuotationModal } = useQuotationModal();

  return (
    <>
      <SeoHead
        title="Our Services | Powerline Engineering Pvt. Ltd."
        description="EV charger installation, electrical installation, MCB/MCCB/RCCB/RCBO protection, chemical earthing, solar power, UPS/inverter/battery systems, troubleshooting, and AMC in Nepal."
        path="/services"
      />

      <PageBanner
        eyebrow="Engineering Service Scope"
        title="Our Services"
        description="Eight specialized electrical, EV charging, solar, backup power, and maintenance services organized across four core engineering divisions."
        currentPage="Our Services"
      />

      {/* Sticky Division Anchor Bar */}
      <div className="border-b border-[#D9E2EC] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 sm:px-6">
          <span className="mr-2 font-mono text-xs font-semibold text-[#627D98] uppercase">
            Divisions:
          </span>
          {SERVICE_GROUPS.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-md border border-[#D9E2EC] bg-[#F4F6F8] px-3 py-1.5 text-xs font-semibold text-[#102A43] transition hover:border-[#1677D2] hover:text-[#1677D2]"
            >
              {group.label}
            </a>
          ))}
        </div>
      </div>

      {/* 4 Service Groups */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6">
        {SERVICE_GROUPS.map((group) => {
          const services = ENGINEERING_SERVICES.filter((s) => s.groupId === group.id);

          return (
            <section
              key={group.id}
              id={group.id}
              className="scroll-mt-24 space-y-6"
              aria-labelledby={`group-heading-${group.id}`}
            >
              {/* Division Header */}
              <div className="flex flex-col justify-between gap-4 border-b-2 border-[#102A43] pb-4 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#1677D2] uppercase">
                    {group.number} &mdash; {group.label}
                  </span>
                  <h2
                    id={`group-heading-${group.id}`}
                    className="mt-1 text-2xl font-bold text-[#102A43]"
                  >
                    {group.title}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#52606D]">{group.summary}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#D9E2EC] bg-white px-2.5 py-1 text-xs font-medium text-[#263445]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Detailed Service Modules (alternating image side for visual rhythm) */}
              <div className="space-y-6">
                {services.map((service, index) => {
                  const imageRight = index % 2 === 1;
                  return (
                    <article
                      key={service.id}
                      id={service.slug}
                      className="grid grid-cols-1 overflow-hidden rounded-lg border border-[#D9E2EC] bg-white shadow-2xs lg:grid-cols-12"
                    >
                      <div
                        className={`relative min-h-60 bg-[#102A43] lg:col-span-5 ${
                          imageRight ? 'lg:order-2' : ''
                        }`}
                      >
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          decoding="async"
                          className="h-full max-h-96 w-full object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded bg-[#102A43]/90 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                          {service.code}
                        </span>
                      </div>

                      <div
                        className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${
                          imageRight ? 'lg:order-1' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F0F4F8] text-[#1677D2]">
                              <ServiceIcon name={service.iconName} className="h-5 w-5" />
                            </span>
                            <h3 className="text-xl font-bold text-[#102A43]">{service.title}</h3>
                          </div>

                          <p className="mt-3 text-sm font-medium leading-relaxed text-[#263445]">
                            {service.shortDescription}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[#52606D]">
                            {service.detailedDescription}
                          </p>

                          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#F0F4F8] pt-4 sm:grid-cols-2">
                            <div>
                              <h4 className="font-mono text-xs font-semibold text-[#102A43] uppercase">
                                Included Scope
                              </h4>
                              <ul className="mt-2 space-y-1.5">
                                {service.scopeItems.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-xs text-[#263445]"
                                  >
                                    <Check
                                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1677D2]"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-mono text-xs font-semibold text-[#102A43] uppercase">
                                Typical Applications
                              </h4>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {service.idealFor.map((app) => (
                                  <span
                                    key={app}
                                    className="rounded bg-[#F4F6F8] px-2.5 py-1 text-xs font-medium text-[#486581]"
                                  >
                                    {app}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F0F4F8] pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              openQuotationModal({
                                service: service.title,
                              })
                            }
                            className="inline-flex items-center gap-2 rounded-md bg-[#1677D2] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1261AD]"
                          >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            Request Quotation
                          </button>
                          <a
                            href={COMPANY.whatsappPrefillUrl(
                              `Hello Powerline Engineering, I would like to enquire about ${service.title}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD2D9] px-4 py-2.5 text-xs font-semibold text-[#102A43] transition hover:border-[#102A43] hover:bg-[#F4F6F8]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                            WhatsApp Enquiry
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
