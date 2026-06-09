# GZ Projects — Deployment Guide

## Run Locally on Mac

### Prerequisites
- Node.js 18+ installed → download at https://nodejs.org
- Git installed → comes with Xcode Command Line Tools (`xcode-select --install`)

### Step 1 — Open Terminal and navigate to the project
```bash
cd ~/Desktop/gz-projects    # or wherever you saved the folder
```

### Step 2 — Install dependencies
```bash
npm install
```
This installs Next.js, React, Tailwind, and all other packages. Takes ~30 seconds.

### Step 3 — Start the development server
```bash
npm run dev
```

### Step 4 — Open in your browser
Go to → http://localhost:3000

The site hot-reloads automatically when you edit any file.

---

## Deploy to Vercel (Free)

### One-time setup

**Step 1 — Create a GitHub account** (if you don't have one)
→ https://github.com

**Step 2 — Push your project to GitHub**
```bash
cd ~/Desktop/gz-projects
git init
git add .
git commit -m "Initial GZ Projects website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gz-projects.git
git push -u origin main
```
(Replace YOUR_USERNAME with your actual GitHub username)

**Step 3 — Create a Vercel account**
→ https://vercel.com → Sign up with GitHub

**Step 4 — Import your project**
1. Click "Add New → Project"
2. Select your `gz-projects` repository
3. Leave all settings as default — Vercel auto-detects Next.js
4. Click **Deploy**

**Step 5 — Your site is live!**
Vercel gives you a free URL like: `gz-projects.vercel.app`

### Every future update is automatic
```bash
git add .
git commit -m "Updated homepage"
git push
```
Vercel detects the push and redeploys in ~30 seconds.

---

## Add a Custom Domain (e.g. gzprojects.com)

1. Buy your domain at Namecheap, GoDaddy, or Google Domains
2. In Vercel → Your Project → Settings → Domains
3. Add your domain and follow the DNS instructions
4. Vercel handles SSL (HTTPS) automatically — free

---

## Connect GoHighLevel Forms

In `components/EstimateForm.tsx`, find this comment:
```typescript
/*
  GOHIGHLEVEL INTEGRATION:
  Replace the timeout below with a fetch() call to your GHL webhook URL.
*/
```

Replace with:
```typescript
await fetch('https://services.leadconnectorhq.com/hooks/YOUR_WEBHOOK_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
})
```

Get your webhook URL from GHL → Settings → Integrations → Webhooks.

---

## File Structure Reference

```
gz-projects/
├── app/                        # All pages (Next.js App Router)
│   ├── layout.tsx              # Root layout (Navbar, Footer, StickyButtons)
│   ├── globals.css             # Global styles + Tailwind
│   ├── page.tsx                # Homepage
│   ├── kitchen-remodeling/
│   │   └── page.tsx
│   ├── bathroom-remodeling/
│   │   └── page.tsx
│   ├── home-additions/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx            # Gallery with Before/After + filters
│   ├── contact/
│   │   └── page.tsx
│   └── audit/
│       └── page.tsx            # Hidden internal audit page
│
├── components/                 # Reusable components
│   ├── Navbar.tsx              # Sticky nav with mobile menu + Services dropdown
│   ├── Footer.tsx              # Full footer
│   ├── StickyButtons.tsx       # Mobile sticky bar + desktop floating CTAs
│   ├── EstimateForm.tsx        # GHL-ready lead form (reused across all pages)
│   ├── CTASection.tsx          # Gold CTA banner (reused across all pages)
│   └── FAQSection.tsx          # Accordion FAQ (reused across service pages)
│
├── public/images/              # Add real project photos here
├── next.config.js              # Image domains (Unsplash allowed)
├── tailwind.config.ts          # Brand colors + custom utilities
└── package.json
```

---

## Customizing the Site

### Change phone number
Search for `(856) 123-4567` across all files and replace with the real number.
Also update `tel:+18561234567` → `tel:+1XXXXXXXXXX`.

### Change email
Search for `info@gzprojects.com` and update.

### Add real project photos
Put images in `public/images/` and update `src` props in the projects arrays.
Or use real Unsplash URLs — the site is already configured to load them.

### Update brand colors
Edit `tailwind.config.ts` → `theme.extend.colors.brand`.

### Add Google Maps
Replace the map placeholder in `app/contact/page.tsx` with an `<iframe>` embed 
from Google Maps → Share → Embed a Map.

### Add real Google Reviews
1. Get a Google Places API key
2. Create `app/api/reviews/route.ts` to fetch from the Places API
3. Update the reviews section in `app/page.tsx` to fetch from `/api/reviews`
