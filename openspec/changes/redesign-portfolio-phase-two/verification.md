# Phase 2 Preview Verification

## Local checks

- `pnpm lint`, `pnpm build`, and `pnpm check:site` passed on the final build with the portrait and favicon.
- The redesigned page passed Chromium checks at 320, 360, 768, 1024, and 1440 CSS pixels before the portrait was added. The 360, 768, and 1440 px checks ran in both themes and reported zero violations in the selected WCAG A and AA axe rules. Keyboard navigation, menu dismissal and focus return, theme persistence, and contact validation, failure, and retry passed in browser checks. Delivery was stubbed.
- The final static HTML contains the profile, credentials, project copy, CV link, portrait, and metadata. Generated discovery files contain canonical public URLs. Build output contains optimized public assets and excludes the original portrait, source records, private recipient data, and server render intermediates.
- The initial resource inventory for the final build is approximately 64 KiB gzip-equivalent JavaScript and 4.5 KiB CSS. Counting both portrait variants and both tab icon formats still totals under 110 KiB with HTML. Project image requests wait until the gallery is near the viewport, and the contact delivery module loads on submission.

## Mobile performance comparison

Lighthouse 12.8.2, Chromium 151, three cold mobile runs per version, 412 × 823 CSS pixels, DPR 1.75, simulated 150 ms RTT, 1.6 Mbps throughput, and 4× CPU slowdown.

| Metric | Phase 1 production (`fce9aee`) | Phase 2 local build before the portrait |
| --- | ---: | ---: |
| Median performance score | 78 | 100 |
| Median LCP | 6.01 s | 1.23 s |
| Median CLS | 0 | 0 |
| Median TBT | 18 ms | 9 ms |

The baseline was measured on the public site and the candidate on a local static server. Final portrait-inclusive Lighthouse runs, preview browser checks, and field measurements remain open.

## Preview review

Deploy the Phase 2 branch to Vercel Preview for review. Production publication is a separate step. Preview access and the deployment-specific share link are managed through the Vercel deployment dashboard.
