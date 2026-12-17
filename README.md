# Branwalton International School — React Website

React 18 + Vite + React Router. Same layout and CSS as the HTML version.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the build
```

## Push to GitHub
```bash
git init
git add .
git commit -m "Branwalton website - React version"
git branch -M main
git remote add origin https://github.com/<your-account>/branwalton-website.git
git push -u origin main
```

## Deploy on Vercel
1. vercel.com -> **Add New -> Project** -> import the GitHub repo.
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
3. Deploy. Every push to `main` redeploys automatically.
4. Custom domain: Project -> Settings -> Domains -> add `branwaltonschools.com` and update DNS as Vercel shows.

`vercel.json` rewrites all routes to `index.html`, so URLs like `/founder` work on refresh.

## Project structure
```
public/assets/img/        logo + leader photos
src/styles/style.css      main stylesheet (brand colours in :root)
src/data/site.js          phone, email, WhatsApp, navigation menu
src/data/content.js       gallery images + admission FAQs
src/lib/forms.js          form submit handler (set FORM_ENDPOINT to capture leads)
src/components/           Header, Topbar, Footer, Cta, Faq, Testimonials, Gallery, Toast, Layout
src/hooks/                scroll animations/counters, page title & meta
src/pages/                Home, About, Founder, Principal, Team, Programs, OnlineSchool,
                          Facilities, Admissions, Franchise, Branches, GalleryPage, Contact, NotFound
```

## Routes
/ · /about (#vision) · /founder · /principal · /team · /programs · /online-school · /facilities ·
/admissions (#apply) · /franchise · /branches · /gallery · /contact

## Before launch
- Forms: set `FORM_ENDPOINT` in `src/lib/forms.js` (PHP mail handler, Formspree, HubSpot, etc.).
- Replace placeholder testimonials in `src/components/Testimonials.jsx`.
- Add Miyapur & Vanasthalipuram full addresses in `src/pages/Branches.jsx`.
- Add real social links (currently `href="#"`) and the YouTube video link on Home.
- Stock photos load from Unsplash — swap in the school's own photos in `public/assets/img`.
