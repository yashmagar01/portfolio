export type ProjectCategory = 'web' | 'mobile' | 'tool' | 'ai' | 'learning';
export type ProjectLifecycle = 'shipped' | 'maintained' | 'beta' | 'paused' | 'archived';
export type ProjectClassification =
  'featured' | 'development-hell' | 'learning-archive' | 'open-source' | 'record';
export type ProjectCollection = Exclude<ProjectClassification, 'featured'>;

export interface ProjectPullRequest {
  number: number;
  title: string;
  url: string;
  status: 'merged' | 'closed';
  work: string;
}

export interface Project {
  slug: string;
  file: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  tech: string[];
  category: ProjectCategory;
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
  /** Optional display order (lower = first) when featured on the homepage hero. */
  featuredOrder?: number;
  year: number;
  highlights: string[];
  status: ProjectLifecycle;
  statusNote: string;
  audience: string;
  proof: string[];
  roadmap: string[];
  monetization: string;
  bannerImage?: string;
  screenshots?: string[];
  /** Set when the repo is a fork. */
  forkOf?: {
    name: string;
    url: string;
  };
  /** What was actually done on a fork or collaborative repo. */
  contribution?: string;
  /** Upstream pull requests, including closed proposals. Never mark closed as merged. */
  pullRequests?: ProjectPullRequest[];
  /** Explicit collection when lifecycle and featured placement cannot express it. */
  collection?: ProjectCollection;
  /** Links to the private client case-study record that gates publication. */
  clientCaseStudySlug?: string;
  /** Reconciliation note for unverified, external or unlinked repositories. */
  inventoryNote?: string;
}

export const projects: Project[] = [
  {
    slug: 'the-future-you',
    file: 'the-future-you.tsx',
    title: 'The Future You',
    screenshots: ['/images/projects/the-future-you.png'],
    tagline: 'A private video-reflection companion that coaches confidence and communication.',
    description:
      'The Future You turns short daily video reflections into a timeline of how you speak, carry yourself, and sound over time. A fully local AI pipeline transcribes speech, reads posture, and classifies emotional tone, so sensitive recordings never need a third-party API.',
    problem:
      'Most self-improvement apps reduce growth to a mood slider. Real change comes from hearing yourself speak and seeing how you show up on camera. That needs privacy, longitudinal memory, and more than one signal.',
    approach:
      'Users record a short video. A Python worker runs faster-whisper for transcription, MediaPipe for posture, and a local RoBERTa model for emotion across 11 categories. The React app stores sessions in Supabase and renders a reflection timeline with recurring themes and gentle nudges.',
    tech: ['React', 'Node.js', 'Python', 'Supabase', 'MediaPipe'],
    category: 'ai',
    repoUrl: 'https://github.com/yashmagar01/The-Future-You',
    liveUrl: 'https://the-future-you.vercel.app',
    featured: true,
    year: 2025,
    status: 'beta',
    statusNote:
      'Live prototype with a zero-cost local AI pipeline; repo kept private while the product is polished.',
    audience: 'People who want a private mirror for self-growth and communication practice.',
    proof: [
      'Multi-modal analysis: speech, posture, and emotion in one session',
      'Zero API costs because every model runs locally',
      '1120-line README covering architecture and data flow',
    ],
    roadmap: [
      'Make onboarding clearer for first-time users',
      'Add better session summaries and timeline filters',
      'Ship a stronger mobile capture flow',
    ],
    monetization: 'Premium subscription for private storage, analysis, and personal insights.',
    highlights: [
      'Private, video-based emotional analysis',
      'Longitudinal insight tracking across sessions',
      'Fully local AI pipeline with zero API spend',
    ],
  },
  {
    slug: 'getreel',
    file: 'getreel.tsx',
    title: 'GetReel',
    tagline: 'Paste a reel. Get the guide it was hiding — no follow or comment required.',
    description:
      'GetReel reverse-engineers Instagram reels that gate a resource behind “follow and comment.” It downloads the reel, transcribes the audio, reads key frames, finds the promised link, and returns a complete step-by-step guide. YouTube links work as a plain downloader.',
    problem:
      'Creators hide real resources behind engagement traps. Generic downloaders give you the video file but not the point of the video; asking an AI over screenshots misses the spoken details and the hidden link.',
    approach:
      'A seven-stage pipeline runs yt-dlp, Groq Whisper, six strategic frame extractions, Llama 4 Scout multimodal analysis, a five-layer link resolver, and Llama 3.3 70B guide generation. FastAPI owns the pipeline, Next.js streams progress over SSE, and Supabase caches results and rate-limits by IP.',
    tech: ['Next.js', 'FastAPI', 'Python', 'Groq', 'Supabase'],
    category: 'ai',
    repoUrl: 'https://github.com/yashmagar01/Getreel',
    liveUrl: 'https://reel-decoder-frontend.pages.dev/',
    featured: true,
    year: 2026,
    status: 'beta',
    statusNote: 'Live beta running the full download → transcribe → analyze → guide pipeline.',
    audience: 'People who are tired of the follow/comment/DM loop and just want the resource.',
    proof: [
      'Seven-stage multimodal pipeline running end to end',
      'Five-layer resolver for links hidden in captions, bios, comments, and audio',
      'Streaming progress UI backed by SSE',
    ],
    roadmap: [
      'Saved collections for past results',
      'Account-free share links',
      'More content types and languages',
    ],
    monetization: 'Usage-based credits for heavy decoding, or a small monthly plan.',
    highlights: [
      'Turns a gated reel into a complete guide',
      'Finds hidden links without following or commenting',
      'Also handles YouTube downloads in the same app',
    ],
  },
  {
    slug: 'anicafe',
    file: 'anicafe.tsx',
    title: 'AniCafe',
    tagline: 'Offline-first cafe billing PWA built for a friend’s cafe in Pune.',
    description:
      'AniCafe is a mobile-first PWA for a real cafe counter: order billing, table management, inventory, staff, and weekly reports. It includes Marathi UI throughout, dark mode, and a split deployment that keeps the counter usable when the network is not.',
    problem:
      'The cafe tracked orders on paper and reconciled cash at the end of the day. Mistakes were common and there was no quick answer to which items were selling.',
    approach:
      'Next.js App Router with Prisma over SQLite locally and Supabase Postgres in production. The PWA handles offline state and installs to a phone home screen, while a separate realtime service powers live order updates.',
    tech: ['Next.js', 'Prisma', 'Supabase', 'Tailwind CSS', 'PWA'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/Anicafe',
    liveUrl: 'https://anicafe-hazel.vercel.app',
    clientCaseStudySlug: 'anicafe',
    featured: true,
    year: 2026,
    status: 'beta',
    statusNote: 'Live PWA with Marathi UI and a real cafe counter as the target.',
    audience: 'Small cafes that need billing, item management, and simple sales tracking.',
    proof: [
      'Marathi language support across the counter UI',
      'Prisma + SQLite for local development, Supabase for production',
      'Split frontend/backend deployment for realtime updates',
    ],
    roadmap: [
      'Add printer support and smoother receipt output',
      'Improve analytics for item performance',
      'Add multi-device sync for busier counters',
    ],
    monetization: 'One-time setup plus support, or a low-cost subscription for cafe owners.',
    highlights: [
      'Offline-first PWA that installs without an app store',
      'One-handed billing flow for phones behind the counter',
      'Daily and weekly sales reports replace manual counting',
    ],
  },
  {
    slug: 'shalini-travels',
    file: 'shalini-travels.tsx',
    title: 'Shalini Tours & Travels',
    tagline: 'A cab booking platform with live fare, driver assignment, and customer accounts.',
    description:
      'A booking site for Shalini Tours & Travels covering airport transfers, outstation trips, and local travel. Customers book and track a ride; admins manage drivers, fares, and status from the same Supabase-backed app.',
    problem:
      'A small cab business runs on phone calls and WhatsApp messages. Bookings get lost, fare changes are hard to synchronize, and customers have no status to check.',
    approach:
      'React 19 + Vite frontend deployed on Vercel, with Supabase auth, Postgres, and row-level security splitting customer and admin roles. Zustand handles booking state, and structured data plus a generated sitemap cover SEO.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'Zustand'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/shalini-travels',
    liveUrl: 'https://shalini-travels.vercel.app',
    clientCaseStudySlug: 'shalini-travels',
    featured: true,
    year: 2026,
    status: 'beta',
    statusNote: 'Live client site with Supabase-backed bookings, admin roles, and fare management.',
    audience:
      'Small travel operators who need bookings and driver status without a custom back office.',
    proof: [
      'Customer and admin roles enforced with Supabase RLS',
      'SEO structured data and generated sitemap',
      'Documented architecture, changelog, and project structure',
    ],
    roadmap: [
      'Online payments and invoices',
      'Driver-side status updates',
      'Booking notifications over WhatsApp',
    ],
    monetization: 'Client project: setup fee plus a maintenance retainer.',
    highlights: [
      'Real client booking flow, not a demo',
      'Live fare and driver status synchronized through Supabase',
      'Dark/light UI with a complete admin surface',
    ],
  },
  {
    slug: 'college-sahayak',
    file: 'college-sahayak.tsx',
    title: 'College Sahayak',
    screenshots: ['/images/projects/college-sahayak.png'],
    tagline: 'A WhatsApp-first + web assistant for notices, syllabi, assignments, and exams.',
    description:
      'College Sahayak gives students one place to ask about college life. The same backend serves a WhatsApp chatbot and a web dashboard, with an admin surface for notices, files, and exam schedules.',
    problem:
      'Important notices arrive as scanned PDFs in WhatsApp groups. Everyone re-asks the same questions, and the official portal is slow and hard to search.',
    approach:
      'Node/Express API with Prisma and Supabase Postgres, a React 19 + Vite frontend, and a WhatsApp integration layer. Supabase auth, storage, and RLS handle access; GitHub Actions and a Render blueprint handle deployment.',
    tech: ['Node.js', 'React', 'Prisma', 'Supabase', 'WhatsApp API'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/college_sahayak',
    liveUrl: 'https://collegesahayak.vercel.app',
    featured: true,
    year: 2025,
    status: 'beta',
    statusNote: 'Live dual-interface build with a full admin backend.',
    audience: 'Students who want notices, submissions, and exam info without digging through PDFs.',
    proof: [
      'WhatsApp chatbot and web dashboard on one backend',
      '56 commits and 265 files of iterative development',
      'CI pipeline plus Render blueprint infrastructure',
    ],
    roadmap: [
      'Add better notice ingestion and filtering',
      'Build an admin dashboard for moderators',
      'Generalize the stack for more than one college',
    ],
    monetization:
      'White-label licensing for departments, setup fees, or institutional support contracts.',
    highlights: [
      'Dual interface: WhatsApp bot and web dashboard',
      'Supabase auth, storage, and RLS in production shape',
      'Admin flow for notices, files, and exam schedules',
    ],
  },
  {
    slug: 'generation-tools',
    file: 'generation-tools.tsx',
    title: 'Generation Tools',
    tagline: 'A privacy-first suite of 12+ generators, packaged for web and Android.',
    description:
      'Generation Tools bundles password generators, color palettes, QR codes, CSS gradients, Lorem Ipsum, and more into one fast client-side app. Everything runs on the device, and Capacitor wraps the same build into a native Android app.',
    problem:
      'Developers waste minutes hopping between ad-heavy generator sites. Most of those tools upload input to a server even when the work is entirely local.',
    approach:
      'A React + Vite SPA with shadcn/ui, organized into Security, Design, Data, and Content tools. Capacitor provides haptics, clipboard access, and offline support for the Android build.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Capacitor'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/Generations_Tools',
    liveUrl: 'https://generations-tools.vercel.app',
    featured: true,
    year: 2025,
    status: 'shipped',
    statusNote: 'Live web app plus a native Android build, both running fully client-side.',
    audience: 'Developers who need quick generators and formatters without tab-hopping.',
    proof: [
      '12+ tools in a single SPA',
      'Zero API calls, so no data leaves the device',
      'Native Android build shipped through Capacitor',
    ],
    roadmap: [
      'Add more generators and small helper utilities',
      'Support shareable presets and deep links',
      'Polish the search and tab discovery flow',
    ],
    monetization: 'Freemium pro features, sponsorships, or developer-tool branding opportunities.',
    highlights: [
      '12+ tools with 100% client-side processing',
      'Native Android app from the same codebase',
      'Sub-second load with no backend bills',
    ],
  },
  {
    slug: 'persona',
    file: 'persona.tsx',
    title: 'Persona',
    tagline: 'Chat with AI-simulated Indian historical figures, built for World Skills 2026.',
    description:
      'Persona is an interactive history app where students converse with AI-simulated versions of Indian historical personalities such as Shivaji Maharaj and Mahatma Gandhi. It was built for World Skills Competition 2026 by students of Government Polytechnic, Awasari.',
    problem:
      'History is usually taught as dates and paragraphs. Students rarely get to ask a figure a question in their own words or hear a perspective in context.',
    approach:
      'A React + Vite frontend talks to Cloudflare Workers and a D1 database, with an AI personality engine and Firebase auth for accounts. Each personality carries its own instructions and context so conversations stay consistent.',
    tech: ['React', 'Vite', 'TypeScript', 'Cloudflare Workers', 'D1', 'Firebase'],
    category: 'ai',
    repoUrl: 'https://github.com/yashmagar01/Persona',
    liveUrl: 'https://persona-frontend.pages.dev',
    featured: true,
    year: 2025,
    status: 'beta',
    statusNote:
      'Competition build. The old Vercel URL is dead; the Cloudflare Pages build is live.',
    audience: 'Students and teachers who want a more conversational way into history.',
    proof: [
      'Cloudflare Workers + D1 + Pages deployment stack',
      'Firebase Auth for user accounts',
      '50 commits of iterative development for a national competition',
    ],
    roadmap: [
      'Restore the canonical Vercel URL',
      'Add more historical figures and source notes',
      'Build a teacher mode with guided questions',
    ],
    monetization: 'Institutional licensing or competition showcase; not monetized today.',
    highlights: [
      'AI personalities grounded in Indian history',
      'Edge deployment on Cloudflare Workers and D1',
      'Built for World Skills Competition 2026',
    ],
  },
  {
    slug: 'quizforge',
    file: 'quizforge.tsx',
    title: 'QuizForge',
    tagline: 'A Kahoot-style live quiz platform built by a four-person internship team.',
    description:
      'QuizForge is a MERN quiz platform with authentication, quiz management, a live game loop, and a leaderboard. Each team member owned a module; the result is a working classroom-style quiz app rather than a static mockup.',
    problem:
      'Running a quiz in class usually means reading questions aloud and scoring by hand. Existing platforms are either expensive or too heavy for a single session.',
    approach:
      'React + Vite on the front, Node/Express and MongoDB Atlas behind it, and Socket.IO for the live game state. Auth, quiz management, live play, and results were split across four modules and integrated together.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    category: 'web',
    inventoryNote:
      'No repository URL or live demo has been supplied. Nothing is linked rather than guessing a URL.',
    featured: true,
    year: 2026,
    status: 'beta',
    statusNote: 'Internship team project; the local build works but is not publicly deployed.',
    audience: 'Teachers and workshop hosts who want a fast live quiz without a subscription.',
    proof: [
      'Four-person team with module ownership',
      'Live game loop and leaderboard, not just a form',
      'JWT authentication and MongoDB persistence',
    ],
    roadmap: [
      'Deploy a public demo',
      'Add question bank import from spreadsheets',
      'Add host analytics after each session',
    ],
    monetization: 'Campus or workshop licensing; lead generator for internship work.',
    highlights: [
      'Kahoot-style live quiz flow',
      'Auth, quiz management, game, and results modules',
      'Built and integrated by a four-person team',
    ],
  },

  // Archive
  {
    slug: 'annapurnanand',
    file: 'annapurnanand.tsx',
    title: 'Annapurnanand',
    tagline: 'A premium Ayurvedic storefront and brand system for Dr. Mohini’s Moringa products.',
    description:
      'A complete brand and e-commerce front for an Ayurvedic Moringa line: home, shop, product detail, brand story, blog, contact, FAQ, and an admin dashboard for products, orders, and inventory. The design leans on a Godavari Riverbelt story and FSSAI-aligned trust signals.',
    problem:
      'A small Ayurvedic brand needs to look credible online without looking like a generic template. Product data and brand story were scattered across documents.',
    approach:
      'Next.js 14 App Router + TypeScript with a custom CSS design system built around Playfair Display and Inter. Products live in structured JSON with a Supabase migration planned; the admin dashboard covers products, orders, inventory, and settings.',
    tech: ['Next.js', 'TypeScript', 'CSS', 'Vercel'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/annapurnanand',
    liveUrl: 'https://annapurnanand.vercel.app',
    clientCaseStudySlug: 'annapurnanand',
    featured: false,
    year: 2026,
    status: 'paused',
    statusNote:
      'Eight pages and a full admin dashboard are built; the commerce backend is still pending.',
    audience: 'Small Ayurvedic brands that need a credible storefront and a simple back office.',
    proof: [
      'Eight core pages plus a full admin dashboard',
      'Custom design system and Godavari River SVG animation',
      'FSSAI compliance and trust messaging throughout',
    ],
    roadmap: [
      'Move product data from JSON to Supabase',
      'Connect checkout and order notifications',
      'Publish the remaining brand story pages',
    ],
    monetization: 'Client storefront: setup fee plus maintenance.',
    highlights: [
      'Premium brand system rather than a template',
      'Admin dashboard for products, orders, and inventory',
      'Five completed phases documented in the README',
    ],
  },
  {
    slug: 'code-bhau',
    file: 'code-bhau.tsx',
    title: 'Code Bhau',
    tagline:
      'A beginner-first AI coding agent built on Continue.dev — BYOK, failover, offline models.',
    description:
      'Code Bhau is a VS Code agent fork aimed at beginners who should not have to pick a model or worry about burning API credits. The fork-and-strip foundation is in place; the task router, BYOK manager, and plan-then-build flow are the next phase.',
    problem:
      'AI coding tools assume you already know which model to choose and how to manage keys. Beginners hit a paywall or a confusing settings screen before they write any code.',
    approach:
      'Based on the Apache-2.0 Continue.dev monorepo. The planned layer adds task-based model routing, automatic key failover, a plan-then-build mode, a reviewer pass, and a fully offline Ollama/LM Studio path.',
    tech: ['TypeScript', 'VS Code API', 'Continue.dev', 'Ollama', 'LM Studio'],
    category: 'ai',
    repoUrl: 'https://github.com/yashmagar01/code_bhau',
    featured: false,
    year: 2026,
    status: 'paused',
    statusNote:
      'Phase 0 complete: upstream stripped, architecture documented; product features not shipped.',
    audience: 'Beginners who want an AI coding assistant that works without API-credit anxiety.',
    proof: [
      'Apache-2.0 attribution preserved with NOTICE',
      'Architecture spec covers BYOK, routing, and reviewer flow',
      'Monorepo structure understood end to end',
    ],
    roadmap: [
      'Build the BYOK manager and failover',
      'Ship the task classifier and plan-then-build mode',
      'Test the offline Ollama path end to end',
    ],
    monetization: 'Open-source core with an optional hosted key service later; not monetized now.',
    highlights: [
      'Fork of a serious 20K+ star project',
      'Beginner-first model routing and key failover plan',
      'Offline local mode designed in from the start',
    ],
  },
  {
    slug: 'college-sahayak-ui',
    file: 'college-sahayak-ui.js',
    title: 'College Sahayak UI',
    tagline: 'The static UI prototype that became College Sahayak.',
    description:
      'An early frontend prototype for College Sahayak: branch and semester navigation, syllabus browsing, and a first attempt at Supabase integration. It was later superseded by the full-stack rebuild.',
    problem:
      'Before building the backend, the team needed to see how students would browse branches, semesters, and syllabus pages.',
    approach:
      'Static HTML, CSS, and JavaScript with a Supabase client, iterated over 27 commits. The prototype proved the navigation model and was then replaced by the React app.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/college_sahayak_UI',
    liveUrl: 'https://homepage-ui-dusky.vercel.app',
    featured: false,
    year: 2025,
    status: 'archived',
    statusNote: 'Superseded by the full-stack College Sahayak build.',
    audience: 'Students browsing branches and syllabus pages.',
    proof: [
      '27 commits of prototype iteration',
      'Supabase integration attempted early',
      'Proved the navigation model used by the rebuild',
    ],
    roadmap: ['Keep as a design history entry; no further work planned.'],
    monetization: 'Prototype only; no monetization.',
    highlights: [
      'First College Sahayak frontend',
      'Branch and semester browsing flow',
      'Direct precursor to the full-stack app',
    ],
  },
  {
    slug: 'comsa',
    file: 'comsa.md',
    title: 'COMSA Magazine System',
    tagline: 'Editorial analysis and newsletter infrastructure for a college magazine committee.',
    description:
      'A working archive and editorial system for COMSA magazine editions from 2018 to 2024: per-edition analyses, a master event database, an editorial playbook, visual references, and a newsletter builder for the 2026-27 edition.',
    problem:
      'Every new committee starts from zero. Institutional memory lives in old PDFs that nobody reads, and event coverage gets repeated or missed.',
    approach:
      'Source magazines are indexed into structured markdown, each edition gets a deep analysis, and events are normalized into a reusable knowledge base. The editorial playbook and builder assets turn that archive into a repeatable production process.',
    tech: ['Markdown', 'HTML', 'PDF Analysis', 'Obsidian'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/COMSA',
    featured: false,
    year: 2026,
    status: 'maintained',
    statusNote: 'Active editorial knowledge base for the 2026-27 committee.',
    audience: 'Student magazine and newsletter teams who inherit an archive.',
    proof: [
      'Six magazine editions analyzed',
      'Eleven event records normalized into a knowledge base',
      'Full editorial playbook and visual design reference',
    ],
    roadmap: [
      'Publish a reusable committee handover template',
      'Automate PDF ingestion into the event database',
      'Add a newsletter issue tracker',
    ],
    monetization: 'Internal college resource; not monetized.',
    highlights: [
      'Turns six years of PDFs into searchable editorial memory',
      'Event database and playbook ready for the next committee',
      'Newsletter builder for the current edition',
    ],
  },
  {
    slug: 'cybersecurity-notes',
    file: 'cybersecurity.md',
    title: 'Cybersecurity Study Notes',
    tagline:
      'Structured notes for a 61-lecture cybersecurity course, written to outlast the certificate.',
    description:
      'A public study log for the TuteDude cybersecurity course: 61 lectures across 13 modules, rewritten into reference notes instead of copy-pasted slides. Started July 2026 with a 30-day target.',
    problem:
      'Course videos disappear after the cohort ends, and scattered notes are useless when you need to revise a topic six months later.',
    approach:
      'One module at a time, each lecture distilled into structured markdown with definitions, examples, and links. The repository doubles as a revision reference and a public commitment device.',
    tech: ['Markdown', 'Networking', 'Security'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/Cybersecurity-',
    featured: false,
    year: 2026,
    status: 'maintained',
    statusNote: 'Active study log; notes are added as the course progresses.',
    audience: 'Anyone working through a cybersecurity fundamentals course.',
    proof: [
      '61 lectures mapped across 13 modules',
      'Notes written for revision, not transcription',
      'Public log keeps the pace honest',
    ],
    roadmap: [
      'Finish the remaining modules',
      'Add lab walkthroughs and packet captures',
      'Publish a single revision index',
    ],
    monetization: 'Open study notes; no monetization.',
    highlights: [
      'Structured course notes instead of slide dumps',
      'Built as a long-term revision reference',
      'Public learning-in-the-open log',
    ],
  },
  {
    slug: 'dual-karaoke',
    file: 'dual-karaoke.kt',
    title: 'DualKaraoke',
    tagline:
      'Android karaoke that splits a YouTube song into instrumental and vocals on one phone.',
    description:
      'DualKaraoke plays an instrumental-forward mix through the phone speaker while showing Spotify-style word-by-word lyrics to the singer. It downloads a song, separates the stems locally, and synchronizes lyrics, so one phone runs the whole karaoke session.',
    problem:
      'Karaoke usually needs a separate screen, a mixer, or two audio outputs. Phones can play a track, but they cannot isolate vocals or show word-level timing without extra hardware.',
    approach:
      'Kotlin Android app with youtubedl-android for downloads, SherpaOnnx for local stem separation, and a playback path that keeps the karaoke mix on the speaker. Word-level lyric timing drives the on-screen display.',
    tech: ['Kotlin', 'Android', 'SherpaOnnx', 'Media3', 'yt-dlp'],
    category: 'mobile',
    repoUrl: 'https://github.com/yashmagar01/DualKaraoke',
    featured: false,
    year: 2026,
    status: 'beta',
    statusNote: 'Working single-device pipeline; the old dual-output model is retired.',
    audience: 'People who want a karaoke session without extra hardware.',
    proof: [
      'Local stem separation on the phone',
      'Word-synced lyric display',
      'Single-device audio path for singer and room',
    ],
    roadmap: [
      'Package a signed APK',
      'Add more lyric sources and languages',
      'Build a saved-song library',
    ],
    monetization: 'Free open-source utility; optional donations or a paid pro build.',
    highlights: [
      'One phone handles download, separation, and playback',
      'Instrumental-forward mix for the whole room',
      'Spotify-style word-by-word lyrics',
    ],
  },
  {
    slug: 'dwarka-sunken-realms',
    file: 'dwarka.tsx',
    title: 'Dwarka: Sunken Realms',
    tagline: 'An immersive scroll through the legend of the sunken city of Dwarka.',
    description:
      'A cinematic web experience about Dwarka, the mythological kingdom of Lord Krishna. Built as a Lovable.dev experiment with layered sections, custom transitions, and a shadcn/ui component base.',
    problem:
      'Mythological stories are usually told as flat articles. Dwarka’s underwater legend is a natural fit for a visual, scroll-driven experience.',
    approach:
      'A React + Vite + TypeScript template from Lovable.dev, extended with custom sections, Tailwind styling, and shadcn/ui primitives. Deployed as a static Vercel site.',
    tech: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/dwarka-sunken-realms-unveiled',
    liveUrl: 'https://dwarka-omega.vercel.app',
    featured: false,
    year: 2025,
    status: 'paused',
    statusNote: 'Visual experiment; the site is live but not actively maintained.',
    audience: 'People interested in Indian mythology and immersive web storytelling.',
    proof: [
      'Live cinematic scroll experience',
      'Custom layered sections on a shadcn/ui base',
      'Built as a focused visual experiment',
    ],
    roadmap: [
      'Add real illustrated assets',
      'Improve mobile scroll performance',
      'Decide whether to keep it as a creative demo',
    ],
    monetization: 'Creative experiment; no monetization.',
    highlights: [
      'Scroll-driven mythological storytelling',
      'Custom visual treatment, not a default template',
      'Live on Vercel',
    ],
  },
  {
    slug: 'history-of-networking',
    file: 'history-of-networking.html',
    title: 'History of Networking',
    tagline:
      'A networking-history site that started as an experiment with Lovable and AI website builders.',
    description:
      'I built this to find out how far Lovable and AI website builders could take a real site. It began as something for friends to read, then became a place to refine prompts, try UIverse components and canvas effects, and learn where generated code stops being yours. The published site covers mobile generations 1G–6G and five computer generations, with innovator profiles. Elements such as the interactive timeline and future-prediction sections were intended additions; they are not claimed as finished work.',
    problem:
      'I was curious whether prompt-driven tools could produce more than a landing page, and friends needed a readable way into networking history that was not another slide deck.',
    approach:
      'Started in Lovable, iterated on prompts until the structure and visual direction held together, then brought in UIverse components and canvas experiments. The result is a static HTML/CSS/JavaScript site rather than a framework build. The main lesson was code ownership: generated output is easy to start and harder to control, so the working copy had to become something I could read and maintain.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Lovable', 'UIverse'],
    category: 'learning',
    collection: 'learning-archive',
    repoUrl: 'https://github.com/yashmagar01/History_of_Networking',
    liveUrl: 'https://hoistory-of-newtworking.vercel.app',
    featured: false,
    year: 2025,
    status: 'archived',
    statusNote:
      'Experiment concluded and archived. The generation pages and innovator profiles are live; the interactive timeline and future-prediction sections remain intentions, not delivered features.',
    audience: 'Friends and students who wanted a readable introduction to networking history.',
    proof: [
      'Pages for mobile generations 1G through 6G',
      'Pages for computer generations 1 through 5',
      'Innovator profiles and a working static index',
    ],
    roadmap: [
      'No further work planned. The interactive timeline, particles and future-prediction sections were exploratory intentions, not commitments.',
    ],
    monetization: 'Learning experiment; no monetization.',
    highlights: [
      'Prompt refinement as the real craft, not one-shot generation',
      'UIverse and canvas experimentation inside a static site',
      'Learned where AI builders stop and code ownership begins',
    ],
  },
  {
    slug: 'java-learning',
    file: 'java-learning.java',
    title: 'Java Coursework',
    tagline: 'Java assignments, notes, and cheat sheets from diploma coursework.',
    description:
      'A coursework archive of Java programs, PDF notes, and cheat sheets from college. It is not a product; it is a record of learning the language and completing the assigned practicals.',
    problem:
      'Coursework gets lost after the semester. Keeping the programs and notes in one repository makes revision and reference possible later.',
    approach:
      'Java source files organized by practical, with teacher-provided notes and reference PDFs kept alongside. Three commits capture the assignment batches.',
    tech: ['Java'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/java',
    featured: false,
    year: 2026,
    status: 'archived',
    statusNote: 'Coursework archive; complete for the semester.',
    audience: 'Students revising Java fundamentals.',
    proof: [
      '171 files including programs and notes',
      'Cheat sheets and PDF references kept with the code',
      'Assignment coverage across the syllabus',
    ],
    roadmap: ['Keep as a learning archive; no further work planned.'],
    monetization: 'Coursework; no monetization.',
    highlights: [
      'Programs plus the notes that explain them',
      'Useful revision archive for Java basics',
      'Honest record of coursework, not a product',
    ],
  },
  {
    slug: 'javascript-learning',
    file: 'javascript-learning.js',
    title: 'JavaScript Learning',
    tagline: 'First steps in JavaScript, kept as a record of the learning curve.',
    description:
      'A small repository from the first JavaScript learning phase, with a Learning directory and two commits. It marks the point where the frontend stack started to make sense.',
    problem:
      'The best way to learn JavaScript is to write it. This repo is the paper trail of that start.',
    approach:
      'Followed exercises and experiments in a Learning directory, committing as the basics clicked.',
    tech: ['JavaScript'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/Javascript',
    featured: false,
    year: 2025,
    status: 'archived',
    statusNote: 'Early learning archive; superseded by later web projects.',
    audience: 'Future me, checking where the frontend journey started.',
    proof: ['First JavaScript exercises committed', 'Kept as an honest learning record'],
    roadmap: ['No further work planned.'],
    monetization: 'Learning archive; no monetization.',
    highlights: ['The starting point for the React work', 'Small, honest, and archived'],
  },
  {
    slug: 'life-os',
    file: 'life-os.md',
    title: 'Life-OS',
    tagline:
      'A local-first Obsidian vault that gives Hermes, a personal memory agent, a place to think.',
    description:
      'Life-OS is a personal operating system built inside Obsidian: inbox, daily notes, journal, diploma academics, projects, ideas, career, knowledge, and archive. An AGENTS.md operating manual tells Hermes how to organize the vault without rewriting Yash’s original thoughts.',
    problem:
      'Plans and notes scatter across apps. Generic note assistants summarize away the raw thought that made the note useful in the first place.',
    approach:
      'A deliberately structured Obsidian vault with templates and maps of content. Hermes reads AGENTS.md at the start of every session, captures raw input, and files it without overwriting the source. Everything stays local.',
    tech: ['Obsidian', 'Markdown', 'Python', 'Local-first'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/Life-OS',
    featured: false,
    year: 2026,
    status: 'beta',
    statusNote: 'Daily-use personal vault; the agent workflow is still evolving.',
    audience: 'One person: a long-term memory system for study, work, and ideas.',
    proof: [
      'Nine life areas with templates and MOCs',
      'AGENTS.md operating manual for a memory agent',
      'Entirely local and private',
    ],
    roadmap: [
      'Improve retrieval across the vault',
      'Add weekly and monthly review automations',
      'Make mobile capture frictionless',
    ],
    monetization: 'Personal system; not a product.',
    highlights: [
      'Local-first personal memory, not another SaaS',
      'Agent instructions that preserve original voice',
      'Structured enough to navigate, loose enough to think',
    ],
  },
  {
    slug: 'neetslides',
    file: 'neetslides.py',
    title: 'NeetSlides',
    tagline: 'Turn AI-generated slide PDFs into editable PowerPoint decks.',
    description:
      'NeetSlides is a Python CLI that converts AI-generated slide PDFs from NotebookLM, Gemini, and similar tools into fully editable .pptx files. It detects image-only PDFs and warns instead of producing a broken deck.',
    problem:
      'AI slide generators export PDFs. Text that looks editable is locked into images, so fixing a typo means rebuilding the deck.',
    approach:
      'pdfplumber parses the PDF layout, python-pptx rebuilds slides, Typer provides the CLI, Rich handles terminal feedback, and Pydantic models the intermediate structure. Ruff, mypy, and pytest keep the tool honest.',
    tech: ['Python', 'pdfplumber', 'python-pptx', 'Typer', 'Rich'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/NeetSlides',
    featured: false,
    year: 2026,
    status: 'beta',
    statusNote:
      'Working CLI for text-based slide PDFs; image-only decks are detected and rejected.',
    audience: 'Anyone who generates slide decks with AI and needs to edit them afterwards.',
    proof: [
      'Apache-2.0 licensed with production tooling',
      'Clear edge-case handling for image-only PDFs',
      'Type-checked, linted, and tested CLI',
    ],
    roadmap: [
      'Improve layout fidelity for complex slides',
      'Add batch conversion',
      'Export to Google Slides',
    ],
    monetization: 'Open-source CLI; donations or a paid desktop wrapper.',
    highlights: [
      'PDF-to-PPTX conversion that preserves editability',
      'Image-only input detected before it fails',
      'Production-grade Python tooling from day one',
    ],
  },
  {
    slug: 'oop-cpp',
    file: 'oop-cpp.cpp',
    title: 'OOP in C++',
    tagline: 'C++ programs covering the object-oriented programming syllabus.',
    description:
      'A coursework repository of C++ programs demonstrating classes, inheritance, polymorphism, and the rest of the OOP syllabus. Files are organized by student folders, reflecting shared practical work.',
    problem:
      'OOP concepts only stick when you write them. This repo collects the exercises in one place.',
    approach: 'C++ source files grouped by concept and author, committed as the course progressed.',
    tech: ['C++'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/OOP-CPP',
    featured: false,
    year: 2025,
    status: 'archived',
    statusNote: 'Coursework archive; complete for the semester.',
    audience: 'Students revising C++ OOP fundamentals.',
    proof: [
      '50 commits of assignment work',
      '114 files across collaborators',
      'Broad OOP concept coverage',
    ],
    roadmap: ['Keep as a learning archive; no further work planned.'],
    monetization: 'Coursework; no monetization.',
    highlights: [
      'Consistent assignment history',
      'Collaborator folders show shared work',
      'Core OOP concepts covered',
    ],
  },
  {
    slug: 'portfolio',
    file: 'portfolio.tsx',
    title: 'Portfolio',
    screenshots: ['/images/projects/portfolio.png'],
    tagline: 'The VS Code-style workspace you are reading right now.',
    description:
      'A portfolio built as an editor, not a landing page: explorer sidebar, tabs, command palette, status bar, and content pages that behave like files. It is also the content system that renders every project page in this list.',
    problem:
      'A normal portfolio flattens personality into sections. For a developer, the editor is the most honest interface.',
    approach:
      'TanStack Start for SSR, React 19, Tailwind CSS v4, and Motion for animation. Content lives in typed data files; search runs client-side; deployment targets Cloudflare Workers.',
    tech: ['TanStack Start', 'React 19', 'Tailwind CSS v4', 'Motion', 'Cloudflare'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/portfolio',
    liveUrl: 'https://magar.xyz',
    featured: false,
    year: 2026,
    status: 'shipped',
    statusNote: 'Live at magar.xyz and still evolving as projects are added.',
    audience: 'Recruiters, collaborators, and anyone who wants to see how I think.',
    proof: [
      'SSR on Cloudflare Workers',
      'Full-text search across projects and writing',
      'Every project page is data-driven',
    ],
    roadmap: [
      'Finish the remaining archive pages',
      'Add real screenshots for flagship projects',
      'Expand the writing and vlog sections',
    ],
    monetization: 'Personal site; no monetization.',
    highlights: [
      'Editor-style navigation with tabs and command palette',
      'Typed content model behind every page',
      'Live on a custom domain',
    ],
  },
  {
    slug: 'prerna-van',
    file: 'prerna-van.tsx',
    title: 'Prerna Van',
    tagline: 'A calm public home for a community initiative built around nature and reflection.',
    description:
      'Prerna Van (Prerna Tirth) is a community site for an initiative near Maitri Hills in Kadus–Rajgurunagar, Pune. It presents the philosophy, values, and gathering space for people interested in nature, connection, and reflection.',
    problem:
      'Community initiatives live in WhatsApp groups and scattered posts. A public site gives the idea a stable home and a clear invitation.',
    approach:
      'Next.js 15 + React 19 + Tailwind CSS v4 with Motion for gentle transitions. The philosophy and values are treated as first-class content rather than buried in an about page. Deployed on Vercel.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/Prerna-Van',
    liveUrl: 'https://prernavan.vercel.app',
    featured: false,
    year: 2026,
    status: 'beta',
    statusNote: 'Live community site; content and events are still being filled in.',
    audience: 'People interested in nature, community, and the Prerna Tirth initiative.',
    proof: [
      'Live, bilingual-friendly content',
      'VALUES.md as a working philosophy document',
      'Next.js 15 + React 19 production stack',
    ],
    roadmap: [
      'Add an events calendar',
      'Add volunteer signup',
      'Expand Marathi content and routes',
    ],
    monetization: 'Community project; no monetization.',
    highlights: [
      'Philosophy-first community site',
      'Modern Next.js stack with Motion',
      'Gives a local initiative a stable public home',
    ],
  },
  {
    slug: 'priyasi',
    file: 'priyasi.tsx',
    title: 'Priyasi',
    tagline: 'A cinematic Valentine’s Week story that one person builds for another.',
    description:
      'Priyasi lets a “Director” author a timed, animated Valentine’s Week experience for their partner. It runs a seven-day narrative arc, simulates a WhatsApp conversation, and shares the result through a unique UUID link valid for 30 days.',
    problem:
      'Valentine’s gifts are generic. There is no easy way to author a personal, timed story with music, messages, and a reveal.',
    approach:
      'A React creator UI for the Director, a vanilla JS + GSAP viewer for the cinematic page, and Supabase for persistence and sharing. The split stack keeps the viewer fast while the editor stays comfortable.',
    tech: ['React', 'GSAP', 'Supabase', 'JavaScript'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/Priyasi',
    liveUrl: 'https://priyasi.vercel.app',
    featured: false,
    year: 2026,
    status: 'paused',
    statusNote: 'Built in a four-day sprint; live, but not actively maintained.',
    audience: 'People who want to make a personal story instead of buying a gift.',
    proof: [
      'Seven-day narrative structure',
      'Split React + GSAP architecture',
      '30-day UUID sharing links backed by Supabase',
    ],
    roadmap: [
      'Add reusable story templates',
      'Support custom media uploads',
      'Decide whether to run it seasonally',
    ],
    monetization: 'Seasonal paid templates or custom commissions.',
    highlights: [
      'Cinematic, timed storytelling',
      'Director and viewer interfaces in one product',
      'Supabase-backed sharing links',
    ],
  },
  {
    slug: 'python-learning',
    file: 'python-learning.py',
    title: 'Python Coursework',
    tagline: 'Diploma practicals and self-learning Python, from print statements to small scripts.',
    description:
      'A coursework archive of Python practicals plus self-learning experiments, with reference material kept alongside the code. It documents the progression from syntax basics to small useful scripts.',
    problem:
      'Practical files disappear after submission. Keeping them in one place makes revision and reuse possible.',
    approach:
      'Programs organized into Practicals and Self_Learning folders, committed as the course progressed, with a Python reference PDF included.',
    tech: ['Python'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/python',
    featured: false,
    year: 2025,
    status: 'archived',
    statusNote: 'Coursework archive; complete through practical 11.',
    audience: 'Students revising Python fundamentals.',
    proof: [
      '23 commits of learning progression',
      'Practicals organized separately from experiments',
      'Reference PDF kept with the code',
    ],
    roadmap: ['Keep as a learning archive; no further work planned.'],
    monetization: 'Coursework; no monetization.',
    highlights: [
      'Practicals and self-learning side by side',
      'Clear record of progression',
      'Useful revision archive',
    ],
  },
  {
    slug: 'quantihub',
    file: 'quantihub.tsx',
    title: 'QuantiHub',
    tagline: 'Sixteen calculators and converters in one fast, accessible dashboard.',
    description:
      'QuantiHub covers currency, BMI, temperature, weight, length, data storage, world clock, Roman numerals, fuel cost, aspect ratio, percentage, cooking measurements, and more. It is a single dashboard with search, dark mode, and WCAG AA accessibility.',
    problem:
      'Unit and currency calculations are scattered across ad-heavy sites. A student or traveler just wants one reliable place for all of them.',
    approach:
      'React 18 + TypeScript + Vite with shadcn/ui. Currency rates come from ExchangeRate-API with 30-minute caching; the world clock handles DST; each calculator is a self-contained component. Built with three collaborators.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'ExchangeRate-API'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/QuantiHub',
    liveUrl: 'https://quantihub.vercel.app',
    featured: false,
    year: 2025,
    status: 'shipped',
    statusNote: 'Live v2.0.0 with all 16 calculators and a dashboard grid.',
    audience: 'Students, travelers, and anyone who needs a quick unit or currency conversion.',
    proof: [
      '16 calculators with live updates',
      'Live currency rates with 30-minute caching',
      'WCAG 2.1 AA accessibility',
    ],
    roadmap: [
      'Add more currencies and historical rates',
      'Save favorite calculators',
      'Ship a small mobile wrapper',
    ],
    monetization: 'Low-cost pro tier or a one-time mobile app purchase.',
    highlights: [
      '16 tools in one dashboard',
      'DST-aware world clock and live currency rates',
      'Built with a three-person team',
    ],
  },
  {
    slug: 'restro',
    file: 'restaurant-os.jsx',
    title: 'RestaurantOS',
    tagline: 'A restaurant management and POS system built during an internship.',
    description:
      'RestaurantOS covers the working parts of a restaurant back office: menu management, table and order flow, billing, and an admin panel. It was built as an internship project and presented as a working POS rather than a slide deck.',
    problem:
      'Small restaurants juggle orders, tables, menu changes, and billing across paper and memory. A simple POS should make the next order faster than the last.',
    approach:
      'React frontend with a Node/Express + SQLite backend, organized around an admin panel and a counter-facing order flow. The README doubles as an internship presentation document.',
    tech: ['React', 'Node.js', 'Express', 'SQLite'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/restro',
    featured: false,
    year: 2026,
    status: 'shipped',
    statusNote: 'Internship project; functional POS and admin panel, not publicly deployed.',
    audience: 'Small restaurants that need a lightweight POS and back office.',
    proof: [
      'Admin panel for menu and order management',
      'Counter-facing order and billing flow',
      'SQLite-backed local setup that runs without infrastructure',
    ],
    roadmap: [
      'Add payment integration',
      'Add receipt printer support',
      'Support multiple branches',
    ],
    monetization: 'Client deployment or an internship showcase; no product pricing yet.',
    highlights: [
      'Full POS flow rather than a UI mockup',
      'Admin panel and counter view in one app',
      'Documented as an internship presentation',
    ],
  },
  {
    slug: 'templix',
    file: 'templix.tsx',
    title: 'Templix',
    tagline: 'A document templating studio that keeps formatting intact from ingest to export.',
    description:
      'Templix (universal_doc) is a document-to-template pipeline: ingest a document, review and edit the template, and export without losing layout. The repository is structured as a pnpm monorepo with a design system, render core, and end-to-end tests.',
    problem:
      'Turning an existing document into a reusable branded template usually destroys the layout. Tools force you to rebuild from scratch or accept broken spacing.',
    approach:
      'A milestone-driven monorepo (M0–M7): foundation and design system, backend core, ingestion heuristics, render core and fidelity rules, template review, manual edit, providers/AI assist, then hardening. Vite + React UI, Playwright e2e, and fixture-based fidelity checks.',
    tech: ['TypeScript', 'React', 'Vite', 'pnpm', 'Playwright'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/universal_doc',
    featured: false,
    year: 2026,
    status: 'beta',
    statusNote: 'M0 foundation and design system in progress; rendering milestones are ahead.',
    audience: 'Teams that need reusable document templates without losing source formatting.',
    proof: [
      'Milestone plan from foundation to release',
      'Accessibility and e2e testing built into the repo',
      'AGPL-3.0 licensed monorepo with a design system',
    ],
    roadmap: [
      'Finish backend core and ingestion',
      'Ship render-core fidelity rules',
      'Add template review, manual edit, and AI assist',
    ],
    monetization: 'Open-source AGPL core with a hosted/team edition later.',
    highlights: [
      'Formatting-first document pipeline',
      'Fixture-driven fidelity tests',
      'Clear M0–M7 build plan',
    ],
  },
  {
    slug: 'vibe-coding-competition',
    file: 'vibe-coding.html',
    title: 'Vibe Coding Competition',
    tagline: 'A one-page competition entry built to be simple, complete, and shipped.',
    description:
      'A single-page website entry for a Vibe Coding Competition. One HTML page with inline CSS and JavaScript, built to communicate the idea quickly and survive a live demo.',
    problem:
      'Competition entries often overbuild. The constraint was one page, one clear idea, and no broken dependencies.',
    approach:
      'A static HTML page with inline styles and scripts, documented with a concise README. No framework, no build step, no deployment risk.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/Vibe-coding-Competition-',
    liveUrl: 'https://vibe-coding-competition.vercel.app',
    featured: false,
    year: 2025,
    status: 'archived',
    statusNote: 'Competition entry; archived after submission.',
    audience: 'Competition judges, for one afternoon.',
    proof: ['Complete one-page entry', '136-line README', 'Deployed and submitted'],
    roadmap: ['No further work planned.'],
    monetization: 'Competition entry; no monetization.',
    highlights: [
      'Shipped within the constraint',
      'No framework, no build step',
      'A clean example of scope control',
    ],
  },
  {
    slug: 'wpd-practicals',
    file: 'wpd-practicals.html',
    title: 'WPD Practicals',
    tagline: '25+ web design practicals, published as a single showcase site.',
    description:
      'Every practical from the Web Page Designing course, published as a browsable site: 25+ HTML pages covering layout, forms, tables, and styling exercises.',
    problem:
      'Practical files usually live in a folder and never get seen. Publishing them as a site makes the work reviewable and gives the course a finish line.',
    approach:
      'Static HTML, CSS, and JavaScript with one page per practical, deployed on Vercel. Iterated over 16 commits, including spelling and content fixes.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/WPD-practicals-showcasing',
    liveUrl: 'https://wpd-practicals-showcasing.vercel.app',
    featured: false,
    year: 2025,
    status: 'archived',
    statusNote: 'Course complete; site kept as an archive.',
    audience: 'Students and teachers reviewing the practical work.',
    proof: ['25+ practical pages', '16 commits of iteration', 'Live on Vercel'],
    roadmap: ['Keep as a coursework archive.'],
    monetization: 'Coursework; no monetization.',
    highlights: [
      'Every practical in one place',
      'Simple static deployment',
      'Complete rather than abandoned halfway',
    ],
  },
  {
    slug: 'github-profile',
    file: 'github-profile.md',
    title: 'GitHub Profile',
    tagline: 'The README that introduces the work before anyone opens a repository.',
    description:
      'The special GitHub profile repository: a 276-line README with project highlights, skills, and current focus, plus the assets that render it. It is the front door to every other repo here.',
    problem:
      'A GitHub profile is often a list of abandoned repos. A profile README can tell a coherent story instead.',
    approach:
      'A structured markdown README with project sections, current work, and contact links, kept in sync as projects ship.',
    tech: ['Markdown', 'GitHub'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/yashmagar01',
    liveUrl: 'https://github.com/yashmagar01',
    featured: false,
    year: 2024,
    status: 'maintained',
    statusNote: 'Updated as the project list changes.',
    audience: 'Anyone landing on the GitHub profile.',
    proof: ['276-line profile README', 'Project and skills sections', 'Live on the profile page'],
    roadmap: ['Keep the featured projects current', 'Add new writing and vlogs'],
    monetization: 'Personal profile; no monetization.',
    highlights: [
      'A coherent front door for the repos',
      'Kept current as work ships',
      'Markdown-only, no build step',
    ],
  },
  {
    slug: 'gpa-lms',
    file: 'gpa-lms.py',
    title: 'GPA Library Management System',
    tagline:
      'Library management for Government Polytechnic Awasari — catalog, issues, returns, reports.',
    description:
      'A library management system for GPA Awasari: book catalog, issue and return flows, student records, and reports. React 19 frontend, Flask API, and Supabase/SQLite storage, deployed on Render.',
    problem:
      'Manual library registers make book search slow and overdue tracking unreliable. The department needed a small system that works without enterprise software.',
    approach:
      'Flask serves the API, React 19 handles the interface, and the data layer switches between SQLite locally and Supabase in production. The app is deployed on Render with a documented setup.',
    tech: ['Python', 'Flask', 'React', 'Supabase', 'SQLite'],
    category: 'web',
    repoUrl: 'https://github.com/YashDate31/GPA-S-LMS',
    liveUrl: 'https://gpa-s-lms.onrender.com',
    inventoryNote:
      'Collaborative college project owned by YashDate31, not a Yash-owned repository.',
    featured: false,
    year: 2026,
    status: 'shipped',
    statusNote: 'Collaborative college project, live on Render.',
    audience: 'The GPA library staff and students.',
    proof: [
      'Live on Render',
      'Flask + React production stack',
      'Local SQLite and production Supabase paths',
    ],
    roadmap: ['Add barcode scanning', 'Add overdue notifications', 'Improve reporting exports'],
    monetization: 'Internal college tool; no monetization.',
    highlights: [
      'Real college library workflow',
      'Collaborative build with a live deployment',
      'Simple local setup and production storage',
    ],
  },
  {
    slug: 'nexcart',
    file: 'nexcart.tsx',
    title: 'Nexcart',
    tagline: 'An e-commerce build with seller onboarding, auth, and media uploads.',
    description:
      'Nexcart is a collaborative e-commerce monorepo with separate frontend and backend apps. It covers authentication, seller onboarding, and Cloudinary-backed media uploads.',
    problem:
      'Small sellers need a storefront and onboarding flow without building an e-commerce platform from scratch.',
    approach:
      'React frontend and Node backend in one repository, with auth, seller onboarding, and Cloudinary integration for product media. Developed as a team build.',
    tech: ['React', 'Node.js', 'MongoDB', 'Cloudinary'],
    category: 'web',
    repoUrl: 'https://github.com/AryanPohakar20/Nexcart-E-Commerce',
    inventoryNote: 'Collaborative build owned by AryanPohakar20, not a Yash-owned repository.',
    featured: false,
    year: 2026,
    status: 'paused',
    statusNote: 'Collaborative build; core seller flow in progress.',
    audience: 'Small sellers who need a simple storefront.',
    proof: [
      'Separate frontend and backend apps',
      'Seller onboarding and authentication',
      'Cloudinary upload integration',
    ],
    roadmap: [
      'Finish the seller dashboard',
      'Add product search and checkout',
      'Deploy a public demo',
    ],
    monetization: 'Potential small-business storefront service; not monetized yet.',
    highlights: [
      'Auth and seller onboarding',
      'Media uploads handled end to end',
      'Collaborative monorepo build',
    ],
  },

  // Forks and collaborative open-source work
  {
    slug: '100-lines-of-code',
    file: '100-lines-of-code.py',
    title: '100 Lines of Code',
    tagline: 'A fork of the 100LinesOfCode collection — tiny projects, one per file.',
    description:
      'A reference fork of josharsh/100LinesOfCode, a collection of mini-projects that each fit under 100 lines. Kept as a source of small, readable examples and a reminder that useful code does not need a framework.',
    problem:
      'Beginners learn faster from complete, small examples than from giant production repositories.',
    approach: 'Forked the upstream Python collection and kept it as a reference. No local changes.',
    tech: ['Python'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/100LinesOfCode',
    forkOf: { name: 'josharsh/100LinesOfCode', url: 'https://github.com/josharsh/100LinesOfCode' },
    contribution: 'No local commits ahead of upstream — reference fork.',
    featured: false,
    year: 2026,
    status: 'archived',
    statusNote: 'Reference fork; follow upstream for the active collection.',
    audience: 'Learners looking for small, complete project examples.',
    proof: [
      '100+ mini-projects upstream',
      'Each project fits in one file',
      'Kept in sync with upstream',
    ],
    roadmap: ['No local work planned; upstream is actively maintained.'],
    monetization: 'Open-source learning resource.',
    highlights: [
      'Small, complete examples',
      'Useful first-open-source reference',
      'No framework overhead',
    ],
  },
  {
    slug: 'bairan-effect',
    file: 'bairan-effect.js',
    title: 'Bairan Effect',
    tagline: 'Fork of a 60 FPS freeze-frame transition tool for video creators.',
    description:
      'A video automation tool that creates professional freeze-frame transitions at 60 FPS, with local AI background removal, audio sync, Docker deployment, and a neon-dark creator UI.',
    problem:
      'Creators want the freeze-frame transition effect without manually masking frames or paying for a cloud AI service.',
    approach:
      'Node/Express server with a sequential processing queue, @imgly/background-removal-node for local AI masking, and Docker Compose for deployment. Forked from the original project and tested on Koyeb.',
    tech: ['Node.js', 'Express', 'Docker', 'AI Background Removal'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/Bairan-effect',
    forkOf: {
      name: 'developerrahulofficial/Bairan-effect',
      url: 'https://github.com/developerrahulofficial/Bairan-effect',
    },
    contribution:
      'Fork kept as a working copy; Koyeb deployment tested (demo currently returns 500).',
    featured: false,
    year: 2026,
    status: 'paused',
    statusNote: 'Fork of the original tool; the hosted demo is currently broken.',
    audience: 'Video editors who want the transition effect without a subscription.',
    proof: [
      'Local AI background removal',
      'Sequential queue for server stability',
      'Dockerized deployment',
    ],
    roadmap: ['Fix the Koyeb deployment', 'Add GPU acceleration', 'Package a desktop build'],
    monetization: 'Upstream project; no local monetization.',
    highlights: [
      'Local AI masking with no API keys',
      '60 FPS transition output',
      'Docker-first deployment',
    ],
  },
  {
    slug: 'educore-sms',
    file: 'educore-sms.jsx',
    title: 'EduCore SMS',
    tagline: 'Fork of a full-stack student management system for diploma colleges.',
    description:
      'EduCore covers role-based access for admins, faculty, and students: attendance with auto-alerts, fee receipts, exam marksheets with automated grading, campus notices, and real-time analytics.',
    problem:
      'Diploma colleges run attendance, fees, marks, and notices across disconnected spreadsheets and paper.',
    approach:
      'React 18 + Vite frontend, Node/Express + MongoDB backend, JWT auth, PDFKit receipts, and ExcelJS exports. Forked as a reference for the role model and reporting flows.',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'PDFKit'],
    category: 'web',
    repoUrl: 'https://github.com/yashmagar01/educore-sms',
    forkOf: {
      name: 'OmkarPhapale8998/educore-sms',
      url: 'https://github.com/OmkarPhapale8998/educore-sms',
    },
    contribution: 'No local commits ahead of upstream — explored the role-based architecture.',
    featured: false,
    year: 2026,
    status: 'archived',
    statusNote: 'Reference fork; upstream is the active project.',
    audience: 'Diploma colleges that need one system for attendance, fees, and marks.',
    proof: [
      'Three-role access model',
      'PDF receipts and Excel exports',
      'Attendance alerts and analytics',
    ],
    roadmap: ['No local work planned; follow upstream.'],
    monetization: 'Upstream project; campus licensing potential.',
    highlights: [
      'Complete student-management feature set',
      'Role-based dashboards',
      'Practical PDF and spreadsheet exports',
    ],
  },
  {
    slug: 'first-contributions',
    file: 'first-contributions.md',
    title: 'First Contributions',
    tagline: 'My first open-source pull request — the fork that made the workflow real.',
    description:
      'A fork of firstcontributions/first-contributions, the tutorial repo that walks beginners through their first pull request. I followed the flow, added my name to the contributors list, and got the PR merged.',
    problem:
      'The first contribution is intimidating: forks, branches, commits, and pull requests all at once.',
    approach:
      'Followed the tutorial exactly: fork, branch, edit Contributors.md, commit, open PR #106081. The upstream bot and maintainers handled the rest.',
    tech: ['Git', 'GitHub', 'Markdown'],
    category: 'learning',
    repoUrl: 'https://github.com/yashmagar01/first-contributions',
    forkOf: {
      name: 'firstcontributions/first-contributions',
      url: 'https://github.com/firstcontributions/first-contributions',
    },
    contribution: 'Added my name to Contributors.md in PR #106081.',
    pullRequests: [
      {
        number: 106081,
        title: 'Add yash ajay magar to Contributors list',
        url: 'https://github.com/firstcontributions/first-contributions/pull/106081',
        status: 'merged',
        work: 'Added the contributor entry; the upstream maintainers merged it.',
      },
    ],
    collection: 'open-source',
    featured: false,
    year: 2025,
    status: 'shipped',
    statusNote: 'First contribution completed and merged.',
    audience: 'Anyone making their first open-source contribution.',
    proof: [
      'Merged PR #106081',
      'Completed the full fork-and-PR workflow',
      'Part of a 100K+ star tutorial project',
    ],
    roadmap: ['None — the tutorial repo owns the next step.'],
    monetization: 'Open-source community project.',
    highlights: [
      'First merged pull request',
      'Learned the fork/branch/PR loop',
      'A milestone worth keeping',
    ],
  },
  {
    slug: 'irys-stateful-swarms',
    file: 'irys-stateful-swarms.py',
    title: 'IRYS Stateful Swarms',
    screenshots: ['/images/projects/irys-stateful-swarms.png'],
    tagline:
      'Fork of a swarm-based document-analysis system; six upstream proposals, all closed unmerged.',
    description:
      'IRYS analyzes long documents with stateful swarms of LLM agents. The system supports multiple providers (Google, Anthropic, OpenAI), an MCP server, legal benchmark tooling, and document ingestion for PDF, Excel, and Word files.',
    problem:
      'Long-document analysis needs multiple agents to converge on an answer without repeating work, drifting, or losing entities across documents.',
    approach:
      'Python 3.12+ with provider SDKs, MCP tools, and a swarm architecture. I opened six upstream pull requests proposing entity resolution, entropy-based convergence, blackboard compression, integration, verb-specific prompts, and analytical steering. The upstream maintainer closed all six without merging them, so none of this work is part of upstream.',
    tech: ['Python', 'MCP', 'Google Gemini', 'Anthropic', 'OpenAI'],
    category: 'ai',
    repoUrl: 'https://github.com/yashmagar01/irys-stateful-swarms',
    forkOf: {
      name: 'dl1683/irys-stateful-swarms',
      url: 'https://github.com/dl1683/irys-stateful-swarms',
    },
    contribution:
      'Opened six upstream proposals (#28–#33). All are closed and unmerged; no proposed code from these pull requests was merged upstream.',
    pullRequests: [
      {
        number: 28,
        title: 'Entity Resolution',
        url: 'https://github.com/dl1683/irys-stateful-swarms/pull/28',
        status: 'closed',
        work: 'Proposed deterministic cross-document entity resolution for near-duplicate company names.',
      },
      {
        number: 29,
        title: 'Entropy Convergence',
        url: 'https://github.com/dl1683/irys-stateful-swarms/pull/29',
        status: 'closed',
        work: 'Proposed a three-signal convergence verdict to replace the inert gap check.',
      },
      {
        number: 30,
        title: 'Compression',
        url: 'https://github.com/dl1683/irys-stateful-swarms/pull/30',
        status: 'closed',
        work: 'Proposed token-aware blackboard clustering and selection.',
      },
      {
        number: 31,
        title: 'Integration',
        url: 'https://github.com/dl1683/irys-stateful-swarms/pull/31',
        status: 'closed',
        work: 'Proposed wiring entity resolution, convergence and compression into the main loop.',
      },
      {
        number: 32,
        title: 'Verb-specific prompts',
        url: 'https://github.com/dl1683/irys-stateful-swarms/pull/32',
        status: 'closed',
        work: 'Proposed separate worker prompt templates for draft, analyze, extract, compare and identify verbs.',
      },
      {
        number: 33,
        title: 'Analytical Steering',
        url: 'https://github.com/dl1683/irys-stateful-swarms/pull/33',
        status: 'closed',
        work: 'Proposed activating analytical_steering() on a proactive cadence.',
      },
    ],
    collection: 'open-source',
    featured: false,
    year: 2026,
    status: 'paused',
    statusNote:
      'All six upstream proposals were closed without merge. The fork is not actively maintained.',
    audience: 'Teams analyzing long legal or research documents with LLM agents.',
    proof: [
      'Six upstream proposals opened (#28–#33)',
      'Every proposal is closed and unmerged',
      'Entity resolution, entropy convergence and compression work remains local only',
    ],
    roadmap: [
      'No further upstream work planned. Closed proposals are documented here rather than presented as merged contributions.',
    ],
    monetization: 'Upstream research project; no local monetization.',
    highlights: [
      'Six documented upstream proposals, none merged',
      'Cross-document entity resolution and convergence designs',
      'Token-aware context compression experiments',
    ],
  },
  {
    slug: 'jarvis',
    file: 'jarvis.ts',
    title: 'Jarvis',
    tagline: 'Fork of an open-source AI agent framework with multi-provider LiteLLM support.',
    description:
      'Jarvis is a TypeScript AI agent framework with a CLI, UI, docs, examples, a sidecar, and webapp templates. The repo is a fork of vierisid/jarvis, kept to study how a production agent framework is structured.',
    problem:
      'Building an agent framework from scratch means re-solving tool calling, providers, UI, and deployment. Reading a working one is faster.',
    approach:
      'Forked the upstream TypeScript monorepo and explored its package boundaries, Docker setup, and LiteLLM provider layer. No local commits ahead of upstream.',
    tech: ['TypeScript', 'Bun', 'LiteLLM', 'Docker'],
    category: 'ai',
    repoUrl: 'https://github.com/yashmagar01/jarvis',
    forkOf: { name: 'vierisid/jarvis', url: 'https://github.com/vierisid/jarvis' },
    contribution: 'No local commits ahead of upstream — reference fork.',
    featured: false,
    year: 2026,
    status: 'archived',
    statusNote: 'Reference fork; upstream is active with 670+ stars.',
    audience: 'Developers studying agent-framework architecture.',
    proof: [
      'Full TypeScript monorepo',
      'Multi-provider LiteLLM layer',
      'Docker and CI in the repo',
    ],
    roadmap: ['No local work planned; follow upstream.'],
    monetization: 'Upstream open-source project; no local monetization.',
    highlights: [
      'Production-shaped agent framework',
      'Clear package boundaries',
      'Useful architecture reference',
    ],
  },
  {
    slug: 'mem0',
    file: 'mem0.py',
    title: 'Mem0',
    tagline:
      'Fork of the memory layer for AI agents — persistent context without rebuilding the stack.',
    description:
      'Mem0 is a drop-in memory layer for AI agents and apps: it stores, retrieves, and updates context so assistants remember users across sessions. The fork is kept as a reference for memory architecture.',
    problem:
      'Agents forget everything between calls. Bolting on a vector database is not the same as a memory system with extraction, updates, and retrieval.',
    approach:
      'Forked the upstream Python/TypeScript project and studied its memory extraction and retrieval pipeline. No local changes.',
    tech: ['Python', 'TypeScript', 'Vector Search'],
    category: 'ai',
    repoUrl: 'https://github.com/yashmagar01/mem0',
    forkOf: { name: 'mem0ai/mem0', url: 'https://github.com/mem0ai/mem0' },
    contribution: 'No local commits ahead of upstream — reference fork.',
    featured: false,
    year: 2026,
    status: 'archived',
    statusNote: 'Reference fork; upstream is the production project.',
    audience: 'Developers adding persistent memory to AI agents.',
    proof: ['Drop-in memory layer', 'Python and TypeScript SDKs', 'Production-oriented upstream'],
    roadmap: ['No local work planned; follow upstream.'],
    monetization: 'Upstream open-source/commercial project; no local monetization.',
    highlights: [
      'Memory extraction and retrieval reference',
      'Works across agent frameworks',
      'Small surface area for a big problem',
    ],
  },
  {
    slug: 'scrapling',
    file: 'scrapling.py',
    title: 'Scrapling',
    tagline: 'Fork of an adaptive web-scraping framework that survives markup changes.',
    description:
      'Scrapling handles everything from a single request to a full crawl, with adaptive element selection that keeps working when a site changes its markup. The fork is a reference for resilient scraping patterns.',
    problem:
      'Scrapers break when a site changes a class name. Rewriting selectors every week is not a data pipeline.',
    approach:
      'Forked the upstream Python framework and explored its adaptive selector and crawling layers. No local changes.',
    tech: ['Python', 'Web Scraping', 'Playwright'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/Scrapling',
    forkOf: { name: 'D4Vinci/Scrapling', url: 'https://github.com/D4Vinci/Scrapling' },
    contribution: 'No local commits ahead of upstream — reference fork.',
    featured: false,
    year: 2026,
    status: 'archived',
    statusNote: 'Reference fork; upstream is actively maintained.',
    audience: 'Developers who need scraping that survives frontend changes.',
    proof: [
      'Adaptive element selection',
      'Single-request to full-crawl range',
      'Active upstream documentation',
    ],
    roadmap: ['No local work planned; follow upstream.'],
    monetization: 'Upstream open-source project; no local monetization.',
    highlights: [
      'Resilient selectors',
      'Scales from one request to a crawl',
      'Good reference for data pipelines',
    ],
  },
  {
    slug: 'supermemory',
    file: 'supermemory.ts',
    title: 'Supermemory',
    tagline: 'Fork of a fast, local-capable memory and context engine for AI.',
    description:
      'Supermemory is a memory and context engine plus an app that can run fully locally. The fork is kept as a reference for local-first memory APIs and retrieval architecture.',
    problem:
      'AI apps need fast, persistent context. Cloud-only memory adds cost and privacy questions that many products cannot answer.',
    approach:
      'Forked the upstream TypeScript monorepo and explored the local deployment path and memory API surface. No local changes.',
    tech: ['TypeScript', 'Memory API', 'Local-first'],
    category: 'ai',
    repoUrl: 'https://github.com/yashmagar01/supermemory',
    forkOf: {
      name: 'supermemoryai/supermemory',
      url: 'https://github.com/supermemoryai/supermemory',
    },
    contribution: 'No local commits ahead of upstream — reference fork.',
    featured: false,
    year: 2026,
    status: 'archived',
    statusNote: 'Reference fork; upstream is the active project.',
    audience: 'Developers building memory into AI apps.',
    proof: ['Fully local deployment option', 'Memory API for apps', 'Active upstream'],
    roadmap: ['No local work planned; follow upstream.'],
    monetization: 'Upstream open-source/commercial project; no local monetization.',
    highlights: [
      'Local-first memory engine',
      'Fast retrieval focus',
      'Useful architecture reference',
    ],
  },
  {
    slug: 'telegram-drive',
    file: 'telegram-drive.ts',
    title: 'Telegram Drive',
    screenshots: ['/images/projects/telegram-drive.png'],
    tagline: 'Fork of a Tauri desktop app that turns Telegram into unlimited cloud storage.',
    description:
      'Telegram Drive treats your Telegram account as cloud storage: a Tauri + Rust desktop app with a React frontend, file grid, upload and download flows, and PDF streaming. The fork adds connection hardening around the Telegram API.',
    problem:
      'Cloud storage subscriptions add up, while Telegram already offers generous file storage that most people never use as a drive.',
    approach:
      'Tauri + Rust backend with a React UI, talking to the Telegram API. My commits added connection monitoring and auto-reconnect hooks, and fixed a PDF streaming port conflict in v1.1.9.',
    tech: ['Tauri', 'Rust', 'React', 'Telegram API'],
    category: 'tool',
    repoUrl: 'https://github.com/yashmagar01/Telegram-Drive',
    forkOf: {
      name: 'caamer20/Telegram-Drive',
      url: 'https://github.com/caamer20/Telegram-Drive',
    },
    contribution:
      'Added Telegram connection monitoring and auto-reconnect hooks; fixed the PDF streaming port conflict (v1.1.9).',
    collection: 'open-source',
    featured: false,
    year: 2026,
    status: 'paused',
    statusNote: 'Fork with connection and streaming fixes; not actively maintained.',
    audience: 'People who want a desktop drive backed by Telegram.',
    proof: [
      'Two commits hardening the Telegram connection',
      'PDF streaming port conflict fixed',
      'Tauri + Rust + React desktop stack',
    ],
    roadmap: ['Follow upstream for new features', 'Add reconnect backoff tuning if revisited'],
    monetization: 'Upstream open-source project; no local monetization.',
    highlights: [
      'Real fixes on a desktop app, not just a fork',
      'Connection recovery for a flaky API',
      'Unlimited-storage idea taken seriously',
    ],
  },
];

export function classifyProject(project: Project): ProjectClassification {
  if (project.collection) return project.collection;
  if (project.featured) return 'featured';
  if (project.category === 'learning') return 'learning-archive';
  if (project.forkOf && project.contribution && !/^No local commits/i.test(project.contribution)) {
    return 'open-source';
  }
  return 'record';
}

export function isProjectActive(project: Project): boolean {
  return (
    project.status === 'shipped' || project.status === 'maintained' || project.status === 'beta'
  );
}

export type ProjectOwnership = 'owned' | 'fork' | 'collaborative' | 'unlinked';

export function projectOwnership(project: Project): ProjectOwnership {
  if (project.forkOf) return 'fork';
  if (!project.repoUrl) return 'unlinked';
  const owner = project.repoUrl.match(/github\.com\/([^/]+)\//i)?.[1];
  return owner && owner.toLowerCase() !== 'yashmagar01' ? 'collaborative' : 'owned';
}

/** Client-linked records stay hidden until the matching case study is publishable. */
export function isProjectPublished(
  project: Project,
  publicCaseStudySlugs: ReadonlySet<string>
): boolean {
  return !project.clientCaseStudySlug || publicCaseStudySlugs.has(project.clientCaseStudySlug);
}
