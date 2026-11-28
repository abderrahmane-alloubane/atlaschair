# Atlas Barber — a front-end showcase

A polished, single-page website for a fictional Casablanca barber shop, built as
a **showcase of design-to-code craft**. It exists to be looked at: open it,
resize it, switch the language, follow the booking flow, and see how a flat
visual design holds up as a real, working interface.

There is no backend and no real business behind it. Booking intentionally hands
off to WhatsApp, which keeps the demo honest and complete without inventing a
server.

## Why it exists

- **To prove the design translates.** The layout, colours, type, spacing and
  photography come from a finished visual design. The job of this repo is to
  reproduce that intent faithfully in HTML/CSS, not to reinterpret it.
- **To show the details that only appear at runtime.** Hover zoom on the gallery,
  a mobile menu, a sticky booking button, a form that composes a prefilled
  WhatsApp message, and a full right-to-left layout when Arabic is selected.
- **To be a small, readable codebase.** Sections and shared UI are separate
  components; copy lives in locale files; services, reviews and contact details
  live in typed data files. It is easy to find the thing you want to change.
- **To be shareable.** The site is published with GitHub Pages from the
  `gh-pages` branch, so the result can be viewed without running anything.

## The page

One scroll, from first impression to booking:

1. **Hero** — full-bleed photography, the shop's promise, and two calls to action.
2. **Services** — six cards with prices in MAD and a direct "book this" link.
3. **Gallery** — a photo grid with hover zoom and an Instagram tile.
4. **Reviews** — three customer quotes on a dark section.
5. **Visit** — opening hours with today highlighted, a stylised map, address and phone.
6. **Booking** — a form that turns the visitor's answers into a WhatsApp message.

The visual identity is warm and editorial: cream paper, deep ink, copper
accents and green for confirmation, with display serif headings and a Moroccan
zellige motif. French is the default language; English and Arabic are one click
away, and Arabic flips the whole document to RTL.

## Stack

- Vue 3 + Vite
- TypeScript
- Tailwind CSS v4
- vue-i18n for French / English / Arabic and RTL

## Run it

```sh
npm install
npm run dev        # local dev server
npm run typecheck  # type checking only
npm run build      # typecheck + production build into dist/
npm run preview    # preview the production build
```

## Publishing

The production build lives on the `gh-pages` branch as a standalone static site.
To update it: run `npm run build`, copy the contents of `dist/` to that branch,
and push. In the repository settings, GitHub Pages must be set to deploy from
`gh-pages` / root. The site is then available at
`https://abderrahmane-alloubane.github.io/atlaschair/`.

## Notes

The shop name, prices, reviews, photos and contact details are sample content
taken from the visual design. Swap them for real data before using this for an
actual business. Nothing is stored or sent anywhere except the user's own
WhatsApp client.
