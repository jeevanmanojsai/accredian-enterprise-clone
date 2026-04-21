# Accredian Enterprise Landing Page

Production-ready Next.js App Router landing page inspired by an enterprise learning platform, rebuilt with a custom premium UI.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project Structure

```text
.
├── src
│   ├── app
│   │   ├── api
│   │   │   └── lead
│   │   │       └── route.js
│   │   ├── layout.jsx
│   │   ├── page.jsx
│   │   └── favicon.ico
│   ├── components
│   │   ├── CTA.jsx
│   │   ├── Companies.jsx
│   │   ├── Features.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   └── Navbar.jsx
│   └── styles
│       └── globals.css
├── public
├── tailwind.config.js
├── postcss.config.mjs
└── package.json
```

## AI Usage

AI was used to accelerate component scaffolding, layout ideation, copy drafting, and initial styling passes. Final structure, responsive behavior, accessibility details, API integration, and production cleanup were refined inside the project for a cohesive deploy-ready result.

## Improvements

- Upgraded the visual design with a richer gradient hero, premium typography, glassmorphism accents, and stronger spacing rhythm.
- Reworked the feature cards with smoother hover states, elevated shadows, and more structured enterprise-focused content.
- Added a polished CTA form with loading, success, and error states connected to a working App Router API route.
- Improved responsiveness, section hierarchy, semantic markup, and deploy readiness for Vercel.
