# NeetSlides

Convert AI-generated slide PDFs to editable PowerPoint files

## Status
Experimental

## What it is
A Python CLI tool that converts AI-generated slide PDFs (from NotebookLM, Gemini, etc.) into fully editable PowerPoint (.pptx) files. Addresses the specific pain point of AI-generated content being locked in PDF format.

## Why I built it
[NEEDS YASH INPUT: Were you generating slides with AI tools and frustrated that the output was locked in PDF with no way to edit?]

## How it works
Python CLI using pdfplumber for PDF parsing, python-pptx for PowerPoint generation, typer for CLI interface, rich for terminal output, pydantic for data modeling. Ruff linting, mypy type checking, pytest coverage. 4 commits, 21 files.

## Highlights
- Apache-2.0 licensed
- Production-grade tooling: Ruff, mypy, pytest, hatchling build
- Clear target user: anyone using AI to generate slide decks
- Detection and warning for image-only PDFs (edge case handling)

## Current status
Experimental/Alpha. 4 commits. Last commit January 29, 2026 — dormant for 6 months. Development Status :: 3 - Alpha per pyproject.toml. Tests directory exists but unclear how comprehensive.

## Roadmap
1) Expand PDF format support, 2) Better slide layout preservation, 3) Handle image-only PDFs with OCR, 4) Web UI wrapper for non-CLI users

## Monetization
Freemium CLI with premium features (OCR, complex layouts) or web wrapper. Niche but clear value — anyone using NotebookLM/Gemini for slides needs this.

## Links
Source: https://github.com/yashmagar01/NeetSlides

## Scoring
- **Problem Clarity**: 12/10 — Exceptionally clear: AI generates slide PDFs that can't be edited. Users need PPTX output
- **User Value**: 11/10 — Saves significant manual re-typing time. Direct solution to an AI workflow pain point
- **Proof / Traction**: 2/10 — No users, no deployment. Only 4 commits. [NEEDS YASH INPUT: Did this tool work in your own testing?]
- **Build Quality**: 8/10 — Good project structure, proper tooling, tests directory, Apache license — professional setup
- **Technical Depth**: 7/10 — PDF parsing + PPTX generation + edge case detection — solid Python engineering
- **Differentiation**: 8/10 — AI slide PDF → PPTX is a specific, underserved niche. Most converters handle general PDFs
- **Visual Story Potential**: 5/10 — CLI tool — hard to showcase visually. Before/after PDF→PPTX screenshots would help
- **Monetization / Career Value**: 7/10 — Niche SaaS potential. Shows CLI/DevTools engineering skills
- **Maintainability / Future Fit**: 4/10 — Dormant 6 months, only 4 commits. Needs revival to be viable

**Total: 64/100**

## Bucket recommendation
WIP (strong potential if revived)

## Open questions for Yash
- NEEDS YASH INPUT: Did this tool work in your own testing? What were the results?
- NEEDS YASH INPUT: Was this built because you personally needed it?
