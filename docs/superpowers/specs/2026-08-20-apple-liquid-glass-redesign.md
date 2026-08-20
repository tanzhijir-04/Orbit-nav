# Orbit Nav Apple Liquid Glass Redesign

## Goal

Rework the existing local-first navigation page into an Apple-inspired workbench without changing its catalog, localStorage schema, import/export, filtering, editing, ordering, or deployment behavior.

## Visual System

Use the Apple Liquid Glass tokens: a `#f5f5f7` page ground, solid white surfaces, system SF/PingFang typography, hairline dividers, Apple blue (`#0071e3`) for the primary action, and the existing content in grayscale. Replace the current cool-indigo decorative styling and warm recommendation cards. Keep glass exclusively on the sticky top bar and the editor overlay; regular cards remain solid.

The dense home layout uses a centered 1080px container. The header becomes a sticky frosted navigation bar. The hero stays concise, with a live-status eyebrow, negative-tracked title, and one supporting line. Category filters become a white segmented control. On desktop, the selected B direction presents independent tool targets in a two/three-column card grid. Each card has a real brand logo, title, short description, tags, and a quiet directional affordance. Recommendation cards remain independent content cards. At small widths, both grids collapse to one column and all targets stay at least 44px high.

## Brand Icons

Add `simple-icons` and create a focused icon resolver for shipped catalog IDs. It renders the matching branded SVG logo for all built-in tools, including GitHub, Figma, Cloudflare, OpenAI, Anthropic, YouTube, and Notion. Icons are visually normalized in a neutral surface rather than recolored like generic glyphs. A custom tool has no guaranteed known brand ID, so it falls back to a domain favicon derived from its HTTPS URL; an image load failure falls back to the existing text `icon` value. No existing persisted catalog shape changes.

## Motion and Accessibility

Static cards get only a 200ms transform/shadow hover lift and instant `:active` feedback. The category control transitions with the shared Apple ease-out curve. The editor overlay uses a dimming scrim and an interruptible materialization transition (opacity, scale, translate, and blur on the same path); Escape and backdrop dismissal remain unchanged. Add reduced-motion, reduced-transparency, and high-contrast media handling. Preserve existing accessible labels and keyboard focus, improving visible focus with Apple blue.

## Implementation Boundaries

Modify `src/App.tsx` only where rendering classes and the new icon component are needed. Add a reusable `src/components/BrandIcon.tsx`; update `src/styles.css` to token-based styles; add unit coverage for icon resolution and retain existing homepage behavior tests. The current `CatalogItem.icon` string remains the fallback, so imports from prior versions remain compatible.
