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

## Color palette

The site uses [Ocean Blue Serenity](https://coolors.co/palettes/trending) from Coolors’ trending palettes:

`#03045E` · `#023E8A` · `#0077B6` · `#0096C7` · `#00B4D8` · `#48CAE4` · `#90E0EF` · `#ADE8F4` · `#CAF0F8`

- Deep navy and ocean blue carry text, controls, and the services panel.
- Cyan handles small live details.
- The app cards and pages step through the four palest blues: `#CAF0F8`, `#ADE8F4`, `#90E0EF`, `#48CAE4`.
- White is used for cards and buttons; no other hues are introduced by the site chrome.
