import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { QuotationForm } from './QuotationForm';
import type { QuotationServiceOption } from '../lib/quotationValidation';

interface QuotationModalOptions {
  service?: QuotationServiceOption | string;
  subjectHint?: string;
}

interface QuotationContextValue {
  openQuotationModal: (options?: QuotationModalOptions) => void;
  closeQuotationModal: () => void;
}

const QuotationContext = createContext<QuotationContextValue | null>(null);

export function useQuotationModal(): QuotationContextValue {
  const ctx = useContext(QuotationContext);
  if (!ctx) {
    throw new Error('useQuotationModal must be used inside QuotationProvider');
  }
  return ctx;
}

export function QuotationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<QuotationModalOptions>({});

  const openQuotationModal = useCallback((options?: QuotationModalOptions) => {
    setPrefill(options ?? {});
    setIsOpen(true);
  }, []);

  const closeQuotationModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <QuotationContext.Provider value={{ openQuotationModal, closeQuotationModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quotation-modal-title"
          onClick={closeQuotationModal}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#D9E2EC] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D9E2EC] bg-[#102A43] px-6 py-4 text-white">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#9FB3C8] uppercase">
                  Engineering Desk Enquiry
                </p>
                <h2 id="quotation-modal-title" className="text-lg font-bold text-white">
                  Request a Quotation
                </h2>
              </div>
              <button
                type="button"
                onClick={closeQuotationModal}
                aria-label="Close quotation modal"
                className="rounded-md p-2 text-[#BCCCDC] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <QuotationForm
                initialService={prefill.service}
                initialDescription={
                  prefill.subjectHint ? `Enquiry regarding: ${prefill.subjectHint}\n\n` : ''
                }
                compact
              />
            </div>
          </div>
        </div>
      )}
    </QuotationContext.Provider>
  );
}
