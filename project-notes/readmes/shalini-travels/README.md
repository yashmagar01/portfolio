# Shalini Tours & Travels

Shalini Tours & Travels is a premium cab service platform built as a high-fidelity standalone web application prototype. The system facilitates airport transfers, outstation tours, and local travel booking for customers, combined with driver-assignment operations and live GPS status updates for business administrators.

---

## 🚀 Key Features

- **Domain-Driven Feature Layout**: Independent, modular codebase refactored from templates to follow production standards.
- **Synchronized Fares Store**: Dynamic package updates (4h/40km and 8h/80km packages) managed in the admin dashboard instantly update route selectors and faq grids.
- **SEO Hardened**: Structured HTML Open Graph headers and local meta descriptions.
- **Responsive Dark Mode**: Smooth dark/light modes powered by `next-themes` and HSL custom colors.

---

## 🛠️ Tech Stack

- **UI Framework**: React 19 (TypeScript)
- **Build System**: Vite 7
- **Styling**: Tailwind CSS v4 & custom oklch theme configurations
- **Icons**: Lucide Icons
- **Theme Manager**: `next-themes` and `@radix-ui` primitives

---

## 💻 Local Setup & Development

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18+) and npm installed.

### 2. Installation

Clone the repository and install the dependencies:

```bash
git clone <repository-url>
cd shalini-travels
npm install
```

### 3. Environment Config

Copy the example environment file and configure variables:

```bash
cp .env.example .env
```

### 4. Running the Development Server

Launch the local development environment:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 📦 Building for Production

To create a production-optimized asset bundle:

```bash
npm run build
```

This generates optimized static files inside the `dist/` directory, which can be deployed to static hosting solutions.

### Running Typecheck

Verify compile-time type-safety:

```bash
npm run typecheck
```

---

## 📂 Documentation Guides

For in-depth explanations of architecture, folder mapping, and changes, refer to these references:

- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md): Mapping of features and layout modules.
- [ARCHITECTURE.md](ARCHITECTURE.md): Routing tables and state managers.
- [CHANGELOG.md](CHANGELOG.md): Migration record from generated template code.

---

## 🔐 Security Setup (REQUIRED Before First Deployment)

### Step 1 — Configure Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Copy your **Project URL** and **Anon Key** from Project Settings → API
3. Set them in your `.env` file (copy from `.env.example`):
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Run the full `supabase.sql` script in your Supabase SQL Editor (Database → SQL Editor)

### Step 2 — Seed the Admin Account (CRITICAL)

The `handle_new_user` trigger now assigns **all new sign-ups as `customer`** by default.
You must manually promote the business owner's account to `admin` before allowing any public traffic.

**Run this SQL in your Supabase SQL Editor after the owner creates their account:**

```sql
-- Replace with the actual owner email address
UPDATE public.users
SET role = 'admin'
WHERE email = 'owner@example.com';
```

> ⚠️ **Important**: Do this before sharing the site URL. The first person to sign up will be a regular customer — not an admin.

### Step 3 — Fix the RLS Policy (if migrating from old schema)

If you ran the old `supabase.sql` previously, run this migration to close the GDPR data exposure:

```sql
-- Drop the old open policy
DROP POLICY IF EXISTS "Users profiles are viewable by everyone" ON public.users;

-- Replace with scoped policy
CREATE POLICY "Users can read own profile" ON public.users
  FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Admins can insert user profiles" ON public.users
  FOR INSERT WITH CHECK (public.is_admin());
```

### Mock Mode (Development Only)

For local development **without** a Supabase project, set in `.env`:

```
VITE_ENABLE_MOCK_MODE="true"
```

> Mock mode is **physically impossible in production builds** — the `import.meta.env.DEV` check prevents it. Never set this to `true` in staging or production `.env` files.
