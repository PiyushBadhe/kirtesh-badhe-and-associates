# Kirtesh Badhe & Associates: website

Vite + React + TypeScript (strict) + Tailwind CSS 3.4. Static front end; the contact form posts to Web3Forms.

## Run, build, deploy
```bash
npm install
cp .env.example .env      # then paste your Web3Forms key and booking URL
npm run dev               # http://localhost:5173
npm run typecheck         # tsc --noEmit
npm run build             # typecheck + production build into dist/
npm run preview           # serve dist/ locally
```
Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages). Set `VITE_WEB3FORMS_KEY` in the host's environment variables before building.

## Activate the contact form
1. Go to https://web3forms.com and enter the inbox that should receive enquiries (the client's email).
2. Web3Forms emails you an access key. Put it in `.env` as `VITE_WEB3FORMS_KEY=...` (and in the host's env settings).
3. Run `npm run dev`, submit the form, and check the inbox. The key is public by design; it only allows sending to the inbox it was created for.
Without a key the form shows the failure state with a mailto fallback.

## Where to edit things
- Text: `src/data/site.ts`, `team.ts`, `services.ts`
- Images: put files in `src/assets/images/{person,firm,hero}`, import them in `src/data/images.ts`, and set `src`. Every unset image shows `TODO_IMAGE`.
- Hero video later: set `videoSrc` in `src/data/images.ts` (the one value). The hero image becomes the poster.
- Colours and breakpoints: `tailwind.config.ts` (palette tokens replace Tailwind defaults)
- Search the project for `TODO_` to find every placeholder.

## Appointment booking
Visitors pick a date and time (section "Book an appointment", also linked from Contact, the footer and the mobile menu). Each booking is recorded in a Google Sheet and the firm's Google Calendar, and two emails are sent: a confirmation to the client and a notification to the firm. Taken times are greyed out for later visitors.
The backend is a small Google Apps Script in `backend/`. Follow `backend/README.md` (about 10 minutes), then set `VITE_BOOKING_URL`.
Working days and hours are placeholders (`src/data/booking.ts` and `backend/Code.gs`): confirm them with the client.

## Brand
- Palette (sampled from the approved hero design): `tailwind.config.ts`
- Logo: `src/assets/images/brand/logo-mark.png` (header, favicon) and `logo-full.png` (footer). Transparent-background versions of the supplied logo.
- Hero photo: `src/assets/images/hero/hero-photo.jpg` is cropped from the mock-up. Replace it with the original photograph.
