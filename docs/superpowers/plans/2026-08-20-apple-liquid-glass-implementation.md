# Apple Liquid Glass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Orbit Nav’s presentation as an Apple Liquid Glass workbench with a responsive branded-icon grid while preserving its local-first behavior.

**Architecture:** Keep `CatalogItem.icon` intact for storage compatibility. Add a small brand-icon resolver for shipped IDs and use a domain favicon plus text-icon fallback for locally added tools. Apply the visual system through semantic CSS tokens and existing component classes; no catalog or override schema changes.

**Tech Stack:** React 19, TypeScript, Vite, Vitest, Testing Library, Simple Icons SVG data.

---

### Task 1: Prove and add branded/default plus custom-entry icon rendering

**Files:**
- Modify: `src/App.test.tsx`
- Create: `src/components/BrandIcon.tsx`
- Create: `src/lib/brandIcons.ts`
- Modify: `src/App.tsx`
- Modify: `package.json`, `package-lock.json`

- [ ] **Step 1: Add failing UI tests for built-in and locally stored custom icons**

```tsx
it('uses a branded logo for shipped tools and a domain favicon for locally added tools', () => {
  localStorage.setItem('orbit-nav:v1', JSON.stringify({
    hidden: [], order: [], custom: [{ id: 'my-site', name: 'My Site', url: 'https://example.com/path', category: 'Read', description: '个人入口', tags: [], icon: 'M' }]
  }))
  render(<App />)
  expect(screen.getByRole('img', { name: 'GitHub logo' }).getAttribute('src')).toContain('data:image/svg+xml')
  expect(screen.getByRole('img', { name: 'My Site logo' }).getAttribute('src')).toContain('example.com')
})
```

- [ ] **Step 2: Run the focused test and confirm it fails because no image logos are rendered**

Run: `npm test -- src/App.test.tsx --run`

Expected: FAIL with no accessible image named `GitHub logo`.

- [ ] **Step 3: Install Simple Icons and add the resolver/component**

Run: `npm install simple-icons`

Create `src/lib/brandIcons.ts` with a `Record<string, SimpleIcon>` for the 18 shipped catalog IDs and an exported `faviconUrl(url: string)` that returns `https://www.google.com/s2/favicons?domain_url=<encoded-url>&sz=64` only for valid HTTPS URLs. Create `BrandIcon` that renders a URL-encoded SVG data image for known defaults, renders `faviconUrl(item.url)` for unknown/custom items, and changes to the persisted `item.icon` text after an image error.

- [ ] **Step 4: Replace the inline tool glyph in `src/App.tsx`**

```tsx
<BrandIcon item={item} />
```

Keep the surrounding `<span className="tool-icon">` so layout styles remain scoped to the existing card rendering.

- [ ] **Step 5: Run the focused test and confirm it passes**

Run: `npm test -- src/App.test.tsx --run`

Expected: PASS with the new built-in and custom-entry assertion.

### Task 2: Apply the Apple Liquid Glass grid and interaction system

**Files:**
- Modify: `src/styles.css`
- Modify: `src/App.tsx`
- Modify: `src/components/ToolEditor.tsx`
- Modify: `src/components/SettingsMenu.tsx`

- [ ] **Step 1: Add a failing structure assertion for the selected grid direction**

```tsx
it('renders the tool collection as a labeled grid', () => {
  render(<App />)
  expect(screen.getByRole('list', { name: '工具入口' })).toHaveClass('tool-grid')
})
```

- [ ] **Step 2: Run the focused test and confirm it fails because the tool collection is a plain div**

Run: `npm test -- src/App.test.tsx --run`

Expected: FAIL with no list named `工具入口`.

- [ ] **Step 3: Make the smallest markup changes for semantic grid and overlay states**

Change the tools wrapper to `<div className="tool-grid" role="list" aria-label="工具入口">`; give each tool article `role="listitem"`. Add `glass-nav` to the header, `liquid-sheet` to the editor form, and use button/section class names without changing handlers, labels, localStorage calls, import/export, or reset behavior.

- [ ] **Step 4: Replace `src/styles.css` with token-based Apple styles**

Define root tokens for cool ground, white surface, one blue accent, named radii, two-layer shadows, and spring/ease-out motion. Use a sticky saturated/blurred header, 1080px grid container, 2–3 column tool cards, neutral brand-icon frames, a white segmented category control, a blue focus ring, card hover/press feedback, and a materializing overlay. Add 680px single-column layout plus `prefers-reduced-motion`, `prefers-reduced-transparency`, and `prefers-contrast` handling.

- [ ] **Step 5: Run the focused test and confirm it passes**

Run: `npm test -- src/App.test.tsx --run`

Expected: PASS with the labeled grid assertion and all existing App tests.

### Task 3: Verify the redesign without changing product behavior

**Files:**
- Test: `src/App.test.tsx`, `src/lib/catalog.test.ts`

- [ ] **Step 1: Run the full automated suite**

Run: `npm test -- --run`

Expected: PASS with zero failures.

- [ ] **Step 2: Run static validation and production build**

Run: `npm run typecheck`

Expected: exit code 0.

Run: `npm run build`

Expected: exit code 0 and a Vite bundle in `dist/`.

- [ ] **Step 3: Inspect the rendered page at desktop and mobile widths**

Run: `npm run dev -- --host 127.0.0.1`

Expected: the header uses glass only while overlapping content, cards are solid white, built-in tools show branded logos, a local custom entry requests its domain favicon, and the mobile grid is one column.

- [ ] **Step 4: Commit the verified feature**

```bash
git add package.json package-lock.json src/App.tsx src/App.test.tsx src/components/BrandIcon.tsx src/components/ToolEditor.tsx src/components/SettingsMenu.tsx src/lib/brandIcons.ts src/styles.css
git commit -m "feat: redesign Orbit Nav with Apple liquid glass"
```
