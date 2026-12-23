# joan-sole.com

Personal portfolio of Joan Solé, fullstack developer in Barcelona. The home page is a phone you can use, with his real apps on it.

Next.js 16 (App Router, fully static) and React 19, with no other runtime dependencies. Plain CSS and CSS modules. One typeface, Mona Sans, on its width axis.

```bash
npm install
npm run dev
```

- Copy and project data: `src/content.ts`. Order and screen colours of the apps: `src/apps.ts`
- The phone: `src/components/Phone.tsx` (home screen), `Device.tsx` (frame), `Inside.tsx` (what each app does). Under 860 px the frame goes and the site is the phone
- Rest of the home page: `Laptop.tsx`, `Kit.tsx`, `Sections.tsx`
- Project pages: `src/app/work/[slug]`
