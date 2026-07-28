# The Future You

AI-powered communication coaching & self-growth platform

## Status
Beta (Private)

## What it is
A daily video-reflection and communication coaching platform that helps users build confidence, improve speaking skills, and understand their emotional presence. Fully offline AI models — zero API costs.

## Why I built it
[NEEDS YASH INPUT: Was this designed for yourself (wanting to practice interviews/presentations) or for a specific group (students, job seekers)?]

## How it works
React 18 + Vite frontend, Node.js Express backend with Python worker for AI processing. Uses faster-whisper for transcription, MediaPipe for pose analysis, Transformers.js for emotion analysis (RoBERTa, 11 categories). Supabase PostgreSQL (9 tables) + Storage for videos. 14 Supabase Edge Functions. Vercel frontend + Render Docker worker. 1120-line README with detailed architecture docs.

## Highlights
- Live at the-future-you.vercel.app (✅ 200 OK)
- Zero-cost AI pipeline using fully local open-source models
- Multi-modal analysis: speech (Whisper) + posture (MediaPipe) + emotion (RoBERTa)
- 1120-line README — most documented project in your portfolio
- 54 commits, 283 files — substantial project

## Current status
Functional MVP. Private repo. Last commit March 21, 2026 — dormant for ~4 months. README says v1.5.0. Render worker config exists for AI background processing.

## Roadmap
1) Revive the project (dormant since March), 2) Onboard real users, 3) Improve AI analysis accuracy, 4) Mobile-friendly recording, 5) Progress tracking dashboards as a retention feature

## Monetization
Freemium model: free daily check-in, paid for detailed analytics + unlimited history. Targets students, job seekers, UPSC/MPSC aspirants in India. Could charge ₹199-499/mo. Also strong as a portfolio piece demonstrating full-stack + AI integration.

## Links
Live demo: https://the-future-you.vercel.app (✅ reachable)
Source: https://github.com/yashmagar01/The-Future-You (private)

## Scoring
- **Problem Clarity**: 12/10 — Clear problem: people struggle with speaking confidence and have no affordable way to practice with feedback
- **User Value**: 13/10 — Genuinely useful — AI-powered communication coaching that's free/offline is a strong value prop
- **Proof / Traction**: 4/10 — Live URL works, but no user data. [NEEDS YASH INPUT: Have you tested this with any real users?]
- **Build Quality**: 12/10 — Well-architected, comprehensive documentation, proper hybrid architecture
- **Technical Depth**: 10/10 — Multi-model AI pipeline, offline processing, Edge Functions, MediaPipe + Whisper + BERT — strong
- **Differentiation**: 8/10 — Zero-cost offline AI coaching is differentiated. Most competitors charge or require internet
- **Visual Story Potential**: 9/10 — Dashboard + analysis visualizations would look impressive in a demo
- **Monetization / Career Value**: 8/10 — Strong SaaS potential for Indian market. Also excellent AI/ML portfolio piece
- **Maintainability / Future Fit**: 6/10 — Dormant since March. Needs revival to stay relevant. 4 months without commits is concerning

**Total: 82/100**

## Bucket recommendation
Featured (if revived) / WIP (currently)

## Open questions for Yash
- NEEDS YASH INPUT: Was this built for yourself or for a specific audience?
- NEEDS YASH INPUT: Have you tested this with real users?
- NEEDS YASH INPUT: Why has it been dormant since March 2026?
