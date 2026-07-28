# College Sahayak

WhatsApp-first college assistant for fast notice lookup

## Status
Beta

## What it is
A dual-interface (WhatsApp + Web) college assistant platform. Lets students look up notices, syllabi, assignments, and exam schedules through WhatsApp messages or a web dashboard. Features a full admin backend.

## Why I built it
[NEEDS YASH INPUT: What specific pain at your college (Government Polytechnic, Awasari Khurd) pushed you to build this? Were notices previously on a physical board or a hard-to-navigate website?]

## How it works
Full-stack app with Node.js/Express backend, React 19 + Vite frontend, Prisma ORM, Supabase PostgreSQL. Vercel frontend + Render backend deployment with CI via GitHub Actions. WhatsApp integration layer (ANTIGRAVITY_PROMPT.md suggests AI-assisted development). Supabase auth, file storage, RLS policies. 56 commits, 265 files — substantial project.

## Highlights
- 56 commits of iterative real development (not a template dump)
- Full CI pipeline via GitHub Actions + Render Blueprint IaC
- Comprehensive backend with Prisma, Supabase, Express, health checks
- Dual interface — WhatsApp chatbot + Web dashboard
- .env.example references Supabase auth, storage, JWKS verification — real production concerns

## Current status
Beta. Both frontend and backend have 0 compile errors. Database is seeded. Features render. Last commit July 7, 2026. Private repo — understandably so for a college tool handling real user data.

## Roadmap
1) Actually deploy and make live (vercel.json + render.yaml exist), 2) Onboard first batch of students, 3) WhatsApp bot refinement, 4) Analytics on usage patterns

## Monetization
Could be a lead generator for college digitization services. Similar SaaS tools charge colleges ₹50K-2L/year. If proven at your college, could sell to other polytechnics in Maharashtra.

## Links
Source: https://github.com/yashmagar01/college_sahayak (private)
Deployment config: Vercel + Render Blueprint ready

## Scoring
- **Problem Clarity**: 12/10 — Very clear pain: college notice distribution is broken. WhatsApp-first approach is clever for Indian college context
- **User Value**: 13/10 — If deployed, would genuinely save students time checking physical boards or scattered WhatsApp groups
- **Proof / Traction**: 3/10 — No live URL, no user data. [NEEDS YASH INPUT: Is anyone at your college using this? Even a pilot/test group?]
- **Build Quality**: 11/10 — Well-structured codebase, proper CI, environment config, health checks. Looks production-ready on the backend side
- **Technical Depth**: 8/10 — Full stack with auth, file storage, CI/CD, IaC, WhatsApp integration concept — solid engineering
- **Differentiation**: 7/10 — WhatsApp-first for Indian colleges is actually differentiated. Most competitors build web-only portals
- **Visual Story Potential**: 6/10 — Hard to showcase visually without a live demo and screenshots. WhatsApp UI isn't visually dramatic
- **Monetization / Career Value**: 8/10 — High career value — shows full-stack + DevOps + product thinking. Could be a SaaS pitch
- **Maintainability / Future Fit**: 7/10 — Well-structured for continued development, but needs deployment effort

**Total: 75/100**

## Bucket recommendation
Featured (if deployed) / WIP (currently)

## Open questions for Yash
- NEEDS YASH INPUT: What specific pain at your college pushed you to build this?
- NEEDS YASH INPUT: Is anyone at your college using this? Even a pilot group?
- NEEDS YASH INPUT: Why isn't it deployed yet — what's blocking the live launch?
