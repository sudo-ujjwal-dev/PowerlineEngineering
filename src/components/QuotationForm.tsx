import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import {
  QUOTATION_SERVICES,
  validateQuotationPayload,
  type QuotationValidationErrors,
} from '../lib/quotationValidation';

interface QuotationFormProps {
  initialService?: string;
  initialDescription?: string;
  compact?: boolean;
}

interface SubmissionSuccess {
  referenceId: string;
  mode: 'live' | 'local_test';
  message: string;
  missingConfig?: string[];
}

export function QuotationForm({
  initialService = '',
  initialDescription = '',
  compact = false,
}: QuotationFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(
    QUOTATION_SERVICES.includes(initialService as (typeof QUOTATION_SERVICES)[number])
      ? initialService
      : ''
  );
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState(initialDescription);
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  // Anti-spam honeypot
  const [website, setWebsite] = useState('');
  const renderedAtRef = useRef<number>(Date.now());

  const [errors, setErrors] = useState<QuotationValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (
      initialService &&
      QUOTATION_SERVICES.includes(initialService as (typeof QUOTATION_SERVICES)[number])
    ) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (initialDescription) {
      setDescription(initialDescription);
    }
  }, [initialDescription]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const payload = {
      fullName,
      phone,
      email,
      service,
      location,
      description,
      additionalRequirements,
      website,
      formRenderedAt: renderedAtRef.current,
    };

    const clientCheck = validateQuotationPayload(payload);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/quotation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            mode?: 'live' | 'local_test';
            referenceId?: string;
            message?: string;
            error?: string;
            fieldErrors?: QuotationValidationErrors;
            missingConfig?: string[];
          }
        | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error ||
            'Unable to submit your quotation request right now. Please try again or reach us via WhatsApp.'
        );
        return;
      }

      setSuccess({
        referenceId: data.referenceId || 'PLE-SUBMITTED',
        mode: data.mode === 'live' ? 'live' : 'local_test',
        message: data.message || 'Quotation request received.',
        missingConfig: data.missingConfig,
      });

      // Reset form fields cleanly
      setFullName('');
      setPhone('');
      setEmail('');
      setService('');
      setLocation('');
      setDescription('');
      setAdditionalRequirements('');
      setWebsite('');
      renderedAtRef.current = Date.now();
    } catch {
      setSubmitError(
        'Network error while submitting your request. Please check your connection or contact us directly via WhatsApp or phone.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div
        className="rounded-lg border border-[#BCCCDC] bg-[#F4F6F8] p-6"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1677D2]" />
          <div className="space-y-3">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#1677D2] uppercase">
                Reference ID: {success.referenceId}
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#102A43]">
                Quotation Request Submitted
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-[#263445]">{success.message}</p>

            {success.mode === 'local_test' && (
              <div className="rounded-md border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950">
                <p className="font-semibold">Local Test Mode Active (Email Delivery Not Configured)</p>
                <p className="mt-1">
                  Server-side validation, spam checks, and rate limiting succeeded. Live email dispatch
                  requires setting{' '}
                  <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                    {success.missingConfig?.join(', ') ||
                      'RESEND_API_KEY, QUOTATION_FROM_EMAIL, QUOTATION_TO_EMAIL'}
                  </code>{' '}
                  in your deployment environment variables.
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSuccess(null)}
                className="rounded-md border border-[#102A43] bg-white px-4 py-2 text-sm font-semibold text-[#102A43] transition hover:bg-[#102A43] hover:text-white"
              >
                Submit Another Request
              </button>
              <a
                href={COMPANY.whatsappPrefillUrl(
                  `Hello Powerline Engineering, I submitted a quotation request (Ref: ${success.referenceId}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#1677D2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1261AD]"
              >
                <MessageCircle className="h-4 w-4" />
                Follow Up on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot anti-spam field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-company-website">Website</label>
        <input
          id="quote-company-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {submitError && (
        <div
          className="flex items-start gap-2.5 rounded-md border border-red-300 bg-red-50 p-3.5 text-sm text-red-900"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <div className="space-y-1">
            <p>{submitError}</p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
              <a href={COMPANY.phoneHref} className="inline-flex items-center gap-1 underline">
                <Phone className="h-3.5 w-3.5" /> Call {COMPANY.phoneDisplay}
              </a>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <div className={`grid grid-cols-1 gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="quote-fullName" className="block text-sm font-semibold text-[#102A43]">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="quote-fullName"
            name="fullName"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="e.g., Ramesh Adhikari"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#263445] placeholder:text-[#829AB1] transition focus:border-[#1677D2] focus:outline-none ${
              errors.fullName ? 'border-red-500' : 'border-[#CBD2D9]'
            }`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#102A43]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            required
            maxLength={30}
            autoComplete="tel"
            placeholder="e.g., +977 98X-XXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#263445] placeholder:text-[#829AB1] transition focus:border-[#1677D2] focus:outline-none ${
              errors.phone ? 'border-red-500' : 'border-[#CBD2D9]'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="quote-email" className="block text-sm font-semibold text-[#102A43]">
            Email Address <span className="text-xs font-normal text-[#627D98]">(Optional)</span>
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            maxLength={150}
            autoComplete="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#263445] placeholder:text-[#829AB1] transition focus:border-[#1677D2] focus:outline-none ${
              errors.email ? 'border-red-500' : 'border-[#CBD2D9]'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="quote-location" className="block text-sm font-semibold text-[#102A43]">
            Project Location <span className="text-red-600">*</span>
          </label>
          <input
            id="quote-location"
            name="location"
            type="text"
            required
            maxLength={150}
            placeholder="e.g., Pokhara, Jomsom (Mustang), Baglung"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            aria-invalid={Boolean(errors.location)}
            className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#263445] placeholder:text-[#829AB1] transition focus:border-[#1677D2] focus:outline-none ${
              errors.location ? 'border-red-500' : 'border-[#CBD2D9]'
            }`}
          />
          {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="quote-service" className="block text-sm font-semibold text-[#102A43]">
          Required Service <span className="text-red-600">*</span>
        </label>
        <select
          id="quote-service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          aria-invalid={Boolean(errors.service)}
          className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#263445] transition focus:border-[#1677D2] focus:outline-none ${
            errors.service ? 'border-red-500' : 'border-[#CBD2D9]'
          }`}
        >
          <option value="">Select a service or enquiry type...</option>
          {QUOTATION_SERVICES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
      </div>

      <div>
        <label htmlFor="quote-description" className="block text-sm font-semibold text-[#102A43]">
          Project Description <span className="text-red-600">*</span>
        </label>
        <textarea
          id="quote-description"
          name="description"
          required
          rows={compact ? 3 : 4}
          maxLength={2000}
          placeholder="Describe your site setup, capacity requirements (kW/kVA/Ampere if known), or issue to inspect..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          aria-invalid={Boolean(errors.description)}
          className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#263445] placeholder:text-[#829AB1] transition focus:border-[#1677D2] focus:outline-none ${
            errors.description ? 'border-red-500' : 'border-[#CBD2D9]'
          }`}
        />
        {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
      </div>

      <div>
        <label
          htmlFor="quote-additionalRequirements"
          className="block text-sm font-semibold text-[#102A43]"
        >
          Additional Requirements{' '}
          <span className="text-xs font-normal text-[#627D98]">(Optional)</span>
        </label>
        <textarea
          id="quote-additionalRequirements"
          name="additionalRequirements"
          rows={2}
          maxLength={1000}
          placeholder="Preferred timeline, site visit availability, or backup power constraints..."
          value={additionalRequirements}
          onChange={(e) => setAdditionalRequirements(e.target.value)}
          aria-invalid={Boolean(errors.additionalRequirements)}
          className="mt-1.5 w-full rounded-md border border-[#CBD2D9] bg-white px-3.5 py-2.5 text-sm text-[#263445] placeholder:text-[#829AB1] transition focus:border-[#1677D2] focus:outline-none"
        />
        {errors.additionalRequirements && (
          <p className="mt-1 text-xs text-red-600">{errors.additionalRequirements}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-1.5 text-xs text-[#627D98]">
          <ShieldCheck className="h-4 w-4 text-[#1677D2]" />
          Validated & rate-limited submission
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1677D2] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1261AD] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Request...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Quotation Request
            </>
          )}
        </button>
      </div>
    </form>
  );
}
