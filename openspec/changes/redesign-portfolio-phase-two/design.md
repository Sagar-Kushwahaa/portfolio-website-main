# Portfolio Phase 2 Design

## Context

The current site uses React, Vite, and Tailwind. The portfolio has one public page with section anchors and a hosted CV. Phase 1 established the public work history and education. Phase 2 keeps that content and gives it a clearer reading order, a shared visual system, and a crawlable static page.

## Goals / Non-Goals

**Goals**

- Make the first screen answer who Sagar is, what kind of work he does, and where to obtain the CV.
- Give experience, qualifications, and project work distinct layouts that match how visitors read them.
- Generate search metadata and machine-facing documents from the same approved public facts used on the page.
- Keep the release a static Vercel deployment with a reproducible accessibility and performance review.

**Non-goals**

- Additional routes invented for keywords, a CMS, user accounts, tracking integrations, and a replacement contact provider.
- Publishing source records, introducing unsupported résumé claims, or making ranking and indexing promises.

## Decisions

### Use an editorial résumé layout

The working direction uses warm off-white surfaces, ink-colored text, and a restrained burgundy accent. Start in grayscale to settle typography and hierarchy. Pair a display serif for the name and major headings with a system sans-serif for body text. Test a system serif first. If a custom font improves the rendered comparison, use one licensed, subsetted WOFF2 file within the transfer budget.

Make the CV the primary action and contact the secondary action. Place a short professional introduction next to a concise role summary on wide screens and stack them on narrow screens. Make the hero work as text first. An approved portrait can complement it if the visual review shows a benefit. Use an employer-led timeline for experience, aligned rows for degrees and training, and thumbnails only for selected projects. Keep functional motion brief and honor reduced motion. Use whitespace, rules, and alignment to establish hierarchy. Exclude decorative badges, floating panels, stock dashboard grids, fake metrics, and layered effects from this direction.

### Establish semantic tokens and a small component inventory

Use CSS custom properties and expose them through the existing Tailwind setup. Start with these candidate tokens and tune their final values against rendered examples and contrast tests.

| Foundation | Starting point |
| --- | --- |
| Light colors | Canvas `#FAF7F1`, surface `#FFFFFF`, text `#211E1D`, secondary text `#5E5552`, accent `#842E40` |
| Dark colors | Canvas `#191717`, surface `#231F20`, text `#F6F0E9`, secondary text `#C8BCB7`, accent `#F0A6B0` |
| Typography | Body 16–18 px, supporting labels at least 14 px, responsive display and section sizes, a reading measure near 65 characters |
| Space and layout | 4, 8, 12, 16, 24, 32, 48, 64 and 96 px scale. Approximately 72 rem maximum page width, with a narrower reading column |
| Surfaces and focus | Fine dividers, a small radius scale, restrained depth, and a consistent visible focus ring in each theme |
| Motion | 120–180 ms for useful state feedback. Reduced-motion mode uses immediate state changes |

Document the page container, section heading, primary and secondary action, navigation, experience entry, qualification row, project preview, form field, and feedback message in `DESIGN.md` during implementation. Use native elements and small shared components. Their state inventory is small enough for the existing stack. Use system theme preference before a visitor makes an explicit choice and retain that choice across visits.

### Render one public source of truth into static HTML

Extract the approved profile, role, education, project, and public link data into a checked-in module. Use it to render the React page and derive metadata, JSON-LD, sitemap, and `llms.txt` during the build. Generate HTML with Vite's server build and React's static render API, then hydrate the interactive controls from the same markup. Keep browser-only behavior out of module initialization. Load contact delivery on demand while preserving validation and feedback. A framework migration would add deployment and routing work for a site with one canonical page.

Use stable JSON-LD IDs such as `/#profile` and `/#person` on the production origin. Use `ProfilePage` for the home page, with a `Person` as its main entity. Review optional fields against the visible profile and omit fields without a public source. Keep a single canonical page in the sitemap. The `llms.txt` file can link to public sections of that page when it helps navigation. Its purpose is to describe and link to the public content.

### Measure the actual first visit

Record the current public build as the comparison baseline under the same mobile conditions used for the candidate. Remove decorative animation dependencies when their uses are gone, compress project and social images, specify image dimensions, and load offscreen media as needed. Use repeatable Lighthouse runs and an initial request inventory to see where time and bytes go. Track field Core Web Vitals when enough data exists.

## Risks / Trade-offs

| Risk | Mitigation |
| --- | --- |
| The editorial direction crowds out useful credentials. | Review top-to-bottom reading order at 360, 768, and 1440 px. Verify the role, employer, qualifications, CV, and contact remain findable. |
| Client theme scripts or browser-only libraries introduce hydration errors. | Keep the first markup deterministic, use CSS for system-theme defaults, read stored choices safely, and check the browser console in both modes. |
| Metadata and text drift apart. | Generate both from approved public content and compare generated HTML, JSON-LD, links, and discovery files in the same build. |
| Preview pages are discovered or a sitemap contains noncanonical URLs. | Verify the preview response has a non-indexing header, the production response remains indexable, and every sitemap entry resolves on the public domain. |
| Performance results vary and the site may lack real-user coverage. | Pin test settings and repeat each lab run three times. Report measured lab results and available field data independently. |

## Migration Plan

1. Capture the baseline and build the visual foundations, page, and static output on a branch.
2. Review the Vercel preview and validate the generated HTML without JavaScript, canonical data, sitemap, robots, `llms.txt`, contact states, and asset budgets.
3. Publish after review. Verify the production URL, current CV destination, public asset inventory, and accessibility and performance checks against the released commit.
4. Restore the previous Vercel production deployment if a release-blocking regression appears. Any code-side follow-up should keep the Git branch and production state aligned.

## References

- [Portfolio-specific skill index](../../../skills/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [The llms.txt proposal](https://llmstxt.org/)
- [React static HTML rendering](https://react.dev/reference/react-dom/server/renderToString) and [hydration](https://react.dev/reference/react-dom/client/hydrateRoot)
- [Vercel preview indexing behavior](https://vercel.com/kb/guide/are-vercel-preview-deployment-indexed-by-search-engines)
- [Core Web Vitals](https://web.dev/articles/vitals)
