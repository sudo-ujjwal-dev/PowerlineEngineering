import { useState } from 'react';
import { FileText, Info, MapPin } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { useQuotationModal } from '../components/QuotationContext';
import { PROJECT_LOCATIONS, PROJECTS } from '../data/projects';

export function ProjectsPage() {
  const [selectedLocation, setSelectedLocation] = useState<(typeof PROJECT_LOCATIONS)[number]>(
    'All Locations'
  );
  const { openQuotationModal } = useQuotationModal();

  const filtered =
    selectedLocation === 'All Locations'
      ? PROJECTS
      : PROJECTS.filter((p) => p.regionTag === selectedLocation);

  return (
    <>
      <SeoHead
        title="Our Projects | Powerline Engineering Pvt. Ltd."
        description="Explore documented electrical, EV fast charging, transformer, LT panel, UPS, and earthing field projects in Pokhara and Mustang, Nepal."
        path="/projects"
      />

      <PageBanner
        eyebrow="Field Portfolio"
        title="Our Projects"
        description="Documented electrical engineering, EV charging, LT switchgear, earthing, and backup power work across Pokhara and Mustang."
        currentPage="Our Projects"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Transparent Placeholder Disclosure */}
        <div className="mb-8 flex items-start gap-3 rounded-lg border border-[#BCCCDC] bg-white p-4 text-sm text-[#263445]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1677D2]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Portfolio Transparency Notice:</strong> Entries below showcase authentic site
            photographs from Powerline Engineering’s field work in <strong>Pokhara</strong> and{' '}
            <strong>Mustang</strong>. Client names, handover dates, budgets, and detailed technical
            specifications are intentionally omitted and labelled as sample records until formally
            approved for publication.
          </p>
        </div>

        {/* Location Filter */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by location">
            {PROJECT_LOCATIONS.map((loc) => (
              <button
                key={loc}
                type="button"
                role="tab"
                aria-selected={selectedLocation === loc}
                onClick={() => setSelectedLocation(loc)}
                className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
                  selectedLocation === loc
                    ? 'bg-[#102A43] text-white'
                    : 'border border-[#D9E2EC] bg-white text-[#263445] hover:border-[#1677D2]'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openQuotationModal()}
            className="inline-flex items-center gap-2 rounded-md bg-[#1677D2] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1261AD]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Discuss a Similar Project
          </button>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[#D9E2EC] bg-white transition hover:border-[#1677D2]"
            >
              <div className="relative h-56 overflow-hidden bg-[#102A43]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded bg-[#102A43]/90 px-2.5 py-1 text-xs font-semibold text-white">
                  <MapPin className="h-3.5 w-3.5 text-[#63B3ED]" aria-hidden="true" />
                  {project.location}
                </span>
                {project.isSampleRecord && (
                  <span className="absolute right-3 top-3 rounded bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#102A43] uppercase">
                    Sample Record
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#1677D2] uppercase">
                    {project.serviceCategory}
                  </p>
                  <h2 className="mt-1.5 text-lg font-bold text-[#102A43]">{project.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#52606D]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-[#F0F4F8] pt-4">
                  <p className="text-[11px] leading-relaxed text-[#627D98]">
                    {project.recordNote}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openQuotationModal({
                        service: project.serviceCategory,
                        subjectHint: `${project.title} (${project.location})`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1677D2] hover:text-[#102A43]"
                  >
                    Request Quotation for Similar Scope &rarr;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
