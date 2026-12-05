import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Eye, Shield, Target } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { useQuotationModal } from '../components/QuotationContext';
import { COMPANY } from '../data/company';

const CORE_VALUES = [
  {
    icon: Shield,
    title: 'Electrical Safety & Code Compliance',
    description:
      'Proper breaker coordination, earthing resistance, and insulated terminations are treated as non-negotiable foundations on every site.',
  },
  {
    icon: CheckCircle2,
    title: 'Workmanship Integrity',
    description:
      'Clean cable dressing, crimped lugs, clear circuit labeling, and thorough post-installation verification before handover.',
  },
  {
    icon: Compass,
    title: 'Adaptability Across Terrain',
    description:
      'Prepared to execute projects smoothly in urban Pokhara hubs as well as remote high-altitude locations such as Mustang.',
  },
  {
    icon: Target,
    title: 'Accountable Long-Term Support',
    description:
      'Ongoing troubleshooting, battery health diagnostics, and Annual Maintenance Contracts to protect client infrastructure.',
  },
];

export function AboutPage() {
  const { openQuotationModal } = useQuotationModal();

  return (
    <>
      <SeoHead
        title="About Us | Powerline Engineering Pvt. Ltd."
        description="Learn about Powerline Engineering Pvt. Ltd., an electrical, EV charging, solar, and power backup engineering company based in Pokhara, Nepal."
        path="/about"
      />

      <PageBanner
        eyebrow="About The Company"
        title="Engineering Safe, Dependable Power Infrastructure in Nepal"
        description="Powerline Engineering Pvt. Ltd. is an electrical engineering startup headquartered in Pokhara, Nepal, focused on EV charging, LT electrical distribution, grounding, solar, and backup power."
        currentPage="About Us"
      />

      {/* Company Introduction & Background */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest text-[#1677D2] uppercase">
                Company Introduction
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#102A43] sm:text-3xl">
                Who We Are
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#263445]">
                <strong>{COMPANY.name}</strong> is a Nepal-based electrical engineering company
                operating out of Pokhara. We work with commercial enterprises, hospitality venues,
                EV charging operators, and property owners who require technically sound electrical
                installations, protective switchgear, reliable earthing, and dependable backup power.
              </p>
            </div>

            <div className="rounded-lg border border-[#D9E2EC] bg-white p-6">
              <h3 className="text-lg font-bold text-[#102A43]">Company Background</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52606D]">
                Founded as a specialized engineering startup, Powerline Engineering Pvt. Ltd. brings
                practical field expertise across emerging electric mobility infrastructure and core
                low-tension electrical systems — including work in Pokhara and Mustang.
              </p>
              <p className="mt-3 rounded border border-dashed border-[#CBD2D9] bg-[#F4F6F8] px-3.5 py-2.5 text-xs text-[#486581]">
                <strong>Profile Placeholder:</strong> Official incorporation year, leadership
                profiles, and verified statutory registration details ({COMPANY.placeholders.registrationNote}) will be updated here once provided by company management.
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#D9E2EC] bg-white">
              <img
                src="/assets/images/photo-29.webp"
                alt="Powerline Engineering technicians working on transformer and heavy three-phase cable termination"
                className="h-72 w-full object-cover"
              />
              <div className="p-4">
                <p className="font-mono text-xs font-semibold text-[#1677D2] uppercase">
                  Field Execution
                </p>
                <p className="mt-1 text-sm text-[#263445]">
                  Powerline Engineering technicians performing outdoor transformer and feeder cable
                  termination in Mustang.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[#D9E2EC] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
          <div className="rounded-lg border border-[#D9E2EC] bg-[#F4F6F8] p-7">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#102A43] text-white">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#102A43]">Our Mission</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#263445]">
              To deliver safe, technically disciplined electrical, EV charging, solar, and backup
              power installations across Nepal through proper protection engineering, transparent
              communication, and dependable maintenance support.
            </p>
          </div>

          <div className="rounded-lg border border-[#D9E2EC] bg-[#102A43] p-7 text-white">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#1677D2] text-white">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-white">Our Vision</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D9E2EC]">
              To become a trusted regional engineering partner supporting Nepal’s transition toward
              modern EV charging corridors, resilient electrical distribution, and clean energy
              reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#1677D2] uppercase">
            Engineering Principles
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-[#102A43] sm:text-3xl">Core Values</h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-lg border border-[#D9E2EC] bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#F0F4F8] text-[#1677D2]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#102A43]">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52606D]">{val.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#D9E2EC] bg-white p-8 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-bold text-[#102A43]">
              Planning an Electrical or EV Charging Project?
            </h3>
            <p className="mt-1 text-sm text-[#52606D]">
              Review our eight engineering services or request a site-specific quotation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-[#102A43] px-5 py-2.5 text-sm font-semibold text-[#102A43] transition hover:bg-[#102A43] hover:text-white"
            >
              View Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => openQuotationModal()}
              className="rounded-md bg-[#1677D2] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1261AD]"
            >
              Request a Quotation
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
