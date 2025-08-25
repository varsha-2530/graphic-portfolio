# Graphic Portfolio (React + Vite + Tailwind)

A clean, dynamic portfolio for a graphic designer. Includes category filters, testimonials carousel and a working contact form (EmailJS).
You can easily swap EmailJS with Formspree if you prefer a simple form.

## 1) Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 2) Tailwind is pre-configured
Edit styles in `src/index.css` and `tailwind.config.js`.

## 3) Content
- Edit your projects in `src/data/projects.js` — put your images in `public/images/`.
- Edit testimonials in `src/data/testimonials.js`.
- Update your name, links and text in components as needed (Hero, About, Footer).

## 4) Contact Form (EmailJS)
1. Go to https://www.emailjs.com/ and create a service, template and public key.
2. Create a `.env` file in project root with:
```
VITE_EMAILJS_SERVICE_ID=xxx
VITE_EMAILJS_TEMPLATE_ID=xxx
VITE_EMAILJS_PUBLIC_KEY=xxx
```
3. Restart dev server.

### Formspree option (no JS)
Replace the `<form onSubmit={send}>` with:
```
<form action="https://formspree.io/f/yourFormId" method="POST">
```
and remove the EmailJS code.

## 5) Production build
```bash
npm run build
```

## 6) Deploy (Vercel)
- Create a repo on GitHub and push code.
- Go to https://vercel.com/ → New Project → Import your repo.
- Framework: **Vite**, Build Command: `vite build` (or `npm run build`), Output Directory: `dist`.
- Add environment variables (if using EmailJS): `VITE_EMAILJS_*`.
- Deploy. Your site URL will be ready instantly.
- Add Custom Domain in Vercel → Domains.

## 7) Deploy (Netlify)
- New site from Git → Connect GitHub repo.
- Build: `npm run build` • Publish directory: `dist`.
- Add env vars under Site settings → Build & deploy → Environment.

## 8) Deploy (GitHub Pages)
```bash
npm run build
npx gh-pages -d dist
```
(First, `npm i -D gh-pages` if not installed; we already added it.)

---

### Pro Tips
- Compress images (≤ 300–500 KB) for fast load.
- Use meaningful alt text for images (SEO + accessibility).
- Keep CTA buttons visible (Hire Me / View Work).
- Update Open Graph tags in `index.html` for better sharing previews.
