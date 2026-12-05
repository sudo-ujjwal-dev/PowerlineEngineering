import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SERVICE_GROUPS } from '../data/services';
import { useQuotationModal } from './QuotationContext';

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.29-.04-1.31-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
    </svg>
  );
}

export function Footer() {
  const { openQuotationModal } = useQuotationModal();
  const hasFacebookLink = Boolean(COMPANY.facebookUrl);

  return (
    <footer className="bg-[#102A43] pb-16 text-[#D9E2EC] sm:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="Powerline Engineering Pvt. Ltd."
                width={48}
                height={48}
                className="h-12 w-12 rounded-full border border-white/20 bg-white object-cover"
              />
              <div>
                <h2 className="text-base font-bold text-white">{COMPANY.name}</h2>
                <p className="font-mono text-xs text-[#9FB3C8]">Pokhara, Nepal</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#BCCCDC]">
              Electrical engineering company delivering EV charging infrastructure, LT panels,
              switchgear protection, chemical earthing, solar systems, UPS/battery installations, and
              Annual Maintenance Contracts across Pokhara, Mustang, and Nepal.
            </p>

            {/* Social & Quick Messaging Icons */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Powerline Engineering on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition hover:border-[#1677D2] hover:bg-[#1677D2]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={COMPANY.phoneHref}
                aria-label="Call Powerline Engineering"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition hover:border-[#1677D2] hover:bg-[#1677D2]"
              >
                <Phone className="h-4 w-4" />
              </a>
              {/* Client will populate COMPANY.facebookUrl in src/data/company.ts */}
              {hasFacebookLink ? (
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Powerline Engineering on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition hover:border-[#1677D2] hover:bg-[#1677D2]"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              ) : (
                <span
                  role="img"
                  aria-label="Facebook page icon (URL to be added by company)"
                  title="Facebook page link pending — update facebookUrl in src/data/company.ts"
                  className="inline-flex h-10 w-10 cursor-default items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/80"
                >
                  <FacebookIcon className="h-4 w-4" />
                </span>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#BCCCDC] transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#BCCCDC] transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#BCCCDC] transition hover:text-white">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-[#BCCCDC] transition hover:text-white">
                  Our Projects
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-[#BCCCDC] transition hover:text-white">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-[#BCCCDC] transition hover:text-white">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#BCCCDC] transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Engineering Divisions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Service Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_GROUPS.map((group) => (
                <li key={group.id}>
                  <Link
                    to={`/services#${group.id}`}
                    className="text-[#BCCCDC] transition hover:text-white"
                  >
                    {group.title}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openQuotationModal()}
              className="mt-5 inline-flex items-center rounded-md bg-[#1677D2] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1261AD]"
            >
              Request a Quotation
            </button>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">Contact Desk</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#BCCCDC]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1677D2]" aria-hidden="true" />
                <span>{COMPANY.placeholders.streetAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#1677D2]" aria-hidden="true" />
                <a href={COMPANY.phoneHref} className="font-medium text-white hover:underline">
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1677D2]" aria-hidden="true" />
                <span>
                  <span className="block text-white">{COMPANY.placeholders.email}</span>
                  <span className="text-xs text-[#9FB3C8]">
                    ({COMPANY.placeholders.emailStatusNote})
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1677D2]" aria-hidden="true" />
                <span className="text-xs leading-relaxed">{COMPANY.placeholders.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#9FB3C8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name} All rights reserved.
          </p>
          <p className="font-mono">powerlineengineering.com.np</p>
        </div>
      </div>
    </footer>
  );
}
