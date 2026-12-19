# Portfolio Design System

## Purpose

Keep the portfolio visually coherent across its public sections, browser sizes, themes, and interactive states.

## ADDED Requirements

### Requirement: Shared visual foundations

The design system SHALL define semantic color roles for both themes and shared scales for type, spacing, layout width, border, radius, focus, and motion. Portfolio sections SHALL use the named foundations and documented layout patterns.

#### Scenario: Review the header, content, and footer
- **WHEN** a reviewer compares the same viewport in both themes
- **THEN** headings, reading widths, section spacing, accent colors, and focus treatment follow the documented system.

### Requirement: Reusable interactive components

The design system SHALL document and reuse the same visual and interaction patterns for navigation, buttons and links, section headings, project previews, form fields, and inline status messages. Examples SHALL cover applicable default, hover, focus, active, disabled, pending, and error states.

#### Scenario: Compare action and form states
- **WHEN** a reviewer moves through navigation, CV, project links, and contact controls using keyboard and touch
- **THEN** equivalent controls share the same treatment
- **AND** controls retain visible labels or accessible names and discernible states.

### Requirement: Editorial visual review

Release review SHALL use rendered pages and the `no-slop-ui` checklist adapted for this portfolio. The review SHALL check hierarchy, readability, layout consistency, and whether each visual element serves a content or navigation purpose.

#### Scenario: Review the release candidate
- **WHEN** the home page is reviewed at 360, 768, and 1440 CSS pixels in light and dark
- **THEN** the review records evidence for the hero, experience, qualifications, projects, and contact states
- **AND** issues such as unreadable text, clipped controls, duplicate headings, and decorative effects that compete with content are resolved before release.
