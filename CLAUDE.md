# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Website for **Abilito Restaurante**, a charcoal grill restaurant in Póvoa de Santo Adrião, Portugal. It's a static Astro site in Portuguese (default, `/`) and English (`/en/`). It's a prototype that isn't deployed yet; the plan is Cloudflare Pages (static, free tier). Business context, decisions and open items are in `PROJECT_NOTES.md`. The design brief, written in Portuguese, is `Extras/Phase1.txt`.

## Commands

```
npm run dev       # dev server on http://localhost:4321
npm run build     # static build to dist/ (also generates the sitemap)
npm run preview   # serve dist/ (launch.json runs it on port 4322)
```

There are no tests, linter or type-check script. `npm run build` is the correctness check. `.claude/launch.json` defines the `abilito-dev` and `abilito-preview` servers for the browser preview.

## Architecture

- **One page, rendered per language.** `src/pages/index.astro` and `src/pages/en/index.astro` only render `<Home lang="…">`. All markup, page CSS and page scripts are in `src/components/Home.astro`. `Layout.astro` holds the `<head>`: meta tags, canonical/hreflang, Open Graph and the `Restaurant` JSON-LD.
- **All interface text is in `src/i18n/ui.ts`**, with `pt` and `en` objects that must have the same keys; `days` is indexed 0 = Sunday. Use Portuguese from Portugal, not Brazilian. The address text stays identical in both languages.
- **Restaurant facts live in `src/data/restaurant.ts`.** `openingHours` drives the hours table, the "open now" badge (computed client-side in Europe/Lisbon time), the lunch/dinner box, which treats slots starting at 18:00 or later as dinner, and the JSON-LD. Change hours there only. `announcement` is `null` when there's no notice; when set, the bar shows only between its `from` and `until` dates.
- **Menu data is in `src/data/menu.ts`**, bilingual per item. The current dishes and prices are placeholders.
- **Reservations use the restaurant's existing DISH widget.** We don't run a booking backend. `BookingDialog.astro` puts the iframe `reservation.dish.co/widget/<dishWidgetId>` in a `<dialog>`, passing the page's language and brand colours as URL parameters. The iframe only loads on first open. Any element with `data-open-booking` opens it.
- **The line art is vector data in `src/data/art.json`** (`{ name: { w, h, paths[] } }`), rendered by `Art.astro`.
  - It was traced (potrace) from the PNG sheets in `Images/`. The tracing scripts weren't kept, so new art means tracing again.
  - For branches, `paths` are ordered by distance along the stem from its base. `grow` gives each path `--i`, and CSS fades them in one after another when an IntersectionObserver adds `.in`.
  - `Art.astro` forwards `...rest` so the parent's scoped-style attribute reaches the `<svg>`; positioning classes from `Home.astro` depend on it.
- **Logos in `public/`:**
  - `logo.svg`: the official white logo, used in the footer.
  - `logo-header.svg` / `logo-header-small.svg`: burgundy rearrangements of the official paths for the cream header. Small screens get the one without "RESTAURANTE".
  - `favicon.svg`, `apple-touch-icon.png`, `og.png`: derived from the same logo.
  - `Images/Logo/Abilito_Logo.svg` is the source.
- **The hero image** `src/assets/hero-steak.png` goes through `astro:assets` `<Picture>` (AVIF/WebP plus a JPG fallback). It's a placeholder cut from an inspiration mock-up, not the restaurant's food.

## Design rules (agreed with the client side)

- **Colours:** only `#501517` (bordô, `--wine`), `#F9F3EA` (`--cream`) and white, plus tints of them. No gradients, gold, glow effects or decorative stars.
- **Buttons:**
  - `.btn-primary` (bordô fill, white text) on light backgrounds.
  - `.btn-invert` (light fill, bordô text) on bordô areas (`.on-wine`).
  - A plain `.btn` is an outline.
  - Hover and active states only animate `transform` and `opacity`.
- **Fonts** are self-hosted with `@fontsource`. Google's font CDN isn't allowed, because it's a GDPR problem in the EU. Use Mrs Saint Delafield (`--script`) sparingly, for highlight words only.
- **Motion:** the `js` class goes on `<html>` from an inline script in `Layout.astro`. Hiding art before it animates only happens under `.js` and `prefers-reduced-motion: no-preference`, so without JS or with reduced motion the drawings show complete. **The development PC has Windows animations turned off**, so browsers there report `reduce` and nothing animates. Emulate `prefers-reduced-motion: no-preference` to test animations.
- **Decorative art** is `aria-hidden` and sits behind content (`z-index: -1` inside `.section`, which sets `isolation: isolate`). It must not overlap text, buttons or the photo. At narrower widths, art moves or shrinks through media queries instead.

## Before launch (still placeholders)

- `site` in `astro.config.mjs` and `public/robots.txt` point at `https://abilito.pt`, which isn't registered yet.
- The menu, hero photo and about/gallery photos are placeholders.
- The address wording and whether the phone has WhatsApp still need confirming with the owner.
- The privacy policy link goes to `#`.
- The holiday-closure announcement is waiting for this year's dates.
