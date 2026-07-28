# Reel Decoder (Getreel)

Reverse-engineer Instagram teeaser reels into actionable guides

## Status
Beta

## What it is
Paste an Instagram Reel URL where a creator says 'follow and comment to get the full guide.' Reel Decoder reverse-engineers the entire reel — downloads it, transcribes audio, extracts key frames, analyzes everything with multimodal AI, and generates a complete step-by-step guide plus finds the hidden promised link.

## Why I built it
[NEEDS YASH INPUT: Were you frustrated by creators gatekeeping content behind engagement bait? Was this a reaction to a specific experience?]

## How it works
7-stage pipeline: URL → yt-dlp download → Groq Whisper transcription → 6 strategic frame extraction → Llama 4 Scout multimodal analysis → 5-layer promised link resolver → Llama 3.3 70B guide generation. FastAPI backend, Next.js 15 frontend, Supabase caching + rate limiting. Deployed on Render (backend) + Vercel (frontend). 389-line README documents everything thoroughly.

## Highlights
- Live at reel-decoder.vercel.app (✅ 200 OK)
- Multimodal AI pipeline: Groq Whisper + Llama 4 Scout + Llama 3.3 70B
- 5-layer promised link resolver using custom logic + DuckDuckGo search
- 389-line README — most documented repo in your portfolio
- Download + transcribe + analyze + generate guide in one pipeline

## Current status
Beta/functional. Last commit July 23, 2026. TEST_RESULTS.md and TEST_RESULTS_RAW.json suggest systematic testing was done.

## Roadmap
1) Handle edge cases (private reels, region-locked content), 2) Improve promised link detection accuracy, 3) Rate limiting UX for free tier, 4) Gallery of decoded reels as social proof

## Monetization
Freemium SaaS: X free decodes/month, then paid. Clear value prop — saves hours of manual work. Could charge ₹99-299/mo or $5-10/mo. Also has strong demo potential for AI pipeline engineering roles.

## Links
Live demo: https://reel-decoder.vercel.app (✅ reachable)
Source: https://github.com/yashmagar01/Getreel

## Scoring
- **Problem Clarity**: 13/10 — Very clear pain: creators gatekeeping content behind engagement bait. Users want the info without playing the game
- **User Value**: 12/10 — Saves significant time vs. manually hunting for promised guides. Novel solution to a real annoyance
- **Proof / Traction**: 5/10 — Live URL works, systematic testing done, but no user numbers. [NEEDS YASH INPUT: Have you shown this to anyone? Any feedback?]
- **Build Quality**: 11/10 — Well-documented, multi-stage pipeline, proper error handling in the code. 389-line README shows thoroughness
- **Technical Depth**: 9/10 — Multimodal AI pipeline with 7 stages, custom link resolver, rate limiting — real engineering
- **Differentiation**: 9/10 — Unique product. Not many tools reverse-engineer Instagram content gates. Novel angle
- **Visual Story Potential**: 9/10 — Pipeline visual (URL→Download→Transcribe→Analyze→Guide) is very demo-friendly
- **Monetization / Career Value**: 8/10 — Clear SaaS potential. Also a strong AI/ML portfolio piece for backend engineering roles
- **Maintainability / Future Fit**: 7/10 — Working pipeline, but depends on Instagram's continued accessibility and API compatibility

**Total: 83/100**

## Bucket recommendation
Featured

## Open questions for Yash
- NEEDS YASH INPUT: What made you start this project? Were you annoyed by a specific reel?
- NEEDS YASH INPUT: Have you shown this to anyone? Any feedback or test users?
