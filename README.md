# Chefu Technologies Website

Chefu Technologies is a modern marketing website built with Next.js App Router, React, TypeScript, and Tailwind CSS v4.
It showcases company services across software development, AI solutions, and music production.

## Tech Stack

- React 19
- Next.js 15 App Router
- TypeScript 5
- Tailwind CSS 4 (`@tailwindcss/postcss`)
- Radix UI primitives + custom UI components
- MUI and Emotion (available in dependencies)

## Project Structure

```text
.
|- public/
|- src/
|  |- app/
|  |  |- about/page.tsx
|  |  |- components/
|  |  |- services/
|  |  |- layout.tsx
|  |  \- page.tsx
|  \- styles/
|- next.config.ts
|- postcss.config.mjs
|- tailwind.config.js
\- package.json
```

## Routing

Routes are defined with the Next.js App Router under `src/app`.

- `/` - Home
- `/about` - About
- `/services` - Services overview
- `/services/music` - Music services
- `/services/software` - Software services
- `/services/ai` - AI services
- `/contact` - Contact
- `/investor-enquiries` - Investor & Funding Enquiries
- `/careers` - Careers
- `/blog` - Blog/Insights
- `/faq` - FAQ
- `/privacy` - Privacy Policy
- `/terms` - Terms of Service
- `*` - Not Found

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm

### Install Dependencies

Using npm:

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

### Lint

```bash
npm run lint
```

## Styling

Global style entry is `src/styles/index.css`, which imports:

- `src/styles/fonts.css`
- `src/styles/tailwind.css`
- `src/styles/theme.css`

## Notes

- Run `npm run test:checkout` for the existing checkout tests.
- Next.js writes production build artifacts to `.next/`.

## Careers Confirmation Emails (Resend HTTP API + Firebase Functions)

When a new document is added to `membershipApplications`, a Cloud Function sends a confirmation email to the applicant using the Resend HTTP API. This matches the email strategy used in CheFu Academy Web instead of relying on the Resend SDK package.

### Files Added

- `firebase.json`
- `functions/package.json`
- `functions/tsconfig.json`
- `functions/src/index.ts`
- `functions/src/emailUtils.ts`
- `functions/src/resendEmail.ts`

### Setup

1. Install Firebase Functions dependencies:

```bash
npm --prefix functions install
```

2. Set required secrets (server-side, not frontend `.env`):

```bash
firebase functions:secrets:set RESEND_API_KEY
firebase functions:secrets:set RESEND_FROM_EMAIL
```

Use a verified Resend sender for `RESEND_FROM_EMAIL` (for example: `Careers careers@yourdomain.com` or `Careers <careers@yourdomain.com>`).

3. Optional: configure a Resend template ID in `functions/.env` to send through Resend templates:

```bash
MEMBERSHIP_APPLICATION_TEMPLATE_ID=re_...
MEMBERSHIP_APPLICATION_FROM=Careers <careers@yourdomain.com>
MEMBERSHIP_APPLICATION_APP_NAME=Chefu Technologies
MEMBERSHIP_APPLICATION_APP_URL=https://chefu.co.za
MEMBERSHIP_APPLICATION_SUPPORT_EMAIL=hello@chefu.co.za
```

If no `MEMBERSHIP_APPLICATION_TEMPLATE_ID` is configured, the function still sends the existing inline HTML/text confirmation through Resend's HTTP API.

4. Deploy functions:

```bash
firebase use --add
firebase deploy --only functions
```

Select the Firebase project that owns the `membershipApplications` and
`contactRequests` Firestore collections when prompted. The repository config
deploys the source in `functions/`; do not commit the generated `.firebaserc`
unless the team has explicitly chosen a shared default project.

### Behavior

- Trigger: Firestore `onDocumentCreated` for `membershipApplications/{applicationId}`
- Sends: "We received your Chefu Technologies application" to the applicant email
- Scheduled retention jobs:
  - `purgeExpiredMembershipApplications` runs daily and deletes application records and CVs after their 180-day retention period.
  - `purgeExpiredContactRequests` runs daily and deletes contact requests older than 12 months.
- Updates document fields:
  - `confirmationEmailStatus`: `sent` or `failed`
  - `confirmationEmailId`
  - `confirmationEmailError`
  - `confirmationEmailUpdatedAt`


## Investor & Funding Enquiries

The `/investor-enquiries` page uses the existing site layout, Company navigation,
footer, Products page and privacy policy. Per the revised scope, there is no form,
backend integration, sign-in requirement or new email configuration. The CTA opens
an email app addressed to the site's existing published `hello@chefu.co.za`
contact address with the exact subject `Funding enquiry`. The page explains this
and displays the address as a fallback. It makes no claim that an email was sent.
No payment or automatic investment terms flow is involved.

### Local review checks

`npm run test:funding` runs desktop and mobile browser checks against a local
production server with all external traffic blocked. It verifies the email CTA,
requested copy, Products/privacy links, absence of a form or submission requests,
navigation and layout overflow. It uses installed Microsoft Edge via Playwright.

If a development server is running, use a separate build directory in PowerShell:

```powershell
$env:NEXT_BUILD_DIR = ".next-review"
npm run lint
npm run test:checkout
npm run build
npm run typecheck
npm run test:funding
```

`NEXT_BUILD_DIR` is optional; normal builds continue to use `.next`. Browser tests
use `.next-review` unless the variable specifies another directory. Screenshots
and failure traces are saved under ignored `test-results/`.
