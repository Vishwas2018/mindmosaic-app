# MindMosaic — NAPLAN Practice & Simulation Platform

A modern, kids-friendly assessment web app for Australian students (Years 3–9) to practise NAPLAN-style tests across Reading, Writing, Language Conventions, and Numeracy.

## Quick Start

### Prerequisites
- **Node.js** 18+ (download from https://nodejs.org)
- **npm** (comes with Node.js)

### Run in 3 commands

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in your browser
#    → http://localhost:5173
```

That's it! The app will hot-reload as you edit files.

### Build for production

```bash
npm run build    # Outputs to /dist
npm run preview  # Preview the production build locally
```

## Tech Stack

| Tool | Purpose |
|------|---------|
| **React 18** | UI framework |
| **Vite 6** | Build tool & dev server |
| **Tailwind CSS 3** | Utility-first styling |
| **Motion (Framer Motion)** | Animations & transitions |
| **DM Sans + Outfit** | Typography (Google Fonts) |

## What's Included

### Pages & Features
- **Landing Page** — Hero with parallax, How It Works, Features, Testimonials, FAQ, Footer
- **Auth (Sign In / Sign Up)** — Animated tab toggle, form validation, mocked auth context
- **Exam Hub** — Practice Mode vs Simulation Mode selection, filtering by Grade/Domain/Topic
- **Pre-Exam Rules Modal** — Different rules per mode, requires explicit agreement
- **Exam Runner (MCQ)** — Timer, question palette, flag for review, answer selection, auto-save
- **Exam Runner (Writing)** — Prompt display, planning notes, word count, large editor
- **Results Page** — Score breakdown for MCQ, NAPLAN rubric grid for Writing
- **Anti-Cheating (Simulation)** — Tab-switch detection, right-click/copy disabled, violation counter

### Mock Data
- 12 exams across 4 domains (3 free samples)
- Questions with passages and MCQ options
- Writing prompts with rubric-based scoring framework
- Previous attempt history (completed/terminated)

## Project Structure

```
mindmosaic-app/
├── index.html              # HTML entry point (fonts loaded here)
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind theme & brand colors
├── postcss.config.js       # PostCSS plugins
├── public/
│   └── favicon.svg         # Brand favicon
└── src/
    ├── main.jsx            # React entry point
    ├── index.css           # Tailwind directives + global styles
    └── App.jsx             # Full application (all components)
```

### Recommended production structure (for splitting App.jsx)

```
src/
├── components/     # Shared: Button, Input, Badge, ScrollReveal, Header
├── features/
│   ├── landing/    # HeroSection, HowItWorks, Features, Testimonials, FAQ
│   ├── auth/       # AuthPage, SignInForm, SignUpForm
│   ├── hub/        # ExamHub, ModeCard, ExamCard, FilterBar
│   ├── exam/       # ExamRunner, QuestionPalette, MCQQuestion, WritingEditor
│   └── results/    # ResultsPage, ScoreCard, RubricGrid
├── context/        # AuthContext (→ later Supabase auth)
├── data/           # Mock JSON: exams, questions, attempts
├── hooks/          # useTimer, useProctoring, useExamState
└── types/          # TypeScript interfaces (when migrating)
```

## Roadmap

| Phase | Scope | Status |
|-------|-------|--------|
| **Phase 1** | Landing, Auth, Exam Hub, Exam Runner, Results | ✅ Done |
| **Phase 2** | Full-screen API, proctoring hardening, back-button blocking | 🔜 Next |
| **Phase 3** | Rich writing editor, rubric scoring UI, AI marking prep | Planned |
| **Phase 4** | Accessibility audit (WCAG 2.1 AA), keyboard nav, reduced-motion | Planned |
| **Phase 5** | Supabase integration (auth, database, storage) | Planned |

## License

Private — All rights reserved.
