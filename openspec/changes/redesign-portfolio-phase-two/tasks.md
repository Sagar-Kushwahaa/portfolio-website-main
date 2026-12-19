# Portfolio Phase 2 Tasks

## 1. Establish the baseline and design foundations

- [x] 1.1 Record the current public homepage, asset inventory, and three cold mobile measurements with the test settings and revision.
- [x] 1.2 Mock up the hero and experience section at narrow and wide widths. Resolve type, spacing, and color roles against the public content and check both themes.
- [x] 1.3 Implement and document the chosen tokens in `DESIGN.md`. Review contrast and render action, navigation, heading, project, and form primitives with applicable states.

## 2. Redesign and verify the portfolio page

- [x] 2.1 Consolidate approved public content and assemble the redesigned hero, experience timeline, education, skills, selected projects, and contact. Verify the displayed facts, the CV link, and each existing fragment.
- [x] 2.2 Implement responsive navigation, skip link, keyboard and focus handling, persistent theme choice, and reduced-motion behavior. Verify keyboard operation including Escape and at least 320 px reflow.
- [x] 2.3 Simplify contact presentation and lazy-load delivery. Validate required fields, duplicate-submit prevention, and announced pending, success, and failure states using a stubbed provider. Confirm a failed submission retains input.
- [x] 2.4 Use the [No Slop UI review](../../../skills/no-slop-ui/SKILL.md) on rendered 360, 768, and 1440 px light and dark views. Fix issues with readability, spacing, hierarchy, accessibility, and action clarity.

## 3. Generate crawlable HTML and discovery files

- [x] 3.1 Build static HTML from the React page and hydrate its controls. Fetch the build without JavaScript, inspect visible content and links, then exercise the interactive controls and check for hydration errors.
- [x] 3.2 Derive title, description, canonical URL, social metadata, and `ProfilePage` with `Person` JSON-LD from approved public content. Validate JSON-LD syntax and types, compare fields with visible copy, and check the social image URL.
- [x] 3.3 Generate and verify `sitemap.xml`, `robots.txt`, and `llms.txt`. Check canonical URLs, fragment targets in `llms.txt`, status codes, and content types. Verify missing routes return 404 and the preview carries a non-indexing signal.
- [x] 3.4 Inspect the tracked diff and build output for publication safety. Confirm that private folders, unpublished records, secrets, and work notes are absent from public artifacts, including the sitemap and `llms.txt`.

## 4. Meet the performance budgets

- [x] 4.1 Remove unused animation and rendering resources, defer offscreen media, and size and compress approved images. Check initial network requests and layout shifts against the selected baseline.
- [ ] 4.2 Measure the production candidate with three cold Lighthouse mobile runs and compare the median and transfer inventory with the [performance spec](specs/portfolio-performance/spec.md). Record field coverage independently, then fix budget regressions and remeasure.

## 5. Verify the release

- [ ] 5.1 Run `pnpm lint`, `pnpm build`, and cross-section browser checks on the Vercel preview. Verify the content, CV, form states, accessibility, and discovery files together.
- [ ] 5.2 Deploy the reviewed branch to Vercel Preview. Verify the Ready status, check that the production branch is unchanged, and confirm a signed-out visitor can use the deployment-specific share link.

## Verification

See [the preview review](verification.md) for completed local checks and follow-up on the Vercel Preview.
