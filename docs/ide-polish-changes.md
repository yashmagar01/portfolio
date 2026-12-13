# IDE Polish — Change Report

Date: 2026-12-13
Status: implemented, validated, not committed

## Changes

### 1. Unique editor tab labels

- Index routes now use path-qualified tab labels: `README.md`, `about/README.md`, `projects/README.md`, `blog/README.md`, `freelancing/README.md`, `vlogs/README.md`.
- Close buttons inherit the same label, so `aria-label="Close …"` is unique.
- Explorer index IDs were aligned to the full `*/README.md` IDs, and the short route aliases (`projects`, `blog`, `vlogs`, `freelancing`) were removed after confirming no remaining consumers.
- Tab creation normalizes labels through `tabForFileId`, so explorer and command-palette opens stay consistent.
- URL ↔ tab sync, tab switching, history and close fallback retested.

### 2. Homepage

- Kept the six-card “Start here” grid: Meet Yash, Explore my work, Client work, Read my thoughts, Watch videos, Contact me.
- Removed the duplicate “Browse featured projects” and “Get in touch” buttons; kept the unique GitHub link and the command-palette tip.
- Portrait rendering is conditional on a real `profile.portrait` asset. The `YM / PORTRAIT` placeholder and its empty grid column are gone; the slot is reserved for a future avatar.

### 3. Mobile search

- Removed the floating blue search button.
- The mobile top-bar “search…” control still opens the command palette.
- Desktop palette and Ctrl/Cmd+K are unchanged.

### 4. Headline caret

- Caret is hidden below the `sm` breakpoint, so it can no longer wrap onto its own line.
- Desktop typing/caret animation is unchanged.

### 5. Sitemap

- Added `scripts/generate-sitemap.mjs` and `npm run sitemap`, generating URLs from project, post and vlog data.
- `public/sitemap.xml` now has 55 unique URLs: main routes, about subpages, all project detail routes, published posts (drafts excluded), vlogs (none currently) and contact.
- All 55 URLs return HTTP 200 in preview.
- Google Search Console verification file untouched.

## Validation

- `npx tsc --noEmit` — exit 0
- `npm run lint` — 0 errors, 9 pre-existing fast-refresh warnings
- `npm run build` — exit 0
- Desktop: home, about, projects, blog, freelancing, vlogs, contact, project detail, blog post, 404
- Desktop interactions: Start-here links, explorer opens, unique tabs, tab switch, history back/forward, close fallback, palette, direct URLs
- Mobile 390×844: no FAB, top search opens palette, caret hidden, no horizontal overflow, drawer and projects page
- Fonts unchanged: Inter + JetBrains Mono; shell geometry and colors unchanged

## Screenshots

Updated baselines:

- `docs/screenshots/home.png`
- `docs/screenshots/projects.png`
- `docs/screenshots/blog.png`
- `docs/screenshots/home-mobile.png`

Updated audit captures:

- `docs/screenshots/audit-about.png`
- `docs/screenshots/audit-freelancing.png`
- `docs/screenshots/audit-contact.png`
- `docs/screenshots/audit-project-anicafe.png`
- `docs/screenshots/audit-blog-post.png`
- `docs/screenshots/audit-vlogs.png`
- `docs/screenshots/audit-mobile-home.png`
- `docs/screenshots/audit-mobile-projects.png`

## Deferred

- Unused editorial blog components and their CSS utilities remain untouched.
- No Development_Hell project entries created.
- No font, color, shell geometry or IDE component changes.
- No commits, pushes or branch changes.
