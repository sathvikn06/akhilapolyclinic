# Akhila Poly Clinic | Clinic and appointment-request prototype

A React web application for clinic information and a prototype appointment-request workflow. The interactive site is distinct from the single-page `akhila-clinic` repository.

## Features

- Home, about, doctors, services and contact pages.
- Appointment form that stores a record in browser local storage and prepares a WhatsApp request.
- Admin interface using Firebase/Google sign-in, local appointment listing, search and CSV export.
- A simulated Google Sheets sync interface.

**Important:** this is a prototype, not a validated clinical records system. A requested appointment is not a confirmed booking. Browser-local data is not a shared appointment database; the Sheets sync code explicitly simulates synchronization and must not be treated as a working integration.

## Local development

Install a supported Node.js LTS release with npm, then:

```sh
git clone https://github.com/sathvikn06/akhilapolyclinic.git
cd akhilapolyclinic
npm install
npm run dev
```

The manifest starts Vite on port 3000. Open `http://localhost:3000`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | TypeScript type check |
| `npm run build` | Create production assets in `dist/` |
| `npm run preview` | Preview build |

The original AI Studio instructions mentioned setting `GEMINI_API_KEY` in `.env.local`. The reviewed appointment flow does not need a Gemini key; only configure an authorized key if a feature actually requires it, and never put private API keys into a browser bundle or Git. Google sign-in requires an authorized Firebase configuration and appropriate authorized domains.

Original authoring workspace: [Google AI Studio project](https://ai.studio/apps/695a89aa-91fc-400a-b32d-26837ebdc885).

## Code guide

| Path | Responsibility |
| --- | --- |
| `src/App.tsx` | Public routes and admin route |
| `src/pages/Booking.tsx` | Appointment form and WhatsApp handoff |
| `src/pages/Admin.tsx` | Admin UI, CSV export and sample Sheets flow |
| `src/lib/store.ts` | Browser local-storage persistence |
| `src/lib/firebase.ts` | Firebase sign-in integration |

Stack: React, TypeScript, Vite, Tailwind CSS, React Router, Firebase and Motion.

## Before any real clinic deployment

- Use a staging copy and synthetic test records only; never contact the clinic or share test appointment text without authorization.
- Verify routing and form validation; confirm that requests do not become bookings automatically.
- Verify authentication and staff authorization separately. Google sign-in alone is not proof of staff permissions.
- Replace the browser-local appointment storage with an appropriately protected backend before using real patient data. Establish access controls, retention and consent policies, and review how booking details are handed to WhatsApp.
- Validate CSV export and actual Sheets integration in an isolated environment. The current Sheets UI does not establish real remote synchronization.
- Have authorized staff review all public clinic information, service descriptions and contact links.

These checks are recommended, not reported as passed. Runtime, security and regulatory compliance have not been certified.

## Issues and licensing

Use the issue tracker for reproducible software defects, without patient details, medical records, access tokens or screenshots containing personal information. No separate LICENSE file was found at the root during this review; confirm permissions before redistribution.
