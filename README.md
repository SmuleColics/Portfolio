# John Lenard B. Colico, Portfolio

Personal portfolio site built with React, Vite, Tailwind CSS and React Router. It uses the same layout and theme as the original Lovable draft: a sidebar dashboard with Projects, Skills, Experience & Education, Certifications, Field Work and About & Contact pages, plus a light and dark theme. It is a static site, so it can be hosted on Vercel with no backend.

## Run locally

```
npm install
npm run dev
```

## Update content

All text and links are in `src/data.js`.

- Resume: put the PDF at `public/resume/John-Lenard-Colico-Resume.pdf`.
- Social links and phone number: `socials` and `profile.phone`. A social link set to null is hidden.
- Search: the header search (press / or Ctrl+K) finds pages, projects, certificates, awards, skills, experience, field work photos and contact details. It builds its index from `src/data.js`, so new content is searchable automatically.
- Projects: the first three show under Featured Projects on the Dashboard. Each project opens a details dialog with a Live Demo link.

## Photos

Original photos are in `source-images/`. Run `npm run images` to make the web-sized copies in `src/assets/photos/`.

## Deploy to Vercel

Import the repo in Vercel. The framework preset is detected as Vite (build command `npm run build`, output folder `dist`). `vercel.json` sends every page route to `index.html` so links like `/projects` work on refresh.
