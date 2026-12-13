export type FreelancePermission = 'public' | 'pending';

/** Written owner approval must be recorded before a record can be rendered. */
export interface PublicationConsent {
  confirmedAt: string;
  evidence: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  anonymised: boolean;
  industry: string;
  year: number;
  status: 'live' | 'in-progress';
  permission: FreelancePermission;
  consent?: PublicationConsent;
  permissionNote: string;
  summary: string;
  problem: string;
  solution: string;
  work: string[];
  tech: string[];
  outcomes: string[];
  screenshots: string[];
  liveUrl?: string;
  repoUrl?: string;
}

/**
 * Internal client-case-study records. Only records with both `permission:
 * 'public'` and a written `consent` entry may be rendered; everything else is
 * withheld from the site until the owner approves it in writing.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'shalini-travels',
    client: 'Shalini Tours & Travels',
    anonymised: false,
    industry: 'Travel & local transport',
    year: 2026,
    status: 'live',
    permission: 'pending',
    permissionNote:
      'Previously listed as public; no written owner confirmation is stored in the repository, so it is withheld until that confirmation is recorded.',
    summary:
      'A cab booking platform with live fares, driver assignment and separate customer and admin accounts.',
    problem:
      'A small cab business ran on phone calls and WhatsApp messages. Bookings got lost, fare changes were hard to synchronise, and customers had no status to check.',
    solution:
      'A React 19 app backed by Supabase auth, Postgres and row-level security, with customer and admin roles in the same product. Zustand handles booking state, and structured data plus a generated sitemap cover search.',
    work: [
      'Customer booking and ride-status flow',
      'Admin surface for drivers, fares and booking status',
      'Supabase authentication with role-split row-level security',
      'SEO structured data and a generated sitemap',
      'Documented architecture, changelog and project structure',
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'Zustand'],
    outcomes: [
      'Live client site with Supabase-backed bookings',
      'Customer and admin roles enforced with row-level security',
      'Fares and driver status synchronised through one backend',
    ],
    screenshots: [],
    liveUrl: 'https://shalini-travels.vercel.app',
    repoUrl: 'https://github.com/yashmagar01/shalini-travels',
  },
  {
    slug: 'anicafe',
    client: 'Independent cafe in Pune',
    anonymised: true,
    industry: 'Food & beverage',
    year: 2026,
    status: 'live',
    permission: 'pending',
    permissionNote:
      'Anonymised, but the client has not provided written permission for the live URL, repository or project details.',
    summary:
      'An offline-first cafe billing PWA with Marathi UI, table management, inventory and weekly reports.',
    problem:
      'The cafe tracked orders on paper and reconciled cash at the end of the day. Mistakes were common, and there was no quick answer to which items were selling.',
    solution:
      'A mobile-first PWA for a real cafe counter: billing, tables, inventory, staff and reports. Prisma runs over SQLite locally and Supabase Postgres in production, with a separate realtime service for live order updates.',
    work: [
      'One-handed billing flow designed for a phone behind the counter',
      'Table, inventory and staff management',
      'Marathi interface throughout, with dark mode',
      'Offline-first PWA that installs without an app store',
      'Daily and weekly sales reporting',
    ],
    tech: ['Next.js', 'Prisma', 'Supabase', 'Tailwind CSS', 'PWA'],
    outcomes: [
      'Live PWA with a Marathi counter interface',
      'Offline-tolerant billing with a split deployment',
      'Daily and weekly reports replace manual counting',
    ],
    screenshots: [],
    liveUrl: 'https://anicafe-hazel.vercel.app',
    repoUrl: 'https://github.com/yashmagar01/Anicafe',
  },
  {
    slug: 'annapurnanand',
    client: 'Annapurnanand — Dr. Mohini’s Ayurvedic Moringa line',
    anonymised: false,
    industry: 'Ayurveda & wellness retail',
    year: 2026,
    status: 'in-progress',
    permission: 'pending',
    permissionNote:
      'Public linking was still an open question in Phase 1; no written owner confirmation is stored, so the record is withheld.',
    summary:
      'A premium brand system and storefront for an Ayurvedic Moringa range, with an admin dashboard for products, orders and inventory.',
    problem:
      'A small Ayurvedic brand needed to look credible online without looking like a generic template. Product data and brand story were scattered across documents.',
    solution:
      'A Next.js App Router site with a custom CSS design system built around Playfair Display and Inter. Eight storefront pages and an admin dashboard are built; product data still lives in structured JSON while the commerce backend is pending.',
    work: [
      'Brand direction and a custom design system',
      'Home, shop, product detail, brand story, blog, contact and FAQ pages',
      'Admin dashboard for products, orders and inventory',
      'FSSAI-aligned trust messaging',
      'Godavari Riverbelt story treatment and SVG animation',
    ],
    tech: ['Next.js', 'TypeScript', 'CSS', 'Vercel'],
    outcomes: [
      'Eight core pages plus a working admin dashboard',
      'Brand system rather than a template',
      'Commerce backend still pending — storefront not transacting yet',
    ],
    screenshots: [],
    liveUrl: 'https://annapurnanand.vercel.app',
    repoUrl: 'https://github.com/yashmagar01/annapurnanand',
  },
];

/** A record is publishable only after both the flag and written consent exist. */
export function isCaseStudyPublic(study: CaseStudy): boolean {
  return (
    study.permission === 'public' &&
    Boolean(study.consent?.confirmedAt.trim()) &&
    Boolean(study.consent?.evidence.trim())
  );
}

export const publicCaseStudies = caseStudies.filter(isCaseStudyPublic);
