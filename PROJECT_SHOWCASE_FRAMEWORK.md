# Project Showcase Framework

Use this file to decide:

1. How each project page should be presented.
2. Which projects deserve the featured section.
3. Which projects should move to the archive.

The goal is to make every project page feel like a Google Play Store listing:
quick to scan, visually strong, and honest about what is actually built.

---

## 1. Page Structure

Use the same order for every project.

### A. Hero Banner

The top banner should do the same job as a Play Store app header.

Include:

- Project name
- One-line value proposition
- Primary category chip
- Status chip
- Year chip
- One dominant visual style

Banner rules:

- Use one strong gradient or image per project.
- Make the visual feel like the project, not like generic decoration.
- Keep the text short enough to read in one glance.
- If the project has a logo, app icon, or real screenshot, use that as the anchor.

Suggested banner formula:

`Project Name`
`Short hook that says what it does`
`chips: category / stage / year`

Example tone:

- "AI reflection companion"
- "Offline cafe billing PWA"
- "WhatsApp-first college assistant"

### B. Action Row

This should sit directly below the banner.

Suggested buttons:

- Live Demo
- View Source
- Install / Open App
- Read Case Study
- Archive Note

If the project is unfinished or private:

- Replace "Live Demo" with "Prototype" or "WIP"
- Replace "View Source" with "Repository"
- Add a short status note like "paused", "maintained", "beta", or "archived"

### C. Screenshot Strip

Show 3 to 5 screenshots in a horizontal strip.

Priority order:

1. Best first impression shot
2. Core workflow shot
3. Proof shot
4. Edge case or deeper feature
5. Optional mobile view

If the project has no screenshots yet, show placeholder frames only if you are actively planning to collect them. Otherwise, mark the project as archive or WIP.

### D. About

This is the 30-second summary.

Answer:

- What is it?
- Who is it for?
- Why does it exist?
- Why is it worth noticing?

Keep it short, direct, and concrete.

### E. Problem

Explain the pain point in human language.

Good problem statements:

- Mention the real user
- Mention the real friction
- Mention why existing options were not enough

Bad problem statements:

- "I wanted to learn something new"
- "I built this because I could"

### F. Approach

Explain how the project solves the problem.

Include:

- Core workflow
- Key technical choices
- Why the architecture fits the problem
- What tradeoffs you made

This section should sound like you understand the product and the engineering.

### G. Highlights

Use 3 to 5 bullets.

These should be the strongest proof points:

- Usage
- Performance
- Revenue
- Adoption
- Reliability
- Cost savings
- Speed
- Novel technical detail

If a project has no strong proof points, it should probably not be featured.

### H. Current Status

This is the missing section that will make the portfolio feel honest.

Use one of these labels:

- Shipped
- Maintained
- Beta
- Paused
- Archived
- Needs rewrite
- Experimental
- Closed source

Also add a one-sentence status note:

- "Live and used daily"
- "Finished MVP, not actively maintained"
- "Paused while I rethink the UX"
- "Working prototype with no public launch yet"

### I. Roadmap

This section answers: what would you do next if time was available?

Include only real next steps:

- Better onboarding
- More automation
- Performance work
- Visual polish
- Monetization
- Better analytics
- Mobile support

If there is no clear next step, say so honestly and move the project to archive.

### J. Monetization

Every project does not need to make money, but it should still answer the question.

Options:

- One-time client work
- Subscription
- Usage-based API
- Freemium
- Internal product
- Lead generator
- Open-source showcase
- Paid deployment / setup

If monetization is not realistic, say why.

### K. Tech Stack

Keep this simple and visible.

Only show the stack items that matter to the story:

- Framework
- Backend
- Database
- AI / API layer
- Deployment
- Special tooling

### L. Links

If relevant, include:

- GitHub
- Live demo
- Case study
- Video demo
- Post / write-up

---

## 2. Project Banner Pattern

Each project banner should follow this visual recipe:

### Banner Components

- One dominant color family
- One supporting accent
- One texture or pattern
- One focal shape or mockup
- One short subtitle

### Banner Styles by Project Type

- AI project: dark gradient, glow, glass cards, subtle data motif
- Utility tool: bright gradient, clean UI mockup, minimal decoration
- Client or real-world product: product screenshot, device frame, trust-heavy styling
- Social or community product: busy but readable composition, proof-forward styling
- Archive / experimental: lighter treatment, smaller hero, fewer claims

### Banner Copy Formula

Use this structure:

`What it is` + `who it is for` + `what it changes`

Examples:

- "WhatsApp-first college assistant for fast notice lookup"
- "Offline billing app for a small cafe counter"
- "AI companion for private self-reflection"

---

## 3. Featured vs Archive Rubric

Score every repo out of 100.

### A. Problem Clarity - 15

Does it solve a real, specific pain?

Score high if:

- The user is clear
- The pain is obvious
- The problem is common or expensive

### B. User Value - 15

Does the project actually help someone?

Score high if:

- People use it
- It saves time or money
- It replaces a worse manual process

### C. Proof / Traction - 15

What evidence exists?

Score high if you have:

- Active users
- Screenshots
- Stars
- Client feedback
- Revenue
- Deployment
- Daily usage

### D. Build Quality - 15

How complete and solid is it?

Score high if:

- Core flows work
- The app feels coherent
- Edge cases are handled
- The UI is presentable

### E. Technical Depth - 10

Does it show real engineering beyond surface UI?

Score high if it includes:

- OCR
- Queues
- Search
- AI workflows
- Data pipelines
- Auth
- Realtime
- Offline support

### F. Differentiation - 10

Why is this not just another generic clone?

Score high if:

- The angle is unusual
- The product is opinionated
- The workflow is specific to a real use case

### G. Visual Story Potential - 10

Will this look strong in a portfolio?

Score high if:

- It has good screenshots
- The UI is clear
- The product is easy to explain visually

### H. Monetization or Career Value - 10

Could this lead to money, clients, offers, or credibility?

Score high if:

- It can be sold
- It can attract users
- It is a strong hiring signal

### I. Maintainability / Future Fit - 10

Is it worth continuing?

Score high if:

- You still care about it
- The codebase is not dead
- It can grow without a rewrite

---

## 4. Decision Rules

Use these thresholds:

- `80-100`: Featured, strong hero project
- `65-79`: Featured if you need it, otherwise candidate for archive
- `50-64`: Archive or WIP
- `0-49`: Archive

### Featured If

Choose a repo for featured if it has at least 3 of these:

- Real user value
- Public proof
- Good screenshots
- Clear technical depth
- Strong story
- Future potential

### Archive If

Move to archive if it has any of these:

- No longer maintained
- Too incomplete to explain well
- Duplicate of a stronger project
- Only useful as a learning exercise
- Hard to demonstrate visually

### Special Case

Keep a project in featured even if it is imperfect if:

- It solved a real problem
- It has real proof
- It shows your best thinking

That is often better than a visually polished but shallow repo.

---

## 5. Intake Questions For Each Repo

Use these questions to unblock the story of each project.

### Origin

- What was the initial idea?
- Who was it for?
- What pain pushed you to build it?

### Reality

- What is actually built today?
- What works well right now?
- What is still broken, missing, or ugly?

### Status

- Is it live?
- Is anyone using it?
- Is it maintained?
- Is it paused or finished?

### Value

- Does it solve a real problem?
- Is it worth continuing?
- If yes, what makes it worth the next month of work?

### Finish Line

- Is it okay to keep the current progress as the final state?
- If not, what is the smallest version that would make it shippable?

### Growth

- What would improve it next?
- What would make it easier to use?
- What would make it easier to explain?

### Monetization

- Can it make money?
- If yes, how exactly?
- If not, what is the strategic value anyway?

### Archive Decision

- Why should this stay visible at all?
- Does it deserve featured placement?
- Or is it better as an archive entry with a good story?

---

## 6. Recommended Portfolio Buckets

For your 33 repos, use three buckets:

### Featured

Keep the top 15 projects here.

These should have:

- Strong story
- Strong visuals
- Strong proof
- Strong technical substance

### Archive

Use this for finished, paused, or legacy projects.

The archive should still be honest and readable.

### WIP / Experimental

If you want, keep a small hidden or low-priority area for active experiments.

Do not let unfinished projects take featured space unless they are already compelling.

---

## 7. Practical Template For Writing A Project Page

Copy this structure into each project note:

```md
# Project Name

Short subtitle that explains the value.

## Status
Shipped / Maintained / Beta / Paused / Archived

## What it is
One short paragraph.

## Why I built it
The real problem.

## How it works
The core flow and technical approach.

## Highlights
- One measurable result
- One technical detail
- One user-facing benefit

## Current status
What exists today and whether it is still active.

## Roadmap
What you would improve next.

## Monetization
How it could make money, or why it should stay non-commercial.

## Links
- Live demo
- Source
- Screenshots
```

---

## 8. Suggested Banner Naming Pattern

For consistency, every project file and banner should be easy to scan.

Recommended format:

- `project-name`
- `one-sentence tagline`
- `year`
- `status`

Example:

- `college-sahayak`
- "WhatsApp-first college assistant"
- `2025`
- `shipped`

