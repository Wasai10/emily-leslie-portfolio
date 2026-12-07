# Emily Leslie — Portfolio Website

Personal portfolio for **Emily Leslie** (Operations & Program Coordinator | Systems, Process & Workflow Design | Executive Support | Talent Operations | Event Production), inspired by modern dark editorial portfolios and built with React, TypeScript, and Vite.

## Quick Customization (1 File!)

All copy, links, experience, case studies, and FAQ entries live in **`src/data/emily.ts`**.

To personalize with Emily's final assets:
1. **Portrait photo:** Drop Emily's headshot into `public/emily-portrait.jpg` and set `portraitUrl: '/emily-portrait.jpg'` in `src/data/emily.ts`.
2. **Downloadable CV:** Drop her PDF resume into `public/Emily-Leslie-CV.pdf` and set `resumeUrl: '/Emily-Leslie-CV.pdf'` in `src/data/emily.ts`.
3. **Contact info:** Update `email` and `phone` in `src/data/emily.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

Push the repository to GitHub and import it into [Vercel](https://vercel.com) — Vercel auto-detects Vite and deploys with zero extra configuration.
