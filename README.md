# The Atlas Chair

A single-page marketing and booking website for **The Atlas Chair**, a barber /
grooming studio in Casablanca, Morocco. The site's job is simple: show the craft,
build trust, and turn visitors into booked appointments — with as little friction
as possible.

## The idea

The project is built around a few clear decisions:

- **One page, one goal.** Everything lives on a single scrollable page that walks
  a visitor from first impression to booking: hero → services → gallery → reviews
  → hours & location → booking form.
- **WhatsApp-first booking.** The primary call to action everywhere is
  "Book on WhatsApp", supported by a sticky WhatsApp button on mobile and a
  booking form that collects name, service, date, time and a note before handing
  off to WhatsApp. This matches how customers in Morocco actually get in touch.
- **Trilingual by default.** The site speaks French (default), Arabic and English.
  Choosing Arabic flips the whole document to RTL, including layout and type.
- **A distinct local identity.** Visual language is inspired by Moroccan craft:
  a cream / ink / copper / deep-green palette, a zellige divider, Playfair Display
  for display type, Inter for Latin text and Cairo for Arabic. Dark, editorial
  sections are balanced with warm, paper-like ones.
- **Content-driven and easy to maintain.** All site copy, services, prices (MAD),
  reviews, gallery images and contact details live in typed data files and locale
  JSON, separate from the components.
- **Design-to-code alignment.** Each section and placeholder carries
  `data-section` / `data-placeholder` attributes that mirror the Penpot design
  layers, so blocks are easy to find and the build can be checked against the
  design.

## Status

This repository is currently a **scaffold**: the page composition, data model,
i18n setup and design tokens are in place, but component styling and content are
still placeholders. The structure above describes the intended final site.

## Stack

- Vue 3 + Vite
- TypeScript
- Tailwind CSS v4 (Vite plugin)
- vue-i18n (FR / AR / EN, with RTL for Arabic)

## Structure

```
src/
  App.vue                       # page composition in section order
  main.ts                       # app bootstrap + document lang/dir
  style.css                     # Tailwind import + design tokens only
  i18n/index.ts                 # locale config + RTL handling
  locales/{en,fr,ar}.json       # message placeholders
  types/index.ts                # shared data types
  data/                         # siteConfig, services, reviews, gallery
  components/
    LanguageSwitcher.vue
    layout/                     # Header, MobileNav, Footer, sticky WhatsApp
    sections/                   # Hero, Services, Gallery, Reviews,
                                # HoursLocation, BookingForm
    ui/                         # Button, Field, cards, Stars, dividers, icon
```

## Commands

```sh
npm install
npm run dev        # dev server
npm run typecheck  # vue-tsc --noEmit
npm run build      # typecheck + production build
npm run preview
```
