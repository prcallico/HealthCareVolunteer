# HealthCare Volunteer — healthcarevolunteer.com

**The Non-Profit for Global Health Care**

A modern, fully responsive React + Vite + Tailwind CSS website for HealthCare Volunteer, connecting healthcare volunteers, donors, and nonprofit organizations to underserved communities worldwide.

---

## 📁 Project Structure

```
healthcarevolunteer/
├── public/
│   ├── HCV_Logo.png          ← PLACE YOUR LOGO HERE
│   └── _redirects            ← Netlify routing
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── PageHero.jsx
│   │   ├── ImpactStats.jsx
│   │   ├── OpportunityCard.jsx
│   │   ├── NewsletterForm.jsx
│   │   └── CTASection.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── VolunteerPage.jsx
│   │   ├── OpportunitiesPage.jsx
│   │   ├── DonatePage.jsx
│   │   ├── OrganizationsPage.jsx
│   │   ├── GuatemalaPage.jsx
│   │   ├── ImpactPage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── LoginPage.jsx
│   │   └── DashboardPage.jsx
│   ├── data/
│   │   ├── opportunities.js
│   │   ├── impactStats.js
│   │   └── navigation.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
├── vercel.json
└── package.json
```

---

## 🖼️ Logo Setup

**IMPORTANT:** Copy your `HCV_Logo.png` file into:

```
public/HCV_Logo.png
```

The logo is served from `/HCV_Logo.png` and referenced in:
- `src/components/Header.jsx` — sticky top nav (h-12)
- `src/components/Footer.jsx` — footer brand (h-14)

Both components include a text fallback if the image is not found.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm 8+

### Installation

```bash
# Install dependencies
npm install

# Copy your logo
cp /path/to/HCV_Logo.png public/HCV_Logo.png

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to `dist/` directory.

Preview the production build:
```bash
npm run preview
```

---

## 🌐 Deploy to Netlify

### Option 1 — Drag & Drop
1. Run `npm run build`
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag the `dist/` folder onto the deploy zone

### Option 2 — Netlify CLI
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option 3 — Git Integration
1. Push to GitHub
2. Connect repo in Netlify dashboard
3. Set build command: `npm run build`
4. Set publish directory: `dist`

The `public/_redirects` file handles client-side routing automatically.

---

## ▲ Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo in [vercel.com](https://vercel.com). The `vercel.json` file handles routing.

---

## 🗺️ Pages & Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/#/volunteer` | Volunteer |
| `/#/opportunities` | Opportunities |
| `/#/donate` | Donate |
| `/#/organizations` | Organizations |
| `/#/guatemala` | Guatemala (Bilingual) |
| `/#/impact` | Impact |
| `/#/about` | About |
| `/#/contact` | Contact |
| `/#/login` | Login |
| `/#/dashboard` | Dashboard |

> Uses HashRouter (`/#/`) for maximum Netlify/Vercel/CDN compatibility.

---

## 🎨 Brand Colors

| Name | Hex |
|------|-----|
| Brand Blue | `#4FC3E8` |
| Brand Navy | `#3D3B6D` |
| Brand Teal | `#1BA6A6` |
| Brand Green | `#6BBF59` |
| Brand Gold | `#F4B942` |
| Light BG | `#F7FAFC` |
| Dark Text | `#1F2933` |

---

## 🔧 Backend Integration Points

All backend/API hooks are marked with `// TODO:` comments throughout the codebase:

- `NewsletterForm.jsx` — email marketing API (Mailchimp, ConvertKit, etc.)
- `DonatePage.jsx` — payment gateway (Stripe, PayPal, etc.)
- `ContactPage.jsx` — form submission / CRM routing
- `OpportunitiesPage.jsx` — live database search/filter
- `LoginPage.jsx` — authentication (Auth0, Firebase, Supabase, etc.)
- `DashboardPage.jsx` — role-based auth + data fetching

---

## 🌍 Bilingual Support

The `lang` state is managed in `App.jsx` and passed to all pages. The Guatemala page includes Spanish content examples. To add full Spanish translation:

1. Create `src/data/translations.js` with `en`/`es` key pairs
2. Pass `lang` prop into each component
3. Replace hardcoded strings with `t[lang].key` lookups

---

## 📋 Tech Stack

- **React 19** — UI framework
- **Vite 8** — Build tool
- **Tailwind CSS 3** — Utility-first CSS
- **React Router DOM 7** — Client-side routing
- **@heroicons/react** — SVG icon library
- **Google Fonts** — DM Sans (body) + Outfit (headings)

---

## ✅ Production Checklist

- [ ] Copy `HCV_Logo.png` to `public/`
- [ ] Connect payment gateway in `DonatePage.jsx`
- [ ] Connect email list in `NewsletterForm.jsx`
- [ ] Set up auth in `LoginPage.jsx` + `DashboardPage.jsx`
- [ ] Connect database for live opportunities in `OpportunitiesPage.jsx`
- [ ] Add real photos to story/volunteer sections
- [ ] Configure custom domain in Netlify/Vercel
- [ ] Set up `robots.txt` and sitemap
- [ ] Add Google Analytics or Plausible
- [ ] Submit 501(c)(3) documentation page
