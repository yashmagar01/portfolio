# 💌 Valentine Narrative Engine: README

## 🌟 The Core Idea

The **Valentine Narrative Engine** is not just a greeting card generator; it is a **Cinematic Storytelling Platform**.

While typical "wish" websites are cluttered with ads and generic text, this platform focuses on the emotional weight of Valentine's Week. It allows a user (The Director) to craft a scripted, timed, and animated experience for their partner (The Muse). By using a hybrid technical architecture, we ensure that the creation process is powerful and the viewing experience is cinematic and lightweight.

**The Philosophy:** _Storytelling over flash. Feelings over features._

---

## 🛠️ Tech Stack: The Hybrid Architecture

To achieve both complex state management and high-performance animations, the project uses a split-stack approach:

- **The Director’s Chair (Creator UI):** Built with **React.js**. This handles the multi-act questionnaire, state management for 20+ variables, and real-time script previews.
- **The Premiere (Viewer Page):** Built with **Vanilla JS & GSAP 3**. This ensures the recipient gets an instant-load, 60fps cinematic experience without the overhead of a large framework.
- **The Vault (Database):** Powered by **Supabase**. It provides persistent storage for the "scripts" and generates unique UUID-based sharing links.

---

## 🚀 Expected Outputs & Features

### 1. The Grand Lobby (Landing Page)

- **Hero Section:** A cinematic introduction with floating emotional particles and a clear call to action: "Direct Your Story."
- **The Seven Doors:** Seven interactive, high-fidelity cards representing each day of Valentine's Week (Rose, Propose, Chocolate, Teddy, Promise, Hug, and Kiss).
- **Responsive Design:** A seamless experience across mobile, tablet, and desktop devices.

### 2. The Director’s Chair (Customization Suite)

- **3-Act Questionnaire:** A guided experience that breaks down input into "The Cast," "The Plot," and "The Climax."
- **Smart Templates:** Professional, heartfelt storytelling lines are pre-filled by default. Users can choose to keep the high-quality scripts or edit them to add personal inside jokes and memories.
- **Live Script Preview:** A real-time visualization of how the chosen lines will look in the final "movie."

### 3. The Cinematic Viewer

- **WhatsApp Simulation:** A core emotional hook where a fake chat interface types out the sender's message, creating a sense of live interaction.
- **GSAP Timelines:** Precision-timed animations where text fades, images bloom, and elements move in sync with a narrative rhythm.
- **Reveal Sequence:** A high-impact final scene displaying the partner's photo and the primary emotional message.

### 4. Viral Sharing & Persistence

- **Unique UUID Links:** Professional URLs (e.g., `site.com/view?id=4f3e...`) that feel like a private gift.
- **One-Month Validity:** Links remain active and hosted for at least 30 days via Supabase persistence.
- **WhatsApp Integration:** A one-tap sharing feature that pre-fills a romantic "invitation" to watch the directed scene.

---

## 📅 The 7-Day Narrative Structure

Each day features a unique visual theme and default professional script:

1. **Rose Day:** _The First Step._ Focusing on blooming love and color.
2. **Propose Day:** _The Confession._ A focus on courage and the future.
3. **Chocolate Day:** _Shared Joy._ Celebrating the "antidote" to life's bitterness.
4. **Teddy Day:** _Comfort._ Promises of emotional safety and "proxy" hugs.
5. **Promise Day:** _The Vow._ High-stakes commitment and trust.
6. **Hug Day:** _Warmth._ The physical and emotional need for closeness.
7. **Kiss Day:** _Intimacy._ The "shortest distance between two souls."

---

## 📋 Audit & Accountability

This project is built on a strict **4-day sprint** (Feb 2 - Feb 6).

- **Day 1:** Database Schema & Viewer Prototype.
- **Day 2:** React Director's Chair UI.
- **Day 3:** Integration of Storytelling Templates.
- **Day 4:** Polish, Mobile Testing, and Launch.

---

_Developed as a Student-Founder Project focusing on the intersection of UX Psychology and Cinematic Web Design._
