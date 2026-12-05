import type { IncomingMessage, ServerResponse } from 'node:http';
import { validateQuotationPayload, type QuotationPayload } from '../src/lib/quotationValidation.ts';

type ApiRequest = IncomingMessage & {
  body?: unknown;
};

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 8;
const rateBuckets = new Map<string, RateBucket>();

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  // Opportunistic cleanup to keep memory bounded
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) {
        rateBuckets.delete(key);
      }
    }
  }

  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

function isOriginAllowed(req: ApiRequest): boolean {
  const origin = req.headers.origin;
  if (!origin) return true; // Same-origin or non-browser client

  const host = req.headers.host;
  if (host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost === host) return true;
    } catch {
      return false;
    }
  }

  const configuredOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return configuredOrigins.includes(origin);
}

function buildEmailHtml(data: QuotationPayload, referenceId: string, submittedAt: string): string {
  const rows: Array<[string, string]> = [
    ['Reference ID', referenceId],
    ['Submitted At', submittedAt],
    ['Customer Name', data.fullName],
    ['Phone Number', data.phone],
    ['Email Address', data.email || 'Not provided'],
    ['Required Service', data.service],
    ['Project Location', data.location],
    ['Project Description', data.description],
    ['Additional Requirements', data.additionalRequirements || 'None specified'],
  ];

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #d9e2ec;font-weight:600;color:#102a43;width:200px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #d9e2ec;color:#263445;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:680px;margin:0 auto;border:1px solid #d9e2ec;border-radius:6px;overflow:hidden;">
      <div style="background:#102a43;color:#ffffff;padding:20px 24px;">
        <h2 style="margin:0;font-size:18px;">New Quotation Request — Powerline Engineering Pvt. Ltd.</h2>
      </div>
      <div style="padding:16px 24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${tableRows}
        </table>
      </div>
    </div>
  `;
}

export async function processQuotationSubmission(
  body: unknown,
  ip: string
): Promise<{ status: number; payload: Record<string, unknown>; headers?: Record<string, string> }> {
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return {
      status: 429,
      headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      payload: {
        ok: false,
        error: 'Too many quotation requests from this connection. Please wait a few minutes or contact us via phone/WhatsApp.',
      },
    };
  }

  const validation = validateQuotationPayload(body);

  if (validation.isSpam) {
    // Reject silently with generic error or 400 without aiding bot probing
    return {
      status: 400,
      payload: {
        ok: false,
        error: 'Unable to process this request. Please verify your entries and try again.',
      },
    };
  }

  if (!validation.valid) {
    return {
      status: 400,
      payload: {
        ok: false,
        error: 'Please correct the highlighted fields before submitting.',
        fieldErrors: validation.errors,
      },
    };
  }

  const referenceId = `PLE-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.QUOTATION_FROM_EMAIL?.trim();
  const toEmail = process.env.QUOTATION_TO_EMAIL?.trim();

  // If live email credentials are not configured yet, run in explicit Local Test / Dry-Run Mode.
  if (!resendApiKey || !fromEmail || !toEmail) {
    const missingConfig = [
      !resendApiKey ? 'RESEND_API_KEY' : null,
      !fromEmail ? 'QUOTATION_FROM_EMAIL' : null,
      !toEmail ? 'QUOTATION_TO_EMAIL' : null,
    ].filter(Boolean);

    return {
      status: 200,
      payload: {
        ok: true,
        mode: 'local_test',
        referenceId,
        submittedAt,
        missingConfig,
        message:
          'Quotation validated in Local Test Mode. Email delivery is awaiting production environment variables (RESEND_API_KEY, QUOTATION_FROM_EMAIL, QUOTATION_TO_EMAIL).',
      },
    };
  }

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: validation.sanitized.email || undefined,
        subject: `[Quotation ${referenceId}] ${validation.sanitized.service} — ${validation.sanitized.location}`,
        html: buildEmailHtml(validation.sanitized, referenceId, submittedAt),
      }),
    });

    if (!emailResponse.ok) {
      return {
        status: 502,
        payload: {
          ok: false,
          error:
            'The quotation email service is temporarily unavailable. Please try again or reach us directly on WhatsApp (+977 985-6077770).',
        },
      };
    }

    return {
      status: 200,
      payload: {
        ok: true,
        mode: 'live',
        referenceId,
        submittedAt,
        message: 'Your quotation request has been delivered to our engineering desk.',
      },
    };
  } catch {
    return {
      status: 502,
      payload: {
        ok: false,
        error:
          'Network error while forwarding your quotation request. Please contact us directly on WhatsApp (+977 985-6077770).',
      },
    };
  }
}

function sendJson(res: ServerResponse, statusCode: number, body: Record<string, unknown>): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function readRequestBody(req: ApiRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (req.body.length > 25000) {
        throw new Error('PAYLOAD_TOO_LARGE');
      }
      return JSON.parse(req.body);
    }
    return req.body;
  }

  return await new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk: Buffer) => {
      raw += chunk.toString('utf8');
      if (raw.length > 25000) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(req: ApiRequest, res: ServerResponse): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  if (!isOriginAllowed(req)) {
    sendJson(res, 403, { ok: false, error: 'Origin not permitted.' });
    return;
  }

  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('application/json')) {
    sendJson(res, 415, { ok: false, error: 'Content-Type must be application/json.' });
    return;
  }

  let parsedBody: unknown;
  try {
    parsedBody = await readRequestBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { ok: false, error: 'Request payload is too large.' });
      return;
    }
    sendJson(res, 400, { ok: false, error: 'Invalid JSON request body.' });
    return;
  }

  const ip = getClientIp(req);
  const result = await processQuotationSubmission(parsedBody, ip);

  if (result.headers) {
    for (const [key, value] of Object.entries(result.headers)) {
      res.setHeader(key, value);
    }
  }

  sendJson(res, result.status, result.payload);
}
