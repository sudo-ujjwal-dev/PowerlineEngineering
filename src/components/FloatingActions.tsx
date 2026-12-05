import { FileText, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useQuotationModal } from './QuotationContext';

export function FloatingActions() {
  const { openQuotationModal } = useQuotationModal();

  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp Button */}
      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Powerline Engineering on WhatsApp"
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2.5 rounded-full border border-white/20 bg-[#102A43] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1677D2] sm:inline-flex"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white">
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span>WhatsApp</span>
      </a>

      {/* Mobile-Friendly Sticky Action Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#D9E2EC] bg-white/95 backdrop-blur-md sm:hidden"
        role="region"
        aria-label="Quick contact actions"
      >
        <a
          href={COMPANY.phoneHref}
          className="flex items-center justify-center gap-1.5 border-r border-[#D9E2EC] py-3 text-xs font-semibold text-[#102A43] active:bg-[#F4F6F8]"
        >
          <Phone className="h-4 w-4 text-[#1677D2]" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={COMPANY.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 border-r border-[#D9E2EC] py-3 text-xs font-semibold text-[#102A43] active:bg-[#F4F6F8]"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openQuotationModal()}
          className="flex items-center justify-center gap-1.5 bg-[#1677D2] py-3 text-xs font-semibold text-white active:bg-[#1261AD]"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          Quote
        </button>
      </div>
    </>
  );
}
