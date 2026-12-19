---
name: high-perf-browser
description: Diagnose portfolio transfer size, render-blocking resources, image and font delivery, Lighthouse results, or Core Web Vitals.
license: MIT
---

# High Performance Browser

Use the [portfolio performance spec](../../openspec/changes/redesign-portfolio-phase-two/specs/portfolio-performance/spec.md) for release budgets.

1. Record a cold mobile baseline on the public site. Match the browser version, throttling, viewport, cache state, and request window when testing the candidate. Capture the resource inventory and identify the actual LCP element.
2. Inspect the initial HTML and request waterfall before changing delivery. Remove unused runtime work, defer contact delivery until submission, reserve media dimensions, and lazy-load relevant offscreen images. Preload a resource only if measurements show it is critical and discovered late.
3. Compare three cold Lighthouse runs and the initial request totals. Report the median LCP, CLS, TBT, and score with the test settings. Use gzip-equivalent sizes for budgets defined that way.
4. Track field LCP, INP, and CLS only where sufficient measurements exist. Record unavailable field coverage explicitly. Report lab TBT separately from field INP.

Find the source for this adaptation and its license in the [skill index](../README.md).
