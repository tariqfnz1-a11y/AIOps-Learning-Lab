# AIOps Learning Lab – From Observe to Engage to Act

**Created by:** TM Bhinder (Tariq Mehmood)  
**GitHub:** https://github.com/tariqfnz1-a11y  
**Portfolio / LinkedIn:** https://www.linkedin.com/in/tariq-mehmood-71a00458/  
**Target GitHub Pages URL:** https://tariqfnz1-a11y.github.io/AIOps-Learning-Lab/ *(available after repository push & Pages enablement)*

---

## 1. Project Description

**AIOps Learning Lab** is a static, zero-backend interactive educational web application designed to explain **Artificial Intelligence for IT Operations (AIOps)** from beginner fundamentals through Google Cloud reference architecture, incident response, and knowledge assessment.

Every interactive diagram, simulation, quiz, and progress tracker runs **100% locally in the browser** — requiring no API keys, no server runtime, no database, and no user account.

---

## 2. Educational Purpose

Built for **beginners, educators, students, IT professionals, and technology enthusiasts**, this resource bridges plain-language intuition and technically accurate cloud operations concepts. Throughout the curriculum, three categories are clearly distinguished:

1. **Real Google Cloud Services** — linked directly to official documentation.
2. **Educational Analogies** — school-management scenarios used purely to build intuition.
3. **Simulated Examples** — local browser-only logs, metrics, traces, and troubleshooting exercises.

---

## 3. Learning Objectives

After completing this course, learners can:

- Define AIOps clearly and distinguish it from traditional IT monitoring and DevOps.
- Walk through the continuous **Observe → Engage → Act** lifecycle with verification loops.
- Evaluate operational maturity across five stages: Reactive, Integrated, Analytical, Prescriptive, and Automated.
- Compare domain-centric versus domain-agnostic AIOps approaches.
- Recognise twelve practical business benefits and IT operations use cases.
- Apply a seven-stage AIOps adoption roadmap emphasising noise reduction, data quality, and open APIs.
- Explain how **Gemini Cloud Assist** helps shorten MTTR while keeping human oversight and permissions intact.
- Map Google Cloud services accurately across Observe, Engage, and Act layers.
- Practise evidence-based incident response using an online examination portal simulation.

---

## 4. Complete Module List

| Section | Title | Description |
| --- | --- | --- |
| Home | Learning Dashboard & Overview | Hero overview, local progress tracker, core Observe/Engage/Act cards, and 10-module pathway |
| Module 1 | AIOps Fundamentals | Definitions, why AIOps matters, school analogies vs real IT, Traditional IT vs AIOps, DevOps vs AIOps |
| Module 2 | How AIOps Works | Interactive Observe → Engage → Act lifecycle diagram and telemetry primer (logs, metrics, traces) |
| Module 3 | Five AIOps Maturity Levels | Interactive 5-stage staircase from Reactive to Automated |
| Module 4 | Types of AIOps | Domain-centric vs domain-agnostic comparison table and interactive sorting activity |
| Module 5 | Benefits and Use Cases | Twelve expandable cards covering business value and real IT operations use cases |
| Module 6 | Implementing AIOps | Interactive 7-stage adoption roadmap with common mistakes and good practices |
| Module 7 | Gemini Cloud Assist | AI-assisted operations, MTTR visual explainer, human oversight, and simulated troubleshooting workbench |
| Module 8 | Google Cloud Architecture | Interactive 3-layer Architecture Explorer with 8-step walkthrough, official docs, and guided selection task |
| Module 9 | AIOps Simulation | Scored 5-stage incident response simulation (online examination portal slowdown) |
| Module 10 | Assessment | 28-question assessment across Sections A–H with offline grading, section breakdown, and answer review |
| References | Sources & Transparency | Official Google Cloud documentation links, content distinction legend, and disclaimer |

---

## 5. Interactive Features

- **Personal Learning Dashboard** — tracks completed modules, percentage progress, last completed module, quiz result, and simulation score using optional browser `localStorage` (with graceful fallback and Reset Confirmation).
- **Interactive Three-Stage Lifecycle Explorer** — click Observe, Engage, or Act to inspect inputs, analogies, examples, and outcomes.
- **Interactive Maturity Staircase** — step through Levels 1–5 with capabilities, hurdles, and next steps.
- **Domain Classification Activity** — immediate feedback sorting scenarios between domain-centric and domain-agnostic AIOps.
- **Expandable Benefits & Use Cases Library** — category filters and interactive cards plus a scenario check.
- **7-Stage Implementation Roadmap** — milestone selector covering pitfalls and good practices.
- **Simulated Troubleshooting Workbench** — inspect sample errors, causes, AI prompt examples, steps, and candidate actions.
- **Google Cloud Architecture Explorer** — clickable services, layer legend, Highlight Full Flow, Reset, 8-step walkthrough, official docs links, and a multi-select diagnostic task.
- **Incident Response Simulation** — 5-stage scored decision lab with Logs/Metrics/Traces tabs and post-action verification.
- **28-Question Assessment System** — single-choice, multiple-answer, true/false, and scenario questions with no premature answer reveals, full review, and retry.

---

## 6. Technology Stack

- **React 19** + **TypeScript**
- **Vite** (static bundler configured for relative paths or `/AIOps-Learning-Lab/` via `VITE_BASE_PATH`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **Browser `localStorage`** (optional progress persistence only)

No backend server, Firebase, database, authentication, or runtime AI API calls are required.

---

## 7. Project Folder Structure

```text
AIOps-Learning-Lab/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Pages deployment workflow
├── src/
│   ├── assets/
│   │   └── images/                 # Bundled hero illustration
│   ├── components/
│   │   ├── layout/
│   │   │   └── AppShell.tsx        # Responsive sidebar, mobile drawer, footer
│   │   └── shared/
│   │       └── ModuleChrome.tsx    # Shared headers, notices, module navigation
│   ├── data/
│   │   ├── assessmentData.ts       # 28 questions (Sections A–H) & grading helpers
│   │   ├── cloudData.ts            # Module 7 & Module 8 architecture explorer data
│   │   ├── curriculum.ts           # Brand metadata, nav items, official links
│   │   └── modulesData.ts          # Modules 1–6 educational content
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── Module1Fundamentals.tsx
│   │   ├── Module2HowItWorks.tsx
│   │   ├── Module3Maturity.tsx
│   │   ├── Module4Types.tsx
│   │   ├── Module5Benefits.tsx
│   │   ├── Module6Implementation.tsx
│   │   ├── Module7GeminiAssist.tsx
│   │   ├── Module8CloudArchitecture.tsx
│   │   ├── Module9Simulation.tsx
│   │   ├── Module10Assessment.tsx
│   │   └── ReferencesPage.tsx
│   ├── types/
│   │   └── aiops.ts                # Shared TypeScript interfaces
│   ├── utils/
│   │   └── storage.ts              # Safe localStorage wrapper
│   ├── App.tsx                     # Hash-based router & state coordination
│   ├── index.css                   # Tailwind v4 tokens & accessibility rules
│   └── main.tsx                    # React entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 8. How to Run Locally

```bash
# Install dependencies
npm install

# Start local development server
npm run dev
```

Open the local URL displayed in your terminal.

---

## 9. How to Build the Static Production Version

```bash
# Standard relative build (works from any folder)
npm run build

# Build specifically for GitHub Pages repository path
VITE_BASE_PATH=/AIOps-Learning-Lab/ npm run build
```

Production static output is written to **`dist/`**.

---

## 10. How to Publish Using GitHub Pages

1. Push this project to your GitHub repository: `https://github.com/tariqfnz1-a11y/AIOps-Learning-Lab` on branch `main` (or `master`).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The included workflow `.github/workflows/deploy.yml` runs on Node 22, installs dependencies safely with or without `package-lock.json`, runs `npm run lint` (TypeScript check), detects the repository name automatically for `VITE_BASE_PATH`, builds `dist/` (including `.nojekyll` and `404.html`), and deploys it to GitHub Pages.
5. After the workflow completes successfully, visit: `https://tariqfnz1-a11y.github.io/AIOps-Learning-Lab/`.

---

## 11. How to Update the Project

1. Edit content in `src/data/*.ts` or module pages in `src/pages/*.tsx`.
2. Run `npm run lint` and `npm run build` to verify there are no TypeScript or bundling errors.
3. Commit and push to `main` — GitHub Actions automatically rebuilds and publishes the update.

---

## 12. Project Limitations

- **Educational simulation only:** Module 7 troubleshooting prompts and Module 9 incident metrics use static browser data, not live cloud accounts or live AI models.
- **Browser-local progress:** Progress saved in `localStorage` stays on that browser and device; clearing site data resets it.
- **External documentation links:** Reading official Google Cloud docs requires internet access; all core modules, diagrams, simulations, and quizzes work offline once loaded.
- **Note on template dependencies:** The repository's base `package.json` may include starter packages (`express`, `@google/genai`, `dotenv`) from the initial workspace template, but **none of them are imported or executed** by the client-side static app or required for the `dist/` production build.

---

## 13. Acknowledgement & Disclaimer

This project acknowledges the official **Google Cloud Documentation** and **Site Reliability Engineering (SRE)** resources linked on the References page for accurate service terminology.

> This learning resource is independently developed for educational purposes. It is not an official Google Cloud product or certification course. Google Cloud and Gemini are trademarks of Google LLC.

---

## 14. License & Copyright

© TM Bhinder | AI & Interactive Learning Resources.
