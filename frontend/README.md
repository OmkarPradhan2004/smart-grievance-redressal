# Smart Grievance Redressal — Frontend

React 19 + Vite frontend for the Smart Grievance Redressal and Complaint Management System (B.Tech 8th Semester Major Project, GIET University, Gunupur).

## Running this project

Run these commands from inside the `frontend/` folder:

- **`npm run dev`** — Starts the local Vite development server (`http://localhost:5173`) with hot reload. The **"Local test accounts"** quick-login buttons (Citizen, Officer, Admin) **are visible** on the Login screen in this mode so you can test roles quickly during development.
- **`npm run demo`** — Builds the production bundle and starts the local preview server (`npm run build && npm run preview`). The **"Local test accounts"** quick-login buttons are **hidden and stripped from the build**. Use this command whenever presenting to your supervisor, teachers, or evaluators.
- **`npm run build`** — Creates the production build inside `dist/`.
- **`npm run lint`** — Runs `oxlint` across the frontend source files.

### Local accounts (Stage 1 mock data)

While the backend (Stage 2) is not connected yet, authentication uses local mock accounts stored in `src/data/seedData.js` (password: `password123`):

- Citizen: `citizen@demo.local`
- Officer (Roads & Infrastructure): `officer@demo.local`
- Admin: `admin@demo.local`

Changes made during testing (new complaints, status updates, escalations, departments/categories) are saved in the browser's `localStorage`. Clear site data in browser DevTools to reset back to the initial sample data.
