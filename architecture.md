# Portfolio architecture

Astro builds fifteen public pages and a static 404.html with strict TypeScript. GitHub Pages serves the contents of dist/ at the root of https://sajad-ahmadi-s.github.io/. The site has no server runtime or external data source.

## Content and routes

- src/portfolio.ts holds project records, job history, engineering notes, release names, skills, the introduction, and contact links. Page-specific copy lives alongside the markup.
- src/engineering.ts holds article titles, topics, descriptions, links, and related project IDs. The homepage, case studies and articles share these records. The pages under src/pages/engineering/ use EngineeringArticle.astro for navigation and EventTrace.astro for illustrative timelines. The engineering index retains the original field notes.
- src/pages/ defines the home, experience, engineering, about, contact, résumé, and work pages. The work/[id].astro route builds one page per project and cycles to the next project in source order.
- The home page maps the prototype’s legacy fragments to static routes. Extend this mapping when migrating another fragment. Keep project IDs stable.
- src/components/ shares project links, timeline entries, actions, releases, and decorative illustrations. The Dr. H case study shows the glucose dashboard and meal journal from Google Play. The landscape iPad images in public/apps/ are the recording and check-in screenshots from the Apple listings linked in src/portfolio.ts. Tablet.astro frames their screen area with CSS. Check the crop when updating either image. Selected Work features Chairside, Elva and Dr. H. Kiosk remains in the homepage hero and has its own case study. Elva uses iPhone screenshots from the App Store. ReleaseGallery.astro links other releases to their store listings and full-size images.

The Work index groups the Tsuishin and UI Kit case studies under Personal projects, separate from employment and public releases. Their gallery records supply the featured screens and full-size links. ProjectGallery.astro adds swipe scrolling, keyboard controls and a native dialog to ordinary image links. The optimized WebP files in public/apps/ come from the iPhone simulator demo with fictional messages and the Flutter web gallery in Chrome. Keep the demo label visible.

## Rendering and accessibility

src/layouts/Site.astro supplies the language, title, description, canonical URL, social metadata, skip link, navigation, theme switch, and footer. Astro generates a sitemap. Keep astro.config.mjs, public/robots.txt, and the canonical URL checks in sync if the hostname changes.

src/styles/global.css defines the palette, typography, shared layouts, focus indicators, and print rules. Component-specific styles stay scoped. The system font stack matches the original HTML. Device.astro composes Tablet.astro screenshots, paired phone screenshots, and an SVG waveform for the homepage, project cards, and case studies.

CSS follows the system theme. A small script reads the prototype’s portfolioDark preference before rendering. The switch updates the document and saves the choice when storage is available. The compact menu uses a disclosure button at widths up to 960px. Navigation stays visible when JavaScript is unavailable. Links, field notes, and page content work without JavaScript. DownloadCV.astro links directly to the portfolio copy at public/Sajad_Ahmadi_Resume.pdf. The separate HTML résumé supports browser printing.

The shared layout uses public/social.png for link previews. Person structured data references the existing GitHub profile. Engineering articles use TechArticle with the same author. The 404 page omits canonical and social tags and requests no indexing.

Before development and production builds, scripts/images.mjs creates WebP files in public/previews/ using Sharp. Keep the original screenshots in public/apps/ for full-size links. The CV download suggests a descriptive filename and serves the PDF directly. Keep its languages, availability, and employment dates in sync with the site. WanderLuv remains listed without a store link.

## Local development

Use Node 26. Install with `npm ci` and start development with `npm run dev`. Run `npm test` for Astro diagnostics, a production build, and Node tests of the generated HTML and sitemap. Run `npm run preview` to inspect dist/ in a browser.

Run `npm run check:stores` after building to check the published store URLs in the generated work pages. The separate stores.yml workflow checks HTTP reachability weekly or on manual request. Review failures for temporary outages or regional restrictions before changing a listing.

## Deployment

The manual workflow in .github/workflows/pages.yml builds on Ubuntu and uploads dist/ only after tests pass. Only the deploy job has Pages write and identity token permissions.

After owner approval, push to the matching GitHub user repository, choose GitHub Actions as the Pages source, and run “Deploy portfolio to GitHub Pages” from main. Pushing alone does not trigger deployment. Verify the root, a direct case study URL, the sitemap, and the résumé after deployment.

[GitHub Pages workflow reference](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
