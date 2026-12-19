# Search Discovery

## Purpose

Expose an accurate profile and stable navigation to people, search crawlers, and tools reading the public site.

## ADDED Requirements

### Requirement: Readable initial HTML

The canonical home page SHALL return HTTP 200 and contain the public profile, work experience, education, project summaries, and section links in its initial HTML. Missing pages SHALL return HTTP 404.

#### Scenario: Fetch the site without executing JavaScript
- **WHEN** a client retrieves the production homepage without JavaScript
- **THEN** it can read the main profile content and follow the CV and navigation links.

#### Scenario: Fetch an unknown route
- **WHEN** a client requests a path with no public resource
- **THEN** the server returns a 404 response.

### Requirement: Consistent page and social metadata

The initial HTML SHALL define a descriptive title, meta description, canonical URL, and Open Graph and social card metadata. Canonical metadata SHALL identify the production URL at `https://www.sagarprasadkushwaha.com.np/`. Social images SHALL be publicly accessible and approved for publication.

#### Scenario: Validate a share preview
- **WHEN** a link preview reads the HTML
- **THEN** the preview name, description, URL, and image represent the public portfolio
- **AND** the image URL resolves successfully on the production domain.

### Requirement: Structured profile data

The home page SHALL include valid JSON-LD for a `ProfilePage` whose `mainEntity` is a `Person` matching the visible profile. Stable identifiers SHALL use the production URL. Optional properties SHALL only describe verified and visible public information.

#### Scenario: Validate the structured profile
- **WHEN** a validator parses the production JSON-LD
- **THEN** the page and person have the expected types and identifiers
- **AND** the name, occupation, and any included links agree with the visible page
- **AND** private source records and unsupported claims are absent.

### Requirement: Canonical sitemap and crawler instructions

Production SHALL serve `/sitemap.xml` and `/robots.txt` as genuine files. The sitemap SHALL list only canonical, indexable, successful public page URLs. `robots.txt` SHALL advertise the sitemap and allow crawling of the homepage and its assets. Preview deployments SHALL carry a non-indexing signal.

#### Scenario: Discover the public page
- **WHEN** a crawler requests the production robots file and follows the sitemap URL
- **THEN** both files return HTTP 200 in the expected formats and the sitemap includes the production homepage
- **AND** preview URLs, section fragments, and private records are absent from the sitemap.

### Requirement: Public llms.txt index

Production SHALL serve `/llms.txt` as a UTF-8 Markdown index of approved public portfolio content. Its summaries and links SHALL match the published page and use absolute production URLs.

#### Scenario: Read the machine-facing index
- **WHEN** a client requests `/llms.txt`
- **THEN** the response contains the portfolio title, concise description, and useful links to public content
- **AND** each listed page or section can be reached and private documents are absent.
