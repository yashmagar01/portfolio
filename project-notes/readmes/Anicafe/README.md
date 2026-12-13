<div align="center">
  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Food/Hot%20Beverage.png" alt="Coffee" width="80" />
  <h1>AniCafe ☕</h1>
  <p><strong>Ekdum Kadak Billing & Inventory PWA!</strong></p>

  <img src="https://img.shields.io/badge/Next.js-Black?style=for-the-badge&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" />
</div>

<br/>

Namaskar mandali! 🙏

**Aniket's Cafe** madhe tumcha swagat ahe! He ek ekdum bhari, mobile-first PWA ahe je tumcha cafe cha sagla tension dur karel. Orders ghene, tables manage karne, aani bills track karne ata ekdum sops ahe — sagla tumchya phone varun!

Tension nako gheu, UI ekdum zakkas ahe (glassmorphism, smooth animations) aani Marathi support pan ahe! 🚩

## 🚀 He Kay Ahe? (Features)

- **📱 Khishatun Cafe Chalva:** Desktop chi garaj nahi. App phone var install kara aani shuru vha.
- **⚡ Minitat Nahi, Sekandat Bill:** Paperwork la tata bye-bye! Items add kara, order confirm kara, aani payment ghya.
- **📊 Kay Changla Chalalay Te Paha:** Weekly aani monthly reports — bestsellers, busy days, aani revenue.
- **🌙 Kadak UI:** Dark mode, glass cards, aani micro-animations je baghun customer pan khush hoil!
- **🗣️ Bhasha:** English aani aple Marathi (अनिकेतचं कॅफे) dono available ahet!

---

## 📸 App in Action (Screenshots)

_The images below are placeholders. To show your actual app, take screenshots of each screen and replace the placeholder links with your real images!_

<div align="center">
  <table>
    <tr>
      <td align="center"><b>Splash & Onboarding</b><br><img src="./public/screenshots/splash.jpeg" alt="Splash" width="200" /></td>
      <td align="center"><b>Setup Wizard</b><br><img src="./public/screenshots/setup.jpeg" alt="Setup" width="200" /></td>
      <td align="center"><b>Login</b><br><img src="./public/screenshots/login.jpeg" alt="Login" width="200" /></td>
    </tr>
    <tr>
      <td align="center"><b>Home</b><br><img src="./public/screenshots/home.jpeg" alt="Home" width="200" /></td>
      <td align="center"><b>Tables</b><br><img src="./public/screenshots/tables.jpeg" alt="Tables" width="200" /></td>
      <td align="center"><b>Menu</b><br><img src="./public/screenshots/menu.jpeg" alt="Menu" width="200" /></td>
    </tr>
    <tr>
      <td align="center"><b>Order</b><br><img src="./public/screenshots/order.jpeg" alt="Order" width="200" /></td>
      <td align="center"><b>Cart</b><br><img src="./public/screenshots/cart.jpeg" alt="Cart" width="200" /></td>
      <td align="center"><b>Billing</b><br><img src="./public/screenshots/billing.jpeg" alt="Billing" width="200" /></td>
    </tr>
    <tr>
      <td align="center"><b>Payment Success</b><br><img src="./public/screenshots/success.jpeg" alt="Success" width="200" /></td>
      <td align="center"><b>Reports</b><br><img src="./public/screenshots/reports.jpeg" alt="Reports" width="200" /></td>
      <td align="center"><b>Staff</b><br><img src="https://placehold.co/200x400?text=Staff+Screen" alt="Staff" width="200" /></td>
    </tr>
    <tr>
      <td align="center"><b>Profile</b><br><img src="./public/screenshots/profile.jpeg" alt="Profile" width="200" /></td>
      <td align="center"><b>Settings</b><br><img src="https://placehold.co/200x400?text=Settings+Screen" alt="Settings" width="200" /></td>
      <td align="center"><b>Dark Mode Showcase</b><br><img src="https://placehold.co/200x400?text=Dark+Mode" alt="Dark Mode" width="200" /></td>
    </tr>
  </table>
</div>

---

## 🛠️ Setup (Aniket sathi example)

Chala tar mag, setup suru karuya! Samja Aniket la tya chya PC var he app run karaycha ahe. Kasa karnar? Ekdum simple ahe bhau!

### Step 1: Code Ghevun Ya (Clone)

Pahile tar code tumchya machine var aana:

```bash
git clone https://github.com/your-username/anicafe.git
cd anicafe
```

### Step 2: Sagla Saman Install Kara (Dependencies)

Apan Bun use kartoy karan te ekdum fast ahe:

```bash
bun install
```

### Step 3: Database Banvuya (Prisma)

Ata aplayla database ready karaycha ahe. `.env` file madhe local database path set kara (e.g. `DATABASE_URL="file:./dev.db"`) aani he commands run kara:

```bash
bun run db:push
bun run db:generate
```

### Step 4: Demo Data Takuya (Seed)

Empty app baghayla maza nahi yenar, mhanun apan Aniket cha demo data takuya (Tables, Menu items, aani Owner PIN):

```bash
bun run scripts/seed.ts
```

_(Hint: Owner cha PIN `1234` ahe aani phone number `9999900000` ahe)_

### Step 5: App Chalu Kara! (Run)

Sagla zala! Ata fkt server start kara:

```bash
bunx next dev -p 3000
```

Bas! Ata browser madhe `http://localhost:3000` open kara.

## 🌐 Split Deployment

If the frontend is deployed on Vercel and the API/backend is deployed somewhere else, set `NEXT_PUBLIC_API_BASE_URL` in the Vercel frontend project to that backend origin, for example `https://your-backend.example.com`.

If realtime is hosted separately, set `NEXT_PUBLIC_REALTIME_URL` to the realtime host so the socket client connects to the right host.

On the backend deployment, set `DATABASE_URL`, `SESSION_SECRET`, and `FRONTEND_ORIGIN` (the Vercel site origin) so the browser can authenticate cross-origin requests.

---

## 👨‍🍳 Kasa Vapraycha?

1. App open zalyavar **Owner** select kara.
2. Phone number `9999900000` aani PIN `1234` taka.
3. Login kelya var **Live Tables** var click kara.
4. "Table 1" var click karun ek **Filter Coffee** chi order taka! ☕

Ekdum soppa ahe na? Mag vhat chi kay baghtay, chalu kara tumcha cafe! 🎉
