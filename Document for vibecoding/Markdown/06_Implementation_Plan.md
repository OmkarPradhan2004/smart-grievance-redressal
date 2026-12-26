---
title: "Implementation Plan"
subtitle: "Smart Grievance Redressal and Complaint Management System"
---

## Approach

This plan is sized for a **3-person student team working alongside coursework**, across one academic semester (roughly 14–16 weeks before final submission/viva), rather than a full-time professional team. Phases overlap slightly in practice — e.g. frontend groundwork can start while backend auth is still being tested — but are shown sequentially here for planning and reporting purposes.

## Phase-wise Plan

| # | Phase | Duration | What it covers |
|---|-------|----------|-----------------|
| 1 | Planning | 1 week | Finalise scope, confirm tech stack, assign module ownership among the three members, set up Git repo and project board |
| 2 | Requirements | 1 week | Finalise SRS (FR1–FR15 + NFRs), lock the database schema, confirm department/category list to use for the demo |
| 3 | Design | 1–2 weeks | System architecture, ER diagram, API contract (endpoint list + request/response shapes), UI/UX design brief and wireframes |
| 4 | Development | 6–8 weeks | Backend modules (auth, complaints, assignment engine, officer/admin APIs) + frontend (role-based dashboards, forms, tracking view) built in parallel, integrated incrementally |
| 5 | Testing | 2 weeks | Unit tests (especially the auto-assignment rule), integration tests (auth + complaint lifecycle), manual role-isolation testing, bug fixing |
| 6 | Report & Demo Prep | 1–2 weeks | Finalise project report chapters, PPT, screenshots, rehearse viva answers |

**Total: ~12–16 weeks**, which fits comfortably inside an 8th-semester project timeline.

## Suggested Task Split (3-member team)

Given the three names already on this project, a reasonable division of ownership (not rigid — all three should understand the whole system for the viva) is:

- **Member A** — Backend: authentication, JWT/Spring Security, user & department management APIs.
- **Member B** — Backend: complaint module, auto-assignment engine, status workflow, escalation logic.
- **Member C** — Frontend: React app shell, routing/role guards, all three dashboards, forms, and API integration.

All three should jointly own: database schema review, testing, and the report/PPT.

## Development Phase — Week-by-Week Breakdown

| Week | Focus |
|------|-------|
| 1–2 | Spring Boot project setup, PostgreSQL schema creation, JWT auth (register/login) working end-to-end |
| 3–4 | Complaint CRUD APIs + auto-assignment engine (category → department) + React project setup, login/register screens |
| 5–6 | Citizen dashboard (file complaint, list, detail/tracking view) wired to backend |
| 7 | Officer dashboard (department queue, status update, remarks) |
| 8 | Admin dashboard (analytics, all-complaints view, escalation action) |

## Risk Checklist (keep this realistic, not optimistic)

- **Risk:** Auto-assignment rules are hardcoded late and break existing test data. **Mitigation:** Define the category→department mapping table in Week 2, before complaint APIs are built on top of it.
- **Risk:** Role-based access is only enforced in the frontend. **Mitigation:** Add backend `@PreAuthorize` checks from the start, not as a final security "pass."
- **Risk:** File upload storage path differs between each team member's machine. **Mitigation:** Agree on a single relative upload folder convention and document it in the README early.
- **Risk:** Report/PPT writing gets squeezed at the end. **Mitigation:** Start the report structure (already drafted) in parallel with Phase 4, filling chapters as modules are completed, instead of writing everything after development ends.

## Definition of Done (for the demo)

- A citizen can register, log in, submit a complaint with a document, and see it auto-assigned and tracked through at least one full status change.
- An officer can log in and see only their department's complaints, and change a status with a remark.
- An admin can view the analytics dashboard and manually escalate one complaint.
- All three roles are blocked from each other's routes if accessed directly by URL.
