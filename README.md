# DreamHome — Real Estate Property Listing Platform

A modern, data-heavy real estate listing platform built with Next.js, inspired by housing.com. Browse 28 properties across 8 Indian cities with advanced filtering, interactive map views, and detailed property pages.

## Features

- **Home page** — Hero with search bar, Buy/Rent/Commercial tabs, featured properties, city browser, and "Why Choose Us" section
- **Properties listing** — Filter by price range, city, property type, bedrooms, and furnishing. Toggle between grid and interactive map view
- **Property detail pages** — Photo gallery with lightbox, specifications grid, amenities, location map, contact form, and similar properties
- **Interactive maps** — Leaflet-powered map view with clickable markers showing property previews
- **URL-synced filters** — Shareable, bookmarkable filter URLs that work with browser back/forward
- **Responsive design** — Mobile-first, works across phones, tablets, and desktops
- **Static generation** — All 28 property detail pages pre-rendered at build time

## Tech Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS 4** for styling
- **Leaflet + React Leaflet** for interactive maps
- **Swiper** for image carousels
- **Heroicons** for icons
- **yet-another-react-lightbox** for photo galleries

## Getting Started

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── properties/         # Listing and detail pages
│   └── layout.tsx          # Root layout
├── components/
│   ├── home/               # Hero, featured, cities, why-choose-us
│   ├── layout/             # Navbar, Footer
│   ├── properties/         # Card, grid, filters, map view
│   ├── property-detail/    # Gallery, info, amenities, contact form
│   └── ui/                 # Button, Badge, Container, ImageCarousel
├── data/
│   └── properties.ts       # Mock property data (28 listings)
├── hooks/
│   ├── useFilters.ts       # Filter state with URL sync
│   └── useDebounce.ts
├── lib/
│   ├── constants.ts        # Cities, amenities, filter defaults
│   ├── filters.ts          # Filter and sort logic
│   ├── formatters.ts       # Indian price formatting (Lac/Cr)
│   └── images.ts           # Curated Unsplash real-estate photos
└── types/
    └── property.ts         # TypeScript types
```

## Key Implementation Details

- **URL as single source of truth** for `listingType`, `city`, `searchQuery`, and `sortBy` — no bidirectional sync loops
- **Client-side filtering** on a pool of 28 mock properties — no API needed
- **SSR-safe Leaflet integration** via dynamic imports with `ssr: false`
- **Static params generation** on property detail pages for SEO and performance
- **Indian pricing format** — ₹25 Lac, ₹1.5 Cr
- **Curated real-estate photography** — categorized Unsplash images (exterior, interior, kitchen, bedroom, commercial, plots) distributed deterministically across properties

## Build

```bash
npm run build    # Production build with 33 static pages
npm run start    # Serve production build
```
