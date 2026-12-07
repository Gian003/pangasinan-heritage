# Pangasinan Heritage Digital Showcase

**Student Name:** Gian Rodriguez
**Selected Framework:** Next.js (App Router, Static Site Generation)
**Course:** Elective 4 – Special Topics in IT, Urdaneta City University

**Live Website:**
https://gian003.github.io/pangasinan-heritage/

---

A fast, mobile-first and accessible website that promotes the heritage sites of Pangasinan, Philippines: the Hundred Islands, the Manaoag Basilica, Calasiao's Saint Peter and Paul Parish Church, Urduja House and the Pistay Dayat Festival.

## Pages

| URL | What it shows |
| --- | --- |
| `/` | Introduction and all heritage sites as cards |
| `/destinations/` | Search by name/town and filter by category |
| `/destinations/<site>/` | One generated page per heritage site |
| `/about/` | Project purpose and how it was built |
| any other URL | Custom 404 page with a link home |

## How the requirements are met

| Requirement | How |
| --- | --- |
| **Static Site Generation** | `output: "export"` in `next.config.mjs`; detail pages generated from the data file with `generateStaticParams()` |
| **Lightning fast** | Server Components (no JavaScript for static content), photos pre-compressed to WebP in 3 sizes so phones download the small one, no web fonts, no background prefetching |
| **Mobile-first** | Tailwind CSS: base styles for phones, `sm:` / `md:` / `lg:` for larger screens; 1 → 2 → 3 column grid; mobile menu |
| **Maintainable** | Atomic Design components; all content in one data file (`src/data/heritageSites.js`) |
| **Accessible (WCAG 2.1 AA)** | Skip link, one `h1` per page, alt text, labelled search, `aria-current` / `aria-pressed` / `aria-live`, visible keyboard focus, contrast-checked colors, light and dark themes |
| **Deployable (JAMstack)** | GitHub Actions builds and publishes to GitHub Pages on every push (`.github/workflows/deploy.yml`) |

## Project structure (Atomic Design)

```
src/
├─ app/                        # Pages (each folder = a URL)
│  ├─ layout.js                # Frame around every page: header, footer, SEO tags
│  ├─ page.js                  # Home  /
│  ├─ not-found.js             # 404 page
│  ├─ about/page.js            # /about/
│  └─ destinations/
│     ├─ page.js               # /destinations/  (search + filters)
│     └─ [slug]/page.js        # /destinations/<slug>/  (one per site, SSG)
├─ components/
│  ├─ atoms/                   # Smallest pieces: Button, Icon, Image, Typography
│  ├─ molecules/               # Atoms combined: HeritageCard, NavigationItem, SearchForm
│  └─ organisms/               # Page sections: HeaderNavigation, HeritageGrid, HeritageExplorer
├─ data/heritageSites.js       # ALL site content lives here
└─ lib/imageLoader.js          # Picks the right image size (320/640/1280 px)
public/images/                 # Photos, 3 sizes each (WebP)
```

## Adding a heritage site

1. Save the photo in three widths as `public/images/<name>-320.webp`, `<name>-640.webp` and `<name>-1280.webp`.
2. Add an object to `HERITAGE_SITES` in `src/data/heritageSites.js` (the fields are explained at the top of that file).
3. Push to `master`. The new card, search entry and detail page appear automatically after the deploy.

## Running locally

Requires Node.js 20.9 or newer.

```bash
npm install      # install dependencies
npm run dev      # development server → http://localhost:3000/pangasinan-heritage/
npm run build    # generate the static site into ./out
npm run lint     # check the code for mistakes
```

## Lighthouse results

Measured with Chrome Lighthouse (mobile) on the live GitHub Pages site:

| Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| _fill in_ | _fill in_ | _fill in_ | _fill in_ |

## Image credits

Photos of the heritage sites are used for educational purposes. _Add the source of each photo here (e.g. Wikimedia Commons author and license)._
