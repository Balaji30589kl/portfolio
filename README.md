# S Balaji Rao · Portfolio

Personal portfolio: [balaji-portfolio-flax.vercel.app](https://balaji-portfolio-flax.vercel.app)

React 19 · Vite · Tailwind CSS · React Router · Framer Motion

## Run locally

```bash
npm install
npm run dev
```

## Editing content

All content lives in two files. Every figure in them comes from the resume or a project's own documentation.

- `src/data/site.js`: profile, signals, experience, skills, credentials, education
- `src/data/projects.js`: case studies (one object per project; each gets a page at `/work/<slug>`)

The resume served by the site is `public/resume.pdf`.

## Contact form

The form uses EmailJS and only renders when these variables are set (otherwise the page shows email and links only):

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Deploy

Vercel. `vercel.json` rewrites routes such as `/work/studynest` to `index.html` so case-study links work on refresh.
