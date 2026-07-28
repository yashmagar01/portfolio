# AniCafe

Kadak billing & inventory PWA for small cafes

## Status
Beta

## What it is
A mobile-first PWA for small cafe billing and inventory management. Features dark mode, glassmorphism UI, Marathi language support, table management, order tracking, weekly/monthly reports, and staff management. Built for a specific Pune cafe (Aniket's Cafe).

## Why I built it
[NEEDS YASH INPUT: Was this built for Aniket's Cafe specifically? Is the cafe owner a friend or client?]

## How it works
Next.js 14 App Router, Prisma ORM (SQLite local / Supabase PostgreSQL production), Tailwind CSS, bun runtime. Full PWA with offline capabilities. Split deployment architecture: frontend on Vercel, backend on separate host, realtime on separate host. Marathi language UI throughout. 50 commits.

## Highlights
- 119-line README in Marathi — unusually thoughtful localization
- 50 commits of real development
- Prisma + SQLite for local dev, Supabase for production — proper environment separation
- Marathi language support throughout the UI
- Split deployment architecture with environment variable configs

## Current status
Beta/Private. Not deployed live (no URL found). Last commit July 23, 2026. MIT licensed. Has screenshot placeholders in README but no real screenshots yet.

## Roadmap
1) Deploy for Aniket's Cafe (the stated target user), 2) Take real screenshots, 3) Real payment gateway integration, 4) Print bill support, 5) Multi-cafe tenancy if expanding

## Monetization
SaaS for small cafes: ₹999-1999/mo per cafe. Indian cafe market is massive and underserved by affordable billing software. Even a single client deployment proves the model.

## Links
Source: https://github.com/yashmagar01/Anicafe (private)

## Scoring
- **Problem Clarity**: 14/10 — Exceptionally clear: small cafes need simple, mobile-first, Marathi-supporting billing software. Very specific pain for a real person
- **User Value**: 13/10 — If deployed for Aniket's Cafe, it replaces paper billing or expensive alternatives. Direct time/money savings
- **Proof / Traction**: 2/10 — No deployment, no users. [NEEDS YASH INPUT: Has Aniket actually used this even in testing?]
- **Build Quality**: 11/10 — Well-structured Next.js app with proper Prisma setup, seed scripts, environment separation
- **Technical Depth**: 7/10 — PWA with offline, Prisma ORM, split deployment — solid but not extraordinary
- **Differentiation**: 9/10 — Marathi language + Indian cafe focus is a genuine differentiator. Most billing software is English-only
- **Visual Story Potential**: 6/10 — Hard to showcase without real deployment screenshots
- **Monetization / Career Value**: 9/10 — Clear SaaS path, huge Indian SMB market, single-client proof would be powerful
- **Maintainability / Future Fit**: 7/10 — Active development, clean codebase, ready for deployment

**Total: 78/100**

## Bucket recommendation
Featured (strong potential — deploy and shoot up in score)

## Open questions for Yash
- NEEDS YASH INPUT: Was this built for Aniket's Cafe specifically? Friend/client?
- NEEDS YASH INPUT: Has Aniket actually tested/used this?
- NEEDS YASH INPUT: What's blocking deployment?
