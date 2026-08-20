# Remove Orbit Signal

## Goal

Remove the paused "今天值得看" (Orbit Signal) feature from Orbit Nav's page and shipped catalog so the product presents only its tool-navigation experience.

## Scope

- Remove the Orbit Signal section and its cards from the homepage.
- Remove the static recommendation records from the shipped catalog.
- Remove recommendation-only types and catalog merge output.
- Remove styling used only by the Orbit Signal section.
- Update tests to assert that the homepage no longer exposes the feature.
- Update the footer copy so it no longer promises a "signal".

## Non-goals

- Do not change curated tool records, filtering, local overrides, import/export, or settings.
- Do not add RSS, APIs, server storage, or a replacement discovery feature.

## Design

`CatalogDocument` will contain only the version and the curated tool items. `mergeCatalog` will return merged tools and categories only. The homepage will stop reading or rendering recommendations. The footer will describe the remaining tool-first experience without the removed concept.

## Validation

Add a homepage regression assertion that the removed section heading is absent, then run the focused test during the red-green cycle. Before completion, run the full test suite, strict typecheck, and production build.
