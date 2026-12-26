# Frontend Spec — Smart Grievance Redressal (React)

**Source:** Approved wireframes at `design/wireframes.html` + `04_UIUX_Design_Brief.md` Section 8.

## Intent
Build the React.js frontend for the Smart Grievance Redressal system — three roles (Citizen, Department Officer, Administrator), screen-by-screen against the approved wireframes.

## Stack (fixed)
- React.js, functional components + hooks
- Vite (build tool)
- React Router for routing
- No CSS framework — plain CSS matching the wireframe design system (Civic Blue `#1B4D89`, Teal `#1D7A74`, status colors, off-white `#F5F7FA`, charcoal `#2B2F33`, 8px grid, ~1200px max width)
- Inline SVG icons only (no emoji, no external icon library)

## Screens (13, from wireframes)

### Shared entry (public)
1. Landing / Home
2. Sign In
3. Citizen Registration (citizen only)

### Citizen
4. My Complaints (dashboard + summary cards + list)
5. New Complaint (form: title, description, category, location, file upload)
6. Complaint Detail (status timeline + documents)

### Officer
7. Department Queue (own department only, status filter chips)
8. Update Complaint (status change + remarks action panel)

### Administrator
9. Admin Overview (analytics stat cards + department chart placeholder)
10. All Complaints (cross-department table)
11. Escalations (past-SLA flagged + escalate with reason)
12. Departments & Categories (reference data management)

### Shared
13. User Profile

## Design rules (from wireframes + Section 8)
- One consistent inline SVG icon set — never emoji
- Unique, natural screen headings — no templated "X — Y" formula
- Sample data written like a real citizen would type it — plain, informal, sentence case, no em dashes
- No marketing/template copy ("Welcome back", "Track your complaint every step of the way")
- No meta-commentary in visible UI
- No unnecessary spaces in visible text
- Every flex/grid container has explicit gap — no touching elements

## Constraints
- Role-based route guard: citizen cannot reach `/officer/*` or `/admin/*`, and vice versa (backend enforces in Stage 2)
- Complaint Detail is one shared component across roles; action panel conditionally rendered by role
- File upload validates type (PDF/JPG/PNG) and size (5 MB) on the frontend; backend validates again in Stage 2
- No secrets in frontend code (API base URL via environment variable, `.env` only)

## Non-goals (Stage 1)
- No backend integration yet (mock data only, wired to `/api` endpoints for Stage 2)
- No mobile-specific design (responsive styling can be added later)
- No real auth/JWT handling yet (mock role-based redirect for design verification)

## Open questions (none — owner said proceed)