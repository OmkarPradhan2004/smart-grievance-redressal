# Smart Grievance Redressal

A web platform where citizens submit public complaints against government departments, get them routed automatically by category, and track resolution updates across Citizen, Officer, and Administrator views.

## Tech Stack

- **Frontend:** React 19, React Router, Vite, plain CSS (custom design tokens, inline SVG icons)
- **Linting:** Oxlint
- **Planned Backend (Stage 2):** Java 17+, Spring Boot, Spring Security + JWT, PostgreSQL

## Getting Started

All frontend commands are run from inside the `frontend/` folder:

```bash
cd frontend
npm install
```

- **`npm run dev`** — Starts the local Vite development server (`http://localhost:5173`) with hot reload. The **"Local test accounts"** quick-login buttons (Citizen, Officer, Admin) are visible on the sign-in screen in this mode for development testing.
- **`npm run demo`** — Runs `npm run build && npm run preview` to serve the production build locally. The **"Local test accounts"** shortcuts are hidden and stripped from the build. Use this command when presenting to evaluators or supervisors.
- **`npm run build`** — Outputs the production bundle to `frontend/dist/`.
- **`npm run lint`** — Runs `oxlint` across `frontend/src/`.

### Deploying on Vercel

Import this repository into Vercel, set **Root Directory** to `frontend`, and deploy (`npm run build` → `dist`). SPA route rewrites are configured in `frontend/vercel.json`.
