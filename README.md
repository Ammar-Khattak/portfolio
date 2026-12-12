# Muhammad Ammar Ahmed — Portfolio

Personal portfolio for a Senior Full Stack .NET & Angular engineer.
Built with **Angular 17** (standalone components, Signals), **TypeScript** and **SCSS**.
Live: https://ammar-khattak.vercel.app/

## Features

* Dark / light theme with `localStorage` persistence
* Filterable skills matrix and project cards, with a detail modal per project
* Work-experience and education timeline
* Animated cartoon of me beside the hero photo (`dev-mascot.component.ts`: inline SVG + CSS, no assets; respects `prefers-reduced-motion`)
* Resume PDF download (`src/assets/Muhammad-Ammar-Ahmed-Resume.pdf`; replace the file to update it)
* Contact form posting to [Formspree](https://formspree.io) (see *Configuration*)
* SEO: Open Graph + Twitter Card tags, canonical URL, JSON-LD `Person` schema

## Project structure

```text
src/
├── index.html                 # Root HTML, SEO / social meta tags
├── main.ts                    # Standalone bootstrap
├── styles.scss                # Design tokens & global styles
├── assets/
│   ├── avatar.webp            # Hero portrait
│   └── og-image.jpg           # 1200x630 social-share image
└── app/
    ├── app.component.ts       # Root layout
    ├── models/                # TypeScript interfaces
    ├── services/
    │   ├── portfolio.service.ts   # ALL site content + config (edit here)
    │   └── theme.service.ts
    └── components/            # header, hero, about, skills, projects,
                               # dev-mascot, project-modal, experience, contact,
                               # footer
```

## Configuration

All content and settings live in `src/app/services/portfolio.service.ts`:

| Setting        | What to do                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------------- |
| `formEndpoint` | Create a form at formspree.io and paste its endpoint (`https://formspree.io/f/XXXX`). While empty, the form shows an "email me directly" message instead of pretending to send. |
| `linkedInUrl`  | Your LinkedIn profile URL. While empty, the LinkedIn card is hidden.                                |

## Local development

Requires Node.js 18+.

```bash
npm install
npm start        # http://localhost:4200
npm run build    # production build -> dist/ammar-portfolio/browser
```

## Deployment (Vercel)

Push to GitHub; Vercel detects Angular automatically.

* **Build command:** `ng build`
* **Output directory:** `dist/ammar-portfolio/browser`

## License

MIT
