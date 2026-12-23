import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FileText, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useQuotationModal } from './QuotationContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/products', label: 'Products' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { openQuotationModal } = useQuotationModal();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'border-b border-[#D9E2EC]'
      }`}
    >
      {/* Top Corporate Utility Bar */}
      <div className="hidden bg-[#102A43] text-xs text-[#D9E2EC] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#1677D2]" aria-hidden="true" />
              Pokhara, Nepal &bull; Serving Pokhara, Mustang &amp; Beyond
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-[#63B3ED]"
            >
              <Phone className="h-3.5 w-3.5 text-[#1677D2]" aria-hidden="true" />
              {COMPANY.phoneDisplay}
            </a>
            <span className="text-[#486581]" aria-hidden="true">
              |
            </span>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-[#63B3ED]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-all duration-200 sm:px-6 ${
            scrolled ? 'h-20 sm:h-24' : 'h-24 sm:h-28'
          }`}
        >
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3.5 rounded-md focus-visible:outline-none sm:gap-4"
            aria-label={`${COMPANY.name} — Home`}
          >
            <img
              src="/assets/logo.png"
              alt="Powerline Engineering Pvt. Ltd. Logo"
              width={88}
              height={88}
              className={`shrink-0 rounded-full border border-[#D9E2EC] bg-white object-contain shadow-xs transition-all duration-200 ${
                scrolled ? 'h-14 w-14 sm:h-16 sm:w-16' : 'h-16 w-16 sm:h-20 sm:w-20'
              }`}
            />
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-[#102A43] sm:text-lg xl:text-xl">
                POWERLINE ENGINEERING
              </span>
              <span className="mt-0.5 block font-mono text-[11px] font-medium tracking-wide text-[#486581] uppercase sm:text-xs">
                Pvt. Ltd. &bull; Pokhara, Nepal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-[15px] font-semibold transition ${
                    isActive
                      ? 'bg-[#F0F4F8] text-[#1677D2]'
                      : 'text-[#263445] hover:bg-[#F4F6F8] hover:text-[#102A43]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2.5 xl:flex">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD2D9] px-3 py-2 text-xs font-semibold text-[#102A43] transition hover:border-[#102A43] hover:bg-[#F4F6F8]"
            >
              <Phone className="h-3.5 w-3.5 text-[#1677D2]" aria-hidden="true" />
              Call Now
            </a>
            <button
              type="button"
              onClick={() => openQuotationModal()}
              className="inline-flex items-center gap-2 rounded-md bg-[#1677D2] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1261AD]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Request a Quotation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => openQuotationModal()}
              className="hidden rounded-md bg-[#1677D2] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1261AD] sm:inline-flex sm:items-center sm:gap-1.5"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Quote
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center rounded-md border border-[#D9E2EC] p-2 text-[#102A43] transition hover:bg-[#F4F6F8]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#D9E2EC] bg-white px-4 pb-5 pt-3 shadow-lg xl:hidden"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#102A43] text-white'
                      : 'text-[#263445] hover:bg-[#F4F6F8]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#D9E2EC] pt-4">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#102A43] px-3 py-2.5 text-xs font-semibold text-[#102A43]"
            >
              <Phone className="h-4 w-4 text-[#1677D2]" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#1677D2] bg-[#F0F7FF] px-3 py-2.5 text-xs font-semibold text-[#102A43]"
            >
              <MessageCircle className="h-4 w-4 text-[#1677D2]" aria-hidden="true" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuotationModal();
              }}
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#1677D2] px-4 py-3 text-sm font-semibold text-white"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Request a Quotation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
