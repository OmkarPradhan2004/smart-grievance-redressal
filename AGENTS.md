# Project rules (follow in every session)

## Project
- What it is / who uses it: **Smart Grievance Redressal and Complaint Management System** — a web platform where citizens register public complaints against government departments, have them auto-routed to the right department, and track resolution in real time. Three roles: **Citizen**, **Department Officer**, **Administrator**. B.Tech 8th-semester major project, GIET University, Odisha, Gunupur. Team: Pasupureddy Sumanth, Omkar Pradhan, Sagar Sahu. Guide: Dr. D Anil Kumar.
- Stack (fixed — do not substitute without the owner's explicit sign-off): **Frontend** — React.js, functional components + hooks. **Backend** — Java 17+, Spring Boot, layered Controller → Service → Repository. **Database** — PostgreSQL. **Security** — Spring Security + JWT, Role-Based Access Control.
- Source of truth for requirements: `Document for vibecoding/Markdown/` — read the matching document before starting any stage below:
  - Product/requirements framing: `01_Product_Requirements_Document_PRD.md`, `02_Software_Requirements_Specification_SRS.md`, `02_Technical_Requirements_Document_TRD.md`
  - Design: `03_AppFlow.md`, `04_UIUX_Design_Brief.md`
  - Data: `05_Backend_Schema.md`, `03_System_Design_Document.md`
  - Planning: `06_Implementation_Plan.md`
- Run / Test / Build: fill these in the moment the backend and frontend projects are scaffolded (e.g. `mvn spring-boot:run` / `mvn test` / `mvn package` for backend, `npm run dev` / `npm test` / `npm run build` for frontend) — keep this line current, don't leave it a placeholder past the first scaffold commit.

## Stages — work through these in order; do not start a later stage until the earlier one is explicitly approved

### Stage 1 — UI/UX design, then frontend build
1. Read `04_UIUX_Design_Brief.md` and `03_AppFlow.md`.
2. Produce the design first, not production code: wireframes/mockups (a static HTML/CSS preview is fine) for every screen in AppFlow, across all three roles.
3. Present the design and **stop**. Ask the owner directly whether it works or needs changes. Do not write any frontend application code until they give explicit approval.
4. Once approved, build the React frontend screen by screen against the approved design and the component list in the UI/UX Design Brief.

### Stage 2 — Backend
1. Read `03_System_Design_Document.md` and `05_Backend_Schema.md`.
2. Before writing code, document the backend flow in `docs/backend-flow.md`: request flow per endpoint, DB connection setup, the auth/JWT flow, and where every secret lives (environment variables only — see Security section below).
3. Implement in this order: DB migrations matching the Backend Schema → auth module → complaint module + auto-assignment engine → officer APIs → admin APIs. One task at a time, per the Workflow rules below.
4. Before calling Stage 2 done, confirm role checks are enforced **on the backend** (not only hidden in the UI) — a citizen must not be able to reach another citizen's data or any officer/admin route by calling the API directly.

### Stage 3 — Analysis, testing, hardening, deploy
1. Run the `/security` command. Report findings in plain language, worst first. Fix nothing until the owner approves the fix order.
2. Run the `/ship` command. Report PASS/FAIL with evidence, not a summary claim.
3. Specifically verify and show evidence for: a citizen cannot see another citizen's complaints; an officer cannot see another department's queue; an admin-only route rejects non-admin tokens; uploaded files are validated for type and size; no secret, password, or key appears in code or git history.
4. Fix issues in severity order, then re-run `/security` and `/ship` after each round of fixes — don't declare it done on the first pass.
5. Only after a clean `/ship` report, propose a deployment plan (where, how, cost — free-tier options like Render/Railway/Neon are fine for an academic demo) and wait for approval before deploying anything.

## Workflow
1. **Read `PROJECT_LOG.md` first at the start of every session**, before any other work, so you know the live status and recent decisions. **Before ending every session or every distinct piece of work**, update `PROJECT_LOG.md`: rewrite `## Current Status` in place if the project state changed, and append a dated entry under `## Log` for **everything** — any code change (even a one-line CSS fix), every planning/design decision (even discussion-only), and every piece of owner feedback and how it was acted on. Use this exact format:

   ```markdown
   ### YYYY-MM-DD HH:MM - [tool name, e.g. opencode / Antigravity 2.0]
   - What: <one or two sentences, plain language>
   - Why / context: <the request, problem, or discussion that led to this>
   - Files touched: <path(s), or "none - discussion only">
   ```

   This standing rule applies automatically in every session across `opencode`, `Antigravity 2.0`, and any other tool — do not wait to be asked.
2. New feature: use the brainstorming skill, write a short spec in docs/specs/, then a plan. Wait for approval.
3. Build one small task at a time. Write the test first, then the code.
4. Never say "done" without running tests and showing the output.
5. Bug: find the root cause (systematic-debugging) before changing code.
6. Commit after each passing task. Never push or deploy without asking.

## Security (applies to every feature)
- Before coding, list who could misuse the feature and how to stop it. Put this in the spec.
- Deny by default: users can access only their own data. Write tests that prove others are refused.
- Rate limit login and other sensitive routes. Restrict CORS and file uploads. Use secure cookies and HTTPS.
- Never invent your own login or encryption; use the framework's proven library.
- After each feature that touches login, user data, payments or uploads, run the differential-review skill.

## Production standards
- Secrets only in environment variables. Keep .env.example current; never read or commit .env.
- Validate all input on the server. Check authorization on every protected route.
- Parameterized queries only. Hash passwords with argon2 or bcrypt.
- Handle errors, loading and empty states. Log errors without personal data.
- Database changes go through migrations.
- Before adding a dependency: confirm it exists, is maintained, and is needed. Commit the lockfile.
- Use Context7 for current library docs instead of memory.
- Keep code simple enough for the owner to explain line by line. Explain non-obvious decisions.
