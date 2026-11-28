# The Atlas Chair

Placeholder scaffold for a Vue 3 single-page website. No real content or styling yet.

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

Sections use `data-section` / `data-placeholder` attributes that mirror the
Penpot design layers, so each block is easy to locate later.

## Commands

```sh
npm install
npm run dev        # dev server
npm run typecheck  # vue-tsc --noEmit
npm run build      # typecheck + production build
npm run preview
```
