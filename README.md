# Vistara Apartment Association

A simple website for the apartment association with feedback and payment-proof forms that send submissions to your email.

## Features

- **Feedback form** — Residents submit flat number and message; submissions are sent to your email.
- **Payment proof form** — Residents submit screenshot, flat number, payment type (Maintenance+Corpus or Water Bill), amount, and transaction ID; submissions (including file) are sent to your email.
- **General pages** — Home, About, Committee, Contact.
- **Flats** — G01–G11, 101–111, 201–211, 301–311.

## Email setup (Formspree)

Forms use [Formspree](https://formspree.io) to send submissions to your email (free tier is enough).

1. Go to [https://formspree.io](https://formspree.io) and sign up.
2. Create two forms:
   - One for **Feedback** (e.g. name: "Vistara Feedback").
   - One for **Payment proof** (e.g. name: "Vistara Payment"; enable **File uploads** in Formspree settings for this form).
3. Copy each form’s endpoint, e.g. `https://formspree.io/f/xxxxxxxx`.
4. In this project, replace the placeholders:
   - In **feedback.html**: replace `YOUR_FEEDBACK_FORM_ID` in the form `action` URL with your Feedback form ID (the part after `/f/`).
   - In **payment.html**: replace `YOUR_PAYMENT_FORM_ID` in the form `action` URL with your Payment form ID.

After that, submissions will be delivered to the email you set in Formspree.

## Run locally

Open `index.html` in a browser, or use a simple server:

```bash
npx serve .
```

Then visit `http://localhost:3000` (or the URL shown).

## Deploy to free hosting

### Option 1: Netlify (recommended)

1. Push this folder to a GitHub repository.
2. Go to [https://app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Connect your GitHub repo, set **Build command** to empty and **Publish directory** to `.` (or leave as default if it already uses the repo root).
4. Deploy. Your site will be at `https://your-site-name.netlify.app`.

Or with Netlify CLI:

```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod --dir=.
```

### Option 2: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. In this folder: `vercel`
3. Follow the prompts. Your site will be at a `*.vercel.app` URL.

### Option 3: GitHub Pages

1. Push this repo to GitHub.
2. Repo → **Settings** → **Pages** → Source: **Deploy from a branch**.
3. Branch: `main`, folder: **/ (root)**. Save.
4. Site will be at `https://<username>.github.io/<repo-name>/`.
5. In your HTML, use relative links (e.g. `href="feedback.html"`); they already are.

## Customize

- **Committee** — Edit `committee.html` to add names and designations.
- **Contact** — Edit `contact.html` to add your association email or other contact details.
- **Formspree** — In Formspree you can set reply-to, redirect after submit, and file size limits.

## Tech

- Plain HTML, CSS, and JavaScript.
- No build step. Host anywhere that serves static files.
- Formspree for form-to-email and file uploads.
# vistara
