# ResumeSpark AI

**Build Smarter. Apply Better.**

ResumeSpark AI is a modern, responsive, interactive AI-powered resume builder designed for students, freshers, job seekers, working professionals, and career changers.

## Features
- **9-Step Split-Screen Resume Builder** with real-time preview, React Hook Form + Zod validation, fresher experience-skip mode, optional LocalStorage draft saving, sample candidate loader, and reset confirmation.
- **Six Professional Resume Templates** (*Modern Professional*, *Minimal Classic*, *Software Developer*, *Fresher Resume*, *Corporate Executive*, and *Creative Portfolio*) with customizable accent colors and data preservation when switching.
- **Intelligent Writing Assistant** supporting server-side Gemini API integration (`/api/ai-assist`) when `GEMINI_API_KEY` is configured, with a transparent rule-based **Demo Mode** fallback that lets users review edits before applying.
- **Resume Analysis & Job Description Keyword Matching** with a transparent 100-point completeness breakdown and keyword overlap comparison.
- **Free PDF Download & Print Layout** using `jspdf` for clean, selectable-text PDF export.
- **Social Media Marketing Kit** (`/marketing` folder and in-app section) with downloadable SVG and PNG creatives.
- **Light & Dark Mode**, responsive navigation across 375px–1440px+ viewports, and reduced-motion accessibility.

## Tech Stack
- React 19, TypeScript, Tailwind CSS v4, Vite
- Framer Motion, Lucide React
- React Hook Form, Zod
- jsPDF
- Express + `@google/genai` (server-side only)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Optional Environment Variables
Copy `.env.example` to `.env` if you wish to enable server-side AI writing assistance:
```env
GEMINI_API_KEY="your_key_here"
```
When `GEMINI_API_KEY` is omitted, the Writing Assistant runs in **Demo Mode** using rule-based phrasing improvements.

## Build & Vercel Deployment

```bash
npm run build
```

`vercel.json` is included for Vercel static/SPA deployment (`dist` output directory with SPA rewrites).

## Documentation & Marketing Assets
- Business & Digital Marketing Documentation: [`BUSINESS_DOCUMENTATION.md`](./BUSINESS_DOCUMENTATION.md)
- Social Media SVG Creatives: [`/marketing`](./marketing)
