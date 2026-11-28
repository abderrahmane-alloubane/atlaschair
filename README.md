# Atlas Barber

A single-page marketing and booking website for **Atlas Barber**, a barber studio
in Casablanca, Morocco. The site shows the craft, builds trust, and turns
visitors into booked appointments with as little friction as possible.

The implementation follows the **"DESKTOP 1440" board from the Penpot design
file**: the colours, type scale, spacing, section order, copy, and photography
are taken directly from it.

## The idea

- **One page, one goal.** Hero → services → gallery → reviews → hours & location
  → booking form, in the same order as the design.
- **WhatsApp-first booking.** Every call to action opens a WhatsApp chat, with a
  prefilled message. The booking form collects name, service, date, time and a
  note before handing off; a sticky WhatsApp button follows mobile visitors.
- **Trilingual.** French by default, with English (the language of the design
  copy) and Arabic — including a full RTL flip for Arabic.
- **Local identity.** A cream / ink / copper / deep-green palette, a zellige
  divider, Playfair Display for display type, Inter for Latin text and Cairo for
  Arabic.
- **Content-driven.** Copy lives in locale JSON; services, reviews, gallery
  images and contact details live in typed data files, separate from components.
- **Design-to-code alignment.** Sections keep the `data-section` /
  `data-placeholder` attributes that mirror the Penpot layers.

## Stack

- Vue 3 + Vite
- TypeScript
- Tailwind CSS v4 (Vite plugin)
- vue-i18n (EN / FR / AR, with RTL for Arabic)

## Structure

```
src/
  App.vue                       # page composition in section order
  main.ts                       # app bootstrap + document lang/dir
  style.css                     # Tailwind import + design tokens from Penpot
  i18n/index.ts                 # locale config + RTL handling
  locales/{en,fr,ar}.json       # interface copy
  types/index.ts                # shared data types
  data/                         # siteConfig, services, reviews, gallery
  assets/images/                # photography from the Penpot design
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
