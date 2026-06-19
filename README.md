# Escuadrón Paintball

Production website for **Escuadrón Paintball**, a paintball venue in Benavidez, Buenos Aires, Argentina. Specializes in group events and birthday parties. LGBTQ+ friendly.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (custom tactical theme)
- **Framer Motion** (scroll-triggered reveals)
- Fonts: **Black Ops One** (display) + **Inter** (body) via `next/font`
- Hero / section / gallery imagery generated with **Higgsfield** (`soul_2`)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Structure

```
app/
  layout.tsx     # fonts, SEO metadata, JSON-LD (SportsActivityLocation)
  page.tsx       # composes all sections + splatter dividers
  globals.css    # theme tokens, buttons, custom scrollbar
components/
  Navbar.tsx           Hero.tsx          About.tsx
  Packages.tsx         Gallery.tsx       Reviews.tsx
  Contact.tsx          Footer.tsx        SplatterDivider.tsx
  WhatsAppFloat.tsx
public/images/   # generated assets (hero, team, gallery-1..4)
```

## Design system

| Token        | Value     | Use                        |
| ------------ | --------- | -------------------------- |
| `charcoal`   | `#1a1a1a` | Base background            |
| `ember`      | `#FF5C00` | Primary accent (paint hit) |

The **paint-splatter SVG** (`SplatterDivider`) is the signature motif separating sections.

## Notes / placeholders

- **Prices** in `components/Packages.tsx` are placeholders (`$ —`) pending real values.
- **WhatsApp** number `5491131574151` (011 3157-4151) wired into the booking form and floating button. The form opens a pre-filled WhatsApp message — no backend required.
- **Social links** in the footer are placeholders (`#`).
- **Google Map** embeds the Sta. Marta 3237, Benavidez location.
