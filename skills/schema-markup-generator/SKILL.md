---
name: schema-markup-generator
description: Generate or review JSON-LD and structured profile metadata for the public portfolio homepage.
license: MIT
---

# Structured Profile Data

1. Read the approved public profile and the current canonical HTML. Use the canonical URL for stable page and person identifiers.
2. Use `ProfilePage` with `Person` as its `mainEntity`. Populate the name and relevant public profile fields from visible content. Include links in `sameAs` only after verifying ownership and checking that the page identifies the same person.
3. Generate the JSON-LD in the initial HTML from the same approved data as the visible profile. Use safe serialization and absolute URLs. Omit private contact information, detailed personal records, unsupported role claims, and speculative properties.
4. Parse the resulting JSON and check [Schema.org](https://validator.schema.org/) and [Google's ProfilePage guidance](https://developers.google.com/search/docs/appearance/structured-data/profile-page). Verify the schema agrees with the visible page and with the canonical and social metadata on the deployed URL.

Find the source for this adaptation and its license in the [skill index](../README.md).
