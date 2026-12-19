# Portfolio Experience

## Purpose

Help visitors understand Sagar's professional experience and qualifications, review his front-end work, and find a reliable way to contact him.

## ADDED Requirements

### Requirement: Professional profile leads the page

The home page SHALL lead with the portfolio owner's name, accounting and inventory focus, and a clear action to open the current CV. Experience and education SHALL precede the front-end project gallery in the reading order.

#### Scenario: First visit to the portfolio
- **WHEN** a visitor opens the home page
- **THEN** the opening section identifies Sagar and his accounting, inventory, and ERP focus
- **AND** the page presents his work history, BBA and Class XII qualifications, skills, and selected web projects
- **AND** the CV action opens the existing release-approved destination.

### Requirement: Accurate public content

The portfolio SHALL use approved public facts and media. Work and project descriptions SHALL describe attributable responsibilities or outcomes. Personal records, certificate scans, private contact information, unpublished metrics, and removed diploma or college references SHALL be excluded from public output.

#### Scenario: Review the published profile
- **WHEN** the production HTML, media, discovery files, and project descriptions are reviewed
- **THEN** public claims match their approved sources and private source records are absent
- **AND** project buttons link to the project they describe.

### Requirement: Accessible navigation

Visitors SHALL be able to reach the main content, section links, theme control, and contact actions by keyboard. The layout SHALL reflow at 320 CSS pixels. Light and dark modes SHALL meet applicable WCAG 2.2 AA contrast and focus criteria. The site SHALL respect reduced-motion preferences.

#### Scenario: Keyboard navigation on a narrow screen
- **WHEN** a visitor opens the mobile navigation with the keyboard
- **THEN** the control announces its expanded state, each link is reachable, and choosing a section closes the menu and reaches its visible heading
- **AND** closing the menu with Escape returns focus to its toggle.

#### Scenario: Follow an existing bookmarked section
- **WHEN** a visitor opens a home-page link containing `#home`, `#about`, `#experience`, `#education`, `#skills`, `#projects`, or `#contact`
- **THEN** the matching content is reachable and the navigation bar leaves the section heading visible.

### Requirement: Contact submission states

The contact form SHALL distinguish invalid input, an in-flight request, successful delivery, and delivery failure. Its status SHALL be available to assistive technology. A failed request SHALL preserve entered values and allow a retry.

#### Scenario: Contact delivery succeeds or fails
- **WHEN** a visitor submits a valid message
- **THEN** the page prevents duplicate requests while delivery is pending
- **AND** it shows success only after the provider confirms delivery
- **AND** a provider failure preserves the message and offers a visible retry path.
