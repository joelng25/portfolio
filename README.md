# Joel Novio Garcia — Portfolio

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://portfolio-joelng25s-projects.vercel.app)

Personal portfolio. I'm a fourth-year Computer Engineering student at FIB–UPC, specialising in Software Engineering. I have contributed to Material UI and published a Chrome extension. I'm seeking a technical internship (20–25 hours/week) in Barcelona or Badalona, and am open to different technical roles.

**Live site:** https://portfolio-joelng25s-projects.vercel.app

![Desktop view of the portfolio hero](docs/screenshots/desktop-hero.png)

## Screenshots

| Selected work                                           | Mobile                                                |
| ------------------------------------------------------- | ----------------------------------------------------- |
| ![Selected work section](docs/screenshots/projects.png) | ![Mobile view (390×844)](docs/screenshots/mobile.png) |

## Features

- Single page with hero, selected work, open source, blog, about and contact sections
- Three languages: Catalan by default, English and Spanish (saved safely in `localStorage`; blocked storage is supported)
- Dark theme by default, with a light theme toggle
- Optional click sounds (Web Audio), with a toggle
- Animated ASCII name and text scramble effects on hover (disabled with `prefers-reduced-motion`); static footer artwork
- CV download in the selected language
- Live Barcelona clock in the footer
- Contact form that opens the visitor's mail client with the message filled in, preserving the draft; the visitor sends it from their mail app
- Responsive design from mobile to wide desktop

## Projects shown

| Project                        | Stack                                   | Links                                                                                                                                                                                      |
| ------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pulso Ciudadano                | React, JavaScript, Supabase, PostgreSQL | [code](https://github.com/joelng25/pulso-ciudadano) / [demo](https://pulso-ciudadano-green.vercel.app)                                                                                     |
| Task Tracker                   | C++, React, TypeScript, Docker          | [code](https://github.com/joelng25/Task-Tracker) / [demo](https://task-tracker-web-4uqz.onrender.com)                                                                                      |
| Lingua Check                   | TypeScript, Chrome Extensions, Typo.js  | [code](https://github.com/joelng25/lingua-check)                                                                                                                                           |
| YouTube Remaining Time (Speed) | JavaScript, Chrome Extensions           | [code](https://github.com/joelng25/youtube-remaining-time-speed) / [Chrome Web Store](https://chromewebstore.google.com/detail/youtube-remaining-time-sp/aeiiffihjecajlabfllkkoenldfnamha) |
| Aprueba-DBD                    | React, TypeScript, Vite, sql.js, Python | [fork](https://github.com/joelng25/Aprueba-DBD) / [demo](https://aprueba-dbd-nine.vercel.app) / [original by HugoNienhausen](https://github.com/HugoNienhausen/Aprueba-DBD)                |
| Task Tracker CLI               | C++, GoogleTest, Make                   | [code](https://github.com/joelng25/Task-Tracker-CLI) / [release](https://github.com/joelng25/Task-Tracker-CLI/releases/tag/v2.2.0)                                                         |
| Basic Calculator               | Python, Tkinter, pytest                 | [code](https://github.com/joelng25/basic-calculator)                                                                                                                                       |
| Number Guessing Game           | C++, CLI                                | [code](https://github.com/joelng25/Number-Guessing-Game-CLI)                                                                                                                               |

## Open source

PR titles, authorship, status and summaries are a verified static snapshot in
`src/openSource.ts`, not live GitHub requests from visitors. The section currently
links the verified Material UI PR and the WinUtil repository; no unverified WinUtil
PR is published. See AUDIT.md for evidence and pending information. Update the
snapshot date only after checking GitHub's public API again.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/) with `@vitejs/plugin-react`
- [Tailwind CSS 4](https://tailwindcss.com/) via `@tailwindcss/vite`
- Fonts: system Helvetica Neue / Arial stack (no web fonts)
- Hosting: [Vercel](https://vercel.com/)

## Project structure

```
├── docs/screenshots/        # images used in this README
├── public/
│   ├── cv/                  # CV_Joel_Novio_{en,ca,es}.pdf
│   ├── favicon.ico
│   └── og-portfolio.jpg
├── src/
│   ├── components/
│   │   ├── AsciiArt.tsx     # animated ASCII name and footer wave
│   │   ├── Contact.tsx      # contact form
│   │   ├── icons.tsx
│   │   └── ScrambleText.tsx
│   ├── App.tsx              # page layout and sections
│   ├── content.ts           # all texts and projects (EN/CA/ES)
│   ├── sound.ts             # click sounds
│   ├── index.css            # theme colors and animations
│   └── main.tsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

## Run locally

Use Node.js 22.13+ in the Node 22 release line, matching CI, and npm. The lint dependencies also support Node 20.19+ or Node 24+.

```bash
git clone https://github.com/joelng25/portfolio.git
cd portfolio
npm ci
npm run dev
```

| Command                | Description                                                               |
| ---------------------- | ------------------------------------------------------------------------- |
| `npm run dev`          | Start the dev server at http://localhost:5173                             |
| `npm run build`        | Type-check (`tsc -b`) and build for production into `dist/`               |
| `npm run preview`      | Serve the production build locally                                        |
| `npm run lint`         | Check TypeScript and React Hooks with ESLint                              |
| `npm run format:check` | Check formatting with Prettier                                            |
| `npm test`             | Run content and optional-storage regression tests with Node's test runner |

Interface texts and project data live in `src/content.ts`; open-source contributions live in `src/openSource.ts`. Language changes also update the document language, title and description metadata. Static HTML metadata defaults to Catalan.

## Blog drafts

The header and hero link to `#blog`. `src/components/Blog.tsx` renders two short
articles from `src/blog.ts` in Catalan, English and Spanish using the existing
language selector. Each article has a stable anchor and a visible draft label.

The drafts describe LinguaCheck's local 2.0.0 spelling engine and Task Tracker's
React frontend, C++ REST API, Docker, GitHub Actions and Render configuration.
They were checked against the separate local project READMEs and source files
listed in `src/blog.ts`; this does not verify the currently deployed versions.
The texts are complete in all three languages, with no pending placeholders.
They explain the local checking worker and the API proxy configuration using
details visible in the source, without attributing unverified personal experiences.

See [AUDIT.md](AUDIT.md) for the review, proposed project selection, verified results and remaining information to confirm. Local review artifacts and exported commits are kept in the ignored `outputs/` directory.

## Deploy

Deployed on Vercel from `main`. Every push to `main` triggers a production deploy and pull requests get preview deployments. `vercel.json` sets the build command, the output directory (`dist`) and security headers.

## Contact

- Email: [joelnogao625@gmail.com](mailto:joelnogao625@gmail.com)
- GitHub: [github.com/joelng25](https://github.com/joelng25)
- LinkedIn: [linkedin.com/in/joel-novio](https://www.linkedin.com/in/joel-novio)
