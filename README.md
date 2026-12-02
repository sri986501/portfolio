# 🚀 Developer OS (DevOS)

> An all-in-one interactive developer portfolio, analytics dashboard, contest tracking system, and AI-powered career assistant.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![Zustand](https://img.shields.io/badge/State-Zustand-orange?style=flat-square)
![Supabase](https://img.shields.io/badge/Database-Supabase-emerald?style=flat-square&logo=supabase)

---

## 📌 Overview

**Developer OS** is a modern, high-performance developer workspace and public portfolio application built with Next.js (App Router). It serves as both a public showcase for projects and credentials and a feature-rich personal dashboard to aggregate competitive programming stats, open-source contributions, contest schedules, learning tracks, and AI career recommendations.

---

## ✨ Features

- 📊 **Unified Developer Dashboard**: Monitor problem-solving counts, PRs, streak days, ratings, and overall developer score.
- 🔗 **Multi-Platform Connectors**: Integrate statistics from GitHub, LeetCode, Codeforces, CodeChef, GeeksforGeeks, HackerRank, Kaggle, Dev.to, Medium, StackOverflow, and more.
- 🗓️ **Contest Calendar & Event Tracker**: Live contest reminders, filtering by difficulty/platform, and registration management.
- 📄 **Dynamic Resume Builder**: Create, manage, and export multi-template resume versions (Professional, ATS, Modern, Minimal, Corporate).
- 🤖 **AI Copilot & Recommendations**: Smart career strategy insights, skill gap analysis, and tailored learning paths.
- 🕸️ **Knowledge Graph**: Visual node-based representation of connected skills, projects, and certifications.
- 💻 **Interactive Terminal Mode**: Execute CLI-style commands inside the web application for fast navigation and commands.
- 🎨 **Custom Theme Engine**: Support for multiple themes (`dark`, `midnight`, `cyberpunk`, `synthwave`, `light`) and custom accent colors.
- 🌐 **Embedded Public Portfolio**: Seamless public landing page presenting projects, timeline, experiences, and social handles.

---

## 🛠️ Tech Stack

### Frontend & UI
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Effects**: `canvas-confetti`

### State Management & Backend
- **State**: [Zustand](https://github.com/pmndrs/zustand)
- **Backend / Auth**: [Supabase JS Client](https://supabase.com/)

---

## 📁 Project Structure

```text
portfolio/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── achievements/       # Badges & milestone achievements
│   │   ├── ai-copilot/         # AI recommendations & skill gap analysis
│   │   ├── analytics/          # Cross-platform developer metrics
│   │   ├── calendar/           # Contest schedule & reminders
│   │   ├── coding/             # Coding profile aggregator
│   │   ├── dashboard/          # Main developer dashboard
│   │   ├── github/             # Open-source PRs, commits & stars
│   │   ├── knowledge-graph/    # Interactive skill graph
│   │   ├── learning/           # Courses, books & cert tracker
│   │   ├── platforms/          # Connected platform integrations
│   │   ├── projects/           # Showcase projects manager
│   │   ├── resume/             # Multi-template resume builder
│   │   ├── settings/           # Customizer & profile settings
│   │   ├── terminal/           # Web terminal shell
│   │   └── timeline/           # Interactive career timeline
│   ├── components/             # Reusable UI & layout components
│   └── lib/                    # Types, Zustand stores, helpers & mocks
├── public/                     # Static assets & public HTML portfolio fallback
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.x or higher
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sri986501/smart-tracking-portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional):**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```

5. **Open in Browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the production ready bundle |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs Next.js ESLint checks |

---

## 📄 License

This project is licensed under the MIT License.
