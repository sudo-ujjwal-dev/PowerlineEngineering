# Powerline Engineering Pvt. Ltd. — Official Corporate Website

Production-ready corporate web application for **Powerline Engineering Pvt. Ltd.** (Pokhara, Nepal), showcasing electrical engineering services, field work in Pokhara & Mustang, an equipment catalogue, verified field media gallery, and a validated quotation request workflow.

---

## 1. Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide React, React Router v7
- **Backend / Serverless:** Vercel Node Serverless Function ([api/quotation.ts](api/quotation.ts)) with shared client/server validation ([src/lib/quotationValidation.ts](src/lib/quotationValidation.ts))
- **Hosting Target:** Vercel (`powerlineengineering.com.np`)

---

## 2. Local Development

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure local environment variables (leave blank for Local Test Mode)
cp .env.example .env.local

# 3. Start Vite dev server (includes local `/api/quotation` middleware)
npm run dev

# 4. Typecheck & production build
npm run typecheck
npm run build
```

### Quotation Endpoint Local Test Mode
If `RESEND_API_KEY`, `QUOTATION_FROM_EMAIL`, or `QUOTATION_TO_EMAIL` are not configured in `.env.local`, `POST /api/quotation` runs in **Local Test Mode**: it executes full server-side validation, spam checks, and rate limiting and returns a structured test confirmation without claiming an email was sent.

---

## 3. Client Information Needed Before Production Launch

Replace clearly marked placeholders in [src/data/company.ts](src/data/company.ts) and [src/data/projects.ts](src/data/projects.ts) / [src/data/products.ts](src/data/products.ts) before going live:

1. **Official Facebook Page URL:** Add the verified URL to `COMPANY.facebookUrl` in `src/data/company.ts`.
2. **Verified Street Address & Coordinates:** Replace `COMPANY.placeholders.streetAddress` and update the map placeholder in [src/pages/ContactPage.tsx](src/pages/ContactPage.tsx) once the office address is confirmed.
3. **Official Company Email:** Verify the receiving mailbox (e.g., `info@powerlineengineering.com.np`) and configure `QUOTATION_TO_EMAIL` & `QUOTATION_FROM_EMAIL` in Vercel.
4. **Business Hours & Landline:** Confirm official operating hours and whether a landline should be listed alongside `+977 985-6077770`.
5. **Registration / License Numbers (Optional):** Confirm PAN/registration details if you wish to display them on About Us / Footer.
6. **Project Portfolio Details:** Confirm client names, dates, and technical ratings for the Pokhara & Mustang sample project entries in `src/data/projects.ts`.
7. **Product Catalogue Specifics:** Confirm available brands, kW/kVA/Ah models, and stock notes in `src/data/products.ts`.

---

## 4. Vercel Deployment Guide

1. Push the repository to a private GitHub repository (ensure `.env` and `.env.local` are never committed — `.gitignore` blocks them).
2. Import the repository in **Vercel**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Add **Environment Variables** in Vercel Project Settings -> Environment Variables (Production & Preview):
   - `RESEND_API_KEY`: API key from your Resend account
   - `QUOTATION_FROM_EMAIL`: Verified domain sender (e.g., `quotes@powerlineengineering.com.np`)
   - `QUOTATION_TO_EMAIL`: Verified company inbox receiving enquiries
   - `ALLOWED_ORIGINS`: `https://powerlineengineering.com.np,https://www.powerlineengineering.com.np`

---

## 5. Domain & DNS Setup (`powerlineengineering.com.np`)

> **Important:** Verify domain registration status with Mercantile Communications (`.com.np` registry) before updating DNS records. Do not modify live DNS records without authorization.

### Connecting `powerlineengineering.com.np` to Vercel
1. In **Vercel -> Project Settings -> Domains**, add:
   - `powerlineengineering.com.np`
   - `www.powerlineengineering.com.np` (redirect `www` -> apex or vice-versa as preferred)
2. At your DNS provider (or Mercantile / Cloudflare nameservers), configure the exact records Vercel displays for your project (typically):
   - **A Record** (`@`): `76.76.21.21` (confirm current Vercel IP in your dashboard)
   - **CNAME Record** (`www`): `cname.vercel-dns.com.`
3. **Verify HTTPS/SSL:**
   - Once DNS propagates, Vercel automatically provisions a Let's Encrypt TLS certificate.
   - Verify `https://powerlineengineering.com.np` loads with a valid padlock certificate and HTTP redirects to HTTPS.
   - `vercel.json` enforces `Strict-Transport-Security` (`max-age=63072000; includeSubDomains; preload`).

### Company Email DNS Configuration Guidance
When configuring company email (Google Workspace, Zoho Mail, or Microsoft 365) alongside Resend transactional mail:
- **MX Records:** Point to your chosen email provider (never overwrite MX when adding Vercel web records).
- **SPF (`TXT` on `@`):** Combine both web email sender and Resend if using Resend on the root domain (or use a dedicated subdomain such as `mail.powerlineengineering.com.np` for Resend so root SPF stays clean).
- **DKIM (`TXT` / `CNAME`):** Add both your mailbox provider's DKIM key and Resend's domain verification DKIM records.
- **DMARC (`TXT` on `_dmarc`):** Start with `v=DMARC1; p=quarantine; rua=mailto:postmaster@powerlineengineering.com.np` after verifying SPF/DKIM alignment.

---

## 6. Security Review Checklist (OWASP Aligned)

> **Security Note:** No web application can be claimed 100% unhackable; security depends on ongoing maintenance, secret hygiene, and server configuration.

Before production go-live, verify:
- [ ] **No Secrets in Client Code:** `RESEND_API_KEY` and email routing addresses exist only in Vercel environment variables (`import.meta.env` contains no secrets).
- [ ] **Input Validation & XSS Protection:** Both client (`QuotationForm.tsx`) and server (`api/quotation.ts`) validate lengths, phone format, email format, and service allowlists; HTML in outbound notification emails is escaped via `escapeHtml()`. No `dangerouslySetInnerHTML` is used in React components.
- [ ] **Spam & Rate Limiting:** Honeypot (`website`), timing guard (`formRenderedAt`), payload size cap (`25 KB`), `Content-Type: application/json` enforcement, and per-IP rate limiting are active on `/api/quotation`. For multi-region/high-traffic scaling, connect Upstash Redis.
- [ ] **Security Headers (`vercel.json`):** `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security` are verified via response headers after deployment.
- [ ] **External Links:** All external links (`wa.me`, Facebook when added) use `target="_blank" rel="noopener noreferrer"`.
- [ ] **Dependency Audit:** `npm audit` reports 0 known vulnerabilities at build time; schedule monthly dependency updates (`npm audit` + Dependabot).

---

## 7. GitHub Backup & Recovery Instructions

### Backup Workflow
1. Maintain `main` as the protected production branch on GitHub (`git push origin main`).
2. Tag releases on every major deployment (`git tag -a v1.0.0 -m "Production launch"`).
3. Keep `.env.local` and Vercel secrets stored securely in a password manager (never in Git).

### Recovery Procedure
1. **Rollback in Vercel:** Open **Vercel -> Deployments**, select the previous healthy deployment, and click **Instant Rollback**.
2. **Rebuild from Git:** Clone the tagged GitHub commit (`git clone ... && git checkout v1.0.0`), run `npm ci && npm run build`, and redeploy via Vercel CLI (`vercel --prod`) or GitHub integration.
