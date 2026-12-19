# Portfolio Phase 2 Proposal

## Why

The portfolio now reflects Sagar's work and qualifications, but the design still gives similar visual weight to the profile, credentials, and projects. The current HTML is a React app shell, so visitors and crawlers depend on JavaScript to read the portfolio content.

## What Changes

- Redesign the home page as an editorial résumé. Lead with accounting, inventory, and ERP work, then give readers a clear path to experience, qualifications, selected front-end projects, the CV, and contact.
- Establish a small design system with reusable tokens and components, accessible controls, and documented visual examples. Use the project's No Slop UI review alongside rendered desktop and mobile checks.
- Publish complete initial HTML, consistent metadata, valid `ProfilePage` and `Person` JSON-LD, `robots.txt`, a canonical sitemap, and a public `llms.txt` index.
- Reduce what the browser downloads and executes on first load. Verify budgets against a repeatable mobile lab profile and check the production release on the canonical domain.
- Keep the current public URL, working section anchors, CV destination, and contact behavior. Use public profile facts and publication-approved assets across HTML, metadata, images, and generated files.

## Capabilities

### New Capabilities

- `portfolio-experience` governs the public content hierarchy, navigation, CV and contact paths, and responsive and accessible presentation.
- `portfolio-design-system` governs visual foundations, component reuse, and browser-based design review.
- `search-discovery` governs initial HTML, canonical metadata, structured profile data, indexing, and public discovery files.
- `portfolio-performance` governs asset delivery, initial transfer budgets, and performance verification.

### Modified Capabilities

## Impact

The implementation will affect React page composition, Tailwind styles, selected assets, and the Vite build. The site will continue to ship static output to Vercel. The contact provider and the CV hosting destination will carry forward.
