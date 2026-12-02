# Montera — Mountain Travel Platform

A full-stack marketplace for mountain and cultural tours in the Caucasus. It connects three sides of the market in one product: **travellers** who book trips, **certified guides** who build and sell them, and **local businesses** (wineries, guesthouses, transport, horse bases) that supply the components.

Built with **React 19 + TypeScript + Vite**, **Firebase** (Auth + Firestore), **Stripe**, and **Leaflet**.

## What is inside

### For travellers
- Tour catalogue with search, category filters, and region filters.
- Tour detail pages with itinerary, what is included, elevation profile, and an interactive map.
- Booking flow with date and group selection, plus Stripe checkout.
- Personal booking history, reviews, and a traveller leaderboard.
- A short quiz that recommends a trip based on preferences.

### For guides — Guide Studio
- Tour builder: pick a route, add partner components (winery, stay, transport, activities), and see the live price breakdown.
- Portfolio of created and approved tours.
- Profile page with certifications and reviews.

### For businesses — Partner portal
- Partnership application form.
- Business dashboard with bookings and promotions.
- Presence in the local partner network that guides can attach to their tours.

### Platform
- Firebase Authentication with role-based registration (traveller / business / operator).
- Firestore data model with security rules (`firestore.rules`, `firebase-blueprint.json`).
- Three languages: **Georgian, English, Russian** — a single typed translations dictionary.
- Leaflet maps, elevation profiles, weather widget, scroll-reveal animations, and a quiz engine.

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, Framer Motion |
| State | React Context (auth, language, theme) + custom hooks |
| Backend | Firebase Auth, Cloud Firestore, security rules |
| Payments | Stripe.js |
| Maps | Leaflet |
| SEO | react-helmet-async |
| i18n | Typed dictionary (ka / en / ru) |

## Getting started

```bash
bun install
bun run dev
```

With npm:

```bash
npm install
npm run dev
```

## Configuration

Firebase configuration lives in `firebase-applet-config.json`. Replace the placeholder values with your own Firebase project before running against a real backend:

```json
{
  "projectId": "your-project-id",
  "appId": "your-app-id",
  "apiKey": "your-web-api-key",
  "authDomain": "your-project-id.firebaseapp.com",
  "firestoreDatabaseId": "(default)",
  "storageBucket": "your-project-id.appspot.com",
  "messagingSenderId": "your-sender-id"
}
```

Optional:

```bash
VITE_API_BASE_URL=
```

Deploy the Firestore rules with:

```bash
firebase deploy --only firestore:rules
```

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the dev server |
| `bun run build` | Production build |
| `bun run preview` | Preview the build |
| `bun run lint` | Lint |

## Project structure

```
src/
  pages/           route-level screens (home, tours, tour detail, booking,
                   guide studio, business dashboard, leaderboard, legal, auth)
  components/      UI: maps, elevation profile, quiz, checkout, weather, SEO
  context/         auth, language, theme providers
  hooks/           reviews, departure stats
  lib/             firebase client, scroll utilities
  locales/         translations (ka / en / ru) and legal texts
  services/        API layer and Firestore sync
  constants/       tour, region, and category definitions
```

## Notes

- Demo accounts and seed data live in `src/context/AuthContext.tsx`.
- The product name "Montera" is used as a working brand for this demo.
- UI copy is localised; code and documentation are in English.
