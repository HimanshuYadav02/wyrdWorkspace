# Wyrd Workspace — Five Apps, One Home

Unified internal business workspace built for **Wyrd Media Labs — Frontend Developer Intern Assignment (Part 2: Five apps, one home)**.

Brings **Projects, Clients, Finance, Hiring, and Sales** into a single cohesive React application powered by one lightweight Design System.
🚀 Live Demo

"View Live Project" https://wyrddwoorkspace.vercel.app/
---

## Key Features & Official Requirements Checklist

- **Unified Navigation Across Five Apps:** Move seamlessly between **Projects**, **Clients**, **Finance**, **Hiring**, and **Sales** with a responsive sidebar, topbar, `Ctrl K` global search, and cross-module notifications.
- **Personalized Module Visibility (2-Module Persona Demo):**
  - Use the **Role switcher** in the top bar or visit **Settings** to toggle individual modules.
  - Built-in presets include:
    - **All 5 Modules (Lead)** — Rohan Mehta (Account Director)
    - **Editor (Projects & Clients)** — Meera Nair *(official 2-module example)*
    - **Revenue (Finance & Sales)** — Kabir Sen
  - Preferences persist in `localStorage`. Hidden modules are removed from navigation and gated cleanly if accessed directly by URL.
- **Dedicated Design System (`/design-system`):**
  - Color tokens (light & dark themes), typography scale, 4px spacing scale, border radii, and shadows.
  - **8 core reusable components:** `Button`, `Input` (plus `Select`), `Card`, `StatusTag` (including `WaitingTag`), `Tabs`, `Alert`, `EmptyState`, and `DataTable` / `TableRow`.
- **Flagship Screen 1 — Home (`/`):**
  - Answers *"What needs my attention today?"* across all enabled modules in under 5 seconds.
  - Priority-sorted Attention Queue with **Waiting on Client** vs. **Waiting on Us** filter tabs and visual indicators.
  - Upcoming call banner linking directly to the client's call prep brief.
- **Flagship Screen 2 — Before the Client Call (`/clients/:clientId/call`):**
  - Designed for a call starting in 10 minutes — pulls context from **all five parts** onto one page.
  - **Last thing the client said** is displayed prominently **above the fold without scrolling**.
  - **Waiting on Client** and **Waiting on Our Team** are split side-by-side with distinct semantic indicators.
  - Includes a client switcher dropdown to preview call briefs for any account.
- **Light & Dark Themes:** Persistent via `localStorage` and CSS custom properties with zero flash on load.
- **Responsive Design:** Adapts cleanly across desktop, laptop, tablet, and mobile with a slide-over sidebar drawer and horizontally scrollable tables.

---

## Tech Stack

- **React 18** + **Vite 6** (JavaScript)
- **React Router DOM v6**
- **Lucide React** icons
- **Recharts** (Finance revenue chart)
- **Pure CSS3** design tokens (`src/styles/tokens.css`, `base.css`, `layout.css`)
- Local mock JSON data (`src/data/workspaceData.js`) — no backend required

---

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
src/
├── components/        # Reusable Design System primitives (Button, Input, Card, StatusTag, Tabs, Alert, EmptyState, DataTable, Avatar, ProgressBar)
├── layouts/           # AppLayout, Sidebar, Topbar, GlobalSearchModal
├── pages/             # HomePage, ClientCallPage, DesignSystemPage, SettingsPage
├── modules/
│   ├── projects/      # ProjectsPage (table/card toggle, filters, sort, detail drawer)
│   ├── clients/       # ClientsPage (cards, last message preview, Before the Call links)
│   ├── finance/       # FinancePage (KPIs, Recharts bar chart, sortable invoice table)
│   ├── hiring/        # HiringPage (pipeline filter strip, interviews, candidate table)
│   └── sales/         # SalesPage (Kanban pipeline + sortable table toggle)
├── data/              # Relational mock data + persona presets
├── hooks/             # useLocalStorage, useTheme, useWorkspacePrefs
├── utils/             # Currency, date, sorting helpers
└── styles/            # tokens.css, base.css, layout.css
```

---

## Deployment

- **Vercel:** Import the GitHub repo → Framework Preset: `Vite` → Build Command: `npm run build` → Output Directory: `dist`. Add a `vercel.json` rewrite for SPA routes if desired:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```
- **Netlify:** Build Command `npm run build`, Publish directory `dist`. Add `_redirects` in `public/` with `/* /index.html 200` for direct route loads.
- **GitHub Pages:** Set `base` in `vite.config.js` to your repo name or deploy with `HashRouter`.

---

## AI Tools Disclosure

This project was built with assistance from **Antigravity (AI coding assistant)** for extracting and structuring the official Part 2 requirements, designing the CSS token architecture, scaffolding React components and cross-linked mock data, and verifying the production build. All architecture decisions, visual review, and final edits are intended to be reviewed and customized before submission.
