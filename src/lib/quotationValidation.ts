export const QUOTATION_SERVICES = [
  'EV Charger Installation & Maintenance',
  'Electrical Installation & Maintenance',
  'MCB, MCCB, RCCB & RCBO Installation',
  'Chemical Earthing & Grounding',
  'Solar Power System Installation',
  'UPS, Inverter & Battery Installation',
  'Electrical Troubleshooting & Repair',
  'Annual Maintenance Contract (AMC)',
  'Product & Equipment Enquiry',
] as const;

export type QuotationServiceOption = (typeof QUOTATION_SERVICES)[number];

export interface QuotationPayload {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  location: string;
  description: string;
  additionalRequirements?: string;
  /** Anti-spam honeypot field — must remain empty */
  website?: string;
  /** Client render timestamp (ms) for basic bot-timing check */
  formRenderedAt?: number;
}

export interface QuotationValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  location?: string;
  description?: string;
  additionalRequirements?: string;
  form?: string;
}

const CONTROL_CHAR_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_PHONE_CHARS_REGEX = /^[+\d\s().-]+$/;

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHAR_REGEX, '').trim().slice(0, maxLength);
}

export function validateQuotationPayload(input: unknown): {
  valid: boolean;
  errors: QuotationValidationErrors;
  sanitized: QuotationPayload;
  isSpam: boolean;
} {
  const raw = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;

  const website = sanitizeText(raw.website, 120);
  const fullName = sanitizeText(raw.fullName, 100);
  const phone = sanitizeText(raw.phone, 30);
  const email = sanitizeText(raw.email, 150);
  const service = sanitizeText(raw.service, 100);
  const location = sanitizeText(raw.location, 150);
  const description = sanitizeText(raw.description, 2000);
  const additionalRequirements = sanitizeText(raw.additionalRequirements, 1000);
  const formRenderedAt =
    typeof raw.formRenderedAt === 'number' && Number.isFinite(raw.formRenderedAt)
      ? raw.formRenderedAt
      : undefined;

  // Honeypot or inhumanly fast submission (< 800ms)
  const elapsedMs = formRenderedAt !== undefined ? Date.now() - formRenderedAt : undefined;
  const isSpam = website.length > 0 || (elapsedMs !== undefined && elapsedMs >= 0 && elapsedMs < 800);

  const errors: QuotationValidationErrors = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Please enter a valid contact phone number.';
  } else if (!ALLOWED_PHONE_CHARS_REGEX.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid Nepal or international phone number (7–15 digits).';
  }

  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!QUOTATION_SERVICES.includes(service as QuotationServiceOption)) {
    errors.service = 'Please select one of our listed engineering services.';
  }

  if (location.length < 2) {
    errors.location = 'Please specify the project location (e.g., Pokhara, Mustang).';
  }

  if (description.length < 10) {
    errors.description = 'Please describe your project scope or requirements (at least 10 characters).';
  }

  if (additionalRequirements.length > 1000) {
    errors.additionalRequirements = 'Additional requirements must be under 1000 characters.';
  }

  const valid = Object.keys(errors).length === 0 && !isSpam;

  return {
    valid,
    errors,
    isSpam,
    sanitized: {
      fullName,
      phone,
      email: email || undefined,
      service,
      location,
      description,
      additionalRequirements: additionalRequirements || undefined,
      website: website || undefined,
      formRenderedAt,
    },
  };
}
