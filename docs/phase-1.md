# Phase 1 — Editorial portfolio notes

Operational notes for the multipage editorial layer. Nothing here claims that
verification, indexing or ranking has been completed.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Existing IDE homepage (unchanged shell, improved README pane) |
| `/about` | Story, education, skills |
| `/projects` | Featured projects + archive from `src/data/projects.ts` |
| `/freelancing` | Verified client case studies from `src/data/freelancing.ts` |
| `/blog` | Existing blog index |
| `/blog/$slug` | Existing article routes |
| `/vlogs` | Video section (empty state until real episodes exist) |
| `/contact` | Contact form + direct links |
| any other path | Editorial 404 |

## SEO implementation

- `src/lib/seo.ts` is the single source for title, description, canonical, Open
  Graph and Twitter card metadata.
- Root `__root.tsx` emits Person JSON-LD for Yash Ajay Magar on every page.
- Blog routes emit `BlogPosting` / `Blog` JSON-LD.
- `public/robots.txt` allows crawling and points to the sitemap.
- `public/sitemap.xml` lists every public route plus both published posts.
- `google362df314006a8c31.html` (Google site verification) was left untouched.

When a new page or post is added, update `public/sitemap.xml`. If the sitemap
starts changing often, replace it with a server route generated from the data
files.

## Google Search Console

### 1. Verify a Domain property

1. Open Search Console → Add property → **Domain**.
2. Enter `magar.xyz`.
3. Copy the provided DNS TXT record.
4. Add it at the DNS provider for `magar.xyz` (TXT, host `@`, value from Google).
5. Return to Search Console and click **Verify**.

DNS changes must be made by whoever controls the domain. This repository cannot
confirm verification.

### 2. Submit the sitemap

1. In Search Console, open **Sitemaps**.
2. Submit `https://magar.xyz/sitemap.xml`.
3. Check back later for a “Success” status; a fresh submit may show “Couldn’t
   fetch” until Google crawls the live domain.

### 3. Request indexing

1. Open **URL Inspection**.
2. Paste each URL (`/`, `/about`, `/projects`, `/freelancing`, `/blog`, `/vlogs`,
   `/contact`).
3. Confirm the page is live and the canonical matches.
4. Use **Request indexing** where available.

Requesting indexing does not guarantee that a page is indexed or ranked.

## Assets still needed

- A portrait photograph or a commissioned illustration of Yash. Drop the file in
  `public/` and set `profile.portrait` in `src/data/portfolio.ts`.
- Client screenshots for `/freelancing` (booking flow, admin panel, cafe counter,
  storefront). Add them to `public/` and fill `screenshots` only after written
  permission.
- Real vlog episodes. Add entries to `src/data/vlogs.ts`; the `/vlogs` page and
  the IDE explorer already render from that array.

## Content still to confirm

- Permission status for the anonymised cafe case study.
- Whether the Annapurnanand storefront may be linked publicly as client work.
- Any measurable client outcomes (time saved, orders processed). None are
  claimed today.
- A public video channel URL, when one exists.

## Not in Phase 1

The Ravana-inspired ten-personality 3D experience is a separate future phase and
is intentionally not implemented here.
