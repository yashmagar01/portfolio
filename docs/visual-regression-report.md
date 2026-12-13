# Visual Regression Report — IDE Portfolio Restore

Date: 2026-12-13
Scope: restored VS Code-style portfolio on `main` (working tree, uncommitted)
Status: **audit complete — waiting for approval before any feature work**

## 1. Baseline and method

The pre-redesign homepage screenshot was not in the repo, so the original IDE layout was rebuilt from commit `c72d49b` in a temporary copy (`%TEMP%\opencode\orig-ide`) and captured at the same viewport.

- Original desktop: `docs/screenshots/original-home.png` (1440×900)
- Original mobile: `docs/screenshots/original-home-mobile.png` (390×844, DSF 2)
- Current baselines: `docs/screenshots/home.png`, `projects.png`, `blog.png`, `home-mobile.png`
- Current audit captures: `docs/screenshots/audit-*.png`
- Functional evidence: `audit-results.json`, `audit-func.json`

The original shell matched the current shell in chrome: 36 px title bar, 48 px activity bar, 280 px explorer, 36 px tabs, 24 px status bar, VS Code Light+ palette, Inter for content and JetBrains Mono for chrome.

## 2. Checks that pass

| Check | Result |
| --- | --- |
| Global IDE shell on every route | Pass — activity bar, explorer, tabs, editor, status bar present on all 13 routes + 404 |
| Fonts | Pass — Inter 400/500/600 + JetBrains Mono 400 load; body font is Inter; no Instrument Serif or `font-serif` |
| Desktop geometry | Pass — 48/280/36/24 px exactly as original; no horizontal overflow |
| Mobile layout | Pass — 390 px viewport, document scroll width 390, drawer opens/closes, no overflow |
| About / Freelancing panes | Pass — `EditorContainer`/`Item`/`KeywordLabel`/`CommentCaption`, `prose-editor`, `border-border`, primary + syntax tokens |
| Project detail inside editor | Pass — `/projects/anicafe` renders in the editor with tabs and status bar |
| Blog post inside editor | Pass — `/blog/america-vs-china-ai` renders in the editor with tabs and status bar |
| URL ↔ tab sync | Pass — deep link, redirect-free navigation, active tab underline correct |
| Back / forward | Pass — URL, tab and editor content stay in sync |
| Tab open / switch / close | Pass — accumulation, activation and close-fallback work |
| Explorer navigation | Pass — `education.md` opens `/about/education` |
| Command palette | Pass — Ctrl+K opens, input focuses, search filters, Enter navigates, Escape closes |
| Ctrl+B / terminal toggle | Pass |
| Unknown URL | Pass — renders in-shell 404 |
| Build / types / lint | `tsc --noEmit` exit 0; `vite build` exit 0; lint 0 errors, 9 pre-existing fast-refresh warnings |
| Assets | `resume.pdf`, `og-image.svg`, `favicon.ico` present |

Mobile status bar is actually **better than the original**: the original wrapped `main/shipping-in-public` into two lines and clipped it at the bottom; current version stays on one line.

## 3. Outstanding issues

### P1 — All index tabs are labelled `README.md`

Home, About, Projects, Blog, Freelancing and Vlogs index files all render as `README.md` in the tab bar, and their close buttons are all `aria-label="Close README.md"` (`Home → About` already produces two identical tabs; confirmed in `audit-results.json`). The status bar path does disambiguate (`README.md` vs `about/README.md`), but the tabs themselves do not, and screen-reader users get repeated identical names.

`workspace-routes.ts` also keeps unused alias IDs (`projects`, `blog`, `vlogs`, `freelancing`) alongside the `*/README.md` entries; they are not currently reachable from the UI, so they are dead entries rather than a live duplication bug.

Recommended fix (small, localized): give index tabs a distinguishing label (e.g. `projects/README.md`, or `README.md` plus a folder `title`/accessible name), and drop the alias map entries. No design change.

### P2 — Homepage content does not match the original layout

Current home adds two things that are not in `c72d49b` or `HEAD`:

1. A portrait card on the right (`profile.portrait` is empty, so every visitor sees the `YM / PORTRAIT` placeholder).
2. A six-card "Start here" navigation grid above the original CTA row.

The original (and `HEAD`) had only the CTA row plus the command-palette tip. The new grid duplicates the same destinations as the buttons below it, and on mobile the placeholder adds ~200 px of vertical space before the bio.

This may have been intentional in an earlier session, but it is a homepage addition, not a restore. **Decision needed:** keep additions (then remove the now-redundant CTA row and hide the portrait block when `portrait` is empty), or revert `ReadmePane` to the original content order. No change made.

The home label also changed from `# about/README.md` to `# README.md`. This is correct for the new `README.md` route and should stay.

### P2 — Mobile floating search button overlaps body text

The blue FAB sits over the right edge of paragraphs (`docs/screenshots/home-mobile.png`, `audit-mobile-home.png`). Present in the original too, so it is inherited, not a restore regression. It still obscures text and should be fixed by reserving right padding in the mobile editor or moving the FAB clear of the copy.

### P3 — Mobile headline caret wraps onto its own line

When `Hi, I'm Yash Ajay Magar.` wraps at 390 px, the blinking caret lands on a line of its own under the headline (`home-mobile.png`). The caret should sit after the last character or be hidden on narrow screens.

### P3 — Unused import

`src/components/ide/panes/ContentPanes.tsx:7` imports `Button` but never renders it. One-line removal.

### P3 — Dead editorial blog tree and CSS

`src/components/blog/*` (ArchiveView, ArticleMetadata, AuthorCard, Callout, CodeBlock, FilterBar, PostNav, ReadingProgress, RelatedPosts, RenderBody, SearchDialog, SeriesCard, ShareRow, TableOfContents, etc.) is not imported anywhere under `src`. The related utilities `blog-body`, `callout-base`, `toc-mobile`, `reading-pct` in `src/styles.css` are also only referenced by those dead files. Safe to delete if you want the cleanup; left untouched per instructions.

### P3 — Sitemap gaps

`public/sitemap.xml` lists the main pages and two blog posts but no `/about/skills`, `/about/education`, `/about/resume`, or any `/projects/:slug` URL. Not a visual regression; SEO gap only.

### P3 — Stray root files

`comment-app.py` and `public/google362df314006a8c31.html` are untracked additions at the repo root/public. Confirm they are intentional; not removed.

## 4. What was not changed

No source files were modified during this audit. No commits, pushes or branch deletions. The original build used for comparison lives outside the repo in `%TEMP%\opencode\orig-ide`.

## 5. Proposed next step

On approval, fix in this order:

1. Disambiguate index tab labels and drop unused alias IDs (P1).
2. Decide homepage additions: keep-and-clean or revert (P2).
3. Mobile FAB spacing + caret (P2/P3).
4. Trivial cleanup: unused `Button` import, dead blog tree/CSS, sitemap entries (P3).

Stop here and confirm which items are approved before touching code.
