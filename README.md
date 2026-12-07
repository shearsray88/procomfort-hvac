# ProComfort HVAC

Website for ProComfort HVAC, a heating and cooling company in Denver, Colorado. Five pages: Home, Heating, Cooling, Maintenance Club and Book a visit. The customer app (ProComfort Home) is a single file served at `/app`.

## Stack

- Next.js 15.5 (Pages Router) and React 19
- Tailwind CSS 3.4 (base styles only) with hand-written CSS in `styles/globals.css`
- Fonts are self-hosted from `fonts/` through `next/font/local` (Bricolage Grotesque, Figtree, DM Mono)
- No animation library: the opening, the thermostat dial and all reveals are plain CSS and small effects

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

## Structure

- `pages/` the five pages, `_app.js` (layout, fonts, opening) and `_document.js` (meta, schema)
- `components/` navigation, footer, opening, thermostat hero dial, calculators, booking flow, map
- `lib/site.js` phone, copy data, cities and service lists
- `public/images/` photos (webp), `public/app/index.html` the customer app

## Notes

- The opening plays once per browser session and is skipped when the visitor prefers reduced motion.
- Booking is a front-end demo: the request is confirmed on screen and kept in the browser only.
