# Your Portfolio

A React + Vite portfolio with Framer Motion animations, particle background,
3D tilt cards, and a glassmorphism / gradient design.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to Vercel, Netlify, or GitHub Pages.

## Add your photo

1. Add your photo file to the `public/` folder and name it **`profile.jpg`**
   (so the path is `public/profile.jpg`).
2. That's it — the hero automatically loads it. If the file is missing, a
   placeholder avatar shows instead so nothing breaks.
3. Prefer a square-ish, well-lit headshot. Any image format works — just
   update the filename in `src/components/Hero.jsx` (search for `profile.jpg`)
   if you use `.png` instead.

## Add your certificate images

1. Create a folder: `public/certificates/`
2. Drop your certificate images/screenshots in there, e.g.
   `public/certificates/mongodb-university.png`
3. Open `src/components/Certificates.jsx` and for each entry, set:
   ```js
   image: '/certificates/mongodb-university.png',
   ```
   Entries with `image: null` fall back to a plain icon, so you can update
   them one at a time.

## What to customize

- **`src/components/Hero.jsx`** — your name, tagline, social links, typed code snippet, photo
- **`src/components/About.jsx`** — your bio and stats
- **`src/components/Experience.jsx`** — replace the `timeline` array with your real education/work history
- **`src/components/Projects.jsx`** — replace the placeholder `projects` array with your real projects (title, description, tags, demo/code links)
- **`src/components/Skills.jsx`** — edit the `skillGroups` array; icons come from `react-icons/si` (real brand logos) — browse more at https://react-icons.github.io/react-icons/icons/si/
- **`src/components/Certificates.jsx`** — replace the placeholder `certificates` array with your real ones (title, issuer, date, link, image)
- **`src/components/Testimonials.jsx`** — replace placeholder quotes with real feedback from mentors, clients, or teammates
- **`src/components/Contact.jsx`** — your email and social links
- **`index.html`** — page title and meta description
- **`src/index.css`** — color tokens are all at the top under `:root` if you want to retheme

## Animation notes

- **`ParticlesBackground.jsx`** — canvas particle field with mouse repulsion and connecting lines. Adjust `COUNT` and `LINK_DIST` inside the file to make it denser/sparser.
- **`TiltCard.jsx`** — reusable 3D tilt-on-hover wrapper used by Projects, Skills, Certificates, and Testimonials cards.
- Hero photo has a rotating gradient ring + floating animation.
- Hero content parallaxes/fades slightly as you scroll past it.
- All animation respects `prefers-reduced-motion` for accessibility.

## Stack

- React 18 + Vite
- Framer Motion (animations)
- lucide-react (icons)
- react-icons (brand/skill logos)
- Plain CSS with custom properties (no Tailwind config needed)
