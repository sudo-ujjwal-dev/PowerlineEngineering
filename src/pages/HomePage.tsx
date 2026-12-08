import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useQuotationModal } from '../components/QuotationContext';
import { QuotationForm } from '../components/QuotationForm';
import { COMPANY } from '../data/company';
import { SERVICE_GROUPS } from '../data/services';
import { PROJECTS } from '../data/projects';

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Protection-First Standards',
    description:
      'Every deployment integrates properly rated MCCB, MCB, RCCB, RCBO, surge protection, and low-resistance chemical earthing.',
  },
  {
    icon: Compass,
    title: 'Proven in Challenging Terrain',
    description:
      'From Pokhara commercial sites to high-altitude installations in Mustang, our team executes reliable field engineering across Nepal.',
  },
  {
    icon: Wrench,
    title: 'Installation to Long-Term AMC',
    description:
      'We handle initial wiring and commissioning as well as diagnostics, battery testing, fault repair, and Annual Maintenance Contracts.',
  },
  {
    icon: Phone,
    title: 'Direct Engineering Support',
    description:
      'Speak directly with our technical team via phone or WhatsApp for site evaluations, load checks, and prompt quotation turnarounds.',
  },
];

export function HomePage() {
  const { openQuotationModal } = useQuotationModal();
  const featuredProjects = PROJECTS.slice(0, 3);
  const serviceCardsRef = useRef<HTMLDivElement>(null);
  const [revealedServiceGroups, setRevealedServiceGroups] = useState<Set<string>>(
    () => new Set(),
  );

  useEffect(() => {
    const cards = serviceCardsRef.current?.querySelectorAll('article[data-service-card]');
    if (!cards?.length) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setRevealedServiceGroups(new Set(SERVICE_GROUPS.map((group) => group.id)));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const newlyRevealed: string[] = [];
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const groupId = entry.target.getAttribute('data-service-card');
          observer.unobserve(entry.target);
          if (groupId) newlyRevealed.push(groupId);
        }

        if (newlyRevealed.length > 0) {
          setRevealedServiceGroups((current) => new Set([...current, ...newlyRevealed]));
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page">
      <SeoHead
        title="Powerline Engineering Pvt. Ltd. | Electrical, EV Charging & Solar Engineering — Nepal"
        description="Powerline Engineering Pvt. Ltd. provides EV charger installation, LT electrical panels, MCB/MCCB/RCCB protection, chemical earthing, solar power, UPS/inverter systems, and AMC services in Pokhara, Mustang, and Nepal."
        path="/"
      />

      {/* HERO SECTION */}
      <section className="bg-engineering-grid relative overflow-hidden bg-[#102A43] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-3.5 py-2.5 shadow-sm shadow-black/10 backdrop-blur-md">
              <img
                src="/assets/logo.png"
                alt="Powerline Engineering Logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-white/50 bg-white object-cover"
              />
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold leading-tight tracking-normal text-white">
                  {COMPANY.name}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium leading-tight text-[#B9D4EA]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  Pokhara, Nepal
                </span>
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Reliable Electrical, EV Charging &amp; Backup Power Engineering
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D9E2EC]">
              Powerline Engineering Pvt. Ltd. designs, installs, and maintains EV charging
              stations, LT distribution panels, protection switchgear, chemical earthing, solar PV
              systems, and commercial UPS/battery banks across Pokhara, Mustang, and Nepal.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-md bg-[#1677D2] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1261AD]"
              >
                Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => openQuotationModal()}
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#102A43]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Request a Quotation
              </button>
            </div>

            {/* Direct Call Now & WhatsApp Row */}
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-6">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#0B1F33] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#63B3ED]"
              >
                <Phone className="h-4 w-4 text-[#63B3ED]" aria-hidden="true" />
                Call Now: {COMPANY.phoneDisplay}
              </a>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#25D366]/20"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Right Column: Authentic Field Photography Mosaic */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 overflow-hidden rounded-lg border border-white/15 bg-[#0B1F33]">
                <img
                  src="/assets/images/photo-24.webp"
                  alt="Powerline Engineering team commissioning dual DC EV fast chargers in Marpha, Mustang"
                  className="h-64 w-full object-cover object-center sm:h-72"
                  loading="eager"
                />
                <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-xs text-[#BCCCDC]">
                  <span className="font-medium text-white">EV Fast Charging Commissioning</span>
                  <span className="font-mono text-[#63B3ED]">Marpha, Mustang</span>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-white/15 bg-[#0B1F33]">
                <img
                  src="/assets/images/photo-10.webp"
                  alt="Three-phase LT distribution panel with copper busbars and MCCBs"
                  className="h-36 w-full object-cover sm:h-40"
                  loading="eager"
                />
                <div className="px-3 py-2 text-xs font-medium text-[#D9E2EC]">
                  LT Panels &amp; MCCB Switchgear
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-white/15 bg-[#0B1F33]">
                <img
                  src="/assets/images/photo-27.webp"
                  alt="200 kVA NEEK transformer and overhead pole assembly in Mustang"
                  className="h-36 w-full object-cover sm:h-40"
                  loading="eager"
                />
                <div className="px-3 py-2 text-xs font-medium text-[#D9E2EC]">
                  200 kVA Transformer &amp; HT/LT
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES — 4 TECHNICAL DIVISIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D9E2EC] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-[#1677D2] uppercase">
              Core Engineering Divisions
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#102A43] sm:text-3xl">
              Specialized Electrical &amp; Power Services
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677D2] transition hover:text-[#102A43]"
          >
            Explore all 8 confirmed services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div ref={serviceCardsRef} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICE_GROUPS.map((group, idx) => {
            const groupImages = [
              '/assets/images/photo-1.webp',
              '/assets/images/photo-5.webp',
              '/assets/images/photo-22.webp',
              '/assets/images/photo-21.webp',
            ];
            return (
              <article
                key={group.id}
                data-service-card={group.id}
                style={{ transitionDelay: `${idx * 100}ms` }}
                className={`group grid grid-cols-1 overflow-hidden rounded-lg border border-[#D9E2EC] bg-white transition-all duration-700 ease-out hover:border-[#1677D2] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none sm:grid-cols-12 ${
                  revealedServiceGroups.has(group.id)
                    ? 'translate-y-0 scale-100 opacity-100'
                    : 'translate-y-4 scale-[0.98] opacity-0'
                }`}
              >
                <div className="sm:col-span-5">
                  <img
                    src={groupImages[idx]}
                    alt={group.title}
                    decoding="async"
                    className="h-52 w-full object-cover sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#1677D2]">
                        {group.number}
                      </span>
                      <span className="rounded bg-[#F0F4F8] px-2 py-0.5 font-mono text-[11px] font-medium text-[#486581]">
                        {group.label}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-bold text-[#102A43]">{group.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52606D]">{group.summary}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[#263445]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#1677D2]"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center gap-4 border-t border-[#F0F4F8] pt-4">
                    <Link
                      to={`/services#${group.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#102A43] transition hover:text-[#1677D2]"
                    >
                      View Division Scope
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* COMPANY OVERVIEW & WHY CHOOSE US */}
      <section className="border-y border-[#D9E2EC] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#D9E2EC] bg-[#F4F6F8]">
              <img
                src="/assets/images/photo-18.webp"
                alt="Powerline Engineering engineer inspecting DC fast charger power cabinet"
                decoding="async"
                className="h-80 w-full object-cover object-top"
              />
              <div className="border-t border-[#D9E2EC] bg-[#F4F6F8] p-4">
                <p className="font-mono text-xs font-semibold text-[#1677D2] uppercase">
                  Pokhara-Based Engineering Team
                </p>
                <p className="mt-1 text-sm text-[#263445]">
                  Hands-on field execution across EV infrastructure, LT distribution, grounding, and
                  power backup systems.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#1677D2] uppercase">
              Company Overview &amp; Approach
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#102A43] sm:text-3xl">
              Practical Engineering Built for Safety and Uptime
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52606D]">
              Headquartered in Pokhara, {COMPANY.name} supports commercial properties, hospitality
              businesses, and EV charging operators with compliant electrical installations,
              protection upgrades, and structured maintenance services.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-md border border-[#D9E2EC] bg-[#F4F6F8] p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded bg-[#102A43] text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-bold text-[#102A43]">{item.title}</h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#52606D]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677D2] hover:text-[#102A43]"
              >
                Learn more about Powerline Engineering
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D9E2EC] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-[#1677D2] uppercase">
              Field Operations
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#102A43] sm:text-3xl">
              Featured Field Work — Pokhara &amp; Mustang
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677D2] transition hover:text-[#102A43]"
          >
            View Project Portfolio
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[#D9E2EC] bg-white"
            >
              <div className="relative h-52 overflow-hidden bg-[#102A43]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded bg-[#102A43]/90 px-2.5 py-1 text-xs font-semibold text-white">
                  <MapPin className="h-3 w-3 text-[#63B3ED]" aria-hidden="true" />
                  {project.location}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#1677D2] uppercase">
                    {project.serviceCategory}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#102A43]">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52606D]">
                    {project.shortDescription}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#F0F4F8] pt-3 text-[11px] text-[#627D98]">
                  {project.recordNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT & DIRECT QUOTATION SECTION */}
      <section className="bg-engineering-grid-light border-t border-[#D9E2EC] bg-[#F4F6F8]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#1677D2] uppercase">
              Direct Consultation
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#102A43] sm:text-3xl">
              Request an Engineering Quotation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52606D]">
              Share your site location, service category, and project scope. Our team responds with
              site inspection availability and technical quotation details.
            </p>

            <div className="mt-6 space-y-3 rounded-lg border border-[#D9E2EC] bg-white p-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-[#1677D2]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#627D98] uppercase">Phone / Hotline</p>
                  <a
                    href={COMPANY.phoneHref}
                    className="text-sm font-bold text-[#102A43] hover:text-[#1677D2]"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#F0F4F8] pt-3">
                <MessageCircle className="mt-0.5 h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#627D98] uppercase">WhatsApp</p>
                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#1677D2] hover:underline"
                  >
                    Chat on WhatsApp ({COMPANY.phoneDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#F0F4F8] pt-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#1677D2]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#627D98] uppercase">Office Location</p>
                  <p className="text-sm text-[#263445]">Jalpa-Road, Pokhara-8, Kaski</p>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-[#D9E2EC] bg-white">
                <iframe
                  title="Powerline Engineering office location on Google Maps"
                  src="https://www.google.com/maps?q=28.2117901%2C83.9824295&z=17&output=embed"
                  className="block h-56 w-full border-0"
                  loading="lazy"
                />
                <a
                  href="https://www.google.com/maps/place/28%C2%B012'42.4%22N+83%C2%B058'56.8%22E/@28.2117195,83.981516,18.3z/data=!4m4!3m3!8m2!3d28.2117901!4d83.9824295?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-3 text-sm font-semibold text-[#1677D2] hover:underline"
                >
                  Open location in Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#D9E2EC] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <QuotationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
