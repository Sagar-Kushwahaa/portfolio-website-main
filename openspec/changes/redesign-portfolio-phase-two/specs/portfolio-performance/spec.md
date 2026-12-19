# Portfolio Performance

## Purpose

Keep the portfolio quick to read and responsive on mobile by limiting initial work and checking the deployed result.

## ADDED Requirements

### Requirement: Initial transfer budgets

On a fresh mobile visit with no interaction, the production home page SHALL ship at most 140 KiB of gzip-equivalent JavaScript, 24 KiB of gzip-equivalent CSS, and 350 KiB of compressed initial resources. Totals SHALL include fonts, media, scripts, and styles requested before first interaction.

#### Scenario: Measure a cold mobile visit
- **WHEN** the production home page is loaded with a fresh cache on the documented mobile lab profile at the top of the page
- **THEN** requests through network idle and a two-second idle window remain within the transfer budgets
- **AND** resource sizes, build revision, and test settings are recorded.

### Requirement: Efficient resource delivery

Above-the-fold content SHALL render without waiting for optional scripts or below-the-fold media. Images on the page SHALL reserve layout space and use appropriately sized variants. Optional third-party contact delivery SHALL stay off the initial load path.

#### Scenario: Read the page before interacting
- **WHEN** a visitor opens the home page and stays at the top without interacting
- **THEN** the profile becomes visible and the browser requests no contact delivery code or speculative below-the-fold media
- **AND** images reserve predictable dimensions as the visitor scrolls.

### Requirement: Performance and stability verification

For three cold Lighthouse mobile runs under documented settings, the release SHALL achieve a median performance score of at least 90, LCP at most 2.5 seconds, CLS at most 0.1, and TBT at most 200 ms. Where sufficient field data exists, the site SHALL track the 75th percentile targets of LCP at most 2.5 seconds, INP at most 200 ms, and CLS at most 0.1.

#### Scenario: Validate a release with limited field data
- **WHEN** the release is evaluated and public field coverage is insufficient
- **THEN** the report records the lab results, settings, and field coverage status
- **AND** it reports TBT as a lab measurement and keeps field INP unverified until sufficient real visits are available.
