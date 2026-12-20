# Blue Fox Studio website

Source for [blue-fox-studio.com](https://blue-fox-studio.com), the website of Blue Fox Studio, LLC. It is a static HTML/CSS site with no build step, deployed by GitHub Pages from `main`.

## Pages

- `/` — home, apps, services, and contact
- `/apps/hows-my-gallop/` — How's My Gallop
- `/apps/tell-me-when/` — Tell Me When
- `/policies/` — Terms & policies

Milo and Otis Events link to their public sites at [ridewithmilo.com](https://ridewithmilo.com/) and [otisevents.com](https://otisevents.com/). Their old `/apps/milo/` and `/apps/otis-events/` URLs are small redirect pages.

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

The site uses [Bold Hues](https://coolors.co/palettes/trending) from Coolors’ trending palettes:

`#F72585` · `#7209B7` · `#3A0CA3` · `#4361EE` · `#4CC9F0`

- Deep indigo and violet carry type and deep surfaces.
- Electric blue is the main action color; pink and cyan are deliberate accents.
- The app cards and pages use one matching surface tint each: Milo pink, Otis blue, How’s My Gallop cyan, Tell Me When violet.
- White and a cool off-white are the only neutral additions.

## Tech marks

The app-card stack rows use locally stored, one-color marks from [Simple Icons](https://simpleicons.org), [Devicon](https://devicon.dev), and [Trace Logo's](https://trace-logos.ru). SwiftUI uses the Swift mark, and watchOS uses the Apple mark. These marks remain trademarks of their respective owners.
