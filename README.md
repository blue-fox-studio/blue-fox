# Blue Fox Studio website

Source for [blue-fox-studio.com](https://blue-fox-studio.com), the website of Blue Fox Studio, LLC. It is a static HTML/CSS site with no build step, deployed by GitHub Pages from `main`.

## Pages

- `/` — home, apps, services, and contact
- `/apps/milo/` — Milo
- `/apps/otis-events/` — Otis Events
- `/apps/hows-my-gallop/` — How's My Gallop
- `/apps/tell-me-when/` — Tell Me When
- `/policies/` — Terms & policies

## Local preview

```sh
python3 -m http.server 8765
```

Then open <http://127.0.0.1:8765/>.

## Structure

- `assets/css/styles.css` — shared styling and responsive layouts
- `assets/images/` — optimized app imagery and social cards
- `assets/fonts/` — self-hosted Bricolage Grotesque and Instrument Sans (SIL Open Font License)
- `sitemap.xml`, `robots.txt` — search-engine files
- Page-specific `<head>` metadata and JSON-LD live in each `index.html`

## Color roles

The studio chrome uses warm white (`--paper`), ink (`--ink`), and blue (`--blue`) only.

- Blue is the sole studio action and feature accent.
- App colors belong only to their app: Milo butter/berry, Otis lavender/blue, How’s My Gallop sky/cyan, Tell Me When sage/green.
- There is no shared warm accent and no orange.
