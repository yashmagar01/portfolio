# Code Bhau Agent

Beginner-friendly AI coding agent with BYOK and offline models

## Status
Experimental (Phase 0)

## What it is
A VS Code extension fork from Continue.dev that helps beginners code without worrying about API credits or model selection. Features BYOK (Bring Your Own Key), automatic failover between keys, task-based model routing, and fully offline local mode via Ollama/LM Studio.

## Why I built it
[NEEDS YASH INPUT: Why 'Code Bhau'? Was this inspired by a specific beginner you wanted to help? The Marathi 'Bhau' (brother) suggests a personal connection.]

## How it works
Forked from continuedev/continue under Apache-2.0. npm workspaces monorepo with core/, gui/, extensions/vscode/, packages/terminal-security. Current status: Phase 0 (fork-and-strip) complete. The Code Bhau flavor (task classifier, BYOK manager, plan-then-build mode, reviewer pass, Maharashtrian-tone UX) is planned but not yet implemented. 11 commits, 1516 files (mostly forked from upstream).

## Highlights
- Fork of a serious project (Continue.dev — 20K+ stars) — shows you understand existing ecosystems
- ARCHITECTURE.md has a GLM-5.2 build spec — an AI-generated system design document
- Apache-2.0 license properly preserved with NOTICE attribution
- Test directory exists for quality verification

## Current status
Phase 0 is complete (fork-and-strip). Not yet usable as a product. Last commit July 8, 2026. The repo is essentially the Continue codebase with branding changes but no new functionality yet.

## Roadmap
Phase 1-7 per IMPLEMENTATION_PLAN.md: task classifier, BYOK manager, plan-then-build mode, reviewer pass, walkthrough generator, Maharashtrian-tone UX layer. Each phase is designed as one task per session.

## Monetization
VS Code extension marketplace (free tier with limited keys, Pro for unlimited). But this is years away from being product-ready.

## Links
Source: https://github.com/yashmagar01/code_bhau
Upstream: https://github.com/continuedev/continue

## Scoring
- **Problem Clarity**: 11/10 — Very clear beginner pain: API credit anxiety + model choice paralysis. Well-defined target user
- **User Value**: 9/10 — Would be valuable if finished, but currently just a fork — no new user value yet
- **Proof / Traction**: 1/10 — No product yet, no users. Pure potential at this stage
- **Build Quality**: 6/10 — Upstream codebase is high quality, but your own additions are just stubs so far
- **Technical Depth**: 7/10 — Understanding and stripping down a complex extension codebase shows skill, but originality is limited so far
- **Differentiation**: 8/10 — Maharashtrian-toned UX + BYOK + automatic model routing is genuinely differentiated
- **Visual Story Potential**: 5/10 — VS Code extension — not visually exciting. The architecture docs are the story here
- **Monetization / Career Value**: 6/10 — Ambitious project but very early stage. Could be strong career signal if progressed
- **Maintainability / Future Fit**: 4/10 — Huge upstream codebase to maintain. Phase 0 only — needs significant work to be viable

**Total: 57/100**

## Bucket recommendation
WIP

## Open questions for Yash
- NEEDS YASH INPUT: What's the origin of 'Code Bhau'? Personal connection?
- NEEDS YASH INPUT: What's your plan for making progress on the actual Code Bhau features vs. the upstream fork?
