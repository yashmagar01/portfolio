# 🍽️ RestaurantOS — Restaurant Management & POS System

> **Internship Project Presentation Document**
> Built with React (Frontend) + Node.js + SQLite (Backend)

---

## 📋 Table of Contents

1. [Quick Start — How to Run the Project](#-quick-start--how-to-run-the-project)
2. [Admin Panel Access](#-admin-panel-access)
3. [What Is This Project?](#-what-is-this-project)
4. [The Problem We Solved](#-the-problem-we-solved)
5. [What Is a Website Made Of?](#-what-is-a-website-made-of)
6. [Frontend — What the User Sees](#-frontend--what-the-user-sees)
7. [Backend — The Brain Behind the Scenes](#-backend--the-brain-behind-the-scenes)
8. [Database — Where Data Is Stored](#-database--where-data-is-stored)
9. [Authentication — Login & Security](#-authentication--login--security)
10. [Full Tech Stack](#-full-tech-stack)
11. [Project Folder Structure](#-project-folder-structure)
12. [All Pages & Features](#-all-pages--features)
13. [API Endpoints](#-api-endpoints)
14. [Default Data (Seed Data)](#-default-data-seed-data)
15. [Image Uploads](#-image-uploads)
16. [Future Scope](#-future-scope)

---

## ⚡ Quick Start — How to Run the Project

> You need to run **two servers** — one for the backend and one for the frontend.
> Open **two separate terminal windows** (or two VS Code terminals).

### Prerequisites — Install These First

- **Node.js** — Download from [nodejs.org](https://nodejs.org) (choose the LTS version)
- A terminal / command prompt

---

### Step 1 — Start the Backend Server

The backend handles all data: logins, menus, orders, bills.

```bash
# Open Terminal Window 1
cd RESTURANTORDERINGSYSTEM/backend

# Install all required packages (run this only once)
npm install

# Start the backend server
npm run start
```

You should see: `Server running on http://localhost:8080`

> The backend runs on **Port 8080**. Think of it as a kitchen counter that accepts orders from the dining area.

---

### Step 2 — Start the Frontend Server

The frontend is the actual website you see in the browser.

```bash
# Open Terminal Window 2
cd RESTURANTORDERINGSYSTEM/frontend

# Install all required packages (run this only once)
npm install

# Start the frontend development server
npm run dev
```

You should see: `Local: http://localhost:5174/`

Open your browser and visit: **http://localhost:5174**

> Both servers must be running at the same time for the app to work.

---

## 🔑 Admin Panel Access

Once both servers are running, log in with the admin account:

| Field    | Value                       |
| -------- | --------------------------- |
| URL      | http://localhost:5174/login |
| Email    | `admin@sujal.com`           |
| Password | `admin123`                  |
| Role     | ADMIN                       |

After logging in, you'll be taken to the Admin Dashboard at:

**http://localhost:5174/admin**

### Admin Panel Pages

| Page               | URL                 | What It Does                           |
| ------------------ | ------------------- | -------------------------------------- |
| Dashboard          | `/admin`            | Sales charts, revenue, trending items  |
| POS System         | `/admin/pos`        | Take new orders at the counter         |
| Ongoing Orders     | `/admin/orders`     | View & manage live kitchen orders      |
| Manage Products    | `/admin/menu`       | Add / Edit / Delete menu items         |
| Manage Categories  | `/admin/categories` | Food categories (Pizza, Biryani, etc.) |
| Table Management   | `/admin/tables`     | See which tables are free or occupied  |
| Billing            | `/admin/billing`    | Collect payments, generate receipts    |
| Customers          | `/admin/customers`  | View all registered customers          |
| Reports            | `/admin/reports`    | Sales reports and analytics            |
| Settings / Profile | `/admin/settings`   | Restaurant info, your personal profile |

> **Customer Test Account:**
> Email: `rahul@example.com` | Password: `password123`

---

## 🍴 What Is This Project?

**RestaurantOS** is a complete **Restaurant Management System** — a web application that digitalizes how a restaurant operates.

It lets:

- **Customers** browse the menu online, add dishes to a cart, and place orders
- **Staff / Admin** take orders at the counter (POS), manage tables, track kitchen orders, collect payments, and view daily sales reports

Think of it as a digital replacement for:

1. The paper menu and waiter's order slip
2. The cashier's billing machine
3. The kitchen display showing what to cook
4. The manager's daily sales report

All in one web application.

---

## 🧩 The Problem We Solved

### Traditional Restaurant Problems

- Waiters write orders on paper → orders get lost or misread
- Kitchen doesn't know which order came first
- Bills are calculated manually → mistakes happen
- No quick way for the manager to see how many orders came in today
- No way to track which tables are currently occupied

### Our Digital Solution

| Old Way                    | Our System                                      |
| -------------------------- | ----------------------------------------------- |
| Paper order slips          | Digital POS screen                              |
| Verbal kitchen updates     | Live order tracking with color-coded status     |
| Manual bill calculation    | Auto-generated bill with tax                    |
| Guessing table status      | Visual table map (green = free, red = occupied) |
| End-of-day manual counting | Real-time dashboard with charts                 |

---

## 🖥️ What Is a Website Made Of?

Every website has **two main parts**. Here's a simple way to think about it:

```
                RESTAURANT ANALOGY

  FRONTEND (Dining Area)          BACKEND (Kitchen)
  ──────────────────────          ─────────────────
  What the customer sees.         Where food is prepared.
  Buttons, menus, forms,          Handles logic, rules,
  beautiful design.               saves/reads data.

  BROWSER  ←─── HTTP ───→  SERVER  ←───  DATABASE
 (Customer)                (Chef)       (Recipe Book)
```

- **Frontend** = HTML + CSS + JavaScript (React) — runs in your browser
- **Backend** = Node.js + Express — runs on the server (a computer)
- **Database** = SQLite — permanently stores all data

### How a "Place Order" Click Works

```
1. You click "Place Order" on the website (Frontend)
2. Frontend sends the order details to the Backend over the internet
3. Backend checks: Is the user logged in? Are the items valid?
4. Backend saves the order into the Database
5. Backend replies: "Order placed successfully!"
6. Frontend shows a green success notification
```

---

## 🎨 Frontend — What the User Sees

### What Is React?

**React** is a JavaScript **library** created by Facebook in 2013. Instead of rewriting the whole page every time something changes, React only updates the exact part of the page that changed. This makes the app very fast and smooth.

**Why React was chosen:**

- Breaks the page into small reusable pieces called **components** (like LEGO bricks)
- Automatically updates the screen when data changes — no manual page refresh
- Used by Facebook, Instagram, Airbnb, Netflix, WhatsApp Web
- Huge community = lots of help, tutorials, and tools available

### Frontend Technologies Explained

| Technology           | What It Is                         | Why We Used It                                                    |
| -------------------- | ---------------------------------- | ----------------------------------------------------------------- |
| **React 18**         | JavaScript UI library              | Build interactive, component-based pages                          |
| **Vite**             | Build tool & dev server            | Super fast development; instant page refresh when you save a file |
| **React Router DOM** | Navigation library                 | Go between pages (/menu, /admin) without full page reload         |
| **Vanilla CSS**      | Pure CSS with custom variables     | Full creative control, no external framework needed               |
| **Outfit (Font)**    | Google Font                        | Clean, modern typography                                          |
| **Context API**      | React's built-in data sharing tool | Share login state and cart data across all components             |

### What Is Vite?

Vite (rhymes with "beet") is a **build tool**. It takes your React code (which the browser can't directly understand) and converts it into regular HTML, CSS and JavaScript. It also gives you a **live reload** dev server — save a file, and the browser updates in milliseconds.

### What Is React Router?

When you go from `/menu` to `/cart`, normally the browser would download and reload the entire page. React Router **intercepts** that and just swaps the visible component — no reload, feels instant. This pattern is called a **Single Page Application (SPA)**.

### What Is the Context API?

Context is a **shared notebook** that any component in the app can read. We use 3 contexts:

| Context          | What It Holds                                                 |
| ---------------- | ------------------------------------------------------------- |
| **AuthContext**  | Is the user logged in? Who are they? (name, email, role)      |
| **CartContext**  | All items currently in the shopping cart and quantities       |
| **ToastContext** | Pop-up notification messages (success in green, error in red) |

### What Are Custom Hooks?

Hooks are special React functions. We built custom ones to avoid repeating code:

| Hook       | What It Does                                                                        |
| ---------- | ----------------------------------------------------------------------------------- |
| `useFetch` | Fetches data from the backend; automatically gives you `data`, `isLoading`, `error` |
| `useAuth`  | Gives you the current user and `login()` / `logout()` functions                     |
| `useToast` | Shows a pop-up notification anywhere in the app                                     |

### Frontend Folder Structure

```
frontend/src/
├── api/               All HTTP calls to the backend
│   ├── auth.js        login(), register()
│   ├── menu.js        getMenu(), createMenuItem()...
│   ├── orders.js      placeOrder(), updateOrderStatus()...
│   ├── bills.js       generateBill()...
│   └── stats.js       getDashboardStats()...
│
├── components/        Reusable UI building blocks
│   ├── common/        Modal, Badge, LoadingSpinner, ConfirmDialog, Toast
│   └── layout/        Navbar, Footer, AdminSidebar
│
├── context/           Global shared state
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   └── ToastContext.jsx
│
├── hooks/             Custom React hooks
│   ├── useFetch.js
│   ├── useAuth.js
│   └── useToast.js
│
├── pages/
│   ├── public/        Home, Menu, Cart, Checkout, Login, Register, OrderStatus
│   └── admin/         Dashboard, POS, Orders, Menu Mgmt, Categories, Tables,
│                      Billing, Customers, Reports, Settings
│
├── styles/            CSS design system
│   ├── tokens.css     Colors, fonts, spacing (CSS variables)
│   ├── global.css     Base styles and auth page styles
│   ├── components.css Buttons, cards, tables, forms, badges
│   ├── admin.css      Sidebar, topbar, admin layout
│   └── pos.css        POS-specific grid layout
│
└── utils/             Helper functions
    ├── formatCurrency.js    Format numbers as ₹199
    └── formatDate.js        Format timestamps
```

---

## ⚙️ Backend — The Brain Behind the Scenes

### What Is Node.js?

**Node.js** lets you run JavaScript **outside** the browser — on a server. Before Node.js, you needed PHP, Java or Python to write server code. Node.js means we use one language (JavaScript) for both frontend and backend.

### What Is Express?

**Express.js** is a framework built on top of Node.js. It gives you easy ways to:

- Create **API routes** (URLs the frontend can call)
- Handle different types of requests: GET, POST, PUT, DELETE
- Add **middleware** (code that runs before each request is processed)

Express is the most popular Node.js framework — used by companies like IBM, Accenture, and thousands of startups.

### Backend Packages Explained

| Package               | What It Does                                                             |
| --------------------- | ------------------------------------------------------------------------ |
| **express**           | Creates the web server and API routes                                    |
| **better-sqlite3**    | Lets Node.js read/write from the SQLite database file                    |
| **bcryptjs**          | Hashes (scrambles) passwords before storing — so no plain text passwords |
| **jsonwebtoken**      | Creates and verifies JWT tokens for login sessions                       |
| **multer**            | Handles file/image uploads from the browser                              |
| **cors**              | Allows the frontend (port 5174) to talk to backend (port 8080)           |
| **express-validator** | Checks that input data is valid (e.g., email format, required fields)    |

### What Is CORS and Why Do We Need It?

**CORS** = Cross-Origin Resource Sharing.

By default, browsers **block** requests from one address to another (e.g., `localhost:5174` calling `localhost:8080`). This is a browser security feature. Adding `cors()` middleware to Express tells the browser: "This server allows requests from the frontend." Without it, no API calls would work.

### What Is Middleware?

Middleware is code that runs **in between** receiving a request and sending a response. Think of it as airport security checkpoints:

```
Request → [CORS] → [JSON Parser] → [Auth Check] → [Route Handler] → Response
```

Our middleware:

- `auth.js` — Verifies the JWT token on every protected route
- `upload.js` — Validates and saves uploaded image files

---

## 🗄️ Database — Where Data Is Stored

### What Is a Database?

A database is an organized collection of data — like a set of spreadsheets but much more powerful. You can search, filter, sort, and combine data from multiple tables instantly.

### What Is SQLite?

**SQLite** is a lightweight database that stores everything in **one single file** — `restaurant.db`. Unlike bigger databases like MySQL or PostgreSQL, SQLite needs **no separate installation** or server process. The database starts automatically when the backend starts.

Perfect for local restaurant kiosks and projects that don't need thousands of simultaneous users.

### Database Tables

| Table           | What It Stores                                             |
| --------------- | ---------------------------------------------------------- |
| **users**       | Name, email, hashed password, role (ADMIN or CUSTOMER)     |
| **categories**  | Food categories: Pizza, Burger, Biryani, Beverages, etc.   |
| **menu_items**  | Every dish: name, price, image, category, veg/non-veg flag |
| **tables**      | Restaurant tables: table number, seats, status             |
| **orders**      | Each order: which table, total amount, order type, status  |
| **order_items** | The individual dishes inside each order and quantities     |
| **bills**       | Final generated bills with payment details                 |
| **settings**    | Restaurant name, phone, tax rate, currency settings        |

### How Tables Relate to Each Other

```
categories  ──< menu_items      (1 category → many items)
tables      ──< orders          (1 table → many orders over time)
orders      ──< order_items     (1 order → many dish rows)
menu_items  ──< order_items     (1 dish → many order rows)
orders      ──── bills          (1 order → 1 bill)
users       ──< orders          (1 user → many orders)
```

### What Is SQL?

SQL is the language used to communicate with databases:

```sql
-- Get all available dishes
SELECT * FROM menu_items WHERE is_available = 1;

-- Count today's orders
SELECT COUNT(*) FROM orders WHERE DATE(created_at) = DATE('now');

-- Find all unpaid bills
SELECT * FROM orders WHERE payment_status = 'UNPAID';
```

### Auto-Seeding (No Manual Setup Needed)

When the backend starts, a **seed script** automatically:

1. Creates all database tables (if they don't exist)
2. Inserts a default admin user
3. Inserts 6 sample menu items
4. Creates 4 sample restaurant tables

You never need to set up the database manually.

---

## 🔐 Authentication — Login & Security

**Authentication** answers: _"Who are you, and are you allowed to be here?"_

### Step-by-Step Login Flow

```
User types email + password → clicks "Sign In"
    ↓
Frontend sends: POST /api/auth/login { email, password }
    ↓
Backend finds the user in the database by email
    ↓
bcryptjs compares the typed password with the stored hash
    ↓
If they match → JWT token is generated (valid 24 hours)
    ↓
Token is sent back to the frontend
    ↓
Frontend stores token in localStorage (browser storage)
    ↓
Every future request includes: Authorization: Bearer <token>
    ↓
Backend verifies the token on every protected route
```

### Why Not Store Plain Passwords?

**Never store passwords as plain text.** If a hacker ever gets into the database, they'd see all passwords.

**Hashing** is a one-way scrambling process:

```
Plain text: "admin123"
              ↓  bcryptjs
Hash:  "$2a$10$rSaCNcMMADVcHkGiT9iaP.HlB.QHDX..."
```

The hash cannot be reversed. When the user logs in, their typed password is hashed again and **compared** with the stored hash.

### What Is a JWT (JSON Web Token)?

A JWT is a **digital ID badge** — a long encoded string that proves who you are without needing to look up the database every time.

```
Structure:  HEADER.PAYLOAD.SIGNATURE

Header:    { "alg": "HS256", "typ": "JWT" }
Payload:   { "id": 1, "name": "Admin", "email": "admin@sujal.com", "role": "ADMIN" }
Signature: (generated using a secret key — cannot be faked)
```

The token expires after **24 hours**. After that, the user must log in again.

### Role-Based Access Control

| Role         | What They Can Access                                             |
| ------------ | ---------------------------------------------------------------- |
| **ADMIN**    | Everything — admin panel, POS, billing, settings, all API routes |
| **CUSTOMER** | Public pages — browse menu, cart, checkout, track own orders     |

If someone tries to visit `/admin` without being logged in (or with a customer account), they are immediately sent back to the login page.

---

## 🛠️ Full Tech Stack

### Frontend

```
React 18           JavaScript UI library (components, state, hooks)
Vite               Build tool and development server
React Router DOM   Client-side routing (no full page reloads)
Vanilla CSS        Hand-crafted design system with CSS variables
Outfit Font        Google Font for premium typography
Context API        Global state management (auth, cart, toasts)
```

### Backend

```
Node.js            JavaScript runtime on the server
Express.js         Web framework — routes, middleware, HTTP handling
better-sqlite3     SQLite database driver
bcryptjs           Secure password hashing
jsonwebtoken       JWT creation and verification
multer             Image/file upload middleware
cors               Allows cross-origin requests from the frontend
express-validator  Input validation and sanitization
```

### Database

```
SQLite 3           File-based relational database
                   Stored at: backend/restaurant.db
                   No separate server installation needed
```

### Development Tools

```
npm                Node Package Manager — installs dependencies
Git                Version control
VS Code            Recommended code editor
```

---

## 📁 Project Folder Structure

```
RESTURANTORDERINGSYSTEM/
│
├── 📁 backend/
│   ├── server.js              Entry point — starts Express server on port 8080
│   ├── restaurant.db          SQLite database file (all data lives here)
│   ├── db.json                Sample/reference data
│   │
│   ├── 📁 database/
│   │   ├── db.js              Opens and configures the SQLite connection
│   │   └── seed.js            Creates tables + inserts sample data on startup
│   │
│   ├── 📁 routes/             API endpoints (URLs the frontend calls)
│   │   ├── auth.js            POST /login, POST /register, GET /me
│   │   ├── menu.js            CRUD for menu items
│   │   ├── categories.js      CRUD for categories
│   │   ├── orders.js          Place orders, update status
│   │   ├── tables.js          Table management
│   │   ├── bills.js           Bill generation
│   │   ├── stats.js           Dashboard statistics
│   │   └── settings.js        Restaurant settings
│   │
│   ├── 📁 middleware/
│   │   ├── auth.js            JWT verification (requireAuth, requireAdmin)
│   │   └── upload.js          Multer config for image uploads
│   │
│   ├── 📁 uploads/            Uploaded food photos stored here
│   └── package.json           Backend dependencies
│
├── 📁 frontend/
│   ├── index.html             The single HTML file React injects into
│   │
│   └── 📁 src/
│       ├── main.jsx           Entry point — mounts React app to the DOM
│       ├── App.jsx            Root with all route definitions
│       │
│       ├── 📁 api/            Functions that call backend endpoints
│       ├── 📁 components/     Reusable UI pieces (Modal, Badge, Spinner...)
│       ├── 📁 context/        Global state (Auth, Cart, Toast)
│       ├── 📁 hooks/          Custom hooks (useFetch, useAuth, useToast)
│       ├── 📁 pages/
│       │   ├── public/        Home, Menu, Cart, Login, Register, OrderStatus
│       │   └── admin/         Dashboard, POS, Orders, MenuMgmt, Settings...
│       ├── 📁 styles/         CSS design system files
│       └── 📁 utils/          Helper functions (currency, date formatting)
│
├── 📁 Design/                 Reference UI design images used during development
└── README.md                  This documentation file
```

---

## 📄 All Pages & Features

### Public Pages — Anyone Can Access

| Page             | URL           | Key Features                                               |
| ---------------- | ------------- | ---------------------------------------------------------- |
| **Home**         | `/`           | Hero banner, featured categories, quick order button       |
| **Menu**         | `/menu`       | Browse all dishes, filter by category, search by name      |
| **Cart**         | `/cart`       | View items, change quantities, see subtotal                |
| **Checkout**     | `/checkout`   | Enter your name, select a table, confirm order             |
| **Order Status** | `/orders/:id` | Live tracking: Pending → Preparing → Ready → Served        |
| **Login**        | `/login`      | Sign in form with email/password + Google/Facebook buttons |
| **Register**     | `/register`   | Create a new customer account with name/email/password     |

### Admin Pages — ADMIN Role Only

| Page                   | URL                 | Key Features                                                                                |
| ---------------------- | ------------------- | ------------------------------------------------------------------------------------------- |
| **Dashboard**          | `/admin`            | Line chart (daily revenue), donut chart (income vs target), trending dishes, top employees  |
| **POS System**         | `/admin/pos`        | Browse full menu, add items to cart, assign table, collect payment at counter               |
| **Ongoing Orders**     | `/admin/orders`     | Order cards grid (All / Dine In / To Go / Delivery), Pay button, order detail panel         |
| **Manage Products**    | `/admin/menu`       | Table of all dishes with teal header, toggle availability switch, edit/delete per row       |
| **Manage Categories**  | `/admin/categories` | List all categories, add/edit/delete with modal form                                        |
| **Table Management**   | `/admin/tables`     | Visual grid — green card = available, red = occupied, click to assign                       |
| **Billing**            | `/admin/billing`    | Pending vs Paid bills tabs, Pay button, printable receipt                                   |
| **Customers**          | `/admin/customers`  | Customer list with search, visit count, total spend                                         |
| **Reports**            | `/admin/reports`    | Date-range sales report                                                                     |
| **Settings / Profile** | `/admin/settings`   | Profile sidebar: personal info form, login & password, restaurant settings (name, tax rate) |

---

## 🔌 API Endpoints

The frontend uses these backend URLs to get and send data:

### Authentication

```
POST  /api/auth/register      Create a new account
POST  /api/auth/login         Login — returns JWT token
GET   /api/auth/me            Get current user info (requires token)
```

### Menu

```
GET    /api/menu                  Get all menu items
POST   /api/menu                  Add a new item (Admin only, supports image upload)
PUT    /api/menu/:id              Update item details (Admin only)
DELETE /api/menu/:id              Delete item (Admin only)
PATCH  /api/menu/:id/toggle       Toggle available/unavailable (Admin only)
```

### Categories

```
GET    /api/categories         Get all categories
POST   /api/categories         Add category (Admin only)
PUT    /api/categories/:id     Edit category (Admin only)
DELETE /api/categories/:id     Delete category (Admin only)
```

### Orders

```
GET    /api/orders              Get all orders (can filter by status)
POST   /api/orders              Place a new order
PUT    /api/orders/:id/status   Update order status (Admin only)
```

### Tables

```
GET    /api/tables              Get all tables
POST   /api/tables              Add a table (Admin only)
PUT    /api/tables/:id          Update table status/details (Admin only)
DELETE /api/tables/:id          Delete table (Admin only)
```

### Bills

```
POST  /api/bills/:orderId      Generate bill for a served order
GET   /api/bills/:id           Get bill details
```

### Statistics (Dashboard)

```
GET   /api/stats/overview      Total orders, revenue, pending count
GET   /api/stats/revenue       Revenue data for charts (grouped by day)
```

### Settings

```
GET   /api/settings            Get restaurant settings
PUT   /api/settings            Update settings (Admin only)
```

---

## 📦 Default Data (Seed Data)

The backend auto-creates this data on first startup — no manual database setup needed.

### Admin Account

| Field    | Value             |
| -------- | ----------------- |
| Name     | Admin             |
| Email    | `admin@sujal.com` |
| Password | `admin123`        |
| Role     | ADMIN             |

### Sample Menu Items

| Dish              | Category  | Price |
| ----------------- | --------- | ----- |
| Margherita Pizza  | Pizza     | ₹199  |
| Veg Burger        | Burger    | ₹149  |
| White Sauce Pasta | Pasta     | ₹179  |
| French Fries      | Sides     | ₹99   |
| Cold Coffee       | Beverages | ₹79   |
| Veg Biryani       | Biryani   | ₹249  |

### Sample Restaurant Tables

| Table No. | Seats | Status    |
| --------- | ----- | --------- |
| Table 1   | 2     | Available |
| Table 2   | 4     | Occupied  |
| Table 3   | 4     | Available |
| Table 4   | 6     | Available |

---

## 🖼️ Image Uploads

Admins can attach photos when adding or editing menu items.

### How Image Upload Works

```
1. Admin opens "Add Product" form and selects a photo
2. Frontend sends it as multipart/form-data (form with file) to:
   POST /api/menu
3. Multer middleware on the backend intercepts the file
4. Validates: must be JPG, PNG, or WEBP — max 2 MB
5. Saves file to: backend/uploads/menuitem-1234567890-random.jpg
6. Filename is stored in the database (menu_items.image column)
7. Backend serves images at: http://localhost:8080/uploads/<filename>
8. Frontend displays: <img src="http://localhost:8080/uploads/...">
```

### Upload Rules

- **Allowed formats:** JPG, PNG, WEBP
- **Maximum size:** 2 MB
- **Storage location:** `backend/uploads/`

---

## 🔮 Future Scope

This project is a production-ready foundation. Here are features that can be added next:

### Technical Upgrades

| Feature                   | Technology             | Benefit                                     |
| ------------------------- | ---------------------- | ------------------------------------------- |
| Real-time kitchen display | Socket.io (WebSockets) | Orders appear instantly without refresh     |
| Thermal receipt printing  | node-thermal-printer   | Physical receipt from POS                   |
| QR code on tables         | qrcode library         | Customers scan to see menu on phone         |
| Environment variables     | dotenv                 | Move secrets (JWT key, DB path) out of code |
| Production database       | PostgreSQL / MySQL     | Handle thousands of simultaneous users      |
| Deployment                | Docker + VPS           | Host the app on a real server               |

### Business Features

- **Inventory Management** — Track ingredients, auto-alert when stock is low
- **Multi-Branch** — Manage multiple restaurant locations from one dashboard
- **Staff Accounts** — Waiter accounts with shift tracking and performance reports
- **Loyalty Program** — Reward repeat customers with points they can redeem
- **Zomato/Swiggy Integration** — Accept delivery platform orders directly
- **Advance Reservations** — Let customers book tables online with date/time
- **WhatsApp Notifications** — Auto-send order updates to customer's phone via Twilio

### Platform Expansion

- **Tablet App** — Convert to React Native for Android/iOS waiter tablets
- **Progressive Web App (PWA)** — Make the website installable on phones, works offline
- **Customer-Facing Kiosk** — Self-order touchscreen at the restaurant entrance

### Smart / AI Features

- **Dish Recommendations** — Suggest popular items based on order history
- **Sales Forecasting** — Predict busy vs slow days from historical data
- **Voice Ordering** — Speak the order instead of clicking

---

## 📝 Project Summary Card

| Item                 | Detail                                       |
| -------------------- | -------------------------------------------- |
| **Project Type**     | Full-Stack Web Application                   |
| **Purpose**          | Restaurant Management + Point of Sale System |
| **Frontend**         | React 18 + Vite + Vanilla CSS                |
| **Backend**          | Node.js + Express.js                         |
| **Database**         | SQLite via better-sqlite3                    |
| **Auth System**      | JWT Tokens + bcrypt Password Hashing         |
| **Frontend Port**    | 5174 (http://localhost:5174)                 |
| **Backend Port**     | 8080 (http://localhost:8080)                 |
| **Admin Login**      | admin@sujal.com / admin123                   |
| **Total Pages**      | 17 pages (7 public + 10 admin)               |
| **API Route Groups** | 8 groups, ~30 endpoints total                |
| **Database Tables**  | 8 tables with relationships                  |

---

_Built with ❤️ as an internship project — demonstrating end-to-end full-stack web development,
from database schema design to a pixel-perfect modern UI inspired by professional design mockups._
